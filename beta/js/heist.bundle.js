var xu=0,Gc=1,_u=2;var ws=1,vu=2,mr=3,ls=0,Rn=1,Hn=2,Gi=0,gr=1,pi=2,Vc=3,Wc=4,yu=5;var As=100,Mu=101,bu=102,Su=103,Tu=104,Eu=200,wu=201,Au=202,Ru=203,Xc=204,qc=205,Cu=206,Pu=207,Iu=208,Lu=209,Du=210,Nu=211,Uu=212,Fu=213,Ou=214,vo=0,yo=1,Mo=2,er=3,bo=4,So=5,To=6,Eo=7,Yc=0,Bu=1,zu=2,Ei=0,ga=1,xa=2,_a=3,Rs=4,va=5,ya=6,Ma=7;var $c=300,Cs=301,xr=302,jo=303,el=304,tr=1e3,Fn=1001,wo=1002,bn=1003,ku=1004;var ba=1005;var On=1006,tl=1007;var Vi=1008;var Gn=1009,Zc=1010,Kc=1011,_r=1012,nl=1013,mi=1014,ri=1015,mn=1016,il=1017,sl=1018,Ps=1020,Jc=35902,Qc=35899,jc=1021,eh=1022,gi=1023,Oi=1026,Wi=1027,rl=1028,al=1029,cs=1030,ol=1031;var ll=1033,Sa=33776,Ta=33777,Ea=33778,wa=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,Aa=37490,_l=37491,vl=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,Tl=37813,El=37814,wl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,Ra=36285,Bl=36286;var Hr=2300,Ao=2301,xo=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var Hu=3200,th=3201;var zl=0,Gu=1,Xi="",fn="srgb",Gr="srgb-linear",Vr="linear",Nt="srgb";var _o=7680;var Vu=519,Wu=512,Xu=513,qu=514,nh=515,Yu=516,$u=517,ih=518,sh=519,rh=35044;var ah="300 es",ii=2e3,nr=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zu(){let i=Wr("canvas");return i.style.display="block",i}var Oh={},ir=null;function Xr(...i){let e="THREE."+i.shift();ir?ir("log",e,...i):console.log(e,...i)}function Ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=Ku(i);let e="THREE."+i.shift();if(ir)ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Ku(i);let e="THREE."+i.shift();if(ir)ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in Oh||(Oh[e]=!0,st(...i))}function Ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qu={[vo]:vo,[Mo]:To,[bo]:bo,[er]:So,[yo]:yo,[To]:Mo,[Eo]:Eo,[So]:er},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,Ro=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Dd(i,e){return(i%e+e)%e}function rc(i,e,t){return(1-t)*i+t*e}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tf(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var _e=fh,dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],d=r[a+1],f=r[a+2],M=r[a+3];if(p!==M||c!==u||l!==d||h!==f){let m=c*u+l*d+h*f+p*M;m<0&&(u=-u,d=-d,f=-f,M=-M,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),L=Math.sin(b);g=Math.sin(g*b)/L,o=Math.sin(o*b)/L,c=c*g+u*o,l=l*g+d*o,h=h*g+f*o,p=p*g+M*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+f*o,p=p*g+M*o;let b=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=b,l*=b,h*=b,p*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return e[t]=o*f+h*p+c*d-l*u,e[t+1]=c*f+h*u+l*p-o*d,e[t+2]=l*f+h*d+o*u-c*p,e[t+3]=h*f-o*p-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),d=c(s/2),f=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p-u*d*f;break;case"YXZ":this._x=u*h*p+l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p+u*d*f;break;case"ZXY":this._x=u*h*p-l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p-u*d*f;break;case"ZYX":this._x=u*h*p-l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p+u*d*f;break;case"YZX":this._x=u*h*p+l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p-u*d*f;break;case"XZY":this._x=u*h*p-l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p+u*d*f;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var G=dh,ac=new G,Bh=new dn,ph=class ph{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],f=n[8],M=s[0],m=s[3],g=s[6],b=s[1],L=s[4],S=s[7],E=s[2],U=s[5],v=s[8];return r[0]=a*M+o*b+c*E,r[3]=a*m+o*L+c*U,r[6]=a*g+o*S+c*v,r[1]=l*M+h*b+p*E,r[4]=l*m+h*L+p*U,r[7]=l*g+h*S+p*v,r[2]=u*M+d*b+f*E,r[5]=u*m+d*L+f*U,r[8]=u*g+d*S+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,u=o*c-h*r,d=l*r-a*c,f=t*p+n*u+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/f;return e[0]=p*M,e[1]=(s*l-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=u*M,e[4]=(h*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var ut=ph,oc=new ut,zh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var St=Nd();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=Wr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Fd=0,cc=new G,Bn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=On,a=Vi,o=gi,c=Gn,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=hs(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=$c;Bn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],f=c[9],M=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(f+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(l+1)/2,S=(d+1)/2,E=(g+1)/2,U=(h+u)/4,v=(p+M)/4,I=(f+m)/4;return L>S&&L>E?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=U/n,r=v/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=U/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-f)*(m-f)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(p-M)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var Kt=mh,Po=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qo=class Qo{constructor(e,t,n,s,r,a,o,c,l,h,p,u,d,f,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,p,u,d,f,M,m)}set(e,t,n,s,r,a,o,c,l,h,p,u,d,f,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=f,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*p,f=o*h,M=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=d+f*l,t[5]=u-M*l,t[9]=-o*c,t[2]=M-u*l,t[6]=f+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*p,f=l*h,M=l*p;t[0]=u+M*o,t[4]=f*o-d,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=M+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*p,f=l*h,M=l*p;t[0]=u-M*o,t[4]=-a*p,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*p,f=o*h,M=o*p;t[0]=c*h,t[4]=f*l-d,t[8]=u*l+M,t[1]=c*p,t[5]=M*l+u,t[9]=d*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,f=o*c,M=o*l;t[0]=c*h,t[4]=M-u*p,t[8]=f*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*p+f,t[10]=u-M*p}else if(e.order==="XZY"){let u=a*c,d=a*l,f=o*c,M=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+M,t[5]=a*h,t[9]=d*p-f,t[2]=f*p-d,t[6]=o*h,t[10]=M*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),$i.crossVectors(n,qn),$i.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),$i.crossVectors(n,qn)),$i.normalize(),Wa.crossVectors(qn,$i),s[0]=$i.x,s[4]=Wa.x,s[8]=qn.x,s[1]=$i.y,s[5]=Wa.y,s[9]=qn.y,s[2]=$i.z,s[6]=Wa.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],f=n[2],M=n[6],m=n[10],g=n[14],b=n[3],L=n[7],S=n[11],E=n[15],U=s[0],v=s[4],I=s[8],_=s[12],C=s[1],B=s[5],w=s[9],X=s[13],k=s[2],z=s[6],H=s[10],W=s[14],J=s[3],V=s[7],j=s[11],ae=s[15];return r[0]=a*U+o*C+c*k+l*J,r[4]=a*v+o*B+c*z+l*V,r[8]=a*I+o*w+c*H+l*j,r[12]=a*_+o*X+c*W+l*ae,r[1]=h*U+p*C+u*k+d*J,r[5]=h*v+p*B+u*z+d*V,r[9]=h*I+p*w+u*H+d*j,r[13]=h*_+p*X+u*W+d*ae,r[2]=f*U+M*C+m*k+g*J,r[6]=f*v+M*B+m*z+g*V,r[10]=f*I+M*w+m*H+g*j,r[14]=f*_+M*X+m*W+g*ae,r[3]=b*U+L*C+S*k+E*J,r[7]=b*v+L*B+S*z+E*V,r[11]=b*I+L*w+S*H+E*j,r[15]=b*_+L*X+S*W+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],d=e[14],f=e[3],M=e[7],m=e[11],g=e[15],b=c*d-l*u,L=o*d-l*p,S=o*u-c*p,E=a*d-l*h,U=a*u-c*h,v=a*p-o*h;return t*(M*b-m*L+g*S)-n*(f*b-m*E+g*U)+s*(f*L-M*E+g*v)-r*(f*S-M*U+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],d=e[11],f=e[12],M=e[13],m=e[14],g=e[15],b=t*o-n*a,L=t*c-s*a,S=t*l-r*a,E=n*c-s*o,U=n*l-r*o,v=s*l-r*c,I=h*M-p*f,_=h*m-u*f,C=h*g-d*f,B=p*m-u*M,w=p*g-d*M,X=u*g-d*m,k=b*X-L*w+S*B+E*C-U*_+v*I;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(o*X-c*w+l*B)*z,e[1]=(s*w-n*X-r*B)*z,e[2]=(M*v-m*U+g*E)*z,e[3]=(u*U-p*v-d*E)*z,e[4]=(c*C-a*X-l*_)*z,e[5]=(t*X-s*C+r*_)*z,e[6]=(m*S-f*v-g*L)*z,e[7]=(h*v-u*S+d*L)*z,e[8]=(a*w-o*C+l*I)*z,e[9]=(n*C-t*w-r*I)*z,e[10]=(f*U-M*S+g*b)*z,e[11]=(p*S-h*U-d*b)*z,e[12]=(o*_-a*B-c*I)*z,e[13]=(t*B-n*_+s*I)*z,e[14]=(M*L-f*E-m*b)*z,e[15]=(h*E-p*L+u*b)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,p=o+o,u=r*l,d=r*h,f=r*p,M=a*h,m=a*p,g=o*p,b=c*l,L=c*h,S=c*p,E=n.x,U=n.y,v=n.z;return s[0]=(1-(M+g))*E,s[1]=(d+S)*E,s[2]=(f-L)*E,s[3]=0,s[4]=(d-S)*U,s[5]=(1-(u+g))*U,s[6]=(m+b)*U,s[7]=0,s[8]=(f+L)*v,s[9]=(m-b)*v,s[10]=(1-(u+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let l=1/a,h=1/o,p=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ii,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,M;if(c)f=r/(a-r),M=a*r/(a-r);else if(o===ii)f=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===nr)f=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),f,M;if(c)f=1/(a-r),M=a/(a-r);else if(o===ii)f=-2/(a-r),M=-(a+r)/(a-r);else if(o===nr)f=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qo.prototype.isMatrix4=!0;var Et=Qo,Fs=new G,li=new Et,Od=new G(0,0,0),Bd=new G(1,1,1),$i=new G,Wa=new G,qn=new G,Hh=new Et,Gh=new dn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zd=0,Vh=new G,Os=new dn,Pi=new Et,Xa=new G,Cr=new G,kd=new G,Hd=new dn,Wh=new G(1,0,0),Xh=new G(0,1,0),qh=new G(0,0,1),Yh={type:"added"},Gd={type:"removed"},Bs={type:"childadded",child:null},hc={type:"childremoved",child:null},pn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Sn,n=new dn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Cr,Xa,this.up):Pi.lookAt(Xa,Cr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Pi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new G(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),g=this._getHandJoint(l,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Dd(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uc(a,r,e+1/3),this.g=uc(a,r,e),this.b=uc(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return St.workingToColorSpace(In.copy(this),e),Math.round(Tt(In.r*255,0,255))*65536+Math.round(Tt(In.g*255,0,255))*256+Math.round(Tt(In.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=fn){St.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(qa);let n=rc(Zi.h,qa.h,t),s=rc(Zi.s,qa.s,t),r=rc(Zi.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new et;et.NAMES=nf;var $r=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new G,Ii=new G,fc=new G,Li=new G,zs=new G,ks=new G,$h=new G,dc=new G,pc=new G,mc=new G,gc=new Kt,xc=new Kt,_c=new Kt,Ui=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Ii.subVectors(n,t),fc.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Ii),c=ci.dot(fc),l=Ii.dot(Ii),h=Ii.dot(fc),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-o*h)*u,f=(a*h-o*c)*u;return r.set(1-d-f,f,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Ii.subVectors(e,t),ci.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ci.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),dc.subVectors(e,n);let c=zs.dot(dc),l=ks.dot(dc);if(c<=0&&l<=0)return t.copy(n);pc.subVectors(e,s);let h=zs.dot(pc),p=ks.dot(pc);if(h>=0&&p<=h)return t.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(zs,a);mc.subVectors(e,r);let d=zs.dot(mc),f=ks.dot(mc);if(f>=0&&d<=f)return t.copy(r);let M=d*l-c*f;if(M<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(ks,o);let m=h*f-d*p;if(m<=0&&p-h>=0&&d-f>=0)return $h.subVectors(r,s),o=(p-h)/(p-h+(d-f)),t.copy(s).addScaledVector($h,o);let g=1/(m+M+u);return a=M*g,o=u*g,t.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),$a.subVectors(this.max,Pr),Hs.subVectors(e.a,Pr),Gs.subVectors(e.b,Pr),Vs.subVectors(e.c,Pr),Ki.subVectors(Gs,Hs),Ji.subVectors(Vs,Gs),ps.subVectors(Hs,Vs);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-ps.y,ps.x,0];return!vc(t,Hs,Gs,Vs,$a)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Hs,Gs,Vs,$a))?!1:(Za.crossVectors(Ki,Ji),t=[Za.x,Za.y,Za.z],vc(t,Hs,Gs,Vs,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new G,new G,new G,new G,new G,new G,new G,new G],hi=new G,Ya=new Ti,Hs=new G,Gs=new G,Vs=new G,Ki=new G,Ji=new G,ps=new G,Pr=new G,$a=new G,Za=new G,ms=new G;function vc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cn=new G,Ka=new _e,Wd=0,nn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var Zr=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Kr=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xd=new Ti,Ir=new G,yc=new G,ji=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(yc)),this.expandByPoint(Ir.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qd=0,ni=new Et,Mc=new pn,Ws=new G,Yn=new Ti,Lr=new Ti,Mn=new G,an=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Kr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(Yn.min,Lr.min),Yn.expandByPoint(Mn),Mn.addVectors(Yn.max,Lr.max),Yn.expandByPoint(Mn)):(Yn.expandByPoint(Lr.min),Yn.expandByPoint(Lr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Mn.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(e,l),Mn.add(Ws)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new G,c[_]=new G;let h=new G,p=new G,u=new G,d=new _e,f=new _e,M=new _e,m=new G,g=new G;function b(_,C,B){l[_]=l[C]=l[B]=1,h.fromBufferAttribute(n,_),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,_),f.fromBufferAttribute(r,C),M.fromBufferAttribute(r,B),p.sub(h),u.sub(h),f.sub(d),M.sub(d);let w=1/(f.x*M.y-M.x*f.y);isFinite(w)&&(m.copy(p).multiplyScalar(M.y).addScaledVector(u,-f.y).multiplyScalar(w),g.copy(u).multiplyScalar(f.x).addScaledVector(p,-M.x).multiplyScalar(w),o[_].add(m),o[C].add(m),o[B].add(m),c[_].add(g),c[C].add(g),c[B].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let _=0,C=L.length;_<C;++_){let B=L[_],w=B.start,X=B.count;for(let k=w,z=w+X;k<z;k+=3)b(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new G,E=new G,U=new G,v=new G;function I(_){U.fromBufferAttribute(s,_),v.copy(U);let C=o[_];S.copy(C),S.sub(U.multiplyScalar(U.dot(C))).normalize(),E.crossVectors(v,C);let w=E.dot(c[_])<0?-1:1;a.setXYZW(_,S.x,S.y,S.z,w)}for(let _=0,C=n.count;_<C;++_)l[_]&&I(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,p=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),d=0,f=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?d=c[M]*o.data.stride+o.offset:d=c[M]*h;for(let g=0;g<h;g++)u[f++]=l[d++]}return new nn(u,h,p)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new G,ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.data.array)}},bc=new G,Yd=new G,$d=new ut,ui=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$d.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zd=0,Bi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=gr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xs,Dr=new G,qs=new G,Ys=new G,$s=new _e,Nr=new _e,sf=new Et,Ja=new G,Ur=new G,Qa=new G,Kh=new _e,Sc=new _e,Jh=new _e,es=class extends pn{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jr(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new ar(n,3,0,!1)),Xs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),sf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ja(Ja.set(-.5,-.5,0),Ys,a,qs,s,r),ja(Ur.set(.5,-.5,0),Ys,a,qs,s,r),ja(Qa.set(.5,.5,0),Ys,a,qs,s,r),Kh.set(0,0),Sc.set(1,0),Jh.set(1,1);let o=e.ray.intersectTriangle(Ja,Ur,Qa,!1,Dr);if(o===null&&(ja(Ur.set(-.5,.5,0),Ys,a,qs,s,r),Sc.set(0,1),o=e.ray.intersectTriangle(Ja,Qa,Ur,!1,Dr),o===null))return;let c=e.ray.origin.distanceTo(Dr);c<e.near||c>e.far||t.push({distance:c,point:Dr.clone(),uv:Ui.getInterpolation(Dr,Ja,Ur,Qa,Kh,Sc,Jh,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ja(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*$s.x-s*$s.y,Nr.y=s*$s.x+r*$s.y):Nr.copy($s),i.copy(e),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(sf)}var Ni=new G,Tc=new G,eo=new G,to=new G,Lo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),c=-to.dot(eo),l=to.lengthSq(),h=Math.abs(1-a*a),p,u,d,f;if(h>0)if(p=a*c-o,u=a*o-c,f=r*h,p>=0)if(u>=-f)if(u<=f){let M=1/h;p*=M,u*=M,d=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u<=-f?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=f?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Tc).addScaledVector(eo,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,f=t.x-a.x,M=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,L=n.z-a.z,S=Math.abs(c),E=Math.abs(l),U=Math.abs(h),v,I,_,C,B,w,X,k,z,H,W,J;if(S>=E&&S>=U?(_=c,w=p,z=f,J=g,c>=0?(v=l,I=h,C=u,B=d,X=M,k=m,H=b,W=L):(v=h,I=l,C=d,B=u,X=m,k=M,H=L,W=b)):E>=U?(_=l,w=u,z=M,J=b,l>=0?(v=h,I=c,C=d,B=p,X=m,k=f,H=L,W=g):(v=c,I=h,C=p,B=d,X=f,k=m,H=g,W=L)):(_=h,w=d,z=m,J=L,h>=0?(v=c,I=l,C=p,B=u,X=f,k=M,H=g,W=b):(v=l,I=c,C=u,B=p,X=M,k=f,H=b,W=g)),_===0)return null;let V=v/_,j=I/_,ae=1/_,ye=C-V*w,we=B-j*w,re=X-V*z,ve=k-j*z,De=H-V*J,$e=W-j*J,Ce=De*ve-$e*re,Ve=ye*$e-we*De,Oe=re*we-ve*ye;if(s){if(Ce<0||Ve<0||Oe<0)return null}else if((Ce<0||Ve<0||Oe<0)&&(Ce>0||Ve>0||Oe>0))return null;let He=Ce+Ve+Oe;if(He===0)return null;let nt=ae*(Ce*w+Ve*z+Oe*J);return(He>0?nt<0:nt>0)?null:this.at(nt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qh=new Et,gs=new Lo,no=new ji,jh=new G,io=new G,so=new G,ro=new G,Ec=new G,ao=new G,eu=new G,oo=new G,at=class extends pn{constructor(e=new an,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],p=r[c];h!==0&&(Ec.fromBufferAttribute(p,e),a?ao.addScaledVector(Ec,h):ao.addScaledVector(Ec.sub(t),h))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(no.containsPoint(gs.origin)===!1&&(gs.intersectSphere(no,jh)===null||gs.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&(Qh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,M=u.length;f<M;f++){let m=u[f],g=a[m.materialIndex],b=Math.max(m.start,d.start),L=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,E=L;S<E;S+=3){let U=o.getX(S),v=o.getX(S+1),I=o.getX(S+2);s=lo(this,g,e,n,l,h,p,U,v,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=f,g=M;m<g;m+=3){let b=o.getX(m),L=o.getX(m+1),S=o.getX(m+2);s=lo(this,a,e,n,l,h,p,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,M=u.length;f<M;f++){let m=u[f],g=a[m.materialIndex],b=Math.max(m.start,d.start),L=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,E=L;S<E;S+=3){let U=S,v=S+1,I=S+2;s=lo(this,g,e,n,l,h,p,U,v,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let m=f,g=M;m<g;m+=3){let b=m,L=m+1,S=m+2;s=lo(this,a,e,n,l,h,p,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kd(i,e,t,n,s,r,a,o){let c;if(e.side===Rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ls,o),c===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:i}}function lo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,io),i.getVertexPosition(c,so),i.getVertexPosition(l,ro);let h=Kd(i,e,t,n,io,so,ro,eu);if(h){let p=new G;Ui.getBarycoord(eu,io,so,ro,p),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,c,l,p,new _e)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,c,l,p,new _e)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,c,l,p,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};Ui.getNormal(io,so,ro,u.normal),h.face=u,h.barycoord=p}return h}var Qr=class extends Bn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=bn,h=bn,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Et,tu=new Et,co=[],nu=new Ti,Jd=new Et,Fr=new at,Or=new ji,ki=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),nu.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Or.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),tu.multiplyMatrices(n,Zs),Fr.matrixWorld=tu,Fr.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let c=co[a];c.instanceId=r,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,rl,ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new ji,Qd=new _e(.5,.5),ho=new G,ns=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],d=r[7],f=r[8],M=r[9],m=r[10],g=r[11],b=r[12],L=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,g-f,E-b).normalize(),s[1].setComponents(l+a,d+h,g+f,E+b).normalize(),s[2].setComponents(l+o,d+p,g+M,E+L).normalize(),s[3].setComponents(l-o,d-p,g-M,E-L).normalize(),n)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(l-c,d-u,g-m,E-S).normalize();else if(s[4].setComponents(l-c,d-u,g-m,E-S).normalize(),t===ii)s[5].setComponents(l+c,d+u,g+m,E+S).normalize();else if(t===nr)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Qd.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ho.x=s.normal.x>0?e.max.x:e.min.x,ho.y=s.normal.y>0?e.max.y:e.min.y,ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new Et,Do=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var jr=class extends Bn{constructor(e=[],t=Cs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Bn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Bn{constructor(e,t,n=mi,s,r,a,o=bn,c=bn,l,h=Oi,p=1){if(h!==Oi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Hi{constructor(e,t=mi,n=Cs,s,r,a=bn,o=bn,c,l=Oi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function f(M,m,g,b,L,S,E,U,v,I,_){let C=S/v,B=E/I,w=S/2,X=E/2,k=U/2,z=v+1,H=I+1,W=0,J=0,V=new G;for(let j=0;j<H;j++){let ae=j*B-X;for(let ye=0;ye<z;ye++){let we=ye*C-w;V[M]=we*b,V[m]=ae*L,V[g]=k,l.push(V.x,V.y,V.z),V[M]=0,V[m]=0,V[g]=U>0?1:-1,h.push(V.x,V.y,V.z),p.push(ye/v),p.push(1-j/I),W+=1}}for(let j=0;j<I;j++)for(let ae=0;ae<v;ae++){let ye=u+ae+z*j,we=u+ae+z*(j+1),re=u+(ae+1)+z*(j+1),ve=u+(ae+1)+z*j;c.push(ye,we,ve),c.push(we,re,ve),J+=6}o.addGroup(d,J,_),d+=J,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},is=class i extends an{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,f=n*2+r,M=s+1,m=new G,g=new G;for(let b=0;b<=f;b++){let L=0,S=0,E=0,U=0;if(b<=n){let _=b/n,C=_*Math.PI/2;S=-h-e*Math.cos(C),E=e*Math.sin(C),U=-e*Math.cos(C),L=_*p}else if(b<=n+r){let _=(b-n)/r;S=-h+_*t,E=e,U=0,L=p+_*u}else{let _=(b-n-r)/n,C=_*Math.PI/2;S=h+e*Math.sin(C),E=e*Math.cos(C),U=e*Math.sin(C),L=p+u+_*p}let v=Math.max(0,Math.min(1,L/d)),I=0;b===0?I=.5/s:b===f&&(I=-.5/s);for(let _=0;_<=s;_++){let C=_/s,B=C*Math.PI*2,w=Math.sin(B),X=Math.cos(B);g.x=-E*X,g.y=S,g.z=E*w,o.push(g.x,g.y,g.z),m.set(-E*X,U,E*w),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+I,v)}if(b>0){let _=(b-1)*M;for(let C=0;C<s;C++){let B=_+C,w=_+C+1,X=b*M+C,k=b*M+C+1;a.push(B,w,X),a.push(w,k,X)}}}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},na=class i extends an{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new _e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=n+p/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fi=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],f=0,M=[],m=n/2,g=0;b(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function b(){let S=new G,E=new G,U=0,v=(t-e)/n;for(let I=0;I<=r;I++){let _=[],C=I/r,B=C*(t-e)+e;for(let w=0;w<=s;w++){let X=w/s,k=X*c+o,z=Math.sin(k),H=Math.cos(k);E.x=B*z,E.y=-C*n+m,E.z=B*H,p.push(E.x,E.y,E.z),S.set(z,v,H).normalize(),u.push(S.x,S.y,S.z),d.push(X,1-C),_.push(f++)}M.push(_)}for(let I=0;I<s;I++)for(let _=0;_<r;_++){let C=M[_][I],B=M[_+1][I],w=M[_+1][I+1],X=M[_][I+1];(e>0||_!==0)&&(h.push(C,B,X),U+=3),(t>0||_!==r-1)&&(h.push(B,w,X),U+=3)}l.addGroup(g,U,0),g+=U}function L(S){let E=f,U=new _e,v=new G,I=0,_=S===!0?e:t,C=S===!0?1:-1;for(let w=1;w<=s;w++)p.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),f++;let B=f;for(let w=0;w<=s;w++){let k=w/s*c+o,z=Math.cos(k),H=Math.sin(k);v.x=_*H,v.y=m*C,v.z=_*z,p.push(v.x,v.y,v.z),u.push(0,C,0),U.x=z*.5+.5,U.y=H*.5*C+.5,d.push(U.x,U.y),f++}for(let w=0;w<s;w++){let X=E+w,k=B+w;S===!0?h.push(k,k+1,X):h.push(k+1,k,X),I+=3}l.addGroup(g,I,S===!0?1:2),g+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends fi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new _e:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new Et;for(let d=0;d<=e;d++){let f=d/e;s[d]=this.getTangentAt(f,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,f))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],d*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends or{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,p){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+p)+(c-o)/p;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var su=new G,ru=new G,wc=new oh,Ac=new oh,Rc=new oh,Uo=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),l=ru);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),f<1e-4&&(f=M),m<1e-4&&(m=M),wc.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,f,M,m),Ac.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,f,M,m),Rc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,f,M,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),Ac.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Rc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(wc.calc(c),Ac.calc(c),Rc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function jd(i,e){let t=1-i;return t*t*e}function ep(i,e){return 2*(1-i)*i*e}function tp(i,e){return i*i*e}function zr(i,e,t,n){return jd(i,e)+ep(i,t)+tp(i,n)}function np(i,e){let t=1-i;return t*t*t*e}function ip(i,e){let t=1-i;return 3*t*t*i*e}function sp(i,e){return 3*(1-i)*i*i*e}function rp(i,e){return i*i*i*e}function kr(i,e,t,n,s){return np(i,e)+ip(i,t)+sp(i,n)+rp(i,s)}var ia=class extends $n{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends $n{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y),kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends $n{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends $n{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends $n{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends $n{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(au(o,c.x,l.x,h.x,p.x),au(o,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Uo,CubicBezierCurve:ia,CubicBezierCurve3:Fo,EllipseCurve:or,LineCurve:sa,LineCurve3:Oo,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Bo,SplineCurve:aa}),zo=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oa=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ra(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ia(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new or(e,t,n,s,r,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends oa{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oa().fromJSON(s))}return this}};function ap(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=up(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,p=c;for(let u=t;u<s;u+=t){let d=i[u],f=i[u+1];d<o&&(o=d),f<c&&(c=f),d>h&&(h=d),f>p&&(p=f)}l=Math.max(h-o,p-c),l=l!==0?32767/l:0}return la(r,a,t,o,c,l,0),a}function rf(i,e,t,n,s){let r;if(s===bp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ou(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ou(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(ha(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,s,r,a){if(!i)return;!a&&r&&gp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?lp(i,n,s,r):op(i)){e.push(c.i,i.i,l.i),ha(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=cp(bs(i),e),la(i,e,t,n,s,r,2)):a===2&&hp(i,e,t,n,s,r):la(bs(i),e,t,n,s,r,1);break}}}function op(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),p=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=p&&f.y<=d&&Br(s,o,r,c,a,l,f.x,f.y)&&Qt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function lp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,p=r.y,u=a.y,d=Math.min(o,c,l),f=Math.min(h,p,u),M=Math.max(o,c,l),m=Math.max(h,p,u),g=Uc(d,f,e,t,n),b=Uc(M,m,e,t,n),L=i.prevZ,S=i.nextZ;for(;L&&L.z>=g&&S&&S.z<=b;){if(L.x>=d&&L.x<=M&&L.y>=f&&L.y<=m&&L!==s&&L!==a&&Br(o,h,c,p,l,u,L.x,L.y)&&Qt(L.prev,L,L.next)>=0||(L=L.prevZ,S.x>=d&&S.x<=M&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&Br(o,h,c,p,l,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;L&&L.z>=g;){if(L.x>=d&&L.x<=M&&L.y>=f&&L.y<=m&&L!==s&&L!==a&&Br(o,h,c,p,l,u,L.x,L.y)&&Qt(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=M&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&Br(o,h,c,p,l,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function cp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&of(n,t,t.next,s)&&ca(n,s)&&ca(s,n)&&(e.push(n.i,t.i,s.i),ha(t),ha(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function hp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vp(a,o)){let c=lf(a,o);a=bs(a,a.next),c=bs(c,c.next),la(a,e,t,n,s,r,0),la(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function up(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=rf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_p(l))}s.sort(fp);for(let r=0;r<s.length;r++)t=dp(s[r],t);return t}function fp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dp(i,e){let t=pp(i,e);if(!t)return e;let n=lf(t,i);return bs(n,n.next),bs(t,t.next)}function pp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&af(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);ca(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&mp(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function mp(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function gp(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xp(s)}function xp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _p(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function af(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Br(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&af(i,e,t,n,s,r,a,o)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yp(i,e)&&(ca(i,e)&&ca(e,i)&&Mp(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||lr(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function of(i,e,t,n){let s=fo(Qt(i,e,t)),r=fo(Qt(i,e,n)),a=fo(Qt(t,n,i)),o=fo(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&of(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lf(i,e){let t=Fc(i.i,i.x,i.y),n=Fc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ou(i,e,t,n){let s=Fc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Oc=class{static triangulate(e,t,n=2){return ap(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lu(e),cu(n,e);let a=e.length;t.forEach(lu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,cu(n,t[c]);let o=Oc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ss=class i extends an{constructor(e=new di([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Sp,L,S=!1,E,U,v,I;if(g){L=g.getSpacedPoints(h),S=!0,u=!1;let pe=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,pe),U=new G,v=new G,I=new G}u||(m=0,d=0,f=0,M=0);let _=o.extractPoints(l),C=_.shape,B=_.holes;if(!bi.isClockWise(C)){C=C.reverse();for(let pe=0,Ie=B.length;pe<Ie;pe++){let Ae=B[pe];bi.isClockWise(Ae)&&(B[pe]=Ae.reverse())}}function X(pe){let Ae=10000000000000001e-36,Ue=pe[0];for(let Fe=1;Fe<=pe.length;Fe++){let Je=Fe%pe.length,Be=pe[Je],ft=Be.x-Ue.x,gt=Be.y-Ue.y,_t=ft*ft+gt*gt,Z=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ue.x),Math.abs(Ue.y)),Vt=Ae*Z*Z;if(_t<=Vt){pe.splice(Je,1),Fe--;continue}Ue=Be}}X(C),B.forEach(X);let k=B.length,z=C;for(let pe=0;pe<k;pe++){let Ie=B[pe];C=C.concat(Ie)}function H(pe,Ie,Ae){return Ie||rt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Ie,Ae)}let W=C.length;function J(pe,Ie,Ae){let Ue,Fe,Je,Be=pe.x-Ie.x,ft=pe.y-Ie.y,gt=Ae.x-pe.x,_t=Ae.y-pe.y,Z=Be*Be+ft*ft,Vt=Be*_t-ft*gt;if(Math.abs(Vt)>Number.EPSILON){let pt=Math.sqrt(Z),vt=Math.sqrt(gt*gt+_t*_t),Pe=Ie.x-ft/pt,Ft=Ie.y+Be/pt,Ze=Ae.x-_t/vt,Qe=Ae.y+gt/vt,O=((Ze-Pe)*_t-(Qe-Ft)*gt)/(Be*_t-ft*gt);Ue=Pe+Be*O-pe.x,Fe=Ft+ft*O-pe.y;let T=Ue*Ue+Fe*Fe;if(T<=2)return new _e(Ue,Fe);Je=Math.sqrt(T/2)}else{let pt=!1;Be>Number.EPSILON?gt>Number.EPSILON&&(pt=!0):Be<-Number.EPSILON?gt<-Number.EPSILON&&(pt=!0):Math.sign(ft)===Math.sign(_t)&&(pt=!0),pt?(Ue=-ft,Fe=Be,Je=Math.sqrt(Z)):(Ue=Be,Fe=ft,Je=Math.sqrt(Z/2))}return new _e(Ue/Je,Fe/Je)}let V=[];for(let pe=0,Ie=z.length,Ae=Ie-1,Ue=pe+1;pe<Ie;pe++,Ae++,Ue++)Ae===Ie&&(Ae=0),Ue===Ie&&(Ue=0),V[pe]=J(z[pe],z[Ae],z[Ue]);let j=[],ae,ye=V.concat();for(let pe=0,Ie=k;pe<Ie;pe++){let Ae=B[pe];ae=[];for(let Ue=0,Fe=Ae.length,Je=Fe-1,Be=Ue+1;Ue<Fe;Ue++,Je++,Be++)Je===Fe&&(Je=0),Be===Fe&&(Be=0),ae[Ue]=J(Ae[Ue],Ae[Je],Ae[Be]);j.push(ae),ye=ye.concat(ae)}let we;if(m===0)we=bi.triangulateShape(z,B);else{let pe=[],Ie=[];for(let Ae=0;Ae<m;Ae++){let Ue=Ae/m,Fe=d*Math.cos(Ue*Math.PI/2),Je=f*Math.sin(Ue*Math.PI/2)+M;for(let Be=0,ft=z.length;Be<ft;Be++){let gt=H(z[Be],V[Be],Je);Ve(gt.x,gt.y,-Fe),Ue===0&&pe.push(gt)}for(let Be=0,ft=k;Be<ft;Be++){let gt=B[Be];ae=j[Be];let _t=[];for(let Z=0,Vt=gt.length;Z<Vt;Z++){let pt=H(gt[Z],ae[Z],Je);Ve(pt.x,pt.y,-Fe),Ue===0&&_t.push(pt)}Ue===0&&Ie.push(_t)}}we=bi.triangulateShape(pe,Ie)}let re=we.length,ve=f+M;for(let pe=0;pe<W;pe++){let Ie=u?H(C[pe],ye[pe],ve):C[pe];S?(v.copy(E.normals[0]).multiplyScalar(Ie.x),U.copy(E.binormals[0]).multiplyScalar(Ie.y),I.copy(L[0]).add(v).add(U),Ve(I.x,I.y,I.z)):Ve(Ie.x,Ie.y,0)}for(let pe=1;pe<=h;pe++)for(let Ie=0;Ie<W;Ie++){let Ae=u?H(C[Ie],ye[Ie],ve):C[Ie];S?(v.copy(E.normals[pe]).multiplyScalar(Ae.x),U.copy(E.binormals[pe]).multiplyScalar(Ae.y),I.copy(L[pe]).add(v).add(U),Ve(I.x,I.y,I.z)):Ve(Ae.x,Ae.y,p/h*pe)}for(let pe=m-1;pe>=0;pe--){let Ie=pe/m,Ae=d*Math.cos(Ie*Math.PI/2),Ue=f*Math.sin(Ie*Math.PI/2)+M;for(let Fe=0,Je=z.length;Fe<Je;Fe++){let Be=H(z[Fe],V[Fe],Ue);Ve(Be.x,Be.y,p+Ae)}for(let Fe=0,Je=B.length;Fe<Je;Fe++){let Be=B[Fe];ae=j[Fe];for(let ft=0,gt=Be.length;ft<gt;ft++){let _t=H(Be[ft],ae[ft],Ue);S?Ve(_t.x,_t.y+L[h-1].y,L[h-1].x+Ae):Ve(_t.x,_t.y,p+Ae)}}}De(),$e();function De(){let pe=s.length/3;if(u){let Ie=0,Ae=W*Ie;for(let Ue=0;Ue<re;Ue++){let Fe=we[Ue];Oe(Fe[2]+Ae,Fe[1]+Ae,Fe[0]+Ae)}Ie=h+m*2,Ae=W*Ie;for(let Ue=0;Ue<re;Ue++){let Fe=we[Ue];Oe(Fe[0]+Ae,Fe[1]+Ae,Fe[2]+Ae)}}else{for(let Ie=0;Ie<re;Ie++){let Ae=we[Ie];Oe(Ae[2],Ae[1],Ae[0])}for(let Ie=0;Ie<re;Ie++){let Ae=we[Ie];Oe(Ae[0]+W*h,Ae[1]+W*h,Ae[2]+W*h)}}n.addGroup(pe,s.length/3-pe,0)}function $e(){let pe=s.length/3,Ie=0;Ce(z,Ie),Ie+=z.length;for(let Ae=0,Ue=B.length;Ae<Ue;Ae++){let Fe=B[Ae];Ce(Fe,Ie),Ie+=Fe.length}n.addGroup(pe,s.length/3-pe,1)}function Ce(pe,Ie){let Ae=pe.length;for(;--Ae>=0;){let Ue=Ae,Fe=Ae-1;Fe<0&&(Fe=pe.length-1);for(let Je=0,Be=h+m*2;Je<Be;Je++){let ft=W*Je,gt=W*(Je+1),_t=Ie+Ue+ft,Z=Ie+Fe+ft,Vt=Ie+Fe+gt,pt=Ie+Ue+gt;He(_t,Z,Vt,pt)}}}function Ve(pe,Ie,Ae){c.push(pe),c.push(Ie),c.push(Ae)}function Oe(pe,Ie,Ae){nt(pe),nt(Ie),nt(Ae);let Ue=s.length/3,Fe=b.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);tt(Fe[0]),tt(Fe[1]),tt(Fe[2])}function He(pe,Ie,Ae,Ue){nt(pe),nt(Ie),nt(Ue),nt(Ie),nt(Ae),nt(Ue);let Fe=s.length/3,Je=b.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);tt(Je[0]),tt(Je[1]),tt(Je[3]),tt(Je[1]),tt(Je[2]),tt(Je[3])}function nt(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function tt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nc[s.type]().fromJSON(s)),new i(n,e.options)}},Sp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new _e(r,a),new _e(o,c),new _e(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[s*3],d=e[s*3+1],f=e[s*3+2],M=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new _e(a,1-c),new _e(l,1-p),new _e(u,1-f),new _e(M,1-g)]:[new _e(o,1-c),new _e(h,1-p),new _e(d,1-f),new _e(m,1-g)]}};function Tp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sn=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=e/o,u=t/c,d=[],f=[],M=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let L=0;L<l;L++){let S=L*p-r;f.push(S,-b,0),M.push(0,0,1),m.push(L/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let L=b+l*g,S=b+l*(g+1),E=b+1+l*(g+1),U=b+1+l*g;d.push(L,S,U),d.push(S,E,U)}this.setIndex(d),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ua=class i extends an{constructor(e=new di([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function l(h){let p=s.length/3,u=h.extractPoints(t),d=u.shape,f=u.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let b=f[m];bi.isClockWise(b)===!0&&(f[m]=b.reverse())}let M=bi.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let b=f[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=M.length;m<g;m++){let b=M[m],L=b[0]+p,S=b[1]+p,E=b[2]+p;n.push(L,S,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ep(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Ep(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ln=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new G,u=new G,d=[],f=[],M=[],m=[];for(let g=0;g<=n;g++){let b=[],L=g/n,S=a+L*o,E=e*Math.cos(S),U=Math.sqrt(e*e-E*E),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let _=I/t,C=s+_*r;p.x=-U*Math.cos(C),p.y=E,p.z=U*Math.sin(C),f.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),m.push(_+v,1-L),b.push(l++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let L=h[g][b+1],S=h[g][b],E=h[g+1][b],U=h[g+1][b+1];(g!==0||a>0)&&d.push(L,S,U),(g!==n-1||c<Math.PI)&&d.push(S,E,U)}this.setIndex(d),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(M,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hu(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var xi={clone:Is,merge:Dn},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cr=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ss=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hr=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-n;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,c=2*n-t;break;case Dc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(s-t),M=f*f,m=M*f,g=-u*m+2*u*M-u*f,b=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*f+1,L=(-1-d)*m+(1.5+d)*M+.5*f,S=d*m-d*M;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+b*a[l+E]+L*a[c+E]+S*a[p+E];return r}},Go=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*h;return r}},Vo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(n-t)/(s-t),M=1-f;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*f;return r}let u=o*2,d=e-1;for(let f=0;f!==o;++f){let M=a[l+f],m=a[c+f],g=d*u+f*2,b=p[g],L=p[g+1],S=e*u+f*2,E=h[S],U=h[S+1],v=Pp(n,t,b,E,s);r[f]=cf(v,M,L,U,m)}return r}};function cf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=cf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Cp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),po(e.settings)&&(n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;po(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;po(this.settings)&&(fu(this.settings.inTangents,e),fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ld(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*n,u=p-n,d=p+n;for(let f=0;f!==n;++f){let M=t[p+f];if(M!==t[u+f]||M!==t[d+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ao;var as=class extends Zn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Hr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fa=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Zn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Hr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="vector";var Zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],f=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Zo,Ko=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new Et,du=new G,pu=new G,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new G,go=new dn,Mi=new G,pa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mo,go,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new G,mu=new _e,gu=new _e,An=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bc=class extends da{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends da{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,Qs=1,pr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Js,Qs,e,t);s.layers=this.layers,this.add(s);let r=new An(Js,Qs,e,t);r.layers=this.layers,this.add(r);let a=new An(Js,Qs,e,t);a.layers=this.layers,this.add(a);let o=new An(Js,Qs,e,t);o.layers=this.layers,this.add(o);let c=new An(Js,Qs,e,t);c.layers=this.layers,this.add(c);let l=new An(Js,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Jo=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ip.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ip(){this._document.hidden===!1&&this.reset()}var ch="\\[\\]\\.:\\/",Lp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",Dp="[^"+ch.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",hh),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Bp=new RegExp("^"+Np+Up+Fp+Op+"$"),zp=["material","materials","bones","map"],kc=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=kc;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var gh=class gh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gh.prototype.isMatrix2=!0;var Hc=gh;function uh(i,e,t,n){let s=kp(n);switch(t){case jc:return i*e;case rl:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case cs:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case Aa:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(i){switch(i){case Gn:case Zc:return{byteLength:1,components:1};case _r:case Kc:case mn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case mi:case nl:case ri:return{byteLength:4,components:1};case Jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,f)=>d.start-f.start);let u=0;for(let d=1;d<p.length;d++){let f=p[u],M=p[d];M.start<=f.start+f.count+1?f.count=Math.max(f.count,M.start+M.count-f.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,f=p.length;d<f;d++){let M=p[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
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
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform float backgroundBlurriness;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,vg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Kp,alphatest_fragment:Jp,alphatest_pars_fragment:Qp,aomap_fragment:jp,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:f0,color_pars_fragment:d0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:v0,emissivemap_fragment:y0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:w0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:z0,lights_toon_pars_fragment:k0,lights_phong_fragment:H0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:Q0,map_fragment:j0,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:am,morphnormal_vertex:om,morphtarget_pars_vertex:lm,morphtarget_vertex:cm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:fm,normal_pars_vertex:dm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:vm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:bm,project_vertex:Sm,dithering_fragment:Tm,dithering_pars_fragment:Em,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Im,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Nm,skinnormal_vertex:Um,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:zm,transmission_fragment:km,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:$m,backgroundCube_frag:Zm,cube_vert:Km,cube_frag:Jm,depth_vert:Qm,depth_frag:jm,distance_vert:eg,distance_frag:tg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:xg,meshtoon_vert:_g,meshtoon_frag:vg,points_vert:yg,points_frag:Mg,shadow_vert:bg,shadow_frag:Sg,sprite_vert:Tg,sprite_frag:Eg},ke={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ai={basic:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Dn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Dn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new et(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Dn([ke.points,ke.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Dn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Dn([ke.common,ke.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Dn([ke.sprite,ke.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Dn([ke.common,ke.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Dn([ke.lights,ke.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Ai.physical={uniforms:Dn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Hl={r:0,b:0,g:0},wg=new Et,Df=new ut;Df.set(-1,0,0,0,1,0,0,0,1);function Ag(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,p=0,u=null;function d(b){let L=b.isScene===!0?b.background:null;if(L&&L.isTexture){let S=b.backgroundBlurriness>0;L=e.get(L,S)}return L}function f(b){let L=!1,S=d(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),L=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,L){let S=d(L);S&&S.isCubeTexture?(l===void 0&&(l=new at(new jt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Is(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,U,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(L.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Df),l.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,(h!==S||p!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,p=S.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new at(new sn(2,2),new hn({name:"BackgroundMaterial",uniforms:Is(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||p!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,p=S.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,L){b.getRGB(Hl,lh(i)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,L,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,L=1){a.set(b),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:f,addToRenderList:M,dispose:g}}function Rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,w,X,k,z){let H=!1,W=p(B,k,X,w);r!==W&&(r=W,l(r.object)),H=d(B,k,X,z),H&&f(B,k,X,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(B,w,X,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,w,X,k){let z=k.wireframe===!0,H=n[w.id];H===void 0&&(H={},n[w.id]=H);let W=B.isInstancedMesh===!0?B.id:0,J=H[W];J===void 0&&(J={},H[W]=J);let V=J[X.id];V===void 0&&(V={},J[X.id]=V);let j=V[z];return j===void 0&&(j=u(c()),V[z]=j),j}function u(B){let w=[],X=[],k=[];for(let z=0;z<t;z++)w[z]=0,X[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:X,attributeDivisors:k,object:B,attributes:{},index:null}}function d(B,w,X,k){let z=r.attributes,H=w.attributes,W=0,J=X.getAttributes();for(let V in J)if(J[V].location>=0){let ae=z[V],ye=H[V];if(ye===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor)),ae===void 0||ae.attribute!==ye||ye&&ae.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function f(B,w,X,k){let z={},H=w.attributes,W=0,J=X.getAttributes();for(let V in J)if(J[V].location>=0){let ae=H[V];ae===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor));let ye={};ye.attribute=ae,ae&&ae.data&&(ye.data=ae.data),z[V]=ye,W++}r.attributes=z,r.attributesNum=W,r.index=k}function M(){let B=r.newAttributes;for(let w=0,X=B.length;w<X;w++)B[w]=0}function m(B){g(B,0)}function g(B,w){let X=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;X[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),z[B]!==w&&(i.vertexAttribDivisor(B,w),z[B]=w)}function b(){let B=r.newAttributes,w=r.enabledAttributes;for(let X=0,k=w.length;X<k;X++)w[X]!==B[X]&&(i.disableVertexAttribArray(X),w[X]=0)}function L(B,w,X,k,z,H,W){W===!0?i.vertexAttribIPointer(B,w,X,z,H):i.vertexAttribPointer(B,w,X,k,z,H)}function S(B,w,X,k){M();let z=k.attributes,H=X.getAttributes(),W=w.defaultAttributeValues;for(let J in H){let V=H[J];if(V.location>=0){let j=z[J];if(j===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let ae=j.normalized,ye=j.itemSize,we=e.get(j);if(we===void 0)continue;let re=we.buffer,ve=we.type,De=we.bytesPerElement,$e=ve===i.INT||ve===i.UNSIGNED_INT||j.gpuType===nl;if(j.isInterleavedBufferAttribute){let Ce=j.data,Ve=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Oe=j.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let He=0;He<V.locationSize;He++)g(V.location+He,Ce.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let He=0;He<V.locationSize;He++)m(V.location+He);i.bindBuffer(i.ARRAY_BUFFER,re);for(let He=0;He<V.locationSize;He++)L(V.location+He,ye/V.locationSize,ve,ae,Ve*De,(Oe+ye/V.locationSize*He)*De,$e)}else{if(j.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce,j.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Ce=0;Ce<V.locationSize;Ce++)L(V.location+Ce,ye/V.locationSize,ve,ae,ye*De,ye/V.locationSize*Ce*De,$e)}}else if(W!==void 0){let ae=W[J];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}b()}function E(){_();for(let B in n){let w=n[B];for(let X in w){let k=w[X];for(let z in k){let H=k[z];for(let W in H)h(H[W].object),delete H[W];delete k[z]}}delete n[B]}}function U(B){if(n[B.id]===void 0)return;let w=n[B.id];for(let X in w){let k=w[X];for(let z in k){let H=k[z];for(let W in H)h(H[W].object),delete H[W];delete k[z]}}delete n[B.id]}function v(B){for(let w in n){let X=n[w];for(let k in X){let z=X[k];if(z[B.id]===void 0)continue;let H=z[B.id];for(let W in H)h(H[W].object),delete H[W];delete z[B.id]}}}function I(B){for(let w in n){let X=n[w],k=B.isInstancedMesh===!0?B.id:0,z=X[k];if(z!==void 0){for(let H in z){let W=z[H];for(let J in W)h(W[J].object),delete W[J];delete z[H]}delete X[k],Object.keys(X).length===0&&delete n[w]}}}function _(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:U,releaseStatesOfObject:I,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Cg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==gi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let I=v===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==ri&&!I&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(st("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),U=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:L,maxFragmentUniforms:S,maxSamples:E,samples:U}}function Ig(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ui,o=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let f=p.clippingPlanes,M=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,L=b*4,S=g.clippingState||null;c.value=S,S=h(f,u,L,d);for(let E=0;E!==L;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,d,f){let M=p!==null?p.length:0,m=null;if(M!==0){if(m=c.value,f!==!0||m===null){let g=d+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let L=0,S=d;L!==M;++L,S+=4)a.copy(p[L]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Ia=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Gi});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=On),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uf=256,Lg=3,Dg=20,Nf=256,Uf=16,Ng=3,Ug=new G,Fg=new et,yr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new at(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,f=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Fg));let m=new pr(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=f,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,ju(e))}_fromTexture(e,t){e.mapping===Cs||e.mapping===xr?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-Lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cs||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ff(i,e,t){return new Ia(i,{minFilter:Vi,generateMipmaps:e,type:mn,colorSpace:Gr,depthBuffer:t})}function La(i,e,t){return new hn({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Rn,blending:Gi,depthTest:!1,depthWrite:!1})}function Og(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function Bg(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function zg(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function df(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===jo||d===el)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let M=new Ia(f.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,f=d===jo||d===el,M=d===Cs||d===xr;if(f||M){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new yr(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return f&&b&&b.height>0||M&&b&&c(b)?(n===null&&(n=new yr(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===jo?u.mapping=Cs:d===el&&(u.mapping=xr),u}function c(u){let d=0,f=6;for(let M=0;M<f;M++)u[M]!==void 0&&d++;return d===f}function l(u){let d=u.target;d.removeEventListener("dispose",l);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){c(f.target)}function c(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let M=r.get(f);M&&(e.remove(M),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(f,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(f){let M=f.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function p(f){let M=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let b=M!==null?M.array.length:m.array.length/3-1,L=m.count>=65535?Kr:Zr,S=new L(Math.ceil(b/3)*6,1),E=S.array;if(M!==null){let v=M.array;g=M.version;for(let I=0,_=0;I<b;I+=3){let C=v[I+0],B=v[I+1],w=v[I+2];E[_++]=C,E[_++]=B,E[_++]=B,E[_++]=w,E[_++]=w,E[_++]=C}}else{g=m.version;for(let v=0,I=0;v<b;v+=3){let _=v+0,C=v+1,B=v+2;E[I++]=_,E[I++]=C,E[I++]=C,E[I++]=B,E[I++]=B,E[I++]=_}}S.version=g;let U=r.get(f);U&&e.remove(U),r.set(f,S)}function u(f){let M=r.get(f);if(M){let m=f.index;m!==null&&M.version<m.version&&p(f)}else p(f);return r.get(f)}function d(){for(let f in s){let M=s[f].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Vg(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function l(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*a,d),t.update(u,n,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let M=0;for(let m=0;m<d;m++)M+=u[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,e,t){let n=new WeakMap,s=new Kt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let _=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],L=0;d===!0&&(L=1),f===!0&&(L=2),M===!0&&(L=3);let S=o.attributes.position.count*L,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let U=new Float32Array(S*E*4*p),v=new qr(U,S,E,p);v.type=ri,v.needsUpdate=!0;let I=L*4;for(let C=0;C<p;C++){let B=m[C],w=g[C],X=b[C],k=S*E*4*C;for(let z=0;z<B.count;z++){let H=z*I;d===!0&&(s.fromBufferAttribute(B,z),U[k+H+0]=s.x,U[k+H+1]=s.y,U[k+H+2]=s.z,U[k+H+3]=0),f===!0&&(s.fromBufferAttribute(w,z),U[k+H+4]=s.x,U[k+H+5]=s.y,U[k+H+6]=s.z,U[k+H+7]=0),M===!0&&(s.fromBufferAttribute(X,z),U[k+H+8]=s.x,U[k+H+9]=s.y,U[k+H+10]=s.z,U[k+H+11]=X.itemSize===4?s.w:1)}}u={count:p,texture:v,size:new _e(S,E)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let f=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Yg={[ga]:"LINEAR_TONE_MAPPING",[xa]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[ya]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function $g(i,e,t,n,s,r){let a=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new an;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let p=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new at(h,p),d=new Es(-1,1,1,-1,0,1),f=null,M=null,m=!1,g,b=null,L=[],S=!1;this.setSize=function(E,U){a.setSize(E,U),o!==null&&o.setSize(E,U),c!==null&&c.setSize(E,U);for(let v=0;v<L.length;v++){let I=L[v];I.setSize&&I.setSize(E,U)}},this.setEffects=function(E){L=E,S=L.length>0&&L[0].isRenderPass===!0;let U=a.width,v=a.height;L.length>0&&o===null&&(o=new rn(U,v,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new rn(U,v,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&L.some(_=>_.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Hi(U,v),r===!0&&(l.format=Wi,l.type=Ps)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let _=0;_<L.length;_++){let C=L[_];C.setSize&&C.setSize(U,v),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(E,U){if(m||E.toneMapping===Ei&&L.length===0)return!1;if(b=U,U!==null){let v=U.width,I=U.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return S===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ei,!0},this.hasRenderPass=function(){return S},this.end=function(E,U){E.toneMapping=g,m=!0;let v=a,I=o;for(let _=0;_<L.length;_++){let C=L[_];C.enabled!==!1&&(C.render(E,I,v,U),C.needsSwap!==!1&&(v=I,I=I===o?c:o))}if(f!==E.outputColorSpace||M!==E.toneMapping){f=E.outputColorSpace,M=E.toneMapping,p.defines={},St.getTransfer(f)===Nt&&(p.defines.SRGB_TRANSFER="");let _=Yg[M];_&&(p.defines[_]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(b),E.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Ff=new Bn,Of=new Hi(1,1),Bf=new ea(1),zf=new qr,kf=new Io,Hf=new jr,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),xn(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),xn(t,n)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),xn(t,n)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(Of):r=Ff,t.setTexture2D(e||r,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(Bf):r=Hf,t.setTextureCube(e||r,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function px(i){switch(i){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return Qg;case 35674:return jg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,e){i.uniform1fv(this.addr,e)}function gx(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function xx(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function _x(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function vx(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yx(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mx(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bx(i,e){i.uniform1iv(this.addr,e)}function Sx(i,e){i.uniform2iv(this.addr,e)}function Tx(i,e){i.uniform3iv(this.addr,e)}function Ex(i,e){i.uniform4iv(this.addr,e)}function wx(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Rx(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Px(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(Of):a=Ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function Lx(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(Bf):a=Hf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dx(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nx(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function Ux(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yf(t,l===void 0?new vh(o,i,e):new yh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Mh(o),yf(t,p)),t=p}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ux(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fx=37297,Ox=0;function Bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bf=new ut;function zx(i){St._getMatrix(bf,St.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bx(i.getShaderSource(e),o)}else return r}function kx(i,e){let t=zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hx={[ga]:"Linear",[xa]:"Reinhard",[_a]:"Cineon",[Rs]:"ACESFilmic",[ya]:"AgX",[Ma]:"Neutral",[va]:"Custom"};function Gx(i,e){let t=Hx[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new G;function Vx(){St.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pa(i){return i!==""}function Tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(Yx,$x)}function $x(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(Zx,Kx)}function Kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jx={[ws]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Qx(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[xr]:"ENVMAP_MODE_REFRACTION"};function e_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function n_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function i_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Qx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e_(t),p=n_(t),u=Wx(t),d=Xx(r),f=s.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(M=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,kx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=bh(a),a=Tf(a,t),a=Ef(a,t),o=bh(o),o=Tf(o,t),o=Ef(o,t),a=wf(a),o=wf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+M+a,L=g+m+o,S=Mf(s,s.VERTEX_SHADER,b),E=Mf(s,s.FRAGMENT_SHADER,L);s.attachShader(f,S),s.attachShader(f,E),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function U(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(f)||"",w=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(E)||"",k=B.trim(),z=w.trim(),H=X.trim(),W=!0,J=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,E);else{let V=Sf(s,S,"vertex"),j=Sf(s,E,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+V+`
`+j)}else k!==""?st("WebGLProgram: Program Info Log:",k):(z===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:W,programLog:k,vertexShader:{log:z,prefix:M},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(E),v=new vr(s,f),I=qx(s,f)}let v;this.getUniforms=function(){return v===void 0&&U(this),v};let I;this.getAttributes=function(){return I===void 0&&U(this),I};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(f,Fx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=E,this}var s_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(i){return i===cs||i===Aa||i===Ra}function a_(i,e,t,n,s,r){let a=new Yr,o=new Sh,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,I,_,C,B,w){let X=C.fog,k=B.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||z,H),J=u[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&st("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=j!==void 0?j.length:0,ye=0;k.morphAttributes.position!==void 0&&(ye=1),k.morphAttributes.normal!==void 0&&(ye=2),k.morphAttributes.color!==void 0&&(ye=3);let we,re,ve,De;if(J){let le=Ai[J];we=le.vertexShader,re=le.fragmentShader}else{we=v.vertexShader,re=v.fragmentShader;let le=o.getVertexShaderStage(v),Me=o.getFragmentShaderStage(v);o.update(v,le,Me),ve=le.id,De=Me.id}let $e=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ve=B.isInstancedMesh===!0,Oe=B.isBatchedMesh===!0,He=!!v.map,nt=!!v.matcap,tt=!!W,pe=tt&&W.isPMREMTexture===!0,Ie=!!v.aoMap,Ae=!!v.lightMap,Ue=!!v.bumpMap&&v.wireframe===!1,Fe=!!v.normalMap,Je=!!v.displacementMap,Be=!!v.emissiveMap,ft=!!v.metalnessMap,gt=!!v.roughnessMap,_t=v.anisotropy>0,Z=v.clearcoat>0,Vt=v.diffuseRoughness>0,pt=v.dispersion>0,vt=v.retroreflectivity>0,Pe=v.iridescence>0,Ft=v.sheen>0,Ze=v.transmission>0,Qe=_t&&!!v.anisotropyMap,O=Z&&!!v.clearcoatMap,T=Z&&!!v.clearcoatNormalMap,ee=Z&&!!v.clearcoatRoughnessMap,xe=Vt&&!!v.diffuseRoughnessMap,me=Pe&&!!v.iridescenceMap,be=Pe&&!!v.iridescenceThicknessMap,Ee=Ft&&!!v.sheenColorMap,fe=Ft&&!!v.sheenRoughnessMap,de=!!v.specularMap,N=!!v.specularColorMap,y=!!v.specularIntensityMap,oe=Ze&&!!v.transmissionMap,x=Ze&&!!v.thicknessMap,R=!!v.gradientMap,P=!!v.alphaMap,F=v.alphaTest>0,Y=!!v.alphaHash,Q=!!v.extensions,q=Ei;v.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(q=i.toneMapping);let ue=pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,he={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:re,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Oe,batchingColor:Oe&&B._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&B.instanceColor!==null,instancingMorph:Ve&&B.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:nt,envMap:tt,envMapMode:tt&&W.mapping,envMapPMREM:pe,envMapMaxLod:pe?ue.length-1:null,envMapSize:pe?ue[0].width:null,aoMap:Ie,lightMap:Ae,bumpMap:Ue,normalMap:Fe,displacementMap:Je,emissiveMap:Be,normalMapObjectSpace:Fe&&v.normalMapType===Gu,normalMapTangentSpace:Fe&&v.normalMapType===zl,packedNormalMap:Fe&&v.normalMapType===zl&&r_(v.normalMap.format),metalnessMap:ft,roughnessMap:gt,anisotropy:_t,anisotropyMap:Qe,clearcoat:Z,clearcoatMap:O,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:Vt,diffuseRoughnessMap:xe,dispersion:pt,retroreflection:vt,iridescence:Pe,iridescenceMap:me,iridescenceThicknessMap:be,sheen:Ft,sheenColorMap:Ee,sheenRoughnessMap:fe,specularMap:de,specularColorMap:N,specularIntensityMap:y,transmission:Ze,transmissionMap:oe,thicknessMap:x,gradientMap:R,opaque:v.transparent===!1&&v.blending===gr&&v.alphaToCoverage===!1,alphaMap:P,alphaTest:F,alphaHash:Y,combine:v.combine,mapUv:He&&d(v.map.channel),aoMapUv:Ie&&d(v.aoMap.channel),lightMapUv:Ae&&d(v.lightMap.channel),bumpMapUv:Ue&&d(v.bumpMap.channel),normalMapUv:Fe&&d(v.normalMap.channel),displacementMapUv:Je&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:ft&&d(v.metalnessMap.channel),roughnessMapUv:gt&&d(v.roughnessMap.channel),anisotropyMapUv:Qe&&d(v.anisotropyMap.channel),clearcoatMapUv:O&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:fe&&d(v.sheenRoughnessMap.channel),specularMapUv:de&&d(v.specularMap.channel),specularColorMapUv:N&&d(v.specularColorMap.channel),specularIntensityMapUv:y&&d(v.specularIntensityMap.channel),transmissionMapUv:oe&&d(v.transmissionMap.channel),thicknessMapUv:x&&d(v.thicknessMap.channel),alphaMapUv:P&&d(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Fe||_t),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(He||P),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ye,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:w.filter(le=>le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Q&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&v.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function M(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.customVertexShaderID),I.push(v.customFragmentShaderID)),v.defines!==void 0)for(let _ in v.defines)I.push(_),I.push(v.defines[_]);return v.isRawShaderMaterial===!1&&(m(I,v),g(I,v),I.push(i.outputColorSpace)),I.push(v.customProgramCacheKey),I.join()}function m(v,I){v.push(I.precision),v.push(I.outputColorSpace),v.push(I.envMapMode),v.push(I.envMapPMREM),v.push(I.envMapMaxLod),v.push(I.envMapSize),v.push(I.mapUv),v.push(I.alphaMapUv),v.push(I.lightMapUv),v.push(I.aoMapUv),v.push(I.bumpMapUv),v.push(I.normalMapUv),v.push(I.displacementMapUv),v.push(I.emissiveMapUv),v.push(I.metalnessMapUv),v.push(I.roughnessMapUv),v.push(I.anisotropyMapUv),v.push(I.clearcoatMapUv),v.push(I.clearcoatNormalMapUv),v.push(I.clearcoatRoughnessMapUv),v.push(I.diffuseRoughnessMapUv),v.push(I.iridescenceMapUv),v.push(I.iridescenceThicknessMapUv),v.push(I.sheenColorMapUv),v.push(I.sheenRoughnessMapUv),v.push(I.specularMapUv),v.push(I.specularColorMapUv),v.push(I.specularIntensityMapUv),v.push(I.transmissionMapUv),v.push(I.thicknessMapUv),v.push(I.combine),v.push(I.fogExp2),v.push(I.sizeAttenuation),v.push(I.morphTargetsCount),v.push(I.numSunLights),v.push(I.numDirLights),v.push(I.numPointLights),v.push(I.numSpotLights),v.push(I.numSpotLightMaps),v.push(I.numHemiLights),v.push(I.numRectAreaLights),v.push(I.numSunLightShadows),v.push(I.numDirLightShadows),v.push(I.numPointLightShadows),v.push(I.numSpotLightShadows),v.push(I.numSpotLightShadowsWithMaps),v.push(I.numLightProbes),v.push(I.numLightProbeGrids),v.push(I.shadowMapType),v.push(I.toneMapping),v.push(I.numClippingPlanes),v.push(I.numClipIntersection),v.push(I.depthPacking)}function g(v,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let I=u[v.type],_;if(I){let C=Ai[I];_=xi.clone(C.uniforms)}else _=v.uniforms;return _}function L(v,I){let _=h.get(I);return _!==void 0?++_.usedTimes:(_=new i_(i,I,v,s),l.push(_),h.set(I,_)),_}function S(v){if(--v.usedTimes===0){let I=l.indexOf(v);l[I]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function U(){o.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:b,acquireProgram:L,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:U}}function o_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,f,M,m,g){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:g},i[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=f,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=m,b.group=g),e++,b}function c(u,d,f,M,m,g,b){b.reversedDepth===!0&&(m=-m);let L=o(u,d,f,M,m,g);f.transmission>0?n.push(L):f.transparent===!0?s.push(L):t.push(L)}function l(u,d,f,M,m,g){let b=o(u,d,f,M,m,g);f.transmission>0?n.unshift(b):f.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,d){t.length>1&&t.sort(u||l_),n.length>1&&n.sort(d||Rf),s.length>1&&s.sort(d||Rf)}function p(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function c_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cf,i.set(n,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new et};break;case"SpotLight":t={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function u_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f_=0;function d_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p_(i){let e=new h_,t=u_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Et,a=new Et;function o(l){let h=0,p=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,f=0,M=0,m=0,g=0,b=0,L=0,S=0,E=0,U=0,v=0,I=0,_=0,C=0;l.sort(d_);for(let w=0,X=l.length;w<X;w++){let k=l[w],z=k.color,H=k.intensity,W=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===cs?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=z.r*H,p+=z.g*H,u+=z.b*H;else if(k.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(k.sh.coefficients[V],H);C++}else if(k.isSunLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,ae=t.get(k);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[f]=ae,n.sunShadowMap[f]=J;let ye=j.getViewportCount();for(let we=0;we<ye;we++)n.sunShadowMatrix[M+we]=j.getMatrix(we),n.sunShadowCascade[M+we]=j._cascadeData[we];M+=ye,f++}n.sun[d]=V,d++}else if(k.isDirectionalLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,ae=t.get(k);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=k.shadow.matrix,E++}n.directional[m]=V,m++}else if(k.isSpotLight){let V=e.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(z).multiplyScalar(H),V.distance=W,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,n.spot[b]=V;let j=k.shadow;if(k.map&&(n.spotLightMap[I]=k.map,I++,j.updateMatrices(k),k.castShadow&&_++),n.spotLightMatrix[b]=j.matrix,k.castShadow){let ae=t.get(k);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.spotShadow[b]=ae,n.spotShadowMap[b]=J,v++}b++}else if(k.isRectAreaLight){let V=e.get(k);V.color.copy(z).multiplyScalar(H),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),n.rectArea[L]=V,L++}else if(k.isPointLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){let j=k.shadow,ae=t.get(k);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,ae.shadowCameraNear=j.camera.near,ae.shadowCameraFar=j.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=k.shadow.matrix,U++}n.point[g]=V,g++}else if(k.isHemisphereLight){let V=e.get(k);V.skyColor.copy(k.color).multiplyScalar(H),V.groundColor.copy(k.groundColor).multiplyScalar(H),n.hemi[S]=V,S++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==b||B.rectAreaLength!==L||B.hemiLength!==S||B.numSunShadows!==f||B.numDirectionalShadows!==E||B.numPointShadows!==U||B.numSpotShadows!==v||B.numSpotMaps!==I||B.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=L,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=U,n.pointShadowMap.length=U,n.pointShadowMatrix.length=U,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+I-_,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,B.sunLength=d,B.directionalLength=m,B.pointLength=g,B.spotLength=b,B.rectAreaLength=L,B.hemiLength=S,B.numSunShadows=f,B.numDirectionalShadows=E,B.numPointShadows=U,B.numSpotShadows=v,B.numSpotMaps=I,B.numLightProbes=C,n.version=f_++)}function c(l,h){let p=0,u=0,d=0,f=0,M=0,m=0,g=h.matrixWorldInverse;for(let b=0,L=l.length;b<L;b++){let S=l[b];if(S.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(S.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Pf(i){let e=new p_(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function m_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pf(i),e.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`,__=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],v_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],If=new Et,Ca=new G,_h=new G;function y_(i,e,t){let n=new ns,s=new _e,r=new _e,a=new Kt,o=new hr,c=new ko,l={},h=t.maxTextureSize,p={[ls]:Rn,[Rn]:ls,[Hn]:Hn},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:g_,fragmentShader:x_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new an;f.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new at(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(U,v,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;this.type===vu&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let _=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Gi),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let X=g!==this.type;X&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=U.length;k<z;k++){let H=U[k],W=H.shadow;if(W===void 0){st("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let J=W.getFrameExtents();s.multiply(J),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===mr){if(H.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new rn(s.x,s.y,{format:cs,type:mn,minFilter:On,magFilter:On,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new Hi(s.x,s.y,ri),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Oi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn}else H.isPointLight?(W.map=new Ia(s.x),W.map.depthTexture=new ea(s.x,mi)):(W.map=new rn(s.x,s.y),W.map.depthTexture=new Hi(s.x,s.y,mi)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Oi,this.type===ws?(W.map.depthTexture.compareFunction=V?ih:nh,W.map.depthTexture.minFilter=On,W.map.depthTexture.magFilter=On):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,I);let ae=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:I.layers;for(let ye=0;ye<j;ye++){let we=W.getCamera(ye);if(H.isPointLight){let re=W.camera,ve=W.matrix,De=H.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),Ca.setFromMatrixPosition(H.matrixWorld),re.position.copy(Ca),_h.copy(re.position),_h.add(__[ye]),re.up.copy(v_[ye]),re.lookAt(_h),re.updateMatrixWorld(),ve.makeTranslation(-Ca.x,-Ca.y,-Ca.z),If.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),W._frustum.setFromProjectionMatrix(If,re.coordinateSystem,re.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(W.map),i.clear());let re=W.getViewport(ye);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),w.viewport(a)}n=W.getFrustum(ye),S(v,I,we,H,ae,this.type)}W.isPointLightShadow!==!0&&this.type===mr&&b(W,I),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(_,C,B)};function b(U,v){let I=e.update(M);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,d.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),U.mapPass===null?U.mapPass=new rn(s.x,s.y,{format:cs,type:mn}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),u.uniforms.shadow_pass.value=U.map.depthTexture,u.uniforms.resolution.value.set(U.map.width,U.map.height),u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(v,null,I,u,M,null),d.uniforms.shadow_pass.value=U.mapPass.texture,d.uniforms.resolution.value.set(U.map.width,U.map.height),d.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(v,null,I,d,M,null)}function L(U,v,I,_){let C=null,B=I.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)C=B;else if(C=I.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let w=C.uuid,X=v.uuid,k=l[w];k===void 0&&(k={},l[w]=k);let z=k[X];z===void 0&&(z=C.clone(),k[X]=z,v.addEventListener("dispose",E)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,_===mr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let w=i.properties.get(C);w.light=I}return C}function S(U,v,I,_,C,B){if(U.visible===!1)return;if(U.layers.test(C)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&B===mr)&&(!U.frustumCulled||U.intersectsFrustum(n))){U.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,U.matrixWorld);let k=e.update(U),z=U.material;if(Array.isArray(z)){let H=k.groups;for(let W=0,J=H.length;W<J;W++){let V=H[W],j=z[V.materialIndex];if(j&&j.visible){let ae=L(U,j,_,B);U.onBeforeShadow(i,U,v,I,k,ae,V),i.renderBufferDirect(I,null,k,ae,U,V),U.onAfterShadow(i,U,v,I,k,ae,V)}}}else if(z.visible){let H=L(U,z,_,B);U.onBeforeShadow(i,U,v,I,k,H,null),i.renderBufferDirect(I,null,k,H,U,null),U.onAfterShadow(i,U,v,I,k,H,null)}}let X=U.children;for(let k=0,z=X.length;k<z;k++)S(X[k],v,I,_,C,B)}function E(U){U.target.removeEventListener("dispose",E);for(let I in l){let _=l[I],C=U.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}function M_(i,e){function t(){let y=!1,oe=new Kt,x=null,R=new Kt(0,0,0,0);return{setMask:function(P){x!==P&&!y&&(i.colorMask(P,P,P,P),x=P)},setLocked:function(P){y=P},setClear:function(P,F,Y,Q,q){q===!0&&(P*=Q,F*=Q,Y*=Q),oe.set(P,F,Y,Q),R.equals(oe)===!1&&(i.clearColor(P,F,Y,Q),R.copy(oe))},reset:function(){y=!1,x=null,R.set(-1,0,0,0)}}}function n(){let y=!1,oe=!1,x=null,R=null,P=null;return{setReversed:function(F){if(oe!==F){let Y=e.get("EXT_clip_control");F?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),oe=F;let Q=P;P=null,this.setClear(Q)}},getReversed:function(){return oe},setTest:function(F){F?Ce(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(F){x!==F&&!y&&(i.depthMask(F),x=F)},setFunc:function(F){if(oe&&(F=Qu[F]),R!==F){switch(F){case vo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=F}},setLocked:function(F){y=F},setClear:function(F){P!==F&&(P=F,oe&&(F=1-F),i.clearDepth(F))},reset:function(){y=!1,x=null,R=null,P=null,oe=!1}}}function s(){let y=!1,oe=null,x=null,R=null,P=null,F=null,Y=null,Q=null,q=null;return{setTest:function(ue){y||(ue?Ce(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(ue){oe!==ue&&!y&&(i.stencilMask(ue),oe=ue)},setFunc:function(ue,he,le){(x!==ue||R!==he||P!==le)&&(i.stencilFunc(ue,he,le),x=ue,R=he,P=le)},setOp:function(ue,he,le){(F!==ue||Y!==he||Q!==le)&&(i.stencilOp(ue,he,le),F=ue,Y=he,Q=le)},setLocked:function(ue){y=ue},setClear:function(ue){q!==ue&&(i.clearStencil(ue),q=ue)},reset:function(){y=!1,oe=null,x=null,R=null,P=null,F=null,Y=null,Q=null,q=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},p={},u={},d=new WeakMap,f=[],M=null,m=!1,g=null,b=null,L=null,S=null,E=null,U=null,v=null,I=new et(0,0,0),_=0,C=!1,B=null,w=null,X=null,k=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=J>=2);let j=null,ae={},ye=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),re=new Kt().fromArray(ye),ve=new Kt().fromArray(we);function De(y,oe,x,R){let P=new Uint8Array(4),F=i.createTexture();i.bindTexture(y,F),i.texParameteri(y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Y=0;Y<x;Y++)y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,P):i.texImage2D(oe+Y,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,P);return F}let $e={};$e[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(i.DEPTH_TEST),a.setFunc(er),Ue(!1),Fe(Gc),Ce(i.CULL_FACE),Ie(Gi);function Ce(y){h[y]!==!0&&(i.enable(y),h[y]=!0)}function Ve(y){h[y]!==!1&&(i.disable(y),h[y]=!1)}function Oe(y,oe){return u[y]!==oe?(i.bindFramebuffer(y,oe),u[y]=oe,y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function He(y,oe){let x=f,R=!1;if(y){x=d.get(oe),x===void 0&&(x=[],d.set(oe,x));let P=y.textures;if(x.length!==P.length||x[0]!==i.COLOR_ATTACHMENT0){for(let F=0,Y=P.length;F<Y;F++)x[F]=i.COLOR_ATTACHMENT0+F;x.length=P.length,R=!0}}else x[0]!==i.BACK&&(x[0]=i.BACK,R=!0);R&&i.drawBuffers(x)}function nt(y){return M!==y?(i.useProgram(y),M=y,!0):!1}let tt={[As]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};tt[Su]=i.MIN,tt[Tu]=i.MAX;let pe={[Eu]:i.ZERO,[wu]:i.ONE,[Au]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(y,oe,x,R,P,F,Y,Q,q,ue){if(y===Gi){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(Ce(i.BLEND),m=!0),y!==yu){if(y!==g||ue!==C){if((b!==As||E!==As)&&(i.blendEquation(i.FUNC_ADD),b=As,E=As),ue)switch(y){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",y);break}else switch(y){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",y);break}L=null,S=null,U=null,v=null,I.set(0,0,0),_=0,g=y,C=ue}return}P=P||oe,F=F||x,Y=Y||R,(oe!==b||P!==E)&&(i.blendEquationSeparate(tt[oe],tt[P]),b=oe,E=P),(x!==L||R!==S||F!==U||Y!==v)&&(i.blendFuncSeparate(pe[x],pe[R],pe[F],pe[Y]),L=x,S=R,U=F,v=Y),(Q.equals(I)===!1||q!==_)&&(i.blendColor(Q.r,Q.g,Q.b,q),I.copy(Q),_=q),g=y,C=!1}function Ae(y,oe){y.side===Hn?Ve(i.CULL_FACE):Ce(i.CULL_FACE);let x=y.side===Rn;oe&&(x=!x),Ue(x),y.blending===gr&&y.transparent===!1?Ie(Gi):Ie(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),a.setFunc(y.depthFunc),a.setTest(y.depthTest),a.setMask(y.depthWrite),r.setMask(y.colorWrite);let R=y.stencilWrite;o.setTest(R),R&&(o.setMask(y.stencilWriteMask),o.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),o.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),Be(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(y){B!==y&&(y?i.frontFace(i.CW):i.frontFace(i.CCW),B=y)}function Fe(y){y!==xu?(Ce(i.CULL_FACE),y!==w&&(y===Gc?i.cullFace(i.BACK):y===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),w=y}function Je(y){y!==X&&(W&&i.lineWidth(y),X=y)}function Be(y,oe,x){y?(Ce(i.POLYGON_OFFSET_FILL),(k!==oe||z!==x)&&(k=oe,z=x,a.getReversed()&&(oe=-oe,x=-x),i.polygonOffset(oe,x))):Ve(i.POLYGON_OFFSET_FILL)}function ft(y){y?Ce(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function gt(y){y===void 0&&(y=i.TEXTURE0+H-1),j!==y&&(i.activeTexture(y),j=y)}function _t(y,oe,x){x===void 0&&(j===null?x=i.TEXTURE0+H-1:x=j);let R=ae[x];R===void 0&&(R={type:void 0,texture:void 0},ae[x]=R),(R.type!==y||R.texture!==oe)&&(j!==x&&(i.activeTexture(x),j=x),i.bindTexture(y,oe||$e[y]),R.type=y,R.texture=oe)}function Z(){let y=ae[j];y!==void 0&&y.type!==void 0&&(i.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(y){rt("WebGLState:",y)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(y){rt("WebGLState:",y)}}function vt(){try{i.texSubImage2D(...arguments)}catch(y){rt("WebGLState:",y)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(y){rt("WebGLState:",y)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(y){rt("WebGLState:",y)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(y){rt("WebGLState:",y)}}function Qe(){try{i.texStorage2D(...arguments)}catch(y){rt("WebGLState:",y)}}function O(){try{i.texStorage3D(...arguments)}catch(y){rt("WebGLState:",y)}}function T(){try{i.texImage2D(...arguments)}catch(y){rt("WebGLState:",y)}}function ee(){try{i.texImage3D(...arguments)}catch(y){rt("WebGLState:",y)}}function xe(y){return p[y]!==void 0?p[y]:i.getParameter(y)}function me(y,oe){p[y]!==oe&&(i.pixelStorei(y,oe),p[y]=oe)}function be(y){re.equals(y)===!1&&(i.scissor(y.x,y.y,y.z,y.w),re.copy(y))}function Ee(y){ve.equals(y)===!1&&(i.viewport(y.x,y.y,y.z,y.w),ve.copy(y))}function fe(y,oe){let x=l.get(oe);x===void 0&&(x=new WeakMap,l.set(oe,x));let R=x.get(y);R===void 0&&(R=i.getUniformBlockIndex(oe,y.name),i.uniformBlockBinding(oe,R,R),x.set(y,R))}function de(y,oe,x){let P=l.get(oe).get(y);c[P]!==x&&(i.bindBufferBase(i.UNIFORM_BUFFER,P,x),c[P]=x)}function N(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},j=null,ae={},u={},c={},d=new WeakMap,f=[],M=null,m=!1,g=null,b=null,L=null,S=null,E=null,U=null,v=null,I=new et(0,0,0),_=0,C=!1,B=null,w=null,X=null,k=null,z=null,re.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:Ve,bindFramebuffer:Oe,drawBuffers:He,useProgram:nt,setBlending:Ie,setMaterial:Ae,setFlipSided:Ue,setCullFace:Fe,setLineWidth:Je,setPolygonOffset:Be,setScissorTest:ft,activeTexture:gt,bindTexture:_t,unbindTexture:Z,compressedTexImage2D:Vt,compressedTexImage3D:pt,texImage2D:T,texImage3D:ee,pixelStorei:me,getParameter:xe,updateUBOMapping:fe,uniformBlockBinding:de,texStorage2D:Qe,texStorage3D:O,texSubImage2D:vt,texSubImage3D:Pe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ze,scissor:be,viewport:Ee,reset:N}}function b_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,p=new Set,u,d=new WeakMap,f=new Set,M=new FinalizationRegistry(O=>f.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,T){return m?new OffscreenCanvas(O,T):Wr("canvas")}function b(O,T,ee){let xe=1,me=Qe(O);if((me.width>ee||me.height>ee)&&(xe=ee/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let be=Math.floor(xe*me.width),Ee=Math.floor(xe*me.height);u===void 0&&(u=g(be,Ee));let fe=T?g(be,Ee):u;return fe.width=be,fe.height=Ee,fe.getContext("2d").drawImage(O,0,0,be,Ee),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Ee+")."),fe}else return"data"in O&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),O;return O}function L(O){return O.generateMipmaps}function S(O){i.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(O,T,ee,xe,me,be=!1){if(O!==null){if(i[O]!==void 0)return i[O];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ee;xe&&(Ee=e.get("EXT_texture_norm16"),Ee||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=T;if(T===i.RED&&(ee===i.FLOAT&&(fe=i.R32F),ee===i.HALF_FLOAT&&(fe=i.R16F),ee===i.UNSIGNED_BYTE&&(fe=i.R8),ee===i.UNSIGNED_SHORT&&Ee&&(fe=Ee.R16_EXT),ee===i.SHORT&&Ee&&(fe=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.R8UI),ee===i.UNSIGNED_SHORT&&(fe=i.R16UI),ee===i.UNSIGNED_INT&&(fe=i.R32UI),ee===i.BYTE&&(fe=i.R8I),ee===i.SHORT&&(fe=i.R16I),ee===i.INT&&(fe=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(fe=i.RG32F),ee===i.HALF_FLOAT&&(fe=i.RG16F),ee===i.UNSIGNED_BYTE&&(fe=i.RG8),ee===i.UNSIGNED_SHORT&&Ee&&(fe=Ee.RG16_EXT),ee===i.SHORT&&Ee&&(fe=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RG16UI),ee===i.UNSIGNED_INT&&(fe=i.RG32UI),ee===i.BYTE&&(fe=i.RG8I),ee===i.SHORT&&(fe=i.RG16I),ee===i.INT&&(fe=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),ee===i.UNSIGNED_INT&&(fe=i.RGB32UI),ee===i.BYTE&&(fe=i.RGB8I),ee===i.SHORT&&(fe=i.RGB16I),ee===i.INT&&(fe=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(fe=i.RGBA32UI),ee===i.BYTE&&(fe=i.RGBA8I),ee===i.SHORT&&(fe=i.RGBA16I),ee===i.INT&&(fe=i.RGBA32I)),T===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ee&&(fe=Ee.RGB16_EXT),ee===i.SHORT&&Ee&&(fe=Ee.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),T===i.RGBA){let de=be?Vr:St.getTransfer(me);ee===i.FLOAT&&(fe=i.RGBA32F),ee===i.HALF_FLOAT&&(fe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(fe=de===Nt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ee&&(fe=Ee.RGBA16_EXT),ee===i.SHORT&&Ee&&(fe=Ee.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function v(O,T){let ee;return O?T===null||T===mi||T===Ps?ee=i.DEPTH24_STENCIL8:T===ri?ee=i.DEPTH32F_STENCIL8:T===_r&&(ee=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===Ps?ee=i.DEPTH_COMPONENT24:T===ri?ee=i.DEPTH_COMPONENT32F:T===_r&&(ee=i.DEPTH_COMPONENT16),ee}function I(O,T){return L(O)===!0||O.isFramebufferTexture&&O.minFilter!==bn&&O.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function _(O){let T=new WeakRef(O);n.get(O).__ref=T,f.add(T),M.register(O,T,T)}function C(O){let T=n.get(O).__ref;T!==void 0&&(f.delete(T),M.unregister(T))}function B(O){X(O.target)}function w(O){k(O.target)}function X(O){O.removeEventListener("dispose",B),C(O),H(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&p.delete(O)}function k(O){O.removeEventListener("dispose",w),C(O),J(O)}function z(){for(let O of f){let T=O.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):X(T))}f.clear(),p.clear()}function H(O){let T=n.get(O);if(T.__webglInit===void 0)return;let ee=O.source,xe=d.get(ee);if(xe){let me=xe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&W(O),Object.keys(xe).length===0&&d.delete(ee)}n.remove(O)}function W(O){let T=n.get(O);i.deleteTexture(T.__webglTexture);let ee=O.source,xe=d.get(ee);delete xe[T.__cacheKey],a.memory.textures--}function J(O){let T=n.get(O);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ee=O.depthTexture;if(ee&&ee.renderTarget===O&&X(ee),O.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let be=0;be<T.__webglFramebuffer[me].length;be++)i.deleteFramebuffer(T.__webglFramebuffer[me][be]);else i.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)i.deleteFramebuffer(T.__webglFramebuffer[me]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=O.textures;for(let me=0,be=xe.length;me<be;me++){let Ee=n.get(xe[me]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(xe[me])}n.remove(O)}let V=0;function j(){V=0}function ae(){return V}function ye(O){V=O}function we(){let O=V;return O>=s.maxTextures&&st("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,O}function re(O){let T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.mipmapsAutoUpdate),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function ve(O,T){let ee=n.get(O);if(O.isVideoTexture&&Ft(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ee.__version!==O.version){let xe=O.image;if(xe===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ee,O,T);return}}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function De(O,T){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){Ae(ee,O,T);return}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function $e(O,T){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){Ae(ee,O,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function Ce(O,T){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){Ue(ee,O,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}let Ve={[tr]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},Oe={[bn]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},He={[Wu]:i.NEVER,[sh]:i.ALWAYS,[Xu]:i.LESS,[nh]:i.LEQUAL,[qu]:i.EQUAL,[ih]:i.GEQUAL,[Yu]:i.GREATER,[$u]:i.NOTEQUAL};function nt(O,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===tl||T.magFilter===ba||T.magFilter===Vi||T.minFilter===On||T.minFilter===tl||T.minFilter===ba||T.minFilter===Vi)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Ve[T.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Ve[T.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Ve[T.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Oe[T.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Oe[T.minFilter]),T.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==ba&&T.minFilter!==Vi||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(O,T){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",B),_(T));let xe=T.source,me=d.get(xe);me===void 0&&(me={},d.set(xe,me));let be=re(T);if(be!==O.__cacheKey){me[be]===void 0&&(me[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),me[be].usedTimes++;let Ee=me[O.__cacheKey];Ee!==void 0&&(me[O.__cacheKey].usedTimes--,Ee.usedTimes===0&&W(T)),O.__cacheKey=be,O.__webglTexture=me[be].texture}return ee}function pe(O,T,ee){return Math.floor(Math.floor(O/ee)/T)}function Ie(O,T,ee,xe){let be=O.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ee,xe,T.data);else{be.sort((y,oe)=>y.start-oe.start);let Ee=0;for(let y=1;y<be.length;y++){let oe=be[Ee],x=be[y],R=oe.start+oe.count,P=pe(x.start,T.width,4),F=pe(oe.start,T.width,4);x.start<=R+1&&P===F&&pe(x.start+x.count-1,T.width,4)===P?oe.count=Math.max(oe.count,x.start+x.count-oe.start):(++Ee,be[Ee]=x)}be.length=Ee+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),N=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let y=0,oe=be.length;y<oe;y++){let x=be[y],R=Math.floor(x.start/4),P=Math.ceil(x.count/4),F=R%T.width,Y=Math.floor(R/T.width),Q=P,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,F),t.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,F,Y,Q,q,ee,xe,T.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function Ae(O,T,ee){let xe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=i.TEXTURE_3D);let me=tt(O,T),be=T.source;t.bindTexture(xe,O.__webglTexture,i.TEXTURE0+ee);let Ee=n.get(be);if(be.version!==Ee.__version||me===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let q=St.getPrimaries(St.workingColorSpace),ue=T.colorSpace===Xi?null:St.getPrimaries(T.colorSpace),he=T.colorSpace===Xi||q===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let de=b(T.image,!1,s.maxTextureSize);de=Ze(T,de);let N=r.convert(T.format,T.colorSpace),y=r.convert(T.type),oe=U(T.internalFormat,N,y,T.normalized,T.colorSpace,T.isVideoTexture);nt(xe,T);let x,R=T.mipmaps,P=T.isVideoTexture!==!0,F=Ee.__version===void 0||me===!0,Y=be.dataReady,Q=I(T,de);if(T.isDepthTexture)oe=v(T.format===Wi,T.type),F&&(P?t.texStorage2D(i.TEXTURE_2D,1,oe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,oe,de.width,de.height,0,N,y,null));else if(T.isDataTexture)if(R.length>0){P&&F&&t.texStorage2D(i.TEXTURE_2D,Q,oe,R[0].width,R[0].height);for(let q=0,ue=R.length;q<ue;q++)x=R[q],P?Y&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,x.width,x.height,N,y,x.data):t.texImage2D(i.TEXTURE_2D,q,oe,x.width,x.height,0,N,y,x.data);T.generateMipmaps=!1}else P?(F&&t.texStorage2D(i.TEXTURE_2D,Q,oe,de.width,de.height),Y&&Ie(T,de,N,y)):t.texImage2D(i.TEXTURE_2D,0,oe,de.width,de.height,0,N,y,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){P&&F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,oe,R[0].width,R[0].height,de.depth);for(let q=0,ue=R.length;q<ue;q++)if(x=R[q],T.format!==gi)if(N!==null)if(P){if(Y)if(T.layerUpdates.size>0){let he=uh(x.width,x.height,T.format,T.type);for(let le of T.layerUpdates){let Me=x.data.subarray(le*he/x.data.BYTES_PER_ELEMENT,(le+1)*he/x.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,le,x.width,x.height,1,N,Me)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,x.width,x.height,de.depth,N,x.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,oe,x.width,x.height,de.depth,0,x.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,x.width,x.height,de.depth,N,y,x.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,oe,x.width,x.height,de.depth,0,N,y,x.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{P&&F&&t.texStorage2D(i.TEXTURE_2D,Q,oe,R[0].width,R[0].height);for(let q=0,ue=R.length;q<ue;q++)x=R[q],T.format!==gi?N!==null?P?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,x.width,x.height,N,x.data):t.compressedTexImage2D(i.TEXTURE_2D,q,oe,x.width,x.height,0,x.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?Y&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,x.width,x.height,N,y,x.data):t.texImage2D(i.TEXTURE_2D,q,oe,x.width,x.height,0,N,y,x.data)}else if(T.isDataArrayTexture)if(P){if(F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,oe,de.width,de.height,de.depth),Y)if(T.layerUpdates.size>0){let q=uh(de.width,de.height,T.format,T.type);for(let ue of T.layerUpdates){let he=de.data.subarray(ue*q/de.data.BYTES_PER_ELEMENT,(ue+1)*q/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,de.width,de.height,1,N,y,he)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,N,y,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,de.width,de.height,de.depth,0,N,y,de.data);else if(T.isData3DTexture)P?(F&&t.texStorage3D(i.TEXTURE_3D,Q,oe,de.width,de.height,de.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,N,y,de.data)):t.texImage3D(i.TEXTURE_3D,0,oe,de.width,de.height,de.depth,0,N,y,de.data);else if(T.isFramebufferTexture){if(F)if(P)t.texStorage2D(i.TEXTURE_2D,Q,oe,de.width,de.height);else{let q=de.width,ue=de.height;for(let he=0;he<Q;he++)t.texImage2D(i.TEXTURE_2D,he,oe,q,ue,0,N,y,null),q>>=1,ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),de.parentNode!==q){q.appendChild(de),p.add(T),q.onpaint=ue=>{let he=ue.changedElements;for(let le of p)he.includes(le.image)&&(le.needsUpdate=!0)},q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let he=i.RGBA,le=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,le,Me,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(R.length>0){if(P&&F){let q=Qe(R[0]);t.texStorage2D(i.TEXTURE_2D,Q,oe,q.width,q.height)}for(let q=0,ue=R.length;q<ue;q++)x=R[q],P?Y&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,N,y,x):t.texImage2D(i.TEXTURE_2D,q,oe,N,y,x);T.generateMipmaps=!1}else if(P){if(F){let q=Qe(de);t.texStorage2D(i.TEXTURE_2D,Q,oe,q.width,q.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,y,de)}else t.texImage2D(i.TEXTURE_2D,0,oe,N,y,de);L(T)&&T.mipmapsAutoUpdate===!0&&S(xe),Ee.__version=be.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function Ue(O,T,ee){if(T.image.length!==6)return;let xe=tt(O,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);let be=n.get(me);if(me.version!==be.__version||xe===!0){t.activeTexture(i.TEXTURE0+ee);let Ee=St.getPrimaries(St.workingColorSpace),fe=T.colorSpace===Xi?null:St.getPrimaries(T.colorSpace),de=T.colorSpace===Xi||Ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let N=T.isCompressedTexture||T.image[0].isCompressedTexture,y=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let le=0;le<6;le++)!N&&!y?oe[le]=b(T.image[le],!0,s.maxCubemapSize):oe[le]=y?T.image[le].image:T.image[le],oe[le]=Ze(T,oe[le]);let x=oe[0],R=r.convert(T.format,T.colorSpace),P=r.convert(T.type),F=U(T.internalFormat,R,P,T.normalized,T.colorSpace),Y=T.isVideoTexture!==!0,Q=be.__version===void 0||xe===!0,q=me.dataReady,ue=I(T,x);nt(i.TEXTURE_CUBE_MAP,T);let he;if(T.isDepthTexture){if(F=v(T.format===Wi,T.type),Q)if(Y)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,F,x.width,x.height);else for(let le=0;le<6;le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,F,x.width,x.height,0,R,P,null)}else if(N){Y&&Q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,F,x.width,x.height);for(let le=0;le<6;le++){he=oe[le].mipmaps;for(let Me=0;Me<he.length;Me++){let Te=he[Me];T.format!==gi?R!==null?Y?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,0,0,Te.width,Te.height,R,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,F,Te.width,Te.height,0,Te.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,0,0,Te.width,Te.height,R,P,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,F,Te.width,Te.height,0,R,P,Te.data)}}}else{if(he=T.mipmaps,Y&&Q){he.length>0&&ue++;let le=Qe(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,F,le.width,le.height)}for(let le=0;le<6;le++)if(y){Y?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,oe[le].width,oe[le].height,R,P,oe[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,F,oe[le].width,oe[le].height,0,R,P,oe[le].data);for(let Me=0;Me<he.length;Me++){let Re=he[Me].image[le].image;Y?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,0,0,Re.width,Re.height,R,P,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,F,Re.width,Re.height,0,R,P,Re.data)}}else{Y?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,R,P,oe[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,F,R,P,oe[le]);for(let Me=0;Me<he.length;Me++){let Te=he[Me];Y?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,0,0,R,P,Te.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,F,R,P,Te.image[le])}}}L(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),be.__version=me.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function Fe(O,T,ee,xe,me,be){let Ee=r.convert(ee.format,ee.colorSpace),fe=r.convert(ee.type),de=U(ee.internalFormat,Ee,fe,ee.normalized,ee.colorSpace),N=n.get(T),y=n.get(ee);if(y.__renderTarget=T,!N.__hasExternalTextures){let oe=Math.max(1,T.width>>be),x=Math.max(1,T.height>>be);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,be,de,oe,x,T.depth,0,Ee,fe,null):t.texImage2D(me,be,de,oe,x,0,Ee,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,me,y.__webglTexture,0,vt(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,me,y.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(O,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),T.depthBuffer){let xe=T.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,be=v(T.stencilBuffer,me),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),be,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,O)}else{let xe=T.textures;for(let me=0;me<xe.length;me++){let be=xe[me],Ee=r.convert(be.format,be.colorSpace),fe=r.convert(be.type),de=U(be.internalFormat,Ee,fe,be.normalized,be.colorSpace);Pe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),de,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(O,T,ee){let xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(T.depthTexture);me.__renderTarget=T;let be=xe?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),xe?Ce(T.depthTexture,0):ve(T.depthTexture,0);let Ee=me.__webglTexture,fe=vt(T),de=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,N=T.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Oi)Pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,de,Ee,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,N,de,Ee,0);else if(T.depthTexture.format===Wi)Pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,de,Ee,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,N,de,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(O){let T=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){let xe=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=xe}if(O.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let xe=0;xe<6;xe++)Be(T.__webglFramebuffer[xe],O,xe);else O.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],O,0):Be(T.__webglFramebuffer,O,0);else if(ee){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=i.createRenderbuffer(),Je(T.__webglDepthbuffer[xe],O,!1);else{let me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Je(T.__webglDepthbuffer,O,!1);else{let me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(O,T,ee){let xe=n.get(O);T!==void 0&&Fe(xe.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&ft(O)}function _t(O){let T=O.texture,ee=n.get(O),xe=n.get(T);O.addEventListener("dispose",w),_(O);let me=O.textures,be=O.isWebGLCubeRenderTarget===!0,Ee=me.length>1;if(Ee||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=T.version,a.memory.textures++),be){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let de=0;de<T.mipmaps.length;de++)ee.__webglFramebuffer[fe][de]=i.createFramebuffer()}else ee.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let fe=0,de=me.length;fe<de;fe++){let N=n.get(me[fe]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&Pe(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){let de=me[fe];ee.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);let N=r.convert(de.format,de.colorSpace),y=r.convert(de.type),oe=U(de.internalFormat,N,y,de.normalized,de.colorSpace,O.isXRRenderTarget===!0),x=vt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,x,oe,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),nt(i.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Fe(ee.__webglFramebuffer[fe][de],O,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else Fe(ee.__webglFramebuffer[fe],O,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);L(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let fe=0,de=me.length;fe<de;fe++){let N=me[fe],y=n.get(N),oe=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(oe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,y.__webglTexture),nt(oe,N),Fe(ee.__webglFramebuffer,O,N,i.COLOR_ATTACHMENT0+fe,oe,0),L(N)&&S(oe)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(fe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,xe.__webglTexture),nt(fe,T),T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Fe(ee.__webglFramebuffer[de],O,T,i.COLOR_ATTACHMENT0,fe,de);else Fe(ee.__webglFramebuffer,O,T,i.COLOR_ATTACHMENT0,fe,0);L(T)?S(fe):T.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&ft(O)}function Z(O){let T=O.textures;for(let ee=0,xe=T.length;ee<xe;ee++){let me=T[ee];if(L(me)&&me.mipmapsAutoUpdate===!0){let be=E(O),Ee=n.get(me).__webglTexture;t.bindTexture(be,Ee),S(be),t.unbindTexture()}}}let Vt=[];function pt(O){if(O.samples>0){if(Pe(O)===!1){let T=O.textures,ee=O.width,xe=O.height,me=i.COLOR_BUFFER_BIT,be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(O),fe=T.length>1;if(fe)for(let N=0;N<T.length;N++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let N=0;N<T.length;N++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[N]);let y=n.get(T[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,y,0)}i.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,me,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+N),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Vt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let N=0;N<T.length;N++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[N]);let y=n.get(T[N]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let T=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function vt(O){return Math.min(s.maxSamples,O.samples)}function Pe(O){let T=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(O){let T=a.render.frame;h.get(O)!==T&&(h.set(O,T),O.update())}function Ze(O,T){let ee=O.colorSpace,xe=O.format,me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==Gr&&ee!==Xi&&(St.getTransfer(ee)===Nt?(xe!==gi||me!==Gn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ee)),T}function Qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=we,this.resetTextureUnits=j,this.getTextureUnits=ae,this.setTextureUnits=ye,this.setTexture2D=ve,this.setTexture2DArray=De,this.setTexture3D=$e,this.setTextureCube=Ce,this.rebindTextures=gt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Pe,this.dispose=z}function S_(i,e){function t(n,s=Xi){let r,a=St.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===eh)return i.RGB;if(n===gi)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===Ea||n===wa)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===Aa||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===bl||n===Sl||n===Tl||n===El||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Ra||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:T_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,f=null,M=typeof XRWebGLBinding<"u",m=new Eh,g={},b=t.getContextAttributes(),L=null,S=null,E=[],U=[],v=new _e,I=null,_=null,C=new An;C.viewport=new Kt;let B=new An;B.viewport=new Kt;let w=[C,B],X=new Jo,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ve=E[re];return ve===void 0&&(ve=new rr,E[re]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(re){let ve=E[re];return ve===void 0&&(ve=new rr,E[re]=ve),ve.getGripSpace()},this.getHand=function(re){let ve=E[re];return ve===void 0&&(ve=new rr,E[re]=ve),ve.getHandSpace()};function H(re){let ve=U.indexOf(re.inputSource);if(ve===-1)return;let De=E[ve];De!==void 0&&(De.update(re.inputSource,re.frame,l||a),De.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let re=0;re<E.length;re++){let ve=U[re];ve!==null&&(U[re]=null,E[re].disconnect(ve))}k=null,z=null,m.reset();for(let re in g)delete g[re];if(e.setRenderTarget(L),d=null,u=null,p=null,s=null,S=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(v.width,v.height,!1),_!==null){let re=_.camera;re.fov=_.fov,re.zoom=_.zoom,re.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,$e=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=b.stencil?Wi:Oi,$e=b.stencil?Ps:mi);let Ve={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new rn(u.textureWidth,u.textureHeight,{format:gi,type:Gn,depthTexture:new Hi(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new rn(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(re){for(let ve=0;ve<re.removed.length;ve++){let De=re.removed[ve],$e=U.indexOf(De);$e>=0&&(U[$e]=null,E[$e].disconnect(De))}for(let ve=0;ve<re.added.length;ve++){let De=re.added[ve],$e=U.indexOf(De);if($e===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=U.length){U.push(De),$e=Ve;break}else if(U[Ve]===null){U[Ve]=De,$e=Ve;break}if($e===-1)break}let Ce=E[$e];Ce&&Ce.connect(De)}}function V(re,ve){ve===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ve.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ve=re.near,De=re.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(De=m.depthFar)),X.near=B.near=C.near=ve,X.far=B.far=C.far=De,(k!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),k=X.near,z=X.far),X.layers.mask=re.layers.mask|6,C.layers.mask=X.layers.mask&-5,B.layers.mask=X.layers.mask&-3;let $e=re.parent,Ce=X.cameras;V(X,$e);for(let Ve=0;Ve<Ce.length;Ve++)V(Ce[Ve],$e);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),_===null&&re.isPerspectiveCamera&&(_={camera:re,fov:re.fov,zoom:re.zoom}),j(re,X,$e)};function j(re,ve,De){De===null?re.matrix.copy(ve.matrixWorld):(re.matrix.copy(De.matrixWorld),re.matrix.invert(),re.matrix.multiply(ve.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ve.projectionMatrix),re.projectionMatrixInverse.copy(ve.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Ro*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(re){c=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(re){return g[re]};let ae=null;function ye(re,ve){if(h=ve.getViewerPose(l||a),f=ve,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let $e=!1;De.length!==X.cameras.length&&(X.cameras.length=0,$e=!0);for(let He=0;He<De.length;He++){let nt=De[He],tt=null;if(d!==null)tt=d.getViewport(nt);else{let Ie=p.getViewSubImage(u,nt);tt=Ie.viewport,He===0&&(e.setRenderTargetTextures(S,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(S))}let pe=w[He];pe===void 0&&(pe=new An,pe.layers.enable(He),pe.viewport=new Kt,w[He]=pe),pe.matrix.fromArray(nt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(nt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(X.matrix.copy(pe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),$e===!0&&X.cameras.push(pe)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let He=p.getDepthInformation(De[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(Ce&&Ce.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let He=0;He<De.length;He++){let nt=De[He].camera;if(nt){let tt=g[nt];tt||(tt=new ta,g[nt]=tt);let pe=p.getCameraImage(nt);tt.sourceTexture=pe}}}}for(let De=0;De<E.length;De++){let $e=U[De],Ce=E[De];$e!==null&&Ce!==void 0&&Ce.update($e,ve,l||a)}ae&&ae(re,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),f=null}let we=new Lf;we.setAnimationLoop(ye),this.setAnimationLoop=function(re){ae=re},this.dispose=function(){}}},w_=new Et,Gf=new ut;Gf.set(-1,0,0,0,1,0,0,0,1);function A_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,L,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,b,L):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),L=b.envMap,S=b.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(S)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,L){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=L*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R_(i,e,t,n){let s={},r={};function a(b,L){let S=L.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,L){let S=s[b.id];S===void 0&&(f(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",m));let E=L.program;n.updateUBOMapping(b,E);let U=e.render.frame;r[b.id]!==U&&(l(b),r[b.id]=U)}function c(b){let L=i.createBuffer(),S=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function l(b){let L=s[b.id],S=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let U=0,v=S.length;U<v;U++){let I=S[U];if(Array.isArray(I))for(let _=0,C=I.length;_<C;_++)h(I[_],U,_,E);else h(I,U,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,L,S,E){if(u(b,L,S,E)===!0){let U=b.__offset,v=b.value;if(Array.isArray(v)){let I=0;for(let _=0;_<v.length;_++){let C=v[_],B=M(C,!0);p(C,b.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,U,b.__data)}}function p(b,L,S){typeof b=="number"||typeof b=="boolean"?L[S]=b:b.isMatrix3?(L[S]=b.elements[0],L[S+1]=b.elements[1],L[S+2]=b.elements[2],L[S+3]=0,L[S+4]=b.elements[3],L[S+5]=b.elements[4],L[S+6]=b.elements[5],L[S+7]=0,L[S+8]=b.elements[6],L[S+9]=b.elements[7],L[S+10]=b.elements[8],L[S+11]=0):ArrayBuffer.isView(b)?L.set(b.subarray(0,L.length-S),S):b.toArray(L,S)}function u(b,L,S,E){let U=b.value,v=L+"_"+S;if(Array.isArray(U)){E[v]===void 0&&(E[v]=[]);let I=E[v],_=!1;for(let C=0;C<U.length;C++)d(U[C],I,C)===!0&&(_=!0);return _}return d(U,E,v)}function d(b,L,S){if(L[S]===void 0)return typeof b=="number"||typeof b=="boolean"?L[S]=b:ArrayBuffer.isView(b)?L[S]=b.slice():L[S]=b.clone(),!0;{let E=L[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return L[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function f(b){let L=b.uniforms,S=0,E=16;for(let v=0,I=L.length;v<I;v++){let _=Array.isArray(L[v])?L[v]:[L[v]];for(let C=0,B=_.length;C<B;C++){let w=_[C],X=Array.isArray(w.value)?w.value:[w.value],k=Array.isArray(L[v])||Array.isArray(w.value),z=S;for(let W=0,J=X.length;W<J;W++){let V=X[W],j=M(V,k),ae=S%E,ye=ae%j.boundary,we=ae+ye;S+=ye,we!==0&&E-we<j.storage&&(S+=E-we),W===0&&(z=S),S+=j.storage}let H=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),w.__offset=z}}let U=S%E;return U>0&&(S+=E-U),b.__size=S,b.__cache={},this}function M(b,L){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):st("WebGLRenderer: Unsupported uniform value type.",b),L===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let L=b.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function P_(){return wi===null&&(wi=new Qr(C_,16,16,cs,mn),wi.name="DFG_LUT",wi.minFilter=On,wi.magFilter=On,wi.wrapS=Fn,wi.wrapT=Fn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Vl=class{constructor(e={}){let{canvas:t=Zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let M=d,m=new Set([ll,ol,al]),g=new Set([Gn,mi,_r,Ps,il,sl]),b=new Uint32Array(4),L=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,U=null,v=[],I=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,w=null,X=null,k=null,z=null;this._outputColorSpace=fn;let H=0,W=0,J=null,V=-1,j=null,ae=new Kt,ye=new Kt,we=null,re=new et(0),ve=0,De=t.width,$e=t.height,Ce=1,Ve=null,Oe=null,He=new Kt(0,0,De,$e),nt=new Kt(0,0,De,$e),tt=!1,pe=new ns,Ie=new Do,Ae=!1,Ue=!1,Fe=new Et,Je=new G,Be=new Kt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function _t(){return J===null?Ce:1}let Z=n;function Vt(A,$){return t.getContext(A,$)}let pt,vt,Pe,Ft,Ze,Qe,O,T,ee,xe,me,be,Ee,fe,de,N,y,oe,x,R,P,F,Y;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),Z===null){let $="webgl2";if(Z=Vt($,A),Z===null)throw Vt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Q()}catch(A){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),rt("WebGLRenderer: "+A.message),A}function Q(){pt=new Hg(Z),pt.init(),P=new S_(Z,pt),vt=new Pg(Z,pt,e,P),Pe=new M_(Z,pt),vt.reversedDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),X=Z.createFramebuffer(),k=Z.createFramebuffer(),z=Z.createFramebuffer(),Ft=new Wg(Z),Ze=new o_,Qe=new b_(Z,pt,Pe,Ze,vt,P,Ft),O=new kg(C),T=new qp(Z),F=new Rg(Z,T),ee=new Gg(Z,T,Ft,F),xe=new qg(Z,ee,T,F,Ft),oe=new Xg(Z,vt,Qe),de=new Ig(Ze),me=new a_(C,O,pt,vt,F,de),be=new A_(C,Ze),Ee=new c_,fe=new m_(pt),y=new Ag(C,O,Pe,xe,f,c),N=new y_(C,xe,vt),Y=new R_(Z,Ft,vt,Pe),x=new Cg(Z,pt,Ft),R=new Vg(Z,pt,Ft),Ft.programs=me.programs,C.capabilities=vt,C.extensions=pt,C.properties=Ze,C.renderLists=Ee,C.shadowMap=N,C.state=Pe,C.info=Ft}M!==Gn&&(_=new $g(M,t.width,t.height,o,s,r));let q=new wh(C,Z);this.xr=q,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){A!==void 0&&(Ce=A,this.setSize(De,$e,!1))},this.getSize=function(A){return A.set(De,$e)},this.setSize=function(A,$,ce=!0){if(q.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}De=A,$e=$,t.width=Math.floor(A*Ce),t.height=Math.floor($*Ce),ce===!0&&(t.style.width=A+"px",t.style.height=$+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(De*Ce,$e*Ce).floor()},this.setDrawingBufferSize=function(A,$,ce){De=A,$e=$,Ce=ce,t.width=Math.floor(A*ce),t.height=Math.floor($*ce),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(M===Gn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ae)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,$,ce,te){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,$,ce,te),Pe.viewport(ae.copy(He).multiplyScalar(_t()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,$,ce,te){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,$,ce,te),Pe.scissor(ye.copy(nt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){Pe.setScissorTest(tt=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(y.getClearColor())},this.setClearColor=function(){y.setClearColor(...arguments)},this.getClearAlpha=function(){return y.getClearAlpha()},this.setClearAlpha=function(){y.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ce=!0){let te=0;if(A){let ne=!1;if(J!==null){let Le=J.texture.format;ne=m.has(Le)}if(ne){let Le=J.texture.type,We=g.has(Le),Ne=y.getClearColor(),ze=y.getClearAlpha(),Ke=Ne.r,lt=Ne.g,bt=Ne.b;We?(b[0]=Ke,b[1]=lt,b[2]=bt,b[3]=ze,Z.clearBufferuiv(Z.COLOR,0,b)):(L[0]=Ke,L[1]=lt,L[2]=bt,L[3]=ze,Z.clearBufferiv(Z.COLOR,0,L))}else te|=Z.COLOR_BUFFER_BIT}$&&(te|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(te|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),w=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),y.dispose(),Ee.dispose(),fe.dispose(),Qe.dispose(),Ze.dispose(),O.dispose(),xe.dispose(),ee.dispose(),F.dispose(),Y.dispose(),me.dispose(),q.dispose(),q.removeEventListener("sessionstart",je),q.removeEventListener("sessionend",kt),on.stop()};function ue(A){A.preventDefault(),Xr("WebGLRenderer: Context Lost."),B=!0}function he(){Xr("WebGLRenderer: Context Restored."),B=!1;let A=Ft.autoReset,$=N.enabled,ce=N.autoUpdate,te=N.needsUpdate,ne=N.type;Q(),Ft.autoReset=A,N.enabled=$,N.autoUpdate=ce,N.needsUpdate=te,N.type=ne}function le(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Me(A){let $=A.target;$.removeEventListener("dispose",Me),Te($)}function Te(A){Re(A),Ze.remove(A)}function Re(A){let $=Ze.get(A).programs;$!==void 0&&($.forEach(function(ce){me.releaseProgram(ce)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ce,te,ne,Le){$===null&&($=ft);let We=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ne=Ds(A,$,ce,te,ne);Pe.setMaterial(te,We);let ze=ce.index,Ke=1;if(te.wireframe===!0){if(ze=ee.getWireframeAttribute(ce),ze===void 0)return;Ke=2}let lt=ce.drawRange,bt=ce.attributes.position,Ye=lt.start*Ke,ct=(lt.start+lt.count)*Ke;Le!==null&&(Ye=Math.max(Ye,Le.start*Ke),ct=Math.min(ct,(Le.start+Le.count)*Ke)),ze!==null?(Ye=Math.max(Ye,0),ct=Math.min(ct,ze.count)):bt!=null&&(Ye=Math.max(Ye,0),ct=Math.min(ct,bt.count));let Zt=ct-Ye;if(Zt<0||Zt===1/0)return;F.setup(ne,te,Ne,ce,ze);let Ot,zt=x;if(ze!==null&&(Ot=T.get(ze),zt=R,zt.setIndex(Ot)),ne.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*_t()),zt.setMode(Z.LINES)):zt.setMode(Z.TRIANGLES);else if(ne.isLine){let vn=te.linewidth;vn===void 0&&(vn=1),Pe.setLineWidth(vn*_t()),ne.isLineSegments?zt.setMode(Z.LINES):ne.isLineLoop?zt.setMode(Z.LINE_LOOP):zt.setMode(Z.LINE_STRIP)}else ne.isPoints?zt.setMode(Z.POINTS):ne.isSprite&&zt.setMode(Z.TRIANGLES);if(ne.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))zt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let vn=ne._multiDrawStarts,Xe=ne._multiDrawCounts,En=ne._multiDrawCount,Lt=ze?T.get(ze).bytesPerElement:1,oi=Ze.get(te).currentProgram.getUniforms();for(let yn=0;yn<En;yn++)oi.setValue(Z,"_gl_DrawID",yn),zt.render(vn[yn]/Lt,Xe[yn])}else if(ne.isInstancedMesh)zt.renderInstances(Ye,Zt,ne.count);else if(ce.isInstancedBufferGeometry){let vn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Xe=Math.min(ce.instanceCount,vn);zt.renderInstances(Ye,Zt,Xe)}else zt.render(Ye,Zt)};function yt(A,$,ce,te){w!==null&&A.isNodeMaterial&&w.setObject(te,A),Ae===!0&&de.setState(A,ce,!1),A.transparent===!0&&A.side===Hn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,zn(A,$,te),A.side=ls,A.needsUpdate=!0,zn(A,$,te),A.side=Hn):zn(A,$,te)}this.compile=function(A,$,ce=null){ce===null&&(ce=A),w!==null&&w.renderStart(A,$,ce),U=fe.get(ce),U.init($),I.push(U),ce.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(U.pushLight(ne),ne.castShadow&&U.pushShadow(ne))}),A!==ce&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(U.pushLight(ne),ne.castShadow&&U.pushShadow(ne))}),U.setupLights(),w!==null&&w.updateLights(U.state.lightsArray),Ue=this.localClippingEnabled,Ae=de.init(this.clippingPlanes,Ue),Ae===!0&&de.setGlobalState(this.clippingPlanes,$),w!==null&&N.render(U.state.shadowsArray,ce,$);let te=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){let Ne=Le[We];yt(Ne,ce,$,ne),te.add(Ne)}else yt(Le,ce,$,ne),te.add(Le)}),U=I.pop(),w!==null&&w.renderEnd(),te},this.compileAsync=function(A,$,ce=null){let te=this.compile(A,$,ce);return new Promise(ne=>{function Le(){if(te.forEach(function(We){let ze=Ze.get(We).currentProgram;(ze===void 0||ze.isReady())&&te.delete(We)}),te.size===0){ne(A);return}setTimeout(Le,10)}pt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Pt=null;function $t(A){Pt&&Pt(A)}function je(){on.stop()}function kt(){on.start()}let on=new Lf;on.setAnimationLoop($t),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(A){Pt=A,q.setAnimationLoop(A),A===null?on.stop():on.start()},q.addEventListener("sessionstart",je),q.addEventListener("sessionend",kt),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;w!==null&&w.renderStart(A,$);let ce=q.enabled===!0&&q.isPresenting===!0,te=_!==null&&(J===null||ce)&&_.begin(C,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera($),$=q.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,$,J),U=fe.get(A,I.length),U.init($),U.state.textureUnits=Qe.getTextureUnits(),I.push(U),Fe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Ie.setFromArrayCamera($):pe.setFromProjectionMatrix(Fe,ii,$.reversedDepth),Ue=this.localClippingEnabled,Ae=de.init(this.clippingPlanes,Ue),E=Ee.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let We=C.xr.getDepthSensingMesh();We!==null&&ln(We,$,-1/0,C.sortObjects)}ln(A,$,0,C.sortObjects),E.finish(),w!==null&&w.updateLights(U.state.lightsArray),C.sortObjects===!0&&E.sort(Ve,Oe),gt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,gt&&y.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&de.beginShadows();let ne=U.state.shadowsArray;if(N.render(ne,A,$),Ae===!0&&de.endShadows(),(te&&_.hasRenderPass())===!1){let We=E.opaque,Ne=E.transmissive;if(U.setupLights(),$.isArrayCamera){let ze=$.cameras;if(Ne.length>0)for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let bt=ze[Ke];Vn(We,Ne,A,bt)}gt&&y.render(A);for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let bt=ze[Ke];Tn(E,A,bt,bt.viewport)}}else Ne.length>0&&Vn(We,Ne,A,$),gt&&y.render(A),Tn(E,A,$)}J!==null&&W===0&&(Qe.updateMultisampleRenderTarget(J),Qe.updateRenderTargetMipmap(J)),te&&_.end(C),A.isScene===!0&&A.onAfterRender(C,A,$),F.resetDefaultState(),V=-1,j=null,I.pop(),I.length>0?(U=I[I.length-1],Qe.setTextureUnits(U.state.textureUnits),Ae===!0&&de.setGlobalState(C.clippingPlanes,U.state.camera)):U=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,w!==null&&w.renderEnd()};function ln(A,$,ce,te){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)U.pushLight(A),A.castShadow&&U.pushShadow(A);else if(A.isSprite){let We=$.isArrayCamera?Ie:pe;if(!A.frustumCulled||A.intersectsFrustum(We)){te&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Fe);let Ne=xe.update(A),ze=A.material;ze.visible&&E.push(A,Ne,ze,ce,Be.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let We=$.isArrayCamera?Ie:pe;if(!A.frustumCulled||A.intersectsFrustum(We)){let Ne=xe.update(A),ze=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Be.copy(Ne.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(Fe)),Array.isArray(ze)){let Ke=Ne.groups;for(let lt=0,bt=Ke.length;lt<bt;lt++){let Ye=Ke[lt],ct=ze[Ye.materialIndex];ct&&ct.visible&&E.push(A,Ne,ct,ce,Be.z,Ye,$)}}else ze.visible&&E.push(A,Ne,ze,ce,Be.z,null,$)}}}let Le=A.children;for(let We=0,Ne=Le.length;We<Ne;We++)ln(Le[We],$,ce,te)}function Tn(A,$,ce,te){let{opaque:ne,transmissive:Le,transparent:We}=A;U.setupLightsView(ce),Ae===!0&&de.setGlobalState(C.clippingPlanes,ce),te&&Pe.viewport(ae.copy(te)),ne.length>0&&en(ne,$,ce),Le.length>0&&en(Le,$,ce),We.length>0&&en(We,$,ce),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Vn(A,$,ce,te){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[te.id]===void 0){let Ye=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[te.id]=new rn(1,1,{generateMipmaps:!0,type:Ye?mn:Gn,minFilter:Vi,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Le=U.state.transmissionRenderTarget[te.id],We=te.viewport||ae;Le.setSize(We.z*C.transmissionResolutionScale,We.w*C.transmissionResolutionScale);let Ne=C.getRenderTarget(),ze=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(Le),C.getClearColor(re),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),gt&&y.render(ce);let lt=C.toneMapping;C.toneMapping=Ei;let bt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),U.setupLightsView(te),Ae===!0&&de.setGlobalState(C.clippingPlanes,te),en(A,ce,te),Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ct=0,Zt=$.length;ct<Zt;ct++){let Ot=$[ct],{object:zt,geometry:vn,material:Xe,group:En}=Ot;if(Xe.side===Hn&&zt.layers.test(te.layers)){let Lt=Xe.side;Xe.side=Rn,Xe.needsUpdate=!0,Wn(zt,ce,te,vn,Xe,En),Xe.side=Lt,Xe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le))}C.setRenderTarget(Ne,ze,Ke),C.setClearColor(re,ve),bt!==void 0&&(te.viewport=bt),C.toneMapping=lt}function en(A,$,ce){let te=$.isScene===!0?$.overrideMaterial:null;for(let ne=0,Le=A.length;ne<Le;ne++){let We=A[ne],{object:Ne,geometry:ze,group:Ke}=We,lt=We.material;lt.allowOverride===!0&&te!==null&&(lt=te),Ne.layers.test(ce.layers)&&Wn(Ne,$,ce,ze,lt,Ke)}}function Wn(A,$,ce,te,ne,Le){w!==null&&ne.isNodeMaterial&&w.setObject(A,ne),A.onBeforeRender(C,$,ce,te,ne,Le),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(C,$,ce,te,A,Le),ne.transparent===!0&&ne.side===Hn&&ne.forceSinglePass===!1?(ne.side=Rn,ne.needsUpdate=!0,C.renderBufferDirect(ce,$,te,ne,A,Le),ne.side=ls,ne.needsUpdate=!0,C.renderBufferDirect(ce,$,te,ne,A,Le),ne.side=Hn):C.renderBufferDirect(ce,$,te,ne,A,Le),A.onAfterRender(C,$,ce,te,ne,Le)}function ei(A){let $=0;for(let ce of A)ce.texture!==null&&$++;return $}function zn(A,$,ce){$.isScene!==!0&&($=ft);let te=Ze.get(A),ne=U.state.lights,Le=U.state.shadowsArray,We=ne.state.version,Ne=me.getParameters(A,ne.state,Le,$,ce,U.state.lightProbeGridArray),ze=me.getProgramCacheKey(Ne),Ke=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,te.fog=$.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=O.get(A.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",Me),Ke=new Map,te.programs=Ke,te.programVariants=new Map);let bt=Ke.get(ze);if(bt!==void 0){if(te.currentProgram===bt&&te.lightsStateVersion===We)return Ls(A,Ne),bt}else Ne.uniforms=me.getUniforms(A),w!==null&&A.isNodeMaterial&&w.build(A,ce,Ne),A.onBeforeCompile(Ne,C),bt=me.acquireProgram(Ne,ze),Ke.set(ze,bt),te.uniforms=Ne.uniforms;let Ye=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=de.uniform),Ls(A,Ne),te.needsLights=Ar(A),te.lightsStateVersion=We,te.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.sunLights.value=ne.state.sun,Ye.sunLightShadows.value=ne.state.sunShadow,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ye.sunShadowCascade.value=ne.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=ei(U.state.lightProbeGridArray),te.currentProgram=bt,te.uniformsList=null,bt}function Ri(A,$,ce,te,ne){let Le=Ze.get(A),We=Le.currentProgram.id+","+te+","+ne,Ne=Le.programVariants.get(We);return Ne===void 0?(Ne=zn(A,$,ce),Le.programVariants.set(We,Ne)):(Le.currentProgram=Ne,Le.uniformsList=null,Le.outputColorSpace=te,Le.toneMapping=ne),Ne}function Yi(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Ls(A,$){let ce=Ze.get(A);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function Ds(A,$,ce,te,ne){$.isScene!==!0&&($=ft),Qe.resetTextureUnits();let Le=$.fog,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?$.environment:null,Ne=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:St.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=O.get(te.envMap||We,ze),lt=te.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,bt=!!ce.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!ce.morphAttributes.position,ct=!!ce.morphAttributes.normal,Zt=!!ce.morphAttributes.color,Ot=Ei;te.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=C.toneMapping);let zt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,vn=zt!==void 0?zt.length:0,Xe=Ze.get(te),En=U.state.lights;if(Ae===!0&&(Ue===!0||A!==j)){let D=A===j&&te.id===V;de.setState(te,A,D)}let Lt=!1,oi=!1;te.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==En.state.version||ne.isBatchedMesh&&Xe.batching===!1||!ne.isBatchedMesh&&Xe.batching===!0||ne.isBatchedMesh&&Xe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Xe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Xe.instancing===!1||!ne.isInstancedMesh&&Xe.instancing===!0||ne.isSkinnedMesh&&Xe.skinning===!1||!ne.isSkinnedMesh&&Xe.skinning===!0||ne.isInstancedMesh&&Xe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Xe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Xe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Xe.instancingMorph===!1&&ne.morphTexture!==null||Xe.envMap!==Ke||te.fog===!0&&Xe.fog!==Le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==lt||Xe.vertexTangents!==bt||Xe.morphTargets!==Ye||Xe.morphNormals!==ct||Xe.morphColors!==Zt||Xe.morphTargetsCount!==vn||Xe.numLightProbeGrids!==ei(U.state.lightProbeGridArray)?Lt=!0:(Xe.outputColorSpace!==Ne||Xe.toneMapping!==Ot)&&(oi=!0):(Lt=!0,Xe.__version=te.version);let yn=Xe.currentProgram;(Lt===!0||oi===!0)&&(yn=oi===!0?Ri(te,$,ne,Ne,Ot):zn(te,$,ne),w&&te.isNodeMaterial&&w.onUpdateProgram(te,yn,Xe));let ds=!1,Cn=!1,Ci=!1,Rt=yn.getUniforms(),un=Xe.uniforms;if(Pe.useProgram(yn.program)&&(ds=!0,Cn=!0,Ci=!0),te.id!==V&&(V=te.id,Cn=!0),ds||j!==A){Pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(Z,"projectionMatrix",A.projectionMatrix),Rt.setValue(Z,"viewMatrix",A.matrixWorldInverse);let K=Rt.map.cameraPosition;K!==void 0&&K.setValue(Z,Je.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&Rt.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Rt.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Cn=!0,Ci=!0)}if(Xe.needsLights&&(En.state.sunShadowMap.length>0&&Rt.setValue(Z,"sunShadowMap",En.state.sunShadowMap,Qe),En.state.directionalShadowMap.length>0&&Rt.setValue(Z,"directionalShadowMap",En.state.directionalShadowMap,Qe),En.state.spotShadowMap.length>0&&Rt.setValue(Z,"spotShadowMap",En.state.spotShadowMap,Qe),En.state.pointShadowMap.length>0&&Rt.setValue(Z,"pointShadowMap",En.state.pointShadowMap,Qe)),ne.isSkinnedMesh){Rt.setOptional(Z,ne,"bindMatrix"),Rt.setOptional(Z,ne,"bindMatrixInverse");let D=ne.skeleton;D&&(D.boneTexture===null&&D.computeBoneTexture(),Rt.setValue(Z,"boneTexture",D.boneTexture,Qe))}ne.isBatchedMesh&&(Rt.setOptional(Z,ne,"batchingTexture"),Rt.setValue(Z,"batchingTexture",ne._matricesTexture,Qe),Rt.setOptional(Z,ne,"batchingIdTexture"),Rt.setValue(Z,"batchingIdTexture",ne._indirectTexture,Qe),Rt.setOptional(Z,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Rt.setValue(Z,"batchingColorTexture",ne._colorsTexture,Qe));let kn=ce.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&oe.update(ne,ce,yn),(Cn||Xe.receiveShadow!==ne.receiveShadow)&&(Xe.receiveShadow=ne.receiveShadow,Rt.setValue(Z,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=P_()),Cn){if(Rt.setValue(Z,"toneMappingExposure",C.toneMappingExposure),Xe.needsLights&&ti(un,Ci),Le&&te.fog===!0&&be.refreshFogUniforms(un,Le),be.refreshMaterialUniforms(un,te,Ce,$e,U.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let D=S,K=0;for(let ie of U.state.lightProbeGridArray)ie.texture!==null&&(D.textures[K]=ie.texture,D.min[K]=ie.boundingBox.min,D.max[K]=ie.boundingBox.max,D.resolution[K]=ie.resolution,K++);for(let ie in D)D[ie].length=K;un.probesSH.value=D.textures,un.probesMin.value=D.min,un.probesMax.value=D.max,un.probesResolution.value=D.resolution}vr.upload(Z,Yi(Xe),un,Qe)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(vr.upload(Z,Yi(Xe),un,Qe),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Rt.setValue(Z,"center",ne.center),Rt.setValue(Z,"modelViewMatrix",ne.modelViewMatrix),Rt.setValue(Z,"normalMatrix",ne.normalMatrix),Rt.setValue(Z,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let D=te.uniformsGroups;for(let K=0,ie=D.length;K<ie;K++){let ge=D[K];Y.update(ge,yn),Y.bind(ge,yn)}}return yn}function ti(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Ar(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,$,ce){let te=Ze.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ze.get(A.texture).__webglTexture=$,Ze.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ce,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ce=Ze.get(A);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ce=0){J=A,H=$,W=ce;let te=null,ne=!1,Le=!1;if(A){let Ne=Ze.get(A);if(Ne.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Z.FRAMEBUFFER,Ne.__webglFramebuffer),ae.copy(A.viewport),ye.copy(A.scissor),we=A.scissorTest,Pe.viewport(ae),Pe.scissor(ye),Pe.setScissorTest(we),V=-1;return}else if(Ne.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(Ne.__hasExternalTextures)Qe.rebindTextures(A,Ze.get(A.texture).__webglTexture,Ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Ne.__boundDepthTexture!==lt){if(lt!==null&&Ze.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Le=!0);let Ke=Ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[$])?te=Ke[$][ce]:te=Ke[$],ne=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?te=Ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[ce]:te=Ke,ae.copy(A.viewport),ye.copy(A.scissor),we=A.scissorTest}else ae.copy(He).multiplyScalar(Ce).floor(),ye.copy(nt).multiplyScalar(Ce).floor(),we=tt;if(ce!==0&&(te=X),Pe.bindFramebuffer(Z.FRAMEBUFFER,te)&&Pe.drawBuffers(A,te),Pe.viewport(ae),Pe.scissor(ye),Pe.setScissorTest(we),ne){let Ne=Ze.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ne.__webglTexture,ce)}else if(Le){let Ne=$;for(let ze=0;ze<A.textures.length;ze++){let Ke=Ze.get(A.textures[ze]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,ce,Ne)}}else if(A!==null&&ce!==0){let Ne=Ze.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ne.__webglTexture,ce)}V=-1};function fs(A){let $=Ze.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=vt.textureFormatReadable(A.format),$.__typeReadable=vt.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,ce,te,ne,Le,We,Ne=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze){Pe.bindFramebuffer(Z.FRAMEBUFFER,ze);try{let Ke=A.textures[Ne],lt=Ke.format,bt=Ke.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ne);let Ye=fs(Ke);if(Ye.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-te&&ce>=0&&ce<=A.height-ne&&Z.readPixels($,ce,te,ne,P.convert(lt),P.convert(bt),Le)}finally{let Ke=J!==null?Ze.get(J).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,$,ce,te,ne,Le,We,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze)if($>=0&&$<=A.width-te&&ce>=0&&ce<=A.height-ne){Pe.bindFramebuffer(Z.FRAMEBUFFER,ze);let Ke=A.textures[Ne],lt=Ke.format,bt=Ke.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ne);let Ye=fs(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ct),Z.bufferData(Z.PIXEL_PACK_BUFFER,Le.byteLength,Z.STREAM_READ),Z.readPixels($,ce,te,ne,P.convert(lt),P.convert(bt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Zt=J!==null?Ze.get(J).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,Zt);let Ot=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Ju(Z,Ot,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ct),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Le),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(ct),Z.deleteSync(Ot),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ce=0){let te=Math.pow(2,-ce),ne=Math.floor(A.image.width*te),Le=Math.floor(A.image.height*te),We=$!==null?$.x:0,Ne=$!==null?$.y:0;Qe.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ce,0,0,We,Ne,ne,Le),Pe.unbindTexture()},this.copyTextureToTexture=function(A,$,ce=null,te=null,ne=0,Le=0){let We,Ne,ze,Ke,lt,bt,Ye,ct,Zt,Ot=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(ce!==null)We=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,ze=ce.isBox3?ce.max.z-ce.min.z:1,Ke=ce.min.x,lt=ce.min.y,bt=ce.isBox3?ce.min.z:0;else{let Rt=Math.pow(2,-ne);We=Math.floor(Ot.width*Rt),Ne=Math.floor(Ot.height*Rt),A.isDataArrayTexture?ze=Ot.depth:A.isData3DTexture?ze=Math.floor(Ot.depth*Rt):ze=1,Ke=0,lt=0,bt=0}te!==null?(Ye=te.x,ct=te.y,Zt=te.z):(Ye=0,ct=0,Zt=0);let zt=P.convert($.format),vn=P.convert($.type),Xe;$.isData3DTexture?(Qe.setTexture3D($,0),Xe=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Qe.setTexture2DArray($,0),Xe=Z.TEXTURE_2D_ARRAY):(Qe.setTexture2D($,0),Xe=Z.TEXTURE_2D),Pe.activeTexture(Z.TEXTURE0),Pe.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Pe.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pe.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let En=Pe.getParameter(Z.UNPACK_ROW_LENGTH),Lt=Pe.getParameter(Z.UNPACK_IMAGE_HEIGHT),oi=Pe.getParameter(Z.UNPACK_SKIP_PIXELS),yn=Pe.getParameter(Z.UNPACK_SKIP_ROWS),ds=Pe.getParameter(Z.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,Ot.width),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ot.height),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ke),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,lt),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,bt);let Cn=A.isDataArrayTexture||A.isData3DTexture,Ci=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let Rt=Ze.get(A),un=Ze.get($),kn=Ze.get(Rt.__renderTarget),D=Ze.get(un.__renderTarget);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,kn.__webglFramebuffer),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let K=0;K<ze;K++)Cn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ze.get(A).__webglTexture,ne,bt+K),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ze.get($).__webglTexture,Le,Zt+K)),Z.blitFramebuffer(Ke,lt,Ke+We,lt+Ne,Ye,ct,Ye+We,ct+Ne,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||Ze.has(A)){let Rt=Ze.get(A),un=Ze.get($);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,k),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,z);for(let kn=0;kn<ze;kn++)Cn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Rt.__webglTexture,ne,bt+kn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,ne),Ci?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,Le,Zt+kn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,Le),ne!==0?Z.blitFramebuffer(Ke,lt,Ke+We,lt+Ne,Ye,ct,Ye+We,ct+Ne,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ci?Z.copyTexSubImage3D(Xe,Le,Ye,ct,Zt+kn,Ke,lt,We,Ne):Z.copyTexSubImage2D(Xe,Le,Ye,ct,Ke,lt,We,Ne);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ci?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(Xe,Le,Ye,ct,Zt,We,Ne,ze,zt,vn,Ot.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Xe,Le,Ye,ct,Zt,We,Ne,ze,zt,Ot.data):Z.texSubImage3D(Xe,Le,Ye,ct,Zt,We,Ne,ze,zt,vn,Ot):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Le,Ye,ct,We,Ne,zt,vn,Ot.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Le,Ye,ct,Ot.width,Ot.height,zt,Ot.data):Z.texSubImage2D(Z.TEXTURE_2D,Le,Ye,ct,We,Ne,zt,vn,Ot);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,En),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Lt),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,oi),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,yn),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,ds),Le===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Z.generateMipmap(Xe),Pe.unbindTexture()},this.initRenderTarget=function(A){Ze.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),Pe.unbindTexture()},this.resetState=function(){H=0,W=0,J=null,Pe.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Na=class i extends at{constructor(){let e=i.SkyShader,t=new hn({name:e.name,uniforms:xi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Rn,depthWrite:!1});super(new jt(1,1,1),t),this.isSky=!0}};Na.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new G},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},I_=new Es(-1,1,1,-1,0,1),Ah=class extends an{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}},L_=new Ah,us=class{constructor(e){this._mesh=new at(L_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,I_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ql=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yl=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $l=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(br),this.copyPass.material.blending=Gi,this.timer=new ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(a instanceof Ua?n=!0:a instanceof Yl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fa=class extends Kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Vf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sr=class i extends Kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new rn(r,a,{type:mn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new rn(r,a,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Vf;this.highPassUniforms=xi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xi.clone(br.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:br.vertexShader,fragmentShader:br.fragmentShader,premultipliedAlpha:!0,blending:pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Sr.BlurDirectionX=new _e(1,0);Sr.BlurDirectionY=new _e(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Zl=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=xi.clone(Oa.uniforms),this.material=new cr({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ga?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Kl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new an;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let f=0;f<d.count;++f)p.push(d.getX(f)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Wf(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][u]);let f=Wf(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function Wf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new nn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/t;for(let u=0,d=h.count;u<d;u++)for(let f=0;f<t;f++){let M=h.getComponent(u,f);o.setComponent(u+p,f,M)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Jn=(i,e,t)=>i<e?e:i>t?t:i,Tr=(i,e,t)=>i+(e-i)*t,Ut=(i,e)=>i+Math.random()*(e-i);var Er=i=>i[Math.floor(Math.random()*i.length)],Rh=Math.PI*2,Qn=(i,e)=>{let t=(e-i)%Rh;return t>Math.PI&&(t-=Rh),t<-Math.PI&&(t+=Rh),t};function Ht(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Jl=new et;function D_(i,e){Jl.set(e),i.index&&(i=i.toNonIndexed());let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n[s*3]=Jl.r,n[s*3+1]=Jl.g,n[s*3+2]=Jl.b;return i.setAttribute("color",new nn(n,3)),i.attributes.uv||i.setAttribute("uv",new nn(new Float32Array(t*2),2)),i}var Xf=new Et,qf=new dn,Yf=new Sn,$f=new G,N_=new G(1,1,1),It=class{constructor(){this.parts=[]}add(e,t,n=0,s=0,r=0,a=0,o=0,c=0){return e=D_(e,t),Yf.set(a,o,c),qf.setFromEuler(Yf),$f.set(n,s,r),Xf.compose($f,qf,N_),e.applyMatrix4(Xf),this.parts.push(e),this}box(e,t,n,s,r,a,o,c,l,h){return this.add(new jt(e,t,n),s,r,a,o,c,l,h)}cyl(e,t,n,s,r,a,o,c=12,l,h,p){return this.add(new fi(e,t,n,c),s,r,a,o,l,h,p)}sph(e,t,n,s,r,a=1,o=1,c=1,l=12){let h=new Ln(e,l,Math.max(6,l*.7|0));return h.scale(a,o,c),this.add(h,t,n,s,r)}cap(e,t,n,s,r,a,o,c,l){return this.add(new is(e,t,4,10),n,s,r,a,o,c,l)}cone(e,t,n,s,r,a,o=10,c,l,h){return this.add(new Ms(e,t,o),n,s,r,a,c,l,h)}merged(){if(!this.parts.length)return null;let e=Kl(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e.computeBoundingSphere(),e}mesh(e){return new at(this.merged(),e)}};function Wt(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ys(s);return n.color!==!1&&(a.colorSpace=fn),a.anisotropy=8,a.wrapS=a.wrapT=tr,a}function _i(i,e=1,t=0,n=0){let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let c=Math.abs(r.getX(o)),l=Math.abs(r.getY(o)),h=Math.abs(r.getZ(o)),p,u;l>=c&&l>=h?(p=s.getX(o),u=s.getZ(o)):c>=h?(p=s.getZ(o),u=s.getY(o)):(p=s.getX(o),u=s.getY(o)),a[o*2]=p/e+t,a[o*2+1]=u/e+n}return i.setAttribute("uv",new nn(a,2)),i}function jn(i,e,t,n,s=1,r=!0){let a=i.getImageData(0,0,e,t),o=a.data,c=Ht(s);for(let l=0;l<o.length;l+=4){let h=(c()-.5)*n;r?(o[l]+=h,o[l+1]+=h,o[l+2]+=h):(o[l]+=(c()-.5)*n,o[l+1]+=(c()-.5)*n,o[l+2]+=(c()-.5)*n)}i.putImageData(a,0,0)}var vi=(i,e,t)=>`hsl(${i},${e}%,${t}%)`;function Zf(){return Wt(256,256,(i,e,t)=>{let n=t/8;for(let r=0;r<8;r++){let a=r*n,o=i.createLinearGradient(0,a,0,a+n);o.addColorStop(0,"#f4f4f4"),o.addColorStop(.85,"#d8d8d8"),o.addColorStop(1,"#b8b8b8"),i.fillStyle=o,i.fillRect(0,a,e,n),i.fillStyle="rgba(0,0,0,.38)",i.fillRect(0,a+n-3,e,3),i.fillStyle="rgba(255,255,255,.5)",i.fillRect(0,a,e,1.5)}let s=Ht(7);i.strokeStyle="rgba(0,0,0,.05)";for(let r=0;r<260;r++){let a=s()*t,o=s()*e;i.beginPath(),i.moveTo(o,a),i.lineTo(o+20+s()*60,a+(s()-.5)),i.stroke()}jn(i,e,t,10,3)})}function Kf(){return Wt(512,512,(i,e,t)=>{let n=Ht(11),s=10,r=t/s;i.fillStyle="#3b2c24",i.fillRect(0,0,e,t);for(let a=0;a<s;a++){let o=-n()*60;for(;o<e;){let c=40+n()*50,l=22+n()*16,h=18+n()*14;i.fillStyle=vi(h,22+n()*14,l),i.fillRect(o,a*r,c-2,r-3);for(let p=0;p<40;p++)i.fillStyle=`rgba(${n()<.5?"0,0,0":"255,240,220"},${.08+n()*.12})`,i.fillRect(o+n()*c,a*r+n()*r,2,2);o+=c}i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,a*r+r-4,e,4)}jn(i,e,t,18,5)})}function Jf(){return Wt(512,512,(i,e,t)=>{i.fillStyle="#4d7a2a",i.fillRect(0,0,e,t);let n=Ht(21);for(let s=0;s<9e3;s++){let r=n()*e,a=n()*t,o=22+n()*26,c=70+n()*35;i.strokeStyle=vi(c,40+n()*25,o),i.lineWidth=1+n(),i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*4,a-4-n()*7),i.stroke()}jn(i,e,t,16,9)})}function Ch(i=!0){return Wt(512,512,(e,t,n)=>{e.fillStyle=i?"#202124":"#4a4b4e",e.fillRect(0,0,t,n);let s=Ht(i?31:32);for(let r=0;r<14e3;r++){let a=(i?40:70)+s()*70;e.fillStyle=`rgba(${a},${a},${a+4},${.25+s()*.5})`,e.fillRect(s()*t,s()*n,1+s()*1.6,1+s()*1.6)}if(!i){e.strokeStyle="rgba(20,20,20,.5)",e.lineWidth=2;for(let r=0;r<6;r++){e.beginPath();let a=s()*t,o=s()*n;e.moveTo(a,o);for(let c=0;c<8;c++)a+=(s()-.5)*50,o+=(s()-.5)*50,e.lineTo(a,o);e.stroke()}}jn(e,t,n,14,33)})}function Qf(){return Wt(512,512,(i,e,t)=>{i.fillStyle="#b7b3aa",i.fillRect(0,0,e,t);let n=Ht(41);for(let s=0;s<60;s++){let r=n()*e,a=n()*t,o=20+n()*70,c=i.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${n()<.5?"90,85,80":"230,228,220"},.12)`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<5e3;s++){let r=120+n()*90;i.fillStyle=`rgba(${r},${r},${r},.35)`,i.fillRect(n()*e,n()*t,1.5,1.5)}i.fillStyle="rgba(60,60,60,.45)",i.fillRect(0,0,e,2),i.fillRect(0,0,2,t),jn(i,e,t,10,43)})}function jf(){return Wt(256,256,(i,e,t)=>{i.fillStyle="#6d6b67",i.fillRect(0,0,e,t);let n=Ht(51);for(let s=0;s<1300;s++){let r=90+n()*120,a=n()*e,o=n()*t,c=2+n()*5;i.fillStyle=`rgb(${r},${r-4},${r-8})`,i.beginPath(),i.ellipse(a,o,c,c*(.6+n()*.4),n()*3,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.25)",i.beginPath(),i.arc(a-c*.3,o-c*.3,c*.35,0,7),i.fill()}})}function ed(){return Wt(256,256,(i,e,t)=>{i.fillStyle="#3a2618",i.fillRect(0,0,e,t);let n=Ht(52);for(let s=0;s<1600;s++)i.fillStyle=vi(18+n()*14,40,12+n()*18),i.save(),i.translate(n()*e,n()*t),i.rotate(n()*3),i.fillRect(-5,-1.2,6+n()*8,2.4),i.restore()})}function td(){return Wt(512,512,(i,e,t)=>{i.fillStyle="#3c3833",i.fillRect(0,0,e,t);let n=Ht(61),s=0;for(;s<t;){let r=14+n()*26,a=-n()*40;for(;a<e;){let o=40+n()*110,c=42+n()*30,l=25+n()*20;i.fillStyle=vi(l,8+n()*14,c),i.fillRect(a+2,s+2,o-3,r-3),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(a+2,s+2,o-3,3),i.fillStyle="rgba(0,0,0,.2)",i.fillRect(a+2,s+r-5,o-3,3),a+=o}s+=r}jn(i,e,t,22,63)})}function nd(i="#cfc2ad"){return Wt(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),jn(e,t,n,34,71)})}function id(){return Wt(256,256,(i,e,t)=>{let n=Ht(81),s=2,r=e/s;for(let a=0;a<s;a++)for(let o=0;o<s;o++)i.fillStyle=vi(36,20+n()*8,72+n()*6),i.fillRect(a*r,o*r,r,r);jn(i,e,t,14,83,!1),i.fillStyle="#8f877a";for(let a=0;a<=s;a++)i.fillRect(a*r-2,0,4,t),i.fillRect(0,a*r-2,e,4)})}function sd(){return Wt(512,512,(i,e,t)=>{let n=Ht(91),s=e/6;for(let r=0;r<6;r++){let a=-n()*200;for(;a<t;){let o=150+n()*250;i.fillStyle=vi(28+n()*8,40+n()*15,30+n()*14),i.fillRect(r*s,a,s-2,o-2);for(let c=0;c<30;c++)i.fillStyle=`rgba(0,0,0,${.05+n()*.08})`,i.fillRect(r*s+n()*s,a,1,o);a+=o}}jn(i,e,t,12,93)})}function rd(){return Wt(256,256,(i,e,t)=>{i.fillStyle="#c9a06a",i.fillRect(0,0,e,t);let n=Ht(101);for(let s=0;s<160;s++){let r=n()*e;i.strokeStyle=`rgba(${n()<.5?"120,80,40":"240,210,160"},${.1+n()*.15})`,i.lineWidth=1+n()*2,i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+(n()-.5)*20,t*.3,r+(n()-.5)*20,t*.7,r+(n()-.5)*10,t),i.stroke()}jn(i,e,t,10,103)})}function ad(){return Wt(128,128,(i,e,t)=>{i.fillStyle="#ededed",i.fillRect(0,0,e,t),jn(i,e,t,8,111)})}function od(){return Wt(128,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t),jn(i,e,t,30,121)})}function ld(){return Wt(256,256,(i,e,t)=>{i.fillStyle="#f2f2ef",i.fillRect(0,0,e,t);for(let n=0;n<4;n++){i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,n*64+61,e,3);for(let s=0;s<4;s++)i.strokeStyle="rgba(0,0,0,.12)",i.lineWidth=3,i.strokeRect(s*64+8,n*64+10,48,42)}jn(i,e,t,8,131)})}function cd(){return Wt(64,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t);for(let n=0;n<16;n++){let s=n*8;i.fillStyle="#efefef",i.fillRect(0,s,e,4),i.fillStyle="#8a8a8a",i.fillRect(0,s+5,e,3)}})}function hd(){return Wt(128,128,(i,e,t)=>{i.fillStyle="#f4f2ec",i.fillRect(0,0,e,t),i.fillStyle="rgba(0,0,0,.14)";for(let n=0;n<8;n++)i.fillRect(n*16,0,2,t)})}function Ba(i=1,e=95,t=32){return Wt(256,256,(n,s,r)=>{let a=Ht(i);for(let o=0;o<260;o++){let c=a()*6.283,l=Math.sqrt(a())*110,h=s/2+Math.cos(c)*l,p=r/2+Math.sin(c)*l*.9,u=7+a()*9;n.fillStyle=vi(e+(a()-.5)*26,45+a()*25,t+(a()-.3)*22),n.save(),n.translate(h,p),n.rotate(a()*6.3),n.beginPath(),n.ellipse(0,0,u,u*.55,0,0,7),n.fill(),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=1,n.beginPath(),n.moveTo(-u,0),n.lineTo(u,0),n.stroke(),n.restore()}})}function ud(){return Wt(64,256,(i,e,t)=>{let n=Ht(141);for(let s=0;s<3;s++){let r=14+s*18;i.strokeStyle="#5a6a2a",i.lineWidth=1.2,i.beginPath(),i.moveTo(r,0),i.quadraticCurveTo(r+(n()-.5)*10,t/2,r+(n()-.5)*8,t-4),i.stroke();for(let a=4;a<t-6;a+=4+n()*3){let o=r+(n()-.5)*6+a/t*(n()-.5)*6,c=n()<.5?-1:1,l=7+n()*8;i.fillStyle=vi(78+n()*22,45+n()*20,32+n()*22),i.save(),i.translate(o,a),i.rotate(c*(.25+n()*.4)),i.beginPath(),i.ellipse(c*l/2,0,l/2,1.6,0,0,7),i.fill(),i.restore()}}})}function fd(){let i=Wt(64,64,(e,t,n)=>{let s=e.createRadialGradient(32,32,0,32,32,30);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.22,"rgba(15,12,10,.95)"),s.addColorStop(.35,"rgba(60,50,40,.55)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return i.wrapS=i.wrapT=Fn,i}function dd(){let i=Wt(128,128,(e,t,n)=>{e.translate(64,64);for(let r=0;r<7;r++){e.rotate(Math.PI*2/7+.2);let a=e.createLinearGradient(0,0,60,0);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(1,"rgba(255,140,30,0)"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-7),e.lineTo(60,0),e.lineTo(0,7),e.fill()}let s=e.createRadialGradient(0,0,0,0,0,34);s.addColorStop(0,"rgba(255,255,240,1)"),s.addColorStop(.4,"rgba(255,200,90,.85)"),s.addColorStop(1,"rgba(255,120,0,0)"),e.fillStyle=s,e.fillRect(-64,-64,128,128)});return i.wrapS=i.wrapT=Fn,i}function pd(){let i=Wt(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return i.wrapS=i.wrapT=Fn,i}function Ql(i){return Wt(128,96,(e,t,n)=>{let s=Ht(i),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,vi(200+s()*30,50,65)),r.addColorStop(1,vi(30+s()*30,60,75)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=vi(100+s()*40,30,30),e.beginPath(),e.moveTo(0,n*.7);for(let a=0;a<=t;a+=8)e.lineTo(a,n*(.55+s()*.15));e.lineTo(t,n),e.lineTo(0,n),e.fill(),e.strokeStyle="#3a2a1a",e.lineWidth=8,e.strokeRect(0,0,t,n)})}function za(){return Wt(256,144,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#173a6a"),n.addColorStop(1,"#0a1428"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#ffd23f",i.font="900 28px Arial Black,Arial",i.textAlign="center",i.fillText("DUECK TV",e/2,t/2+4),i.fillStyle="#fff8",i.font="700 12px Arial",i.fillText("the duck is safe. probably.",e/2,t/2+26)})}function md(){let i=Wt(128,64,(e,t,n)=>{e.fillStyle="#000",e.fillRect(0,0,t,n);let s=Ht(151);for(let r=0;r<14;r++){let a=8+r*8.5+s()*4,o=26+s()*26,c=e.createLinearGradient(0,n,0,n-o);c.addColorStop(0,"#ffb040"),c.addColorStop(.15,"#ff8a10"),c.addColorStop(.6,"#e04a00"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.moveTo(a-6,n-6),e.quadraticCurveTo(a-5,n-o*.5,a+(s()-.5)*4,n-o),e.quadraticCurveTo(a+5,n-o*.5,a+6,n-6),e.fill()}e.fillStyle="#3a2a20",e.fillRect(0,n-7,t,7),e.fillStyle="#5a4030";for(let r=0;r<5;r++)e.fillRect(4+r*25,n-11,20,6)});return i.wrapS=i.wrapT=Fn,i}var Jt=8,se=.35,Se=3.25,_n=3,xd={value:0};function ot(i){return new Yt(i)}function Ph(i,e=.06,t=1.6){return i.onBeforeCompile=n=>{n.uniforms.uTime=xd,n.vertexShader=`uniform float uTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wp = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 wp = vec3(0.0);
      #endif
      float sway = sin(uTime * ${t.toFixed(2)} + wp.x * 0.35 + wp.z * 0.27) + 0.4 * sin(uTime * ${(t*2.3).toFixed(2)} + wp.x);
      float k = ${e.toFixed(3)} * WINDK;
      transformed.x += sway * k; transformed.z += cos(uTime * ${(t*.8).toFixed(2)} + wp.z * 0.3) * k * 0.6;`),i.userData.tweak&&i.userData.tweak(n)},i.customProgramCacheKey=()=>"windy"+e+"_"+t+"_"+(i.userData.key||""),i}function _d(i,e){let t={siding:Zf(),shingles:Kf(),grass:Jf(),asph:Ch(!0),street:Ch(!1),conc:Qf(),gravel:jf(),mulch:ed(),stone:td(),carpet:nd(),tile:id(),wood:sd(),maple:rd(),paint:ad(),leather:od(),gdoor:ld(),louver:cd(),bead:hd()},n={siding:[ot({color:"#857a64",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.72}),1.2],sidingW:[ot({color:"#e8e6e0",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.7}),1.2],trim:[ot({color:"#f2f0e8",roughness:.45}),1],shutter:[ot({color:"#4b2520",map:t.louver,roughness:.55}),.5],roof:[ot({color:"#ffffff",map:t.shingles,bumpMap:t.shingles,bumpScale:2,roughness:.92}),1.6],roofW:[ot({color:"#8a8a8a",map:t.shingles,roughness:.9}),1.6],dry:[ot({color:"#efebe2",map:t.paint,roughness:.9}),2],found:[ot({color:"#a09c93",map:t.conc,roughness:.95}),2],conc:[ot({color:"#ffffff",map:t.conc,roughness:.9}),3],asph:[ot({color:"#ffffff",map:t.asph,roughness:.55}),4],street:[ot({color:"#ffffff",map:t.street,roughness:.85}),6],gravel:[ot({color:"#ffffff",map:t.gravel,roughness:.9}),1.4],mulch:[ot({color:"#ffffff",map:t.mulch,roughness:1}),1.5],stone:[ot({color:"#ffffff",map:t.stone,bumpMap:t.stone,bumpScale:3,roughness:.9}),1.3],carpet:[ot({color:"#ffffff",map:t.carpet,roughness:1}),1],carpetB:[ot({color:"#c7c0d6",map:t.carpet,roughness:1}),1],tile:[ot({color:"#ffffff",map:t.tile,roughness:.35}),.9],wood:[ot({color:"#ffffff",map:t.wood,roughness:.45}),1.6],maple:[ot({color:"#ffffff",map:t.maple,roughness:.5}),.7],tan:[ot({color:"#b99f7d",map:t.paint,roughness:.85}),2],burg:[ot({color:"#701c22",map:t.paint,roughness:.8}),2],beige:[ot({color:"#ddd0bb",map:t.paint,roughness:.85}),2],blue:[ot({color:"#a8b8c6",map:t.paint,roughness:.85}),2],sage:[ot({color:"#b2bb98",map:t.paint,roughness:.85}),2],gwall:[ot({color:"#d9d7d0",map:t.paint,roughness:.95}),2],gdoor:[ot({color:"#ffffff",map:t.gdoor,roughness:.6}),2.3],bead:[ot({color:"#ffffff",map:t.bead,roughness:.7}),.5],counter:[ot({color:"#1d1e21",roughness:.42,metalness:.05}),1],steel:[ot({color:"#cfd2d6",roughness:.28,metalness:1}),1],black:[ot({color:"#121214",roughness:.5}),1]},s=ot({vertexColors:!0,roughness:.62}),r=ot({vertexColors:!0,roughness:.42,map:t.leather}),a=ot({vertexColors:!0,roughness:.25,metalness:.85}),o=new Ss({color:"#9db4c4",metalness:0,roughness:.04,transparent:!0,opacity:.26,depthWrite:!1,side:Hn,envMapIntensity:1.6}),c=ot({color:"#1d2830",roughness:.08,metalness:.6,envMapIntensity:1.4}),l=new Map,h=[],p=[],u=[],d=(x,R)=>{R.index&&(R=R.toNonIndexed());let P=l.get(x);P||l.set(x,P=[]),P.push(R)};function f(x,R,P,F,Y,Q,q,ue){if(Y<R&&([R,Y]=[Y,R]),Q<P&&([P,Q]=[Q,P]),q<F&&([F,q]=[q,F]),x){let he=new jt(Y-R,Q-P,q-F);he.translate((R+Y)/2,(P+Q)/2,(F+q)/2),_i(he,n[x][1]),d(x,he)}if(ue){let he={x0:R,y0:P,z0:F,x1:Y,y1:Q,z1:q,P:ue.includes("P"),R:ue.includes("R"),on:!0};return h.push(he),he}}function M(x,R,P,F,Y=[]){let Q=[],q=x;for(let ue of[...Y].sort((he,le)=>he.a0-le.a0)){let he=Math.max(ue.a0,x),le=Math.min(ue.a1,R);if(le<=he)continue;he>q&&Q.push([q,he,P,F]);let Me=Math.max(ue.y0,P),Te=Math.min(ue.y1,F);Me>P&&Q.push([he,le,P,Math.min(Me,F)]),Te<F&&Q.push([he,le,Math.max(Te,P),F]),q=le}return q<R&&Q.push([q,R,P,F]),Q.filter(ue=>ue[1]-ue[0]>.002&&ue[3]-ue[2]>.002)}function m(x,R,P){return{box(F,Y,Q,q,ue,he,le,Me){let Te=R+P*he,Re=R+P*le;return x==="z"?f(F,Y,q,Te,Q,ue,Re,Me):f(F,Te,q,Y,Re,ue,Q,Me)},pt(F,Y,Q){return x==="z"?new G(F,Y,R+P*Q):new G(R+P*Q,Y,F)}}}function g(x,R,P,F,Y,Q,q,ue,he="siding",le=0){let Me=m(x,R,P);for(let Te of M(F,Y,Math.max(se,le),Q,q))Me.box(he,Te[0],Te[1],Te[2],Te[3],-.045,0);for(let Te of M(F-.03,Y+.03,le,se,q))Me.box("found",Te[0],Te[1],Te[2],Te[3],-.06,.025);for(let Te of M(F,Y,le,Q,q))Me.box(null,Te[0],Te[1],Te[2],Te[3],-.2,0,"PR");for(let Te of ue)for(let Re of M(Math.max(F,Te.a0),Math.min(Y,Te.a1),Te.y0,Te.y1,q))Me.box(Te.k,Re[0],Re[1],Re[2],Re[3],-.2,-.165);Me.box("trim",F-.02,F+.11,se,Q,-.03,.025),Me.box("trim",Y-.11,Y+.02,se,Q,-.03,.025)}function b(x,R,P,F,Y,Q,q,ue,he,le=.12){let Me=m(x,R,-1),Te=m(x,R,1);for(let Re of M(P,F,Y,Q,q))Me.box(ue,Re[0],Re[1],Re[2],Re[3],0,le/2),Te.box(he,Re[0],Re[1],Re[2],Re[3],0,le/2),Te.box(null,Re[0],Re[1],Re[2],Re[3],-le/2,le/2,"PR");for(let Re of q){for(let yt of[Me,Te])yt.box("trim",Re.a0-.08,Re.a0,Y,Re.y1+.08,le/2,le/2+.02),yt.box("trim",Re.a1,Re.a1+.08,Y,Re.y1+.08,le/2,le/2+.02),yt.box("trim",Re.a0-.08,Re.a1+.08,Re.y1,Re.y1+.08,le/2,le/2+.02);Te.box("trim",Re.a0,Re.a0+.02,Y,Re.y1,-le/2,le/2),Te.box("trim",Re.a1-.02,Re.a1,Y,Re.y1,-le/2,le/2),Te.box("trim",Re.a0,Re.a1,Re.y1-.02,Re.y1,-le/2,le/2)}for(let Re of M(P,F,Y,Y+.1,q))Me.box("trim",Re[0],Re[1],Re[2],Re[3],le/2,le/2+.015),Te.box("trim",Re[0],Re[1],Re[2],Re[3],le/2,le/2+.015)}function L(x,R,P,F,Y,Q,q,ue={}){let he=m(x,R,P),le=Y-F,Me=q-Q,Te=.1;he.box("trim",F-Te,F,Q-.02,q+Te,-.03,.03),he.box("trim",Y,Y+Te,Q-.02,q+Te,-.03,.03),he.box("trim",F-Te-.03,Y+Te+.03,q+Te-.02,q+Te+.05,-.03,.05),he.box("trim",F-Te-.02,Y+Te+.02,Q-.06,Q,-.03,.07),ue.deco||(he.box("trim",F,F+.04,Q,q,-.2,0),he.box("trim",Y-.04,Y,Q,q,-.2,0),he.box("trim",F,Y,q-.04,q,-.2,0),he.box("trim",F,Y,Q,Q+.04,-.2,0),he.box("trim",F-.08,Y+.08,Q-.04,Q+.02,-.26,-.15),ue.door||he.box(null,F,Y,Q,q,-.2,0,"P"));let Re=ue.deco?.012:-.085;he.box("trim",F,Y,Q+Me*.5-.025,Q+Me*.5+.025,Re-.03,Re+.015);let yt=ue.cols||(le>1.4?4:2);if(ue.grid!==!1){for(let je=1;je<yt;je++){let kt=F+le*je/yt;he.box("trim",kt-.012,kt+.012,Q+Me*.5,q,Re-.01,Re+.012),ue.grid==="full"&&he.box("trim",kt-.012,kt+.012,Q,Q+Me*.5,Re-.01,Re+.012)}he.box("trim",F,Y,Q+Me*.75-.012,Q+Me*.75+.012,Re-.01,Re+.012)}le>1.6&&he.box("trim",(F+Y)/2-.04,(F+Y)/2+.04,Q,q,Re-.03,Re+.015);let Pt=new at(new sn(le,Me),ue.deco?c:o),$t=he.pt((F+Y)/2,(Q+q)/2,ue.deco?.008:-.1);if(Pt.position.copy($t),x==="x"&&(Pt.rotation.y=Math.PI/2),Pt.renderOrder=2,i.add(Pt),!ue.deco){let je=x==="z"?{x0:F,x1:Y,z0:R+P*-.11,z1:R+P*-.09}:{z0:F,z1:Y,x0:R+P*-.11,x1:R+P*-.09};je.x1<je.x0&&([je.x0,je.x1]=[je.x1,je.x0]),je.z1<je.z0&&([je.z0,je.z1]=[je.z1,je.z0]),je.y0=Q,je.y1=q,p.push({mesh:Pt,b:je,broken:!1,door:!!ue.door,center:$t})}if(ue.sh){let je=Math.min(.55,le*.46);he.box("shutter",F-Te-.05-je,F-Te-.05,Q-.02,q+.06,0,.04),he.box("shutter",Y+Te+.05,Y+Te+.05+je,Q-.02,q+.06,0,.04)}ue.blind&&he.box("maple",F+.02,Y-.02,q-Me*ue.blind,q-.03,-.24,-.22)}function S(x,R,P,F,Y,Q,q,ue,he,le=.4,Me={}){let Te=Math.atan2(F-Q,Y),Re=Math.cos(Te),yt=Math.sin(Te),Pt=(Y+le)/Re+.06,$t=he-ue,je=(Vn,en,Wn)=>{let ei=new jt(Pt,en,$t),zn=ei.attributes.position,Ri=new Float32Array(zn.count*2),Yi=n[Vn][1];for(let ti=0;ti<zn.count;ti++)Ri[ti*2]=(zn.getZ(ti)+(ue+he)/2)/Yi,Ri[ti*2+1]=-(zn.getX(ti)+Pt/2)*1/Yi;ei.setAttribute("uv",new nn(Ri,2));let Ls=q*(Pt/2-.06)*Re,Ds=F-(Pt/2-.06)*yt;return ei.translate(0,-en/2-Wn,0),ei.rotateZ(-q*Te),ei.translate(Ls,Ds,0),ei},kt=[["roof",je(Me.key||"roof",.09,0)]];Me.under&&kt.push([Me.under,je(Me.under,.02,.2)]);let on=q*(Y+le),ln=Q-le*(F-Q)/Y,Tn=new jt(.05,.22,$t);Tn.translate(on,ln-.08,0),_i(Tn,1),kt.push(["trim",Tn]);for(let[Vn,en]of kt)x==="x"&&en.rotateY(Math.PI/2),en.translate(R,0,P+(x==="z"?(ue+he)/2:0)),x==="x"&&en.translate((ue+he)/2,0,0),d(Vn,en)}function E(x,R,P,F,Y,Q,q,ue="siding"){let he=new di;he.moveTo(F,Q),he.lineTo(Y,Q),he.lineTo((F+Y)/2,q),he.lineTo(F,Q);let le=new ss(he,{depth:.045,bevelEnabled:!1});x==="z"?le.translate(0,0,P>0?R-.045:R):(le.rotateY(-Math.PI/2),le.translate(P>0?R:R+.045,0,0)),_i(le,n[ue][1]),d(ue,le);let Me=Math.hypot((Y-F)/2,q-Q),Te=Math.atan2(q-Q,(Y-F)/2);for(let Re of[-1,1]){let yt=new jt(Me+.3,.2,.06);yt.rotateZ(Re<0?Te:-Te),yt.translate((F+Y)/2+Re*(Y-F)/4,(Q+q)/2-.05,0),x==="z"?yt.translate(0,0,R+P*.05):(yt.rotateY(-Math.PI/2),yt.translate(R+P*.05,0,0)),_i(yt,1),d("trim",yt)}}let U=new sn(400,400,100,100);U.rotateX(-Math.PI/2);{let x=U.attributes.position,R=new Float32Array(x.count*3),P=Ht(5);for(let Y=0;Y<x.count;Y++){let Q=x.getX(Y),q=x.getZ(Y),ue=Math.sin(Q*.13+1.3)*Math.cos(q*.11)*.5+Math.sin(Q*.041-q*.057)*.5+(P()-.5)*.15,he=Jn(.35+ue*.45+(Q>0&&q>4&&q<34?.25:0),0,1);R[Y*3]=.8+he*.55,R[Y*3+1]=.95+he*.12,R[Y*3+2]=.75+he*.05}U.setAttribute("color",new nn(R,3));let F=U.attributes.uv;for(let Y=0;Y<F.count;Y++)F.setXY(Y,x.getX(Y)/3,x.getZ(Y)/3)}let v=new at(U,ot({map:t.grass,vertexColors:!0,roughness:.95,color:"#a9b98f"}));v.receiveShadow=!0,i.add(v);function I(x,R,P){let F=new di(R.map(([Q,q])=>new _e(Q,-q))),Y=new ua(F,12);Y.rotateX(-Math.PI/2),Y.translate(0,P,0),_i(Y,n[x][1]),d(x,Y)}f("street",-200,-.05,34.8,200,.012,46),f("conc",-200,0,34.5,200,.08,34.8),f("conc",-200,0,46,200,.08,46.3),I("asph",[[-5.7,34.6],[-1.1,34.6],[-.9,13],[-.35,6],[-.35,2.8],[-10.7,2.8],[-10.9,5.2],[-6.8,9.5],[-6,14]],.016),I("asph",[[15.1,34.6],[19.6,34.6],[19.6,-9.9],[13.05,-9.9],[13.05,-3],[15.1,.2]],.016);let _=[];for(let x=0;x<=24;x++){let R=x/24,P=-.2+R*13.4;_.push([P,P<5?3+(P+.2)/5.2*1.6+Math.sin(R*7)*.15:Jt+1.7+Math.sin(R*9)*.2])}I("gravel",[[-.2,.1],..._,[13.2,Jt],[5,Jt],[5,.1]],.03);for(let x=0;x<_.length-1;x++){let[R,P]=_[x],[F,Y]=_[x+1],Q=new jt(Math.hypot(F-R,Y-P)+.02,.07,.04);Q.rotateY(-Math.atan2(Y-P,F-R)),Q.translate((R+F)/2,.035,(P+Y)/2),_i(Q,1),d("black",Q)}{let x=[];for(let R=0;R<24;R++){let P=R/24*Math.PI*2;x.push([-14+Math.cos(P)*1.6,6+Math.sin(P)*1.6])}I("mulch",x,.025)}f("conc",-2.2,0,-13.6,5.2,se-.05,-10,"PR");let C=5.8,B=4.3,w=3.6,X=8.95,k=8.55,z=7.2,H=[{a0:-10,a1:-3,y0:se,y1:_n,k:"tan"}],W=[{a0:-7.5,a1:-5,y0:.95,y1:2.45},{a0:-8.35,a1:-7.35,y0:3.75,y1:5.2},{a0:-5.75,a1:-4.75,y0:3.75,y1:5.2},{a0:-1.9,a1:-1,y0:se,y1:2.45},{a0:2.1,a1:3.5,y0:.95,y1:2.45}];g("z",0,1,-10,-3,C,W,[...H,{a0:-10,a1:-3,y0:Se,y1:5.75,k:"blue"}]),g("z",0,1,-3,5,B,W,[{a0:-3,a1:5,y0:se,y1:_n,k:"beige"}]),L("z",0,1,-7.5,-5,.95,2.45,{blind:.3,cols:4}),L("z",0,1,-8.35,-7.35,3.75,5.2,{sh:1}),L("z",0,1,-5.75,-4.75,3.75,5.2,{sh:1}),L("z",0,1,2.1,3.5,.95,2.45,{sh:1,cols:3}),g("z",Jt,1,5,13,w,[{a0:6.2,a1:7.3,y0:.95,y1:2.45},{a0:10.7,a1:11.8,y0:.95,y1:2.45}],[{a0:5,a1:13,y0:.1,y1:_n,k:"gwall"}],"siding",0),L("z",Jt,1,6.2,7.3,.95,2.45,{sh:1}),L("z",Jt,1,10.7,11.8,.95,2.45,{sh:1}),g("x",5,-1,0,Jt,w,[{a0:2,a1:3.1,y0:.95,y1:2.45},{a0:5.2,a1:6.3,y0:.95,y1:2.45}],[{a0:0,a1:Jt,y0:.1,y1:_n,k:"gwall"}],"siding",0),L("x",5,-1,2,3.1,.95,2.45,{sh:1}),L("x",5,-1,5.2,6.3,.95,2.45,{sh:1});let V=[{a0:-8,a1:-6.8,y0:1.3,y1:2.35},{a0:-7.2,a1:-6.2,y0:3.75,y1:5.2},{a0:-2.4,a1:-1.4,y0:1.1,y1:2.35},{a0:.8,a1:2.8,y0:se,y1:2.45},{a0:8.4,a1:9.4,y0:1.2,y1:2.2}];g("z",-10,-1,-10,-3,C,V,[{a0:-10,a1:-3,y0:se,y1:_n,k:"burg"},{a0:-10,a1:-3,y0:Se,y1:5.75,k:"sage"}]),g("z",-10,-1,-3,5,B,V,[{a0:-3,a1:5,y0:se,y1:_n,k:"burg"}]),g("z",-10,-1,5,13,w,V,[{a0:5,a1:13,y0:.1,y1:_n,k:"gwall"}],"siding",0),L("z",-10,-1,-8,-6.8,1.3,2.35,{blind:.35}),L("z",-10,-1,-7.2,-6.2,3.75,5.2,{sh:1}),L("z",-10,-1,-2.4,-1.4,1.1,2.35,{}),L("z",-10,-1,8.4,9.4,1.2,2.2,{grid:!1}),L("z",-10,-1,.8,2.8,se,2.45,{door:!0,grid:!1});let j=[{a0:-1.3,a1:-.5,y0:1,y1:2.45},{a0:-8.6,a1:-7.6,y0:1.3,y1:2.35},{a0:-2.9,a1:-2,y0:3.75,y1:5.2},{a0:-8,a1:-7.1,y0:3.75,y1:5.2}];g("x",-10,-1,-10,0,C,j,[{a0:-5,a1:0,y0:se,y1:_n,k:"tan"},{a0:-10,a1:-5,y0:se,y1:_n,k:"burg"},{a0:-5,a1:0,y0:Se,y1:5.75,k:"blue"},{a0:-10,a1:-5,y0:Se,y1:5.75,k:"sage"}]);for(let x of j)L("x",-10,-1,x.a0,x.a1,x.y0,x.y1,{blind:x.y0<2?.3:0});g("x",13,1,-10,Jt,w,[{a0:-9.2,a1:-3.6,y0:.1,y1:2.4}],[{a0:-10,a1:Jt,y0:.1,y1:_n,k:"gwall"}],"siding",0);{let x=m("x",13,1);x.box("trim",-9.35,-9.2,.1,2.5,-.2,.03),x.box("trim",-3.6,-3.45,.1,2.5,-.2,.03),x.box("trim",-9.35,-3.45,2.4,2.55,-.2,.03)}f("gdoor",10.4,2.42,-9.15,12.95,2.47,-3.65),f("black",10.4,2.47,-6.5,12.9,2.52,-6.3),E("z",0,1,-10,-3,C,X),E("z",-10,-1,-10,-3,C,X),E("z",Jt,1,5,13,w,z),E("z",-10,-1,5,13,w,z),E("x",5,1,-10,0,B,k),E("x",-3,-1,-10,0,B,k),L("z",0,1,-6.9,-6.1,7,7.8,{deco:1,grid:!1}),f("shutter",-6.85,7.05,.02,-6.15,7.75,.06),L("z",Jt,1,8.5,9.5,4.3,5.5,{deco:1}),S("z",-6.5,0,X,3.5,C,-1,-10.4,.4,.4),S("z",-6.5,0,X,3.5,C,1,-10.4,.4,0),S("x",0,-5,k,5,B,-1,-3,5.35,.4,{under:"dry"}),S("x",0,-5,k,5,B,1,-3,5.35,.4,{under:"dry"}),S("z",9,0,z,4,w,-1,-10.35,Jt+.35,0),S("z",9,0,z,4,w,1,-10.35,Jt+.35,.35);for(let x of[-.6,2.2]){let P=B+.3825,F=6.15,Y=-(F-B)/.85,Q=.62;f("siding",x-Q,P-.05,-.45-.04,x+Q,F,-.45);for(let q of[-1,1]){let ue=new di;ue.moveTo(-.45,P-.05),ue.lineTo(-.45,F),ue.lineTo(Y,F),ue.lineTo(-.45,P-.05);let he=new ss(ue,{depth:.04,bevelEnabled:!1});he.rotateY(-Math.PI/2),he.translate(x+q*Q+(q>0?0:.04),0,0),_i(he,1.2),d("siding",he)}E("z",-.45,1,x-Q-.02,x+Q+.02,F,F+.55),S("z",x,0,F+.55,Q,F,-1,Y-.1,-.45+.18,.12),S("z",x,0,F+.55,Q,F,1,Y-.1,-.45+.18,.12),L("z",-.45,1,x-.38,x+.38,P+.25,F-.18,{deco:1,cols:2})}f("conc",-10.15,0,0,-.45,se,2.75,"PR");for(let x of[-9.85,-7,-4.1,-.75])f("trim",x-.11,se,2.34,x+.11,2.9,2.56,"PR"),f("trim",x-.15,se,2.3,x+.15,se+.18,2.6),f("trim",x-.15,2.75,2.3,x+.15,2.9,2.6);f("trim",-10.15,2.9,2.3,-.45,3.12,2.62),f("bead",-10.15,3.08,0,-.45,3.12,2.6),S("x",0,0,3.62,2.6,3.15,-1,-10.25,-.35,.3);let ae=new Gt;ae.position.set(-1.9,se,-.1),i.add(ae);{let x=new It;x.box(.9,2.1,.05,"#ece9e1",.45,1.05,0);for(let[P,F]of[[.55,.7],[1.55,.8]])for(let Y of[.25,.65])x.box(.3,F,.02,"#ddd9ce",Y,P,.03),x.box(.3,F,.02,"#ddd9ce",Y,P,-.03);x.sph(.035,"#c9a45a",.8,1,.06),x.sph(.035,"#c9a45a",.8,1,-.06),x.box(.05,.08,.03,"#c9a45a",.8,1.12,.06);let R=x.mesh(a);R.castShadow=!0,ae.add(R)}let ye=f(null,-1.9,se,-.18,-1,2.45,-.02,"PR");f("trim",-2,se,-.2,-1.9,2.55,.03),f("trim",-1,se,-.2,-.9,2.55,.03),f("trim",-2,2.45,-.2,-.9,2.55,.03);{let x=new It;x.box(.16,.26,.14,"#18181a",0,0,0),x.box(.11,.18,.1,"#ffe2a0",0,0,.03),x.cone(.13,.08,"#18181a",0,.17,0,4);let R=x.mesh(ot({vertexColors:!0,roughness:.5,emissive:"#3a2a10"}));R.position.set(-2.25,1.85,.1),i.add(R)}{let x=new It;x.box(.02,.12,.09,"#111",0,0,0),x.box(.02,.12,.09,"#111",0,0,.12);let R=x.mesh(s);R.position.set(-.63,2.4,2.42),i.add(R)}for(let[x,R]of[[-8.7,.25],[-7.65,-.15]]){let P=new It,F="#1c2420";for(let Q=0;Q<6;Q++)P.box(.09,.03,.55,F,-.25+Q*.1,.38,.02,-.12);for(let Q=0;Q<6;Q++)P.box(.08,.75,.025,F,-.25+Q*.1,.78,-.33-(Q%2?.01:0),-.35);for(let Q of[-1,1])P.box(.12,.025,.62,F,Q*.38,.6,.02),P.box(.04,.6,.04,F,Q*.38,.3,.27),P.box(.04,.4,.04,F,Q*.3,.2,-.22);let Y=P.mesh(s);Y.position.set(x,se,1.3),Y.rotation.y=R,Y.castShadow=!0,i.add(Y),f(null,x-.45,se,.95,x+.45,se+.7,1.65,"P")}{let x=new It;x.cyl(.3,.3,.03,"#2a2a2a",0,.72,0,20),x.cyl(.02,.02,.7,"#2a2a2a",0,.36,0),x.cyl(.2,.22,.02,"#2a2a2a",0,.01,0);for(let P of[-1,1]){x.cyl(.2,.2,.03,"#c9c9c4",P*.6,.45,0,14);for(let F of[0,1.6,3.2,4.8])x.cyl(.012,.012,.45,"#c9c9c4",P*.6+Math.cos(F)*.15,.22,Math.sin(F)*.15);x.box(.36,.4,.03,"#c9c9c4",P*.6+P*.17,.66,0,0,Math.PI/2)}let R=x.mesh(a);R.position.set(-5.2,se,1.5),R.castShadow=!0,i.add(R),f(null,-6,se,1.2,-4.4,se+.75,1.8,"P")}for(let x of[-7,-4.1]){let R=new It;R.cyl(.004,.004,.4,"#222",0,-.2,0),R.cyl(.2,.13,.18,"#3a2a1e",0,-.48,0);let P=Ht(x*9|0);for(let Y=0;Y<26;Y++){let Q=P()*6.3,q=P()*.2;R.sph(.06+P()*.04,Y%3?"#3f7a2a":P()<.5?"#e05a9a":"#f2f2f2",Math.cos(Q)*q,-.38+P()*.12-(q>.15?P()*.2:0),Math.sin(Q)*q,1,1,1,6)}let F=R.mesh(s);F.position.set(x,2.9,2.2),i.add(F)}f("found",-10,0,-10,5,se-.05,0,"PR"),f("carpet",-10,se-.05,-5,-3,se,0),f("wood",-3,se-.05,-5,5,se,0),f("tile",-10,se-.05,-10,5,se,-5),f("conc",5,0,-10,13,.1,Jt,"PR");let we=(x,R,P,F,Y)=>{f("dry",x,_n,R,P,Se-.05,F,"PR"),f(Y,x,Se-.05,R,P,Se,F)};we(-10,-10,-3,0,"carpet"),we(-3,-10,.4,0,"carpetB"),we(.4,-10,4,-4.9,"carpetB"),we(.4,-3.8,4,0,"carpetB"),we(4,-10,5,0,"carpetB"),f("dry",5,_n,-10,13,3.08,Jt,"R"),f("dry",-10,5.75,-10,-3,5.83,0,"R"),f("dry",-3,5.75,-8.15,5,5.82,-1.85,"R"),f(null,-3,4.62,-1.85,5,5.8,-.6,"R"),f(null,-3,4.62,-9.4,5,5.8,-8.15,"R"),b("x",-3,-5,0,se,_n,[{a0:-3.8,a1:-1.4,y0:se,y1:2.45}],"tan","beige"),b("z",-5,-10,-3,se,_n,[{a0:-7,a1:-4,y0:se,y1:2.45}],"burg","tan"),b("z",-5,-3,5,se,_n,[{a0:-2.5,a1:-.5,y0:se,y1:2.45}],"burg","beige"),b("x",5,-10,-5,.1,_n,[{a0:-8.8,a1:-7.9,y0:.1,y1:2.15}],"burg","gwall"),b("x",5,-5,0,.1,_n,[],"beige","gwall"),b("x",-3,-10,0,Se,5.75,[{a0:-3.4,a1:-2.5,y0:Se,y1:Se+2.1}],"blue","beige"),b("z",-5,-10,-3,Se,5.75,[{a0:-5,a1:-4.1,y0:Se,y1:Se+2.1}],"sage","blue"),b("z",-.6,-3,5,Se,4.62,[],"beige","beige"),b("z",-9.4,-3,5,Se,4.62,[],"beige","beige"),b("x",4.94,-10,0,Se,5.75,[],"beige","beige");let re=15,ve=.4,De=4,$e=(De-ve)/re,Ce=(Se-se)/re;for(let x=0;x<re;x++){let R=ve+x*$e,P=se+Ce*(x+1);f(null,R,se,-4.9,De,P,-3.8,"PR"),f("wood",R,P-.04,-4.9,R+$e+.02,P,-3.8),f("trim",R,P-Ce,-3.82,R+$e,P-.04,-3.8),f("trim",R-.005,P-Ce,-4.9,R+.015,P-.04,-3.82)}{let x=new di;x.moveTo(ve,se),x.lineTo(De,se),x.lineTo(De,Se-.1),x.lineTo(ve,se);let R=new ss(x,{depth:.02,bevelEnabled:!1});R.translate(0,0,-3.8),_i(R,2),d("beige",R)}let Ve=(x,R,P,F,Y,Q)=>{f("trim",x,Q-.06,R,P,Q,F,"P");let q=Math.max(2,Math.round(Math.hypot(P-x,F-R)/.14));for(let ue=0;ue<=q;ue++){let he=x+(P-x)*ue/q,le=R+(F-R)*ue/q;f("trim",he-.017,Y,le-.017,he+.017,Q-.05,le+.017)}};Ve(ve,-3.8,De,-3.7,Se,Se+.95),Ve(ve-.1,-4.9,ve,-3.7,Se,Se+.95),Ve(ve,-5,De,-4.9,Se,Se+.95);for(let x=0;x<re;x+=1){let R=ve+x*$e+$e/2,P=se+Ce*(x+1);f("trim",R-.017,P,-3.86,R+.017,P+.9,-3.83)}{let x=Math.hypot(De-ve,Se-se),R=new jt(x,.06,.07);R.rotateZ(Math.atan2(Se-se,De-ve)),R.translate((ve+De)/2,(se+Se)/2+.95,-3.845),_i(R,1),d("trim",R)}f("trim",De-.06,se,-3.9,De+.04,Se+1,-3.8);let Oe=new It,He=new It,nt=new It,tt=(x,R,P,F,Y,Q,q,ue,he="PR")=>{x.box(Y-R,Q-P,q-F,ue,(R+Y)/2,(P+Q)/2,(F+q)/2),he&&f(null,R,P,F,Y,Q,q,he)};f("stone",-10,se,-3.6,-9.4,_n,-1.4,"PR"),f("black",-9.42,se+.25,-3,-9.38,se+.95,-2),f("maple",-9.45,1.72,-3.75,-9.15,1.8,-1.25),f("conc",-10,se,-3.9,-9,se+.06,-1.1);{let x=md(),R=new at(new sn(.85,.5),ot({color:"#000",emissive:"#ffffff",emissiveMap:x,emissiveIntensity:2.4,transparent:!0,alphaMap:x}));R.userData.fire=1,u.fire=R,R.rotation.y=Math.PI/2,R.position.set(-9.37,se+.52,-2.5),i.add(R);let P=new at(new sn(1.1,.6),ot({map:Ql(3),roughness:.6}));P.rotation.y=Math.PI/2,P.position.set(-9.39,2.2,-2.5),i.add(P)}let pe=(x,R,P)=>{Oe.cyl(.08,.06,.25,"#7a3a2a",x,R+.12,P,10);for(let F=0;F<9;F++)Oe.sph(.05,F%2?"#c03a2a":"#3a6a2a",x+Math.sin(F*2.1)*.12,R+.32+F%3*.06,P+Math.cos(F*2.1)*.12,1,1,1,6)};pe(-9.3,1.8,-1.9),tt(Oe,-9.95,se,-4.75,-9.45,se+.55,-3.75,"#2a1c14");{let x=new at(new sn(1,.58),ot({map:za(),emissive:"#ffffff",emissiveMap:za(),emissiveIntensity:.35,roughness:.2}));x.rotation.y=Math.PI/2,x.position.set(-9.6,se+.95,-4.25),i.add(x),Oe.box(.06,.62,1.06,"#101010",-9.64,se+.95,-4.25)}let Ie=(x,R,P,F,Y)=>{He.box(P-x,.42,F-R,"#5a2a1a",(x+P)/2,se+.21,(R+F)/2);let Q=Y[1]==="z"?"x":"z",q=Y[0]==="+"?-1:1;if(Q==="x"){let ue=q<0?R+.12:F-.12;He.box(P-x,.5,.24,"#4e2416",(x+P)/2,se+.62,ue);for(let he of[x+.1,P-.1])He.box(.2,.25,F-R,"#4e2416",he,se+.55,(R+F)/2);for(let he=0;he<3;he++)He.box((P-x-.4)/3-.02,.12,F-R-.3,"#61301e",x+.2+(he+.5)*(P-x-.4)/3,se+.47,(R+F)/2-q*.1)}else{let ue=q<0?x+.12:P-.12;He.box(.24,.5,F-R,"#4e2416",ue,se+.62,(R+F)/2);for(let he of[R+.1,F-.1])He.box(P-x,.25,.2,"#4e2416",(x+P)/2,se+.55,he);for(let he=0;he<3;he++)He.box(P-x-.3,.12,(F-R-.4)/3-.02,"#61301e",(x+P)/2-q*.1,se+.47,R+.2+(he+.5)*(F-R-.4)/3)}f(null,x,se,R,P,se+.85,F,"PR")};Ie(-8.6,-.95,-5.7,-.12,"-z"),Ie(-9.2,-4.85,-7.3,-4,"+z"),He.box(.8,.4,.8,"#3e1c10",-7.25,se+.2,-2.55),f(null,-7.65,se,-2.95,-6.85,se+.4,-2.15,"P"),He.box(.15,.06,.6,"#7a2a1a",-5.95,se+.53,-.6);for(let[x,R]of[[-9.3,-.5],[-5.3,-.4]])Oe.cyl(.02,.02,1.45,"#222",x,se+.73,R),Oe.cyl(.15,.15,.02,"#222",x,se+.01,R),Oe.cyl(.13,.2,.3,"#efe4c8",x,se+1.5,R,14);Oe.box(2.6,.01,1.9,"#7a5a3c",-7,se+.005,-2.6);{let x=new It;x.cyl(.02,.02,.3,"#555",0,-.15,0),x.cyl(.12,.1,.12,"#555",0,-.32,0),x.sph(.12,"#f4e8c8",0,-.42,0,1,.6,1);for(let P=0;P<5;P++){let F=P/5*Math.PI*2;x.box(.6,.015,.14,"#6b4a2a",Math.cos(F)*.4,-.3,Math.sin(F)*.4,0,-F,.08)}let R=x.mesh(s);R.position.set(-6.5,_n,-2.5),i.add(R),u.fan=R}tt(Oe,4.5,se,-2.6,4.9,se+.8,-1.2,"#3a2a1e"),Oe.box(.02,.9,.7,"#c8d6e0",4.93,1.7,-1.9),pe(4.7,se+.8,-1.9);let Ae=(x,R,P,F)=>{f("maple",x,se,R,P,se+.88,F,"PR"),f("counter",x-(F-R>.7?0:.02),se+.88,R-.02,P+.02,se+.92,F+.02)};Ae(-9.95,-9.95,-6.1,-9.35),Ae(-5.1,-9.95,-4.35,-9.35),Ae(-9.95,-9.35,-9.35,-6.8),f("steel",-6.1,se,-9.95,-5.12,se+.9,-9.3,"PR"),f("black",-6.1,se+.9,-9.95,-5.12,se+.94,-9.35),f("steel",-6.1,se+1.45,-9.95,-5.12,se+1.85,-9.55,"R"),f("black",-5.9,se+1.52,-9.555,-5.45,se+1.78,-9.54),f("steel",-4.3,se,-9.95,-3.35,se+1.82,-9.2,"PR"),f("black",-3.83,se+.1,-9.205,-3.82,se+1.75,-9.19);for(let x of[-3.88,-3.77])f("steel",x-.015,se+.7,-9.18,x+.015,se+1.3,-9.15);f("black",-4.15,se+1.15,-9.2,-3.98,se+1.45,-9.18);let Ue=(x,R)=>{f("maple",x,se+1.45,-9.95,R,se+2.3,-9.62);let P=Math.max(1,Math.round((R-x)/.45));for(let F=0;F<P;F++){let Y=x+(R-x)*F/P;f("maple",Y+.03,se+1.49,-9.62,Y+(R-x)/P-.03,se+2.26,-9.6)}};Ue(-9.95,-8.15),Ue(-6.65,-6.1),Ue(-5.1,-4.35),Ue(-4.3,-3.35),f("maple",-9.95,se+1.45,-9.35,-9.62,se+2.3,-8.65);for(let x=0;x<9;x++){let R=-9.95+x*.43;if(R>-6.2)break;f("maple",R+.03,se+.08,-9.35,R+.4,se+.84,-9.33)}f("steel",-7.75,se+.86,-9.85,-7.05,se+.93,-9.45),nt.cyl(.015,.015,.3,"#ccc",-7.4,se+1.08,-9.85),nt.cyl(.012,.012,.18,"#ccc",-7.4,se+1.22,-9.76,8,Math.PI/2),f("maple",-7.7,se,-7.7,-5.55,se+.9,-6.6,"PR"),f("counter",-7.85,se+.9,-7.8,-5.4,se+.95,-6.3);for(let x of[-7.25,-6.6,-5.95]){Oe.cyl(.19,.19,.06,"#9a6a3a",x,se+.68,-6.05,14);for(let[R,P]of[[-1,-1],[1,-1],[-1,1],[1,1]])Oe.cyl(.018,.018,.68,"#7a4a2a",x+R*.12,se+.34,-6.05+P*.12,6);f(null,x-.2,se,-6.25,x+.2,se+.7,-5.85,"P")}Oe.cyl(.14,.12,.1,"#e8d8a8",-6.8,se+1,-7.1,14);for(let x=0;x<4;x++)Oe.sph(.045,"#ffd23f",-6.8+Math.sin(x)*.06,se+1.07,-7.1+Math.cos(x)*.06,1.6,.8,1,6);tt(Oe,1.2,se+.72,-7.6,3,se+.76,-6.4,"#5a3a22","P");for(let[x,R]of[[1.25,-7.55],[2.95,-7.55],[1.25,-6.45],[2.95,-6.45]])Oe.box(.06,.72,.06,"#4a2e1a",x,se+.36,R);f(null,1.2,se,-7.6,3,se+.76,-6.4,"P");for(let[x,R,P]of[[1.6,-8,0],[2.6,-8,0],[1.6,-6,Math.PI],[2.6,-6,Math.PI]]){let F=new It;F.box(.42,.05,.42,"#5a3a22",0,.46,0);for(let[Q,q]of[[-1,-1],[1,-1],[-1,1],[1,1]])F.box(.04,.46,.04,"#4a2e1a",Q*.18,.23,q*.18);F.box(.42,.5,.04,"#4a2e1a",0,.74,-.19);let Y=F.mesh(s);Y.position.set(x,se,R),Y.rotation.y=P,Y.castShadow=!0,i.add(Y),f(null,x-.22,se,R-.22,x+.22,se+.5,R+.22,"P")}{let x=new It,R="#9aa1a8";x.box(4.5,.62,1.8,R,0,.6,0),x.box(2.4,.55,1.62,R,-.15,1.18,0),x.box(2.3,.48,1.64,"#1a2026",-.15,1.2,0),x.box(.05,.2,1.5,"#d8d8d8",2.26,.65,0),x.box(.05,.2,1.5,"#7a1010",-2.26,.7,0);for(let[F,Y]of[[1.45,.86],[-1.45,.86],[1.45,-.86],[-1.45,-.86]])x.cyl(.34,.34,.24,"#141414",F,.34,Y,16,Math.PI/2),x.cyl(.2,.2,.25,"#bfc3c8",F,.34,Y,12,Math.PI/2);let P=x.mesh(ot({vertexColors:!0,roughness:.25,metalness:.6}));P.position.set(9.3,.1,-7.7),P.castShadow=!0,i.add(P),f(null,7.05,.1,-8.6,11.55,1.35,-6.8,"PR")}for(let x=0;x<4;x++)f("maple",5.3,.1+.15+x*.5,-9.95,8.6,.1+.18+x*.5,-9.45);for(let x of[5.35,6.95,8.55])f("black",x-.03,.1,-9.95,x+.03,2,-9.45);f(null,5.3,.1,-9.95,8.6,2,-9.45,"PR");{let x=Ht(77);for(let R=0;R<12;R++){let P=5.5+x()*2.9,F=.28+Math.floor(x()*4)*.5,Y=["#c84a2a","#2a5ac8","#e8c84a","#3a8a3a","#6a6a6a"][R%5];Oe.box(.25+x()*.3,.2+x()*.2,.35,Y,P,F+.12,-9.7)}}tt(Oe,5.15,.1,-5.2,5.75,.95,-3.2,"#6a4a2a");for(let x=0;x<6;x++)Oe.box(.04,.2,.02,"#888",5.1,1.5+x%2*.25,-5+x*.3);nt.cyl(.3,.3,1.5,"#d8d8d0",12.4,.85,.3),f(null,12.1,.1,0,12.7,1.6,.6,"PR");{let x=new It;x.box(1.8,.12,.9,"#1a1a1a",0,.75,0),x.box(1.72,.01,.82,"#f4f4f4",0,.815,0),x.box(.01,.012,.82,"#c02020",0,.82,0),x.cyl(.04,.04,.02,"#c02020",-.6,.83,.1),x.cyl(.04,.04,.02,"#2040c0",.55,.83,-.1);for(let[P,F]of[[-1,-1],[1,-1],[-1,1],[1,1]])x.box(.08,.7,.08,"#1a1a1a",P*.8,.35,F*.38);x.box(1.8,.08,.06,"#c02020",0,.62,.45),x.box(1.8,.08,.06,"#c02020",0,.62,-.45);let R=x.mesh(s);R.position.set(2.5,Se,-2.5),R.castShadow=!0,i.add(R),f(null,1.6,Se,-2.95,3.4,Se+.82,-2.05,"PR")}Fe(-.6,-7.4,.3,-5.4);function Fe(x,R,P,F){He.box(P-x,.42,F-R,"#2e2e34",(x+P)/2,Se+.21,(R+F)/2),He.box(.24,.5,F-R,"#26262c",P-.12,Se+.62,(R+F)/2);for(let Y of[R+.1,F-.1])He.box(P-x,.25,.2,"#26262c",(x+P)/2,Se+.55,Y);f(null,x,Se,R,P,Se+.85,F,"PR")}tt(Oe,-2.95,Se,-7,-2.55,Se+.5,-5.8,"#4a3020");{let x=new at(new sn(1,.58),ot({map:za(),emissive:"#fff",emissiveMap:za(),emissiveIntensity:.4}));x.rotation.y=Math.PI/2,x.position.set(-2.72,Se+.88,-6.4),i.add(x),Oe.box(.05,.62,1.06,"#101010",-2.76,Se+.88,-6.4)}tt(Oe,-1.7,Se,-6.8,-1.1,Se+.42,-6,"#5a3a22");for(let x of[-8.9,-8.3]){tt(Oe,4.5,Se,x-.28,4.88,Se+1.3,x+.28,"#6a4a2a","PR");let R=Ht(x*100|0);for(let P=0;P<4;P++)for(let F=0;F<6;F++)Oe.box(.2,.18+R()*.08,.05+R()*.03,["#8a2a2a","#2a4a8a","#e8d8b0","#3a6a3a","#222"][Math.floor(R()*5)],4.62,Se+.15+P*.31,x-.2+F*.08)}Oe.cyl(.32,.32,.04,"#222",-2,Se+1,-1.6,16),Oe.cyl(.04,.04,1,"#222",-2,Se+.5,-1.6),Oe.cyl(.22,.25,.03,"#222",-2,Se+.015,-1.6);for(let[x,R]of[[-2.45,-1.6],[-1.55,-1.6]])Oe.cyl(.16,.16,.05,"#2a2a2a",x,Se+.75,R,12),Oe.cyl(.025,.025,.75,"#888",x,Se+.37,R);f(null,-2.5,Se,-2,-1.5,Se+1,-1.2,"P"),Oe.box(3.2,.01,2.2,"#6a2a2a",.5,Se+.005,-6.4);let Je=(x,R,P,F,Y)=>{tt(Oe,x,Se,R,P,Se+.55,F,"#f4f2ea"),Oe.box(P-x-.3,.06,F-R+.02,Y,(x+P)/2+.15,Se+.56,(R+F)/2),Oe.box(.1,1.1,F-R+.1,"#4a2e1a",x+.05,Se+.55,(R+F)/2),Oe.box(.4,.14,.6,"#fff",x+.35,Se+.63,R+.4),Oe.box(.4,.14,.6,"#fff",x+.35,Se+.63,F-.4)};Je(-9.95,-3.5,-7.8,-1.5,"#3a5a8a"),tt(Oe,-9.95,Se,-4.2,-9.45,Se+.55,-3.7,"#4a2e1a"),tt(Oe,-9.95,Se,-1.3,-9.45,Se+.55,-.8,"#4a2e1a"),tt(Oe,-6.4,Se,-4.9,-4.9,Se+.95,-4.4,"#4a2e1a"),Je(-9.95,-8.8,-8.4,-7,"#8a3a5a"),tt(Oe,-4,Se,-9.9,-3.2,Se+.75,-9.3,"#6a4a2a");{let x=new at(new sn(.9,.6),ot({map:Ql(9)}));x.position.set(-6.5,Se+1.5,-4.93),i.add(x);let R=new at(new sn(.7,.5),ot({map:Ql(17)}));R.rotation.y=-Math.PI/2,R.position.set(-3.08,1.6,-.9),i.add(R)}{let x=new It;x.cyl(.55,.55,.04,"#2a2a2a",0,.72,0,20),x.cyl(.03,.03,.72,"#2a2a2a",0,.36,0),x.cyl(.02,.02,2.2,"#ddd",0,1.1,0),x.cone(1.3,.5,"#1f5a3a",0,2,0,8);let R=x.mesh(s);R.position.set(-.4,se-.05,-12),R.castShadow=!0,i.add(R),f(null,-.95,se,-12.55,.15,se+.75,-11.45,"PR")}{let x=new It;x.box(1.2,.5,.6,"#151515",0,.95,0),x.cyl(.3,.3,1.2,"#151515",0,1.2,0,14,0,0,Math.PI/2);for(let P of[-.5,.5])x.box(.05,.7,.5,"#333",P,.35,0);let R=x.mesh(a);R.position.set(4.2,se-.05,-12.4),R.castShadow=!0,i.add(R),f(null,3.5,se,-12.75,4.9,se+1.4,-12.05,"PR")}for(let[x,R]of[[Oe,s],[He,r],[nt,a]]){let P=x.mesh(R);P.castShadow=!0,P.receiveShadow=!0,i.add(P)}let Be=new G(2.6,Se,-7.9),ft=new Ss({color:"#e89a10",metalness:1,roughness:.28,emissive:"#7a4a00",emissiveIntensity:.35,envMapIntensity:1.3}),gt=new Gt;{let x=new at(new Ln(.2,32,24),ft);x.scale.set(1.25,.85,1),x.position.set(0,.16,0);let R=new at(new Ln(.12,28,20),ft);R.position.set(.17,.38,0);let P=new at(new Ln(.07,20,12),ft);P.scale.set(1.3,.45,.9),P.position.set(.3,.36,0);let F=new at(new Ms(.08,.16,16),ft);F.rotation.z=1.1,F.position.set(-.25,.26,0);let Y=ot({color:"#111",roughness:.2});for(let Q of[-1,1]){let q=new at(new Ln(.022,10,8),Y);q.position.set(.24,.43,Q*.075),gt.add(q)}for(let Q of[x,R,P,F])Q.castShadow=!0,gt.add(Q)}let _t=new Gt;_t.position.set(Be.x,Be.y+1.12,Be.z),_t.add(gt),i.add(_t);{let x=new It;x.box(.62,.1,.62,"#2a2a2e",0,.05,0),x.box(.46,.9,.46,"#efeee8",0,.55,0),x.box(.6,.08,.6,"#2a2a2e",0,1.04,0),x.box(.3,.06,.012,"#c9a45a",0,.75,.236);let R=x.mesh(ot({vertexColors:!0,roughness:.35,metalness:.2}));R.position.copy(Be),R.castShadow=!0,R.receiveShadow=!0,i.add(R),f(null,Be.x-.31,Se,Be.z-.31,Be.x+.31,Se+1.08,Be.z+.31,"PR");let P=new at(new jt(.56,.62,.56),new Ss({color:"#d8e6ee",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:.5}));P.position.set(Be.x,Se+1.39,Be.z),i.add(P),_t.userData.case=P}let Z=Ba(3,96,34),Vt=Ba(8,88,30),pt=Ba(13,350,28),vt=ud(),Pe=Ba(21,80,40),Ft=(x,R)=>{let P=Ph(ot({map:x,alphaTest:.45,side:Hn,roughness:.8}),R);return P.defines={WINDK:"1.0"},P},Ze=x=>new hr({depthPacking:th,map:x,alphaTest:.45}),Qe=new It;function O(x,R,P,F=.05){let Y=new sn(P,P),Q=new ki(Y,Ft(x,F),R.length),q=new Et,ue=new dn,he=new Sn,le=new et;return R.forEach((Me,Te)=>{he.set(Me.rx,Me.ry,Me.rz),ue.setFromEuler(he),q.compose(new G(Me.x,Me.y,Me.z),ue,new G(Me.s,Me.s,Me.s)),Q.setMatrixAt(Te,q),le.setHSL(.27+(Me.h||0),.4,.42+(Me.l||0)),Q.setColorAt(Te,le.set("#ffffff").multiplyScalar(.8+(Me.l||0)*2))}),Q.castShadow=!0,Q.receiveShadow=!0,Q.customDepthMaterial=Ze(x),i.add(Q),Q}function T(x,R,P,F,Y=Z,Q=170){let q=Ht(F);Qe.cyl(.09*P,.16*P,3.2*P,"#5b4a3a",x,1.6*P,R,8);for(let he=0;he<5;he++){let le=q()*6.3,Me=1.4*P;Qe.cyl(.03*P,.07*P,Me,"#5b4a3a",x+Math.cos(le)*Me*.3,3*P+he*.2*P,R+Math.sin(le)*Me*.3,6,Math.sin(le)*.7,0,-Math.cos(le)*.7)}let ue=[];for(let he=0;he<Q;he++){let le=q()*2-1,Me=q()*6.283,Te=Math.cbrt(q()),Re=Math.sqrt(1-le*le);ue.push({x:x+Math.cos(Me)*Re*Te*2.1*P,y:4*P+le*Te*2*P,z:R+Math.sin(Me)*Re*Te*2.1*P,rx:q()*3,ry:q()*3,rz:q()*3,s:(.8+q()*.5)*P,l:(q()-.5)*.15})}O(Y,ue,1.5),f(null,x-.15*P,0,R-.15*P,x+.15*P,3*P,R+.15*P,"PR")}function ee(x,R){let P=Ht(99);Qe.cyl(.18,.3,2.6,"#4e4236",x,1.3,R,10);for(let yt=0;yt<6;yt++){let Pt=yt/6*6.3+P()*.5;Qe.cyl(.05,.12,2.6,"#4e4236",x+Math.cos(Pt)*.7,3.4,R+Math.sin(Pt)*.7,6,Math.sin(Pt)*.6,0,-Math.cos(Pt)*.6)}let F=new sn(.7,1);F.translate(0,-.5,0);let Y=e?260:520,Q=Ph(ot({map:vt,alphaTest:.4,side:Hn,roughness:.8}),0,1.2);Q.defines={WINDK:"1.0"},Q.userData.key="willow",Q.userData.tweak=yt=>{yt.vertexShader=yt.vertexShader.replace("float k = 0.000 * WINDK;","float k = -position.y * 0.18;")};let q=new ki(F,Q,Y),ue=new Et,he=new dn,le=new Sn,Me=3.6,Te=3.4;for(let yt=0;yt<Y;yt++){let Pt=P()*6.283,$t=Me*Math.pow(P(),.45),je=Math.sqrt(Math.max(0,1-$t/Me*($t/Me))),kt=Te+je*3+P()*.25,on=Math.max(.8,(kt-.5)*(.35+(1-je)*.6)*(.75+P()*.35));le.set((P()-.5)*.15,P()*3.2,(P()-.5)*.15),he.setFromEuler(le),ue.compose(new G(x+Math.cos(Pt)*$t,kt,R+Math.sin(Pt)*$t),he,new G(.9+P()*.4,on,1)),q.setMatrixAt(yt,ue)}q.castShadow=!0,q.receiveShadow=!0,q.customDepthMaterial=Ze(vt),i.add(q),f(null,x-.3,0,R-.3,x+.3,3,R+.3,"PR");let Re=[];for(let yt=0;yt<70;yt++){let Pt=P(),$t=P()*6.283,je=Me*.85*Math.sqrt(Pt);Re.push({x:x+Math.cos($t)*je,y:Te+Math.sqrt(Math.max(0,1-Pt))*2.9+P()*.3,z:R+Math.sin($t)*je,rx:P()*3,ry:P()*3,rz:P()*3,s:1.1+P()*.5,l:.05})}O(Pe,Re,1.6,.03)}function xe(x,R,P,F,Y,Q=1){let q=Ht(Y),ue=[];for(let he=0;he<14;he++){let le=q()*6.3,Me=q()*P*.6;ue.push({x:x+Math.cos(le)*Me,y:P*Q*(.45+q()*.6),z:R+Math.sin(le)*Me,rx:q()*3,ry:q()*3,rz:q()*3,s:P*(.9+q()*.4),l:(q()-.5)*.1})}return ue}ee(-14,6),T(2.2,3.3,.95,4,Z,150);{let x=[],R=[],P=Ht(55);for(let[F,Y,Q]of[[.8,1.2,.75],[4,1.9,.65],[4.2,3.9,.55],[8.4,Jt+.9,.6],[12.4,Jt+.8,.7],[-.1,1.9,.5]])x.push(...xe(F,Y,Q,Vt,F*13|0,1.4));for(let[F,Y,Q]of[[6,Jt+.9,.6],[9.6,Jt+1,.65],[11.1,Jt+.8,.55],[3,2.6,.45]])R.push(...xe(F,Y,Q,pt,F*17|0,1.1));O(Vt,x,1,.02),O(pt,R,.9,.02)}let me=Ht(31);for(let[x,R,P]of[[-24,-18,1.4],[-30,12,1.2],[24,-22,1.5],[30,16,1],[-8,-26,1.6],[10,-30,1.3],[-40,-6,1.5],[44,-10,1.4],[-20,58,1.3],[18,60,1.5],[52,55,1.2],[-55,52,1.4]])T(x,R,P,me()*1e3|0,me()<.5?Z:Vt,e?90:140);{let x=Qe.mesh(ot({vertexColors:!0,roughness:.95}));x.castShadow=!0,i.add(x)}function be(x,R,P,F,Y,Q,q=0){let ue=new Gt;ue.position.set(x,0,R),ue.rotation.y=q,i.add(ue);let he=n[Y][0],le=n[Q][0],Me=new jt(P,5.6,F);Me.translate(0,2.8,0),_i(Me,1.2);let Te=new at(Me,he);Te.castShadow=Te.receiveShadow=!0,ue.add(Te);let Re=new di;Re.moveTo(-P/2-.4,0),Re.lineTo(P/2+.4,0),Re.lineTo(0,2.8),Re.lineTo(-P/2-.4,0);let yt=new ss(Re,{depth:F+.6,bevelEnabled:!1});yt.translate(0,5.6,-F/2-.3);let Pt=yt.attributes.position,$t=new Float32Array(Pt.count*2);for(let ln=0;ln<Pt.count;ln++)$t[ln*2]=Pt.getZ(ln)/1.6,$t[ln*2+1]=(Pt.getY(ln)+Math.abs(Pt.getX(ln)))/1.6;yt.setAttribute("uv",new nn($t,2));let je=new at(yt,le);je.castShadow=!0,ue.add(je);for(let ln of[F/2+.01])for(let[Tn,Vn]of[[-P/4,1.6],[P/4,1.6],[-P/4,4.2],[P/4,4.2],[0,4.2]]){let en=new at(new sn(1,1.3),c);en.position.set(Tn,Vn,ln),ue.add(en);let Wn=new at(new sn(1.2,1.5),n.trim[0]);Wn.position.set(Tn,Vn,ln-.005),ue.add(Wn)}let kt=new at(new sn(2.6,2.3),n.gdoor[0]);kt.position.set(P/2-1.8,1.15,F/2+.01),ue.add(kt);let on=Math.abs(Math.sin(q))>.5;h.push({x0:x-(on?F:P)/2,y0:0,z0:R-(on?P:F)/2,x1:x+(on?F:P)/2,y1:8,z1:R+(on?P:F)/2,P:!0,R:!0,on:!0})}be(31,-5,10,11,"sidingW","roofW"),be(-33,-4,11,10,"siding","roof"),be(-14,62,12,10,"sidingW","roof",Math.PI),be(16,63,11,10,"siding","roofW",Math.PI),f(null,-48,0,-40,-47,6,50,"P"),f(null,47,0,-40,48,6,50,"P"),f(null,-48,0,-41,48,6,-40,"P"),f(null,-48,0,49,48,6,50,"P");for(let[x,R]of l){let P=Kl(R,!1);R.forEach(Y=>Y.dispose());let F=new at(P,n[x][0]);F.castShadow=!["street","asph","gravel","mulch","carpet","carpetB","tile","wood","bead"].includes(x),F.receiveShadow=!0,i.add(F)}let Ee=(x,R,P,F,Y,Q="#ffd9a8")=>{let q=new Ts(Q,F*.42,Y,1.4);return q.position.set(x,R,P),i.add(q),u.push(q),q};Ee(-6.5,2.2,-2.5,14,9),Ee(-5.5,2.25,-7.5,14,10),Ee(1.2,2.2,-2.4,10,8),Ee(9,2.4,-5,12,10,"#e8f0ff"),Ee(.5,5,-5,16,10),Ee(-6.5,5,-4.6,10,9);let fe=Ee(Be.x,Se+2.3,Be.z+1.1,2.6,4,"#ffd070");e&&u.slice(3,6).forEach(x=>{x.intensity=0,x.visible=!1});let de=[[-3.5,33,0],[-3.3,20,0],[-5.5,6.5,0],[-5.5,1.5,se],[-1.45,1.2,se],[-13,1,0],[-13,-14,0],[1.8,-14.5,0],[1.8,-11.2,se],[16.5,-14,0],[16.5,-6.4,0],[16.5,4,0],[17,30,0],[-1.45,-.9,se],[1.2,-2.2,se],[-3,-2.6,se],[-5.8,-2.6,se],[-5.5,-5,se],[-4,-8.2,se],[-1.5,-5,se],[1.8,-9.25,se],[5,-8.35,se],[6.2,-5.9,.1],[9.8,-5,.1],[13,-5,.1],[-.25,-4.35,se],[4.45,-4.35,Se],[4.45,-6.2,Se],[0,-6.4,Se],[-2.2,-4,Se],[0,-2.4,Se],[-3,-2.95,Se],[-6.2,-2.5,Se],[-4.55,-5,Se],[-6,-7.4,Se]].map(([x,R,P],F)=>({i:F,x,z:R,y:P,nb:[]})),N=[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,8],[7,9],[9,10],[10,11],[11,1],[11,12],[12,0],[4,13,"door"],[13,14],[14,25],[14,15],[15,16],[16,17],[17,18],[14,19],[19,18],[18,20],[20,8,"slider"],[20,21],[21,22],[22,23],[23,24],[24,10],[25,26],[26,27],[27,28],[28,29],[29,30],[29,31],[31,32],[32,33],[33,34]];for(let[x,R,P]of N)de[x].nb.push({j:R,gate:P}),de[R].nb.push({j:x,gate:P});let y=p.find(x=>x.door);y.block=f(null,.8,se,-10.2,2.8,2.45,-9.8,"P");let oe={boxes:h,glass:p,nav:de,lights:u,duckRoot:_t,duckLight:fe,DUCK:Be,door:ae,doorBox:ye,slider:y,doorOpen:!1,spawn:new G(-3.5,0,32.5),van:new G(-6.5,0,38.6),frontDoor:new G(-1.45,se,.55),medkits:[new G(-4.6,se,-9),new G(-2.2,Se,-8.4),new G(-9.2,Se,-6)],ammo:[new G(6.2,.1,-9.1),new G(3.9,Se,-1.2),new G(-8.8,se,-6)],guards:[[-5.5,se,1.6,0,[3,2]],[1.8,0,-14.5,3.1,[7,6]],[16.5,0,-6.4,1.6,[10,11]],[-6,se,-1.8,-1.2,null],[-3.5,se,-7.6,2.2,null],[10.2,.1,-4.6,1.2,null],[2.4,se,-1.4,.4,null],[-6.8,Se,-3.2,.6,null],[-5.5,Se,-7.8,1,null],[-1,Se,-6.6,-.6,null],[.6,Se,-2,.2,null],[4,Se,-7.4,-2.6,null]],inside(x){return x.x>-10&&x.x<13&&x.z>-10&&x.z<(x.x>5?Jt:0)&&x.y>-.5},openDoor(){oe.doorOpen||(oe.doorOpen=!0,ye.on=!1)},update(x,R){xd.value=R,oe.doorOpen&&ae.rotation.y<1.62&&(ae.rotation.y=Math.min(1.62,ae.rotation.y+x*3.2)),u.fan&&(u.fan.rotation.y+=x*3),u.fire&&(u.fire.material.emissiveIntensity=2.2+Math.sin(R*13)*.25+Math.sin(R*31)*.15)}};return oe}function vd(i,e,t){if(!t)return null;let n=new an,s=[],r=[],a=Ht(17);for(let g=0;g<4;g++){let b=g/4*Math.PI+a()*.5,L=(a()-.5)*.18,S=(a()-.5)*.18,E=.16+a()*.14,U=.035,v=(a()-.5)*.12,I=Math.cos(b)*U,_=Math.sin(b)*U,C=L+Math.cos(b+1.5)*v,B=S+Math.sin(b+1.5)*v;s.push(L-I,0,S-_,L+I,0,S+_,C,E,B);let w=[.025,.05,.01],X=[.11,.19,.035];r.push(...w,...w,...X),s.push(L+I,0,S+_,L-I,0,S-_,C,E,B),r.push(...w,...w,...X)}n.setAttribute("position",new At(s,3)),n.setAttribute("color",new At(r,3)),n.computeVertexNormals();let o=n.attributes.normal;for(let g=0;g<o.count;g++)o.setXYZ(g,0,1,0);let c=Ph(new Yt({vertexColors:!0,roughness:1}),0,2);c.defines={WINDK:"1.0"},c.userData.key="grass",c.userData.tweak=g=>{g.vertexShader=g.vertexShader.replace("float k = 0.000 * WINDK;","float k = position.y * 0.25;")};let l=new ki(n,c,t),h=new Et,p=new dn,u=new Sn,d=new et,f=(g,b)=>b>34.3||g>-10.6&&g<13.3&&b>-10.3&&b<(g>4.8?Jt+.2:2.9)||b>2.7&&b<34.6&&g>-6.2+(b<14?-(14-b)*.55:0)&&g<-.8+(b<13?.5:0)||g>15&&g<19.7&&b<34.6&&b>-10||g>-.4&&g<13.3&&b<(g<5?5:Jt+2)&&b>0||g>-2.3&&g<5.3&&b<-9.9&&b>-13.7||Math.hypot(g+14,b-6)<1.7,M=0,m=0;for(;M<t&&m<t*4;){m++;let g=(a()-.5)*84,b=-36+a()*70;if(f(g,b))continue;let L=.8+a()*.7;u.set(0,a()*6.3,0),p.setFromEuler(u),h.compose(new G(g,0,b),p,new G(L,L*(.8+a()*.5),L)),l.setMatrixAt(M,h);let S=g>0&&b>4?.25:0;d.setRGB(.85+S+a()*.2,.95+a()*.1,.7+a()*.15),l.setColorAt(M,d),M++}return l.count=M,l.receiveShadow=!0,l.frustumCulled=!1,i.add(l),l}function yd(){let i=new It,e="#17181b";i.box(5.4,1.9,2.05,e,0,1.35,0),i.box(1.2,1,2,e,2.6,.9,0),i.box(.9,.75,1.9,"#1c2630",2.75,1.75,0),i.box(1.2,.6,2.07,"#1c2630",1.7,1.9,0),i.box(.1,.25,1.9,"#d8d8d8",3.21,.85,0);for(let[s,r]of[[2,.95],[-1.8,.95],[2,-.95],[-1.8,-.95]])i.cyl(.42,.42,.3,"#0c0c0c",s,.42,r,18,Math.PI/2),i.cyl(.24,.24,.31,"#6a6a6a",s,.42,r,12,Math.PI/2);i.box(.08,.2,2,"#8a1010",-2.72,1.1,0);let t=i.mesh(new Yt({vertexColors:!0,roughness:.3,metalness:.55})),n=U_();for(let s of[-1,1]){let r=new at(new sn(2.8,1.2),new Yt({map:n,transparent:!0,roughness:.4}));r.position.set(-.7,1.45,s*1.03),s<0&&(r.rotation.y=Math.PI),t.add(r)}return t.castShadow=!0,t}function U_(){let i=document.createElement("canvas");i.width=512,i.height=220;let e=i.getContext("2d");e.fillStyle="#ffc52e",e.beginPath(),e.ellipse(100,130,70,48,0,0,7),e.fill(),e.beginPath(),e.arc(150,70,38,0,7),e.fill(),e.fillStyle="#ff8c1a",e.beginPath(),e.ellipse(196,76,26,12,0,0,7),e.fill(),e.fillStyle="#111",e.beginPath(),e.arc(160,60,6,0,7),e.fill(),e.fillStyle="#ffc52e",e.font="900 54px Arial Black, Arial",e.fillText("QUACK &",230,95),e.fillText("SONS",230,150),e.font="700 26px Arial",e.fillStyle="#ddd",e.fillText("PLUMBING \xB7 24/7",232,190);let t=new ys(i);return t.colorSpace=fn,t}function Md(){let i=new It,e="#0b0b0d";i.box(4.9,1,2,e,0,.95,0),i.box(3.2,.8,1.9,e,-.4,1.85,0),i.box(3.1,.6,1.92,"#141b22",-.4,1.9,0),i.box(.08,.18,1.6,"#e8e8e8",2.46,1.05,0);for(let n of[-1,1])i.box(.06,.12,.25,"#2a5aff",2.47,1.25,n*.5);for(let[n,s]of[[1.6,.95],[-1.6,.95],[1.6,-.95],[-1.6,-.95]])i.cyl(.45,.45,.32,"#0a0a0a",n,.45,s,18,Math.PI/2),i.cyl(.26,.26,.33,"#444",n,.45,s,12,Math.PI/2);let t=i.mesh(new Yt({vertexColors:!0,roughness:.2,metalness:.7}));return t.castShadow=!0,t}function bd(i){let e=i.boxes;function t(l,h,p,u){let d=0;for(let f=0;f<e.length;f++){let M=e[f];if(!M.on||!M.P||M.y1>u+.45+.01||M.y1<=d)continue;let m=l<M.x0?M.x0:l>M.x1?M.x1:l,g=h<M.z0?M.z0:h>M.z1?M.z1:h;(l-m)*(l-m)+(h-g)*(h-g)<p*p&&(d=M.y1)}return d}function n(l,h,p,u){let d=99;for(let f=0;f<e.length;f++){let M=e[f];if(!M.on||!M.P||M.y0<u||M.y0>=d)continue;let m=l<M.x0?M.x0:l>M.x1?M.x1:l,g=h<M.z0?M.z0:h>M.z1?M.z1:h;(l-m)*(l-m)+(h-g)*(h-g)<p*p&&(d=M.y0)}return d}function s(l,h,p){let u=!1;for(let d=0;d<2;d++)for(let f=0;f<e.length;f++){let M=e[f];if(!M.on||!M.P||M.y1<=l.y+.45||M.y0>=l.y+p||l.x+h<M.x0||l.x-h>M.x1||l.z+h<M.z0||l.z-h>M.z1)continue;let m=l.x<M.x0?M.x0:l.x>M.x1?M.x1:l.x,g=l.z<M.z0?M.z0:l.z>M.z1?M.z1:l.z,b=l.x-m,L=l.z-g,S=b*b+L*L;if(!(S>=h*h))if(u=!0,S>1e-9){let E=Math.sqrt(S),U=(h-E)/E;l.x+=b*U,l.z+=L*U}else{let E=l.x-M.x0,U=M.x1-l.x,v=l.z-M.z0,I=M.z1-l.z,_=Math.min(E,U,v,I);_===E?l.x=M.x0-h:_===U?l.x=M.x1+h:_===v?l.z=M.z0-h:l.z=M.z1+h}}return u}let r={t:0,nx:0,ny:0,nz:0,b:null};function a(l,h,p,u,d,f,M,m="R"){let g=M,b=null,L=0,S=1/(u||1e-12),E=1/(d||1e-12),U=1/(f||1e-12);for(let v=0;v<e.length;v++){let I=e[v];if(!I.on||!I[m])continue;let _=(I.x0-l)*S,C=(I.x1-l)*S,B=0;if(_>C){let H=_;_=C,C=H}let w=(I.y0-h)*E,X=(I.y1-h)*E;if(w>X){let H=w;w=X,X=H}w>_&&(_=w,B=1),X<C&&(C=X);let k=(I.z0-p)*U,z=(I.z1-p)*U;if(k>z){let H=k;k=z,z=H}k>_&&(_=k,B=2),z<C&&(C=z),!(C<_||C<0||_>g)&&(_<0||(g=_,b=I,L=B))}return b?(r.t=g,r.b=b,r.nx=L===0?-Math.sign(u):0,r.ny=L===1?-Math.sign(d):0,r.nz=L===2?-Math.sign(f):0,r):null}function o(l,h,p,u,d,f,M="R"){let m=u-l,g=d-h,b=f-p,L=Math.hypot(m,g,b);return L<1e-6?!0:!a(l,h,p,m/L,g/L,b/L,L,M)}function c(l,h,p,u,d,f=.3){let M=p-l,m=u-h,g=Math.hypot(M,m);if(g<.05)return!0;let b=-m/g*f,L=M/g*f;for(let S of[.6,1.3])for(let E of[-1,0,1])if(!o(l+b*E,d+S,h+L*E,p+b*E,d+S,u+L*E,"P"))return!1;return!0}return{groundAt:t,ceilingAt:n,collide:s,ray:a,clear:o,walkable:c}}var ka=new G;function ai(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ka.copy(e),ka[n]=0,ka.normalize();let l=.5*a/(a+o),h=1-ka.angleTo(i)/c;return Math.sign(ka[t])===1?h*l:o/(a+o)+l+l*(1-h)}var wr=class i extends jt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,l=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=p.length/6,M=new G,m=.5/a;for(let g=0,b=0;g<p.length;g+=3,b+=2)switch(c.fromArray(p,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),p[g+0]=h.x*Math.sign(c.x)+l.x*r,p[g+1]=h.y*Math.sign(c.y)+l.y*r,p[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:M.set(1,0,0),d[b+0]=ai(M,l,"z","y",r,n),d[b+1]=1-ai(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),d[b+0]=1-ai(M,l,"z","y",r,n),d[b+1]=1-ai(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),d[b+0]=1-ai(M,l,"x","z",r,e),d[b+1]=ai(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[b+0]=1-ai(M,l,"x","z",r,e),d[b+1]=1-ai(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[b+0]=1-ai(M,l,"x","y",r,e),d[b+1]=1-ai(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),d[b+0]=ai(M,l,"x","y",r,e),d[b+1]=1-ai(M,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var F_=["#e9bf9f","#c99372","#8d5a3c","#f1cfb5","#a8724f","#5e3a26"],O_=["#1b1410","#3a2618","#6b4a2a","#111","#2a2a2a"],jl=3.9,Ih=1.45,B_=[[1.66,.15,1],[1.3,.25,0],[.98,.24,0],[.62,.2,0],[.25,.18,0]],yi={torso:new wr(.46,.6,.27,3,.07),hips:new wr(.4,.2,.25,2,.06),limb:new is(.075,.32,4,10),arm:new is(.062,.24,4,8),head:new Ln(.115,20,16),shoe:new wr(.12,.08,.27,2,.03),hand:new Ln(.045,10,8)};yi.limb.translate(0,-.2,0);yi.arm.translate(0,-.16,0);function z_(i){let e=new Yt({color:Er(F_),roughness:.6}),t=new Yt({color:"#141519",roughness:.82,envMapIntensity:.5}),n=new Yt({color:"#f2f2f0",roughness:.6}),s=new Yt({color:"#0b0b0c",roughness:.25,metalness:.4}),r=new Yt({color:Er(O_),roughness:.8}),a=[e,t,n],o=(S,E,U=0,v=0,I=0)=>{let _=new at(S,E);return _.position.set(U,v,I),_.castShadow=!0,_},c=new Gt,l=new Gt;l.position.y=.93,c.add(l),l.add(o(yi.hips,t,0,0,0));let h=[],p=[];for(let S of[-1,1]){let E=new Gt;E.position.set(S*.1,-.02,0),l.add(E),E.add(o(yi.limb,t));let U=new Gt;U.position.y=-.45,E.add(U),U.add(o(yi.limb,t)),U.add(o(yi.shoe,s,0,-.44,.05)),h.push(E),p.push(U)}let u=new Gt;u.position.y=.06,l.add(u),u.add(o(yi.torso,t,0,.3,0));{let S=new It;S.box(.12,.42,.02,"#f2f2f0",0,.38,.13),S.box(.045,.34,.022,"#141414",0,.36,.143),S.box(.03,.06,.02,"#888",.14,.5,.13),u.add(S.mesh(new Yt({vertexColors:!0,roughness:.5})))}let d=new Gt;d.position.y=.62,u.add(d),d.add(o(new fi(.05,.055,.1,10),e,0,.02,0));let f=o(yi.head,e,0,.14,.01);f.scale.set(1,1.15,1.05),d.add(f);let M=o(new Ln(.12,16,10,0,Math.PI*2,0,Math.PI*.5),r,0,.17,-.005);M.scale.set(1.02,.9,1.06),d.add(M);{let S=new It;S.box(.2,.045,.02,"#050505",0,.16,.115),S.box(.012,.01,.13,"#050505",.1,.165,.05),S.box(.012,.01,.13,"#050505",-.1,.165,.05),S.sph(.016,"#e8e8e8",-.118,.12,0),S.cyl(.004,.004,.12,"#d8d8d8",-.115,.06,-.01),d.add(S.mesh(new Yt({vertexColors:!0,roughness:.15,metalness:.6})))}let m=[],g=[];for(let S of[-1,1]){let E=new Gt;E.position.set(S*.27,.53,0),u.add(E),E.add(o(yi.arm,t));let U=new Gt;U.position.y=-.31,E.add(U),U.add(o(yi.arm,t)),U.add(o(yi.hand,e,0,-.33,0)),m.push(E),g.push(U)}let b=new Gt;b.position.set(.04,.36,.3),u.add(b);{let S=new It;S.box(.06,.1,.5,"#1c1d20",0,0,0),S.box(.05,.05,.3,"#2a2b2e",0,.01,.38),S.cyl(.013,.013,.2,"#111",0,.01,.6,8,Math.PI/2),S.box(.045,.16,.07,"#141414",0,-.12,.08,.25),S.box(.05,.08,.22,"#1c1d20",0,-.02,-.33),S.box(.035,.04,.08,"#0c0c0c",0,.075,.05);let E=S.mesh(new Yt({vertexColors:!0,roughness:.4,metalness:.5}));E.castShadow=!0,b.add(E)}let L=new pn;return L.position.set(0,.01,.72),b.add(L),c.traverse(S=>{S.isMesh&&(S.castShadow=!0)}),{root:c,hips:l,torso:u,head:d,legs:h,shins:p,arms:m,fores:g,gun:b,muzzle:L,mats:a}}function Sd(i,e,t,n,s){let r=[],a=new zi({map:s,color:"#ffd8a0",blending:pi,depthWrite:!1,transparent:!0}),o=!1,c=e.nav;function l(_,C,B,w,X,k={}){let z=z_(),H=new es(a);H.scale.set(.5,.5,.5),H.visible=!1,z.muzzle.add(H),i.add(z.root);let W=Object.assign({m:z,fl:H,x:_,y:C,z:B,yaw:w,vy:0,hp:100,state:X?"patrol":"idle",patrol:X,pi:0,wait:Ut(0,2),post:{x:_,y:C,z:B,yaw:w},path:null,pathFor:null,repath:0,target:null,last:null,seen:!1,seeT:0,lostT:0,detect:0,fireT:0,burst:0,react:0,strafe:1,strafeT:0,ph:Math.random()*6,spd:0,check:Math.random()*.1,deadT:0,fall:0,look:0,lookT:0,stuck:0,sx:_,sz:B,aimPitch:0,flashT:0,shoutT:0,hitT:0,searchT:0},k);return r.push(W),h(W),W}function h(_){_.m.root.position.set(_.x,_.y,_.z),_.m.root.rotation.y=_.yaw}for(let[_,C,B,w,X]of e.guards)l(_,C,B,w,X);function p(_,C,B){let w=null,X=1e9,k=null,z=1e9;for(let H of c){if(Math.abs(H.y-C)>1.4)continue;let W=Math.hypot(H.x-_,H.z-B);W<z&&(z=W,k=H),W<X&&W<16&&t.walkable(_,B,H.x,H.z,C)&&(X=W,w=H)}return w||k}function u(_,C){if(!_||!C)return null;if(_===C)return[C];let B=new Map([[_.i,0]]),w=new Map,X=[_];for(;X.length;){X.sort((W,J)=>B.get(W.i)-B.get(J.i));let H=X.shift();if(H===C)break;for(let W of H.nb){if(W.gate==="slider"&&!e.slider.broken)continue;let J=c[W.j],V=B.get(H.i)+Math.hypot(J.x-H.x,J.z-H.z)+Math.abs(J.y-H.y)*2;V<(B.has(J.i)?B.get(J.i):1e9)&&(B.set(J.i,V),w.set(J.i,H),X.includes(J)||X.push(J))}}if(!w.has(C.i))return null;let k=[C],z=C;for(;w.has(z.i)&&w.get(z.i)!==_;)z=w.get(z.i),k.unshift(z);return k}function d(_,C,B,w,X,k){let z=Math.hypot(C-_.x,w-_.z),H=Math.abs(B-_.y)<1.2,W=C,J=w;_.repath-=k;let V=H&&z<18&&(_.repath>0?_.direct:_.direct=t.walkable(_.x,_.z,C,w,_.y));if(_.repath<=0)if(_.repath=.6,V)_.path=null;else{let we=p(_.x,_.y,_.z),re=p(C,B,w);_.path=u(we,re)}if(!V&&_.path&&_.path.length){let we=_.path[0];Math.hypot(we.x-_.x,we.z-_.z)<.55&&Math.abs(we.y-_.y)<1.2&&_.path.shift(),_.path.length&&(W=_.path[0].x,J=_.path[0].z,!e.doorOpen&&Math.hypot(e.frontDoor.x-_.x,e.frontDoor.z-.6-_.z)<1.8&&(e.openDoor(),n.doorOpened&&n.doorOpened()))}let j=W-_.x,ae=J-_.z,ye=Math.hypot(j,ae);if(ye>.05){let we=Math.atan2(j,ae);_.seen||(_.yaw+=Qn(_.yaw,we)*Math.min(1,k*8));let re=Math.min(X,ye/k);_.vx=j/ye*re,_.vz=ae/ye*re}else _.vx=0,_.vz=0;return z}function f(_,C){let B=_.x,w=_.z;_.x+=(_.vx||0)*C,_.z+=(_.vz||0)*C,t.collide(_,.3,1.8);let X=t.groundAt(_.x,_.z,.2,_.y);_.y>X+.02?(_.vy-=20*C,_.y=Math.max(X,_.y+_.vy*C)):(_.y=X,_.vy=0),_.spd=Math.hypot(_.x-B,_.z-w)/Math.max(C,1e-4),(_.vx||_.vz)&&_.spd<.25?(_.stuck+=C,_.stuck>.8&&(_.stuck=0,_.repath=0,_.direct=!1,_.x+=Ut(-.15,.15),_.z+=Ut(-.15,.15))):_.stuck=0}function M(_,C,B,w,X,k,z,H){for(let W of r){if(W.state==="dead"||W.state==="combat")continue;Math.hypot(W.x-_,(W.y-C)*2.5,W.z-B)<w&&m(W,X,k,z,H)}}function m(_,C,B,w,X){_.state==="dead"||_.state==="combat"||(_.state!=="alert"&&n.heard&&n.heard(_,X),_.state="alert",_.target={x:C,y:B,z:w},_.repath=0,_.searchT=0)}function g(_,C){if(_.state==="dead")return;let B=_.state;_.state="combat",_.react=B==="alert"?Ut(.2,.4):Ut(.45,.8),_.last={x:C.x,y:C.y,z:C.z},_.lostT=0,_.detect=1,_.burst=0,_.fireT=_.react,_.shoutT<=0&&(_.shoutT=6,n.shout&&n.shout(_)),M(_.x,_.y,_.z,16,C.x,C.y,C.z,"shout"),n.spotted&&n.spotted(_,B)}let b=new G;function L(_,C,B){for(let w of r){if(w.state==="dead"){U(w,_);continue}w.shoutT-=_,w.hitT-=_;let X=w.x,k=w.y+1.62,z=w.z,H=C.x-w.x,W=C.z-w.z,J=Math.hypot(H,W,(C.y-w.y)*1.5);if(w.check-=_,w.check<=0){w.check=.1;let V=!1;if(C.alive&&J<42){let j=Math.abs(Qn(w.yaw,Math.atan2(H,W))),ae=w.state==="combat"?1.9:w.state==="alert"?1.3:1.05;(j<ae||J<2.2)&&t.clear(X,k,z,C.x,C.y+C.eye,C.z)&&(V=!0),!V&&(j<ae||J<2.2)&&t.clear(X,k,z,C.x,C.y+.9,C.z)&&(V=!0)}if(w.seen=V,V){if(w.last={x:C.x,y:C.y,z:C.z},w.lostT=0,w.state!=="combat"){let j=J<3.5?6:10/(J+1.5);C.crouch&&(j*=.5),C.speed>5&&(j*=1.6),w.state==="alert"&&(j*=3),C.inside===!1&&J>20&&(j*=.6),o&&(j*=4),w.detect+=j*.1,w.detect>=1?g(w,C):w.detect>.35&&w.state!=="alert"&&(w.state="sus",w.susT=2.5)}}else w.state!=="combat"&&(w.detect=Math.max(0,w.detect-.035))}if(w.vx=0,w.vz=0,w.state==="idle"){w.lookT-=_,w.lookT<=0&&(w.lookT=Ut(2.5,6),w.look=Ut(-.9,.9));let V=w.post.yaw+w.look;w.yaw+=Qn(w.yaw,V)*Math.min(1,_*1.5),Math.hypot(w.post.x-w.x,w.post.z-w.z)>.6&&d(w,w.post.x,w.post.y,w.post.z,Ih,_)}else if(w.state==="patrol"){let V=c[w.patrol[w.pi]];w.wait>0?w.wait-=_:d(w,V.x,V.y,V.z,Ih,_)<.6&&(w.pi=(w.pi+1)%w.patrol.length,w.wait=Ut(1.5,3.5))}else if(w.state==="sus")w.yaw+=Qn(w.yaw,Math.atan2(H,W))*Math.min(1,_*2.5),w.susT-=_,w.susT<=0&&w.detect<.3&&(w.state=w.patrol?"patrol":"idle"),w.detect>.6&&w.last&&d(w,w.last.x,w.last.y,w.last.z,Ih,_);else if(w.state==="alert"){let V=w.target||w.last||w.post;if(d(w,V.x,V.y,V.z,o?jl:jl*.8,_)<1.2&&(w.searchT+=_,w.yaw+=_*1.6*Math.sin(B*.7+w.ph),w.searchT>3.5)){w.searchT=0;let ae=Er(c.filter(ye=>Math.abs(ye.y-w.y)<1.4&&Math.hypot(ye.x-w.x,ye.z-w.z)<12))||w.post;w.target={x:ae.x,y:ae.y,z:ae.z}}}else if(w.state==="combat")if(w.seen){w.yaw+=Qn(w.yaw,Math.atan2(H,W))*Math.min(1,_*9),w.react-=_,w.strafeT-=_,w.strafeT<=0&&(w.strafeT=Ut(.8,2),w.strafe=Math.random()<.5?-1:1,Math.random()<.25&&(w.strafe=0));let V=0,j=0,ae=H/(J||1),ye=W/(J||1);J>15?(V+=ae,j+=ye):J<3.5&&(V-=ae*.7,j-=ye*.7),V+=-ye*w.strafe*.8,j+=ae*w.strafe*.8;let we=Math.hypot(V,j);if(we>.01){let re=J>15?jl:1.7;w.vx=V/we*re,w.vz=j/we*re}S(w,C,_,J)}else{w.lostT+=_;let V=w.last||C;d(w,V.x,V.y,V.z,jl,_)<1&&w.lostT>5&&(w.state="alert",w.target={x:V.x,y:V.y,z:V.z},w.searchT=2)}f(w,_),E(w,_,C),w.flashT>0&&(w.flashT-=_,w.flashT<=0&&(w.fl.visible=!1))}}function S(_,C,B,w){if(_.react>0||!C.alive||(_.fireT-=B,_.fireT>0))return;_.burst<=0&&(_.burst=3+(Math.random()*3|0)),_.burst--,_.fireT=_.burst>0?.11:Ut(.55,1.15);let X=.6-w*.017;C.speed>4.5?X-=.16:C.speed>2&&(X-=.07),C.crouch&&(X-=.08),_.hitT>0&&(X-=.2),X=Jn(X*n.accuracy(),.05,.6),_.fl.visible=!0,_.fl.material.rotation=Math.random()*6,_.flashT=.05,_.m.muzzle.getWorldPosition(b),n.shoot(_,Math.random()<X,b.clone(),w)}function E(_,C,B){let w=_.m,X=_.spd>.2,k=_.spd>2.5;_.ph+=C*(k?10:6.5)*(X?1:0);let z=X?k?.75:.45:0;w.legs[0].rotation.x=Math.sin(_.ph)*z,w.legs[1].rotation.x=-Math.sin(_.ph)*z,w.shins[0].rotation.x=Math.max(0,-Math.sin(_.ph-.6))*z*1.4,w.shins[1].rotation.x=Math.max(0,Math.sin(_.ph-.6))*z*1.4,w.hips.position.y=.93+(X?Math.abs(Math.cos(_.ph))*.04-.02:Math.sin(performance.now()/900+_.ph)*.005);let H=_.state==="combat"||_.state==="alert",W=_.state==="combat"&&_.seen?Math.atan2(B.y+1.2-(_.y+1.4),Math.hypot(B.x-_.x,B.z-_.z)):0;_.aimPitch+=(W-_.aimPitch)*Math.min(1,C*8),w.torso.rotation.x=-_.aimPitch*.8+(k&&!_.seen?.12:0),w.torso.rotation.y=0;let[J,V]=w.arms,[j,ae]=w.fores;H?(V.rotation.set(-1.15,0,-.25),ae.rotation.set(-.9,0,0),J.rotation.set(-1.25,0,.55),j.rotation.set(-.35,0,0),w.gun.position.set(.06,.45,.32),w.gun.rotation.set(0,0,0)):(V.rotation.set(-.55,0,-.2),ae.rotation.set(-1,0,0),J.rotation.set(-.75,0,.6),j.rotation.set(-.9,0,0),w.gun.position.set(.05,.3,.28),w.gun.rotation.set(.55,-.35,0)),X&&!H&&(J.rotation.x+=Math.sin(_.ph)*.15,V.rotation.x-=Math.sin(_.ph)*.15),w.head.rotation.y=_.state==="idle"?Math.sin(performance.now()/1700+_.ph)*.35:0,h(_)}function U(_,C){if(_.fall<1){_.fall=Math.min(1,_.fall+C*2.4);let B=1-Math.pow(1-_.fall,3);_.m.root.rotation.set(-B*Math.PI/2*_.fallDir,_.yaw,0,"YXZ"),_.m.root.position.set(_.x,_.y+B*.14,_.z),_.m.legs[0].rotation.x=B*.3,_.m.arms[0].rotation.set(-B*2.6,0,.6),_.m.arms[1].rotation.set(-B*2.4,0,-.5),_.m.gun.position.set(.3*B,.3,.5*B)}}function v(_,C,B,w,X){if(_.state==="dead")return!1;_.hp-=C,_.hitT=.4;for(let k of _.m.mats)k.emissive.set("#ff2020"),k.emissiveIntensity=.7;return setTimeout(()=>{for(let k of _.m.mats)k.emissiveIntensity=0},70),_.hp<=0?(_.state="dead",_.fall=0,_.fl.visible=!1,_.fallDir=Math.cos(Qn(_.yaw,Math.atan2(w.x-_.x,w.z-_.z)))>0?1:-1,n.died(_,B,X),!0):(_.state!=="combat"&&(g(_,w),_.react=Ut(.25,.5)),!1)}function I(_,C,B,w,X,k,z){let H=null,W=z;for(let J of r){if(J.state==="dead")continue;let V=J.x-_,j=J.z-B;if(!(V*V+j*j>(W+1)*(W+1)))for(let[ae,ye,we]of B_){let re=J.x+Math.sin(J.yaw)*(we?.02:0),ve=J.y+ae,De=J.z+Math.cos(J.yaw)*(we?.02:0),$e=re-_,Ce=ve-C,Ve=De-B,Oe=$e*w+Ce*X+Ve*k;if(Oe<0)continue;let He=$e*$e+Ce*Ce+Ve*Ve-Oe*Oe;if(He>ye*ye)continue;let nt=Oe-Math.sqrt(ye*ye-He);nt<W&&(W=nt,H={g:J,t:nt,head:!!we})}}return H}return{list:r,spawn:l,update:L,damage:v,rayHit:I,toCombat:g,toAlert:m,noise(_,C,B,w,X){M(_,C,B,w,_,C,B,X)},setAlarm(_,C){if(o=_,_)for(let B of r)B.state!=="dead"&&B.state!=="combat"&&m(B,C.x,C.y,C.z,"alarm")},radio(_){for(let C of r)C.state==="alert"?C.target={x:_.x,y:_.y,z:_.z}:C.state==="combat"&&!C.seen&&(C.last={x:_.x,y:_.y,z:_.z})},alive(){return r.filter(_=>_.state!=="dead").length}}}function Td(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e=new i,t=e.createGain();t.gain.value=.8,t.connect(e.destination);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.connect(t);let s=e.createGain();s.connect(n);let r=e.createGain();r.gain.value=0,r.connect(n);let a=e.createGain();a.gain.value=.5,a.connect(n);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let z=0;z<c.length;z++)c[z]=Math.random()*2-1;let l=e.createConvolver();{let z=e.sampleRate*1.1,H=e.createBuffer(2,z,e.sampleRate);for(let W=0;W<2;W++){let J=H.getChannelData(W);for(let V=0;V<z;V++)J[V]=(Math.random()*2-1)*Math.pow(1-V/z,3.2)}l.buffer=H}let h=e.createGain();h.gain.value=.22,l.connect(h).connect(n);function p(z=1,H=0,W=0){let J=e.createGain();J.gain.value=z;let V=J;if(H&&e.createStereoPanner){let j=e.createStereoPanner();j.pan.value=Math.max(-1,Math.min(1,H)),J.connect(j),V=j}if(V.connect(s),W){let j=e.createGain();j.gain.value=W,V.connect(j).connect(l)}return J}function u(z,H,W,J,V,j,ae){let ye=e.currentTime+(j||0),we=e.createOscillator(),re=e.createGain();we.type=W||"sine",we.frequency.setValueAtTime(z,ye),V&&we.frequency.exponentialRampToValueAtTime(Math.max(20,z+V),ye+H),re.gain.setValueAtTime(1e-4,ye),re.gain.exponentialRampToValueAtTime(J,ye+.005),re.gain.exponentialRampToValueAtTime(1e-4,ye+H),we.connect(re).connect(ae||p()),we.start(ye),we.stop(ye+H+.05)}function d(z,H,W,J,V,j,ae,ye=1){let we=e.currentTime+(j||0),re=e.createBufferSource(),ve=e.createBiquadFilter(),De=e.createGain();re.buffer=o,re.loopStart=Math.random(),ve.type=V||"bandpass",ve.Q.value=ye,ve.frequency.setValueAtTime(H,we),ve.frequency.exponentialRampToValueAtTime(Math.max(30,W),we+z),De.gain.setValueAtTime(J,we),De.gain.exponentialRampToValueAtTime(1e-4,we+z),re.connect(ve).connect(De).connect(ae||p()),re.start(we,Math.random()*1.5),re.stop(we+z+.05)}let f=0,M=0,m=e.createOscillator(),g=e.createBiquadFilter(),b=e.createGain();m.type="sawtooth",m.frequency.value=62,g.type="lowpass",g.frequency.value=180,b.gain.value=.012,m.connect(g).connect(b).connect(a),m.start();function L(){let z=p(.04+Math.random()*.05,Math.random()*2-1);z.disconnect(),z.connect(a);let H=2400+Math.random()*2600,W=2+(Math.random()*4|0);for(let J=0;J<W;J++)u(H*(1+(Math.random()-.5)*.2),.07+Math.random()*.06,"sine",.5,(Math.random()-.4)*1400,J*(.09+Math.random()*.05),z)}let S=0,E=0,U=0,v=0,I=0,_=[38,38,41,38,36,38,43,41],C=z=>440*Math.pow(2,(z-69)/12);function B(){let z=e.currentTime+.2;for(;v<z;){let H=U%16,W=Math.floor(U/16)%8;if(H%2===0){let J=e.createOscillator(),V=e.createBiquadFilter(),j=e.createGain();J.type="sawtooth",J.frequency.value=C(_[W]+(H===6||H===14?12:0)),V.type="lowpass",V.frequency.setValueAtTime(900,v),V.frequency.exponentialRampToValueAtTime(140,v+.12),j.gain.setValueAtTime(1e-4,v),j.gain.exponentialRampToValueAtTime(.3,v+.005),j.gain.exponentialRampToValueAtTime(1e-4,v+.14),J.connect(V).connect(j).connect(r),J.start(v),J.stop(v+.2)}if(H===0||H===8||I>1&&H===10){let J=e.createOscillator(),V=e.createGain();J.frequency.setValueAtTime(120,v),J.frequency.exponentialRampToValueAtTime(40,v+.15),V.gain.setValueAtTime(.5,v),V.gain.exponentialRampToValueAtTime(1e-4,v+.2),J.connect(V).connect(r),J.start(v),J.stop(v+.25)}if(H%2===1||I>1){let J=e.createBufferSource(),V=e.createBiquadFilter(),j=e.createGain();J.buffer=o,V.type="highpass",V.frequency.value=7e3,j.gain.setValueAtTime(H%4===2?.12:.05,v),j.gain.exponentialRampToValueAtTime(1e-4,v+.04),J.connect(V).connect(j).connect(r),J.start(v,Math.random()),J.stop(v+.06)}if(H===4||H===12){let J=e.createBufferSource(),V=e.createBiquadFilter(),j=e.createGain();J.buffer=o,V.type="bandpass",V.frequency.value=1800,j.gain.setValueAtTime(.18*(I>0?1:0),v),j.gain.exponentialRampToValueAtTime(1e-4,v+.12),J.connect(V).connect(j).connect(r),J.start(v,Math.random()),J.stop(v+.14)}U++,v+=60/132/4}}let w=null,X=null,k={ac:e,muted:!1,resume(){e.state!=="running"&&e.resume()},setMute(z){k.muted=z,t.gain.setTargetAtTime(z?0:.8,e.currentTime,.05)},tick(z,H){f+=z,M-=z,a.gain.setTargetAtTime(H?.55:.18,e.currentTime,.4),M<=0&&(M=.8+Math.random()*3,L())},music(z){I=z,z&&!S&&(S=1,v=e.currentTime+.05,U=0,E=setInterval(B,50)),r.gain.setTargetAtTime(z?z>1?.5:.3:1e-4,e.currentTime,z?.3:1.2),!z&&S&&setTimeout(()=>{I||(clearInterval(E),S=0)},3e3)},rifle(){let z=p(.85,0,.5);d(.12,4e3,600,.9,"lowpass",0,z),d(.04,6e3,2500,.7,"highpass",0,z),u(110,.16,"sine",.9,-70,0,z),u(58,.22,"triangle",.6,-20,0,z),d(.35,900,120,.25,"lowpass",.03,z)},pistol(){let z=p(.55,0,.15);d(.08,1600,300,.6,"bandpass",0,z,.7),u(180,.05,"triangle",.25,-100,0,z),d(.03,5e3,3e3,.12,"highpass",.04,z)},enemyShot(z,H,W){let J=Math.max(.04,Math.min(.75,7/(z+4))),V=p(J,H,W?.6:.2),j=Math.max(800,6e3-z*90);d(.14,j,400,.9,"lowpass",0,V),u(95,.14,"sine",.7,-50,0,V),d(.04,5e3,2200,.4*(z<15?1:.3),"highpass",0,V)},whiz(z){let H=p(.25,z);d(.12,3e3,6e3,.5,"bandpass",0,H,4)},impact(z){let H=p(.22,0);z==="flesh"?d(.08,900,200,.6,"lowpass",0,H):(d(.06,2400,900,.5,"bandpass",0,H),u(1800+Math.random()*1200,.03,"square",.04,0,0,H))},hit(){u(1900,.05,"square",.08),u(2600,.04,"square",.05,0,.01)},head(){u(2400,.18,"sine",.22),u(3600,.12,"sine",.12,0,.02),d(.05,4e3,2e3,.15,"highpass")},kill(){u(880,.08,"square",.06),u(1320,.12,"square",.06,0,.06)},reload(z){let H=p(.5);d(.05,2500,1200,.5,"bandpass",.05,H),d(.04,1800,900,.6,"bandpass",z*.45,H),u(400,.04,"square",.12,-200,z*.45,H),d(.06,3e3,1500,.6,"bandpass",z*.9,H),u(900,.03,"square",.12,0,z*.92,H)},dry(){u(1200,.03,"square",.08),d(.02,3e3,2e3,.15,"highpass")},swap(){d(.12,1500,800,.25,"bandpass"),u(600,.04,"square",.05,200,.08)},knife(){d(.18,1200,5e3,.35,"bandpass",0,null,2)},step(z,H){let W=p(H?.22:.1);z==="grass"?d(.09,1400,500,.4,"bandpass",0,W,.8):z==="carpet"?d(.07,500,200,.4,"lowpass",0,W):(d(.05,900,250,.6,"lowpass",0,W),u(140,.04,"sine",.3,-60,0,W))},land(){d(.12,600,120,.4,"lowpass")},hurt(){u(160,.18,"sawtooth",.12,-80),d(.12,800,200,.3,"lowpass")},heart(){u(55,.12,"sine",.5,-15),u(52,.12,"sine",.4,-15,.18)},glass(z=2){let H=Math.max(.1,Math.min(.9,6/(z+3))),W=p(H,0,.4);d(.4,7e3,2500,.6,"highpass",0,W);for(let J=0;J<12;J++)u(2500+Math.random()*5e3,.08+Math.random()*.2,"sine",.08,-400,Math.random()*.35,W)},pick(){u(2200+Math.random()*600,.025,"square",.04),d(.02,4e3,3e3,.08,"highpass")},unlock(){u(700,.05,"square",.12),u(500,.08,"square",.12,0,.06),d(.4,400,200,.2,"lowpass",.1),u(220,.6,"sawtooth",.04,90,.15)},spotted(){u(880,.12,"triangle",.12),u(660,.16,"triangle",.1,0,.1)},shout(z){let H=p(.2,z);u(240,.22,"sawtooth",.25,60,0,H),u(300,.2,"sawtooth",.15,-40,.18,H)},quack(){let z=p(.7);for(let H=0;H<2;H++){let W=H*.22,J=e.createOscillator(),V=e.createBiquadFilter(),j=e.createGain(),ae=e.currentTime+W;J.type="sawtooth",J.frequency.setValueAtTime(520,ae),J.frequency.exponentialRampToValueAtTime(330,ae+.16),V.type="bandpass",V.frequency.value=1300,V.Q.value=3,j.gain.setValueAtTime(1e-4,ae),j.gain.exponentialRampToValueAtTime(.6,ae+.02),j.gain.exponentialRampToValueAtTime(1e-4,ae+.18),J.connect(V).connect(j).connect(z),J.start(ae),J.stop(ae+.2)}},grab(){[0,4,7,12,16,19,24].forEach((z,H)=>u(C(72+z),.3,"triangle",.12,0,H*.06)),k.quack()},pickup(){u(900,.06,"square",.07),u(1350,.09,"square",.06,0,.05)},heal(){[0,7,12].forEach((z,H)=>u(C(76+z),.15,"sine",.12,0,H*.05))},alarm(z){if(z&&!w){w=e.createOscillator();let H=e.createOscillator(),W=e.createGain(),J=e.createBiquadFilter();X=e.createGain(),w.type="square",w.frequency.value=800,H.type="square",H.frequency.value=1.6,W.gain.value=180,H.connect(W).connect(w.frequency),J.type="lowpass",J.frequency.value=2200,X.gain.value=.045,w.connect(J).connect(X).connect(s),w.start(),H.start(),w._lfo=H}else if(!z&&w){try{w.stop(),w._lfo.stop()}catch{}w=null}},engine(z){let H=p(Math.max(.05,Math.min(.6,10/(z+5))));u(60,1.6,"sawtooth",.3,30,0,H),d(1.4,400,200,.3,"lowpass",0,H),u(400,.5,"sine",.05,-100,1.2,H)},win(){[0,4,7,12,7,12,16,19].forEach((z,H)=>u(C(67+z),.25,"triangle",.14,0,H*.11))},lose(){[12,7,3,0].forEach((z,H)=>u(C(57+z),.4,"sawtooth",.08,0,H*.2))},destroy(){clearInterval(E),k.alarm(!1);try{m.stop(),e.close()}catch{}}};return k}var Lh=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Ed(){if(!document.getElementById("gh-font")){let e=document.createElement("link");e.id="gh-font",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@400;500;700;800&display=swap",document.head.appendChild(e)}if(document.getElementById("gh-css"))return;let i=document.createElement("style");i.id="gh-css",i.textContent=`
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
`,document.head.appendChild(i)}function wd(i,e){let t=document.createElement("div");t.className="gh",i.appendChild(t),t.innerHTML=`<canvas></canvas>
  <div class="gh-hud" hidden>
    <div class="gh-vig"></div><div class="gh-flash"></div>
    <div class="gh-dirs"></div><div class="gh-dets"></div><div class="gh-wps"></div>
    <div class="gh-ch"><i></i><i></i><i></i><i></i><b></b></div><div class="gh-hm"></div>
    <div class="gh-obj"><small>${e("GOLDEN DUECK HEIST","IL COLPO DEL DUECK")}</small><span></span><em></em></div>
    <div class="gh-top"><div class="gh-time">0:00</div><div class="gh-alarm" hidden>${e("ALARM \xB7 GET TO THE VAN","ALLARME \xB7 AL FURGONE")}</div></div>
    <div class="gh-hp"><small>${e("HEALTH","SALUTE")}</small><i><b></b></i><div class="gh-carry" hidden>\u{1F986} ${e("GOLDEN DUECK","DUECK D'ORO")}</div></div>
    <div class="gh-ammo"><div class="r"></div><div class="n">30<small>/120</small></div><div class="w"></div></div>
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
  <div class="gh-load"><b>Golden <i>Dueck</i> Heist</b><i></i><span>${e("Building the house\u2026","Costruisco la casa\u2026")}</span></div>`;let n=s=>t.querySelector(s);return{root:t,canvas:n("canvas"),hud:n(".gh-hud"),title:n(".gh-title"),menu:n(".gh-menu"),pause:n(".gh-pause"),over:n(".gh-over"),load:n(".gh-load"),lock:n(".gh-lock"),x:n(".gh-x"),vig:n(".gh-vig"),flash:n(".gh-flash"),dirs:n(".gh-dirs"),dets:n(".gh-dets"),wps:n(".gh-wps"),ch:n(".gh-ch"),hm:n(".gh-hm"),obj:n(".gh-obj span"),objSub:n(".gh-obj em"),time:n(".gh-time"),alarm:n(".gh-alarm"),hp:n(".gh-hp i b"),carry:n(".gh-carry"),ammoN:n(".gh-ammo .n"),ammoW:n(".gh-ammo .w"),ammoR:n(".gh-ammo .r"),prompt:n(".gh-prompt"),promptT:n(".gh-prompt span"),promptB:n(".gh-prompt i b"),promptBar:n(".gh-prompt i"),feed:n(".gh-feed"),msg:n(".gh-msg"),mm:n(".gh-mm"),score:n(".gh-score")}}var qi={ar:{name:["Tomato Blaster","Lanciapomodori"],mag:30,res:120,max:240,rpm:640,auto:!0,dmg:34,head:120,hip:.03,ads:.0025,bloom:.011,recoil:.0105,reload:2.1,noise:38,fov:50},pistol:{name:["Breadstick Pistol \xB7 Napkin Suppressor","Pistola Grissino \xB7 Silenziatore Tovagliolo"],mag:12,res:48,max:96,rpm:400,auto:!1,dmg:40,head:120,hip:.02,ads:.002,bloom:.016,recoil:.02,reload:1.5,noise:3.5,fov:60}},Dh=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function VM(i,e){let t=!!i.it,n=(D,K)=>t?K:D,s=D=>t?D[1]:D[0],r=i.data();Ed();let a=wd(e,n);await Dh(),await Dh();let o=r.gfx==="lo",c=new Vl({canvas:a.canvas,antialias:!1,powerPreference:"high-performance",stencil:!1});c.setPixelRatio(Math.min(devicePixelRatio||1,o?1:1.5)),c.outputColorSpace=fn,c.toneMapping=Rs,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=ws;let l=new vs;l.fog=new $r("#cbd8e4",90,330);let h=new An(74,1,.05,1e3);h.rotation.order="YXZ";let p=new G(-.48,.62,.62).normalize(),u=()=>{let D=new Na;D.scale.setScalar(900);let K=D.material.uniforms;return K.turbidity.value=3.2,K.rayleigh.value=1.3,K.mieCoefficient.value=.004,K.mieDirectionalG.value=.82,K.sunPosition.value.copy(p),D};{let D=u();D.material.fragmentShader=D.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 1.5 ) ), 1.0 );"),l.add(D)}let d=new yr(c);{let D=new vs;D.add(u());let K=new at(new na(400,24),new si({color:"#55574a"}));K.rotation.x=-Math.PI/2,K.position.y=-2,D.add(K),l.environment=d.fromScene(D,.02,.1,1e3).texture,l.environmentIntensity=.4}let f=new dr("#fff1dc",2.9);f.target.position.set(2,0,-3),f.position.copy(p).multiplyScalar(80).add(f.target.position),f.castShadow=!0,f.shadow.mapSize.set(o?2048:4096,o?2048:4096),Object.assign(f.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:10,far:170}),f.shadow.camera.updateProjectionMatrix(),f.shadow.bias=-3e-4,f.shadow.normalBias=.03,f.shadow.radius=o?1:2.5,l.add(f,f.target);let M=new fr("#d6e6ff","#7a6e5e",.3);l.add(M);let m=_d(l,o);await Dh(),vd(l,m,o?0:26e3);let g=bd(m),b=yd();b.position.copy(m.van),l.add(b),m.boxes.push({x0:m.van.x-2.75,y0:0,z0:m.van.z-1.05,x1:m.van.x+3.25,y1:2.4,z1:m.van.z+1.05,P:!0,R:!0,on:!0});let L=Md();L.visible=!1,L.rotation.y=Math.PI,l.add(L);let S={x0:8.5,y0:0,z0:40.3,x1:13.5,y1:2.3,z1:42.3,P:!0,R:!0,on:!1};m.boxes.push(S);let E=Td();E&&E.setMute(!!r.mute);let U=dd(),v=fd(),I=pd(),_=[];function C(D,K){let ie=new It;D==="med"?(ie.box(.36,.22,.26,"#f2f2f2",0,.11,0),ie.box(.2,.06,.262,"#d01818",0,.12,0),ie.box(.06,.2,.262,"#d01818",0,.11,0),ie.box(.12,.03,.04,"#333",0,.235,0)):(ie.box(.4,.22,.2,"#4a5530",0,.11,0),ie.box(.12,.03,.05,"#222",0,.235,0),ie.box(.3,.06,.202,"#c9a23a",0,.13,0));let ge=ie.mesh(new Yt({vertexColors:!0,roughness:.5,emissive:"#222",emissiveIntensity:.3}));ge.position.copy(K),ge.castShadow=!0,l.add(ge);let Ge=new es(new zi({map:I,color:D==="med"?"#ff6060":"#ffd060",blending:pi,depthWrite:!1,opacity:.5}));Ge.scale.set(.9,.9,.9),Ge.position.y=.2,ge.add(Ge);let dt={kind:D,mesh:ge,p:K.clone(),on:!0};return _.push(dt),dt}let B=600,w=[],X=new ki(new jt(1,1,1),new si({color:"#fff"}),B);X.instanceColor=new ts(new Float32Array(B*3),3),X.count=0,X.frustumCulled=!1,l.add(X);let k=new Et,z=new dn,H=new G,W=new G,J=new et,V=new Sn;function j(D,K,ie,ge,Ge,dt=3,qe=.6,Ct=9,xt=.03,mt=0,ht=1,Dt=0){for(let wn=0;wn<ge&&w.length<B;wn++)w.push({x:D,y:K,z:ie,vx:Ut(-1,1)*dt+mt*dt,vy:Ut(-.3,1)*dt+ht*dt*.6,vz:Ut(-1,1)*dt+Dt*dt,t:0,life:qe*Ut(.6,1.3),c:Er(Ge),g:Ct,s:xt*Ut(.5,1.5),r:Ut(0,6)})}let ae=[],ye=new sn(.09,.09),we=new si({map:v,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function re(D,K,ie,ge,Ge,dt){let qe=ae.length<140?null:ae.shift();qe||(qe=new at(ye,we),l.add(qe)),qe.position.set(D+ge*.004,K+Ge*.004,ie+dt*.004),qe.lookAt(D+ge,K+Ge,ie+dt),qe.rotateZ(Math.random()*6);let Ct=Ut(.7,1.2);qe.scale.set(Ct,Ct,Ct),ae.push(qe)}let ve=[],De=new fi(.008,.008,1,4,1,!0);De.rotateX(Math.PI/2);let $e=new si({color:"#ffe7a8",transparent:!0,opacity:.85,blending:pi,depthWrite:!1});function Ce(D,K){let ie=ve.find(Ge=>Ge.life<=0);ie||(ie={mesh:new at(De,$e),life:0},l.add(ie.mesh),ve.push(ie));let ge=D.distanceTo(K);ie.mesh.position.copy(D).lerp(K,.5),ie.mesh.lookAt(K),ie.mesh.scale.set(1,1,ge),ie.mesh.visible=!0,ie.life=.06}let Ve=new Ts("#ffc070",0,9,1.6);l.add(Ve);let Oe=new vs;Oe.environment=l.environment,Oe.environmentIntensity=.6;let He=new An(58,1,.01,10),nt=new fr("#dfe9ff","#4a4030",1.2),tt=new dr("#fff0d8",2.2);tt.position.set(-.6,1,.4),Oe.add(nt,tt);let pe=new Yt({vertexColors:!0,roughness:.55,metalness:.25}),Ie=new Yt({vertexColors:!0,roughness:.75,metalness:0});function Ae(D,K,ie,ge,Ge){let dt=new G().subVectors(ie,K),qe=dt.length(),Ct=new dn().setFromUnitVectors(new G(0,1,0),dt.normalize()),xt=new Sn().setFromQuaternion(Ct);D.cap(ge,qe,Ge,(K.x+ie.x)/2,(K.y+ie.y)/2,(K.z+ie.z)/2,xt.x,xt.y,xt.z)}let Ue=(D,K,ie)=>new G(D,K,ie),Fe="#2b2b30",Je="#151518",Be="#d8281c",ft="#5a3a1e",gt="#d9ad61",_t="#f2d99a";function Z(){let D=new Gt,K=new It,ie=.62,ge=.085,Ge=-ie*.3;K.box(.068,.1,.372,Fe,0,0,-ie*.32),K.box(.06,.07,.1,Be,0,.005,-ie*.68),K.cyl(.014,.014,.174,Je,0,.01,-ie*.9,8,Math.PI/2),K.cyl(.035,.035,.06,Be,0,.02,-ie*.78,10,Math.PI/2),K.box(.024,.036,.22,Je,0,.065,-ie*.3),K.box(.012,.04,.012,Je,0,.072,-ie*.62),K.box(.052,.12,.06,Je,0,-.08,-ie*.08,-.15),K.box(.056,.09,.12,ft,0,-.025,.04),K.box(.032,.012,.06,Je,0,ge+.006,Ge);for(let mt of[Ge-.02,Ge+.02]){K.box(.036,.006,.008,Je,0,ge+.047,mt);for(let ht of[-1,1])K.box(.006,.04,.008,Je,ht*.015,ge+.03,mt)}let dt=K.mesh(pe);D.add(dt);let qe=new at(new Ln(.0035,8,6),new si({color:"#ff2a1a"}));qe.position.set(0,ge+.03,Ge-.025),D.add(qe);let Ct=new It;Ct.box(.048,.14,.07,Be,0,0,0);let xt=Ct.mesh(pe);return xt.position.set(0,-.1,-ie*.4),D.add(xt),{g:D,mag:xt,magHome:xt.position.clone(),muzzle:Ue(0,.01,-.66),hip:Ue(.17,-.175,-.5),adsP:Ue(0,-(ge+.03),-.36),eject:Ue(.04,.02,-.12)}}function Vt(){let D=new Gt,K=new It,ie=.3;K.box(.06,.08,.27,gt,0,0,-ie*.4);for(let Ge=0;Ge<5;Ge++)K.box(.062,.008,.024,_t,0,.042,-ie*.1-Ge*.05);K.box(.052,.14,.064,Je,0,-.08,-.02,-.12),K.box(.04,.04,.05,Je,0,-.15,-.02),K.cyl(.024,.024,.15,Je,0,0,-ie*.85-.075,12,Math.PI/2),K.box(.006,.014,.006,"#f4f0e6",0,.052,-ie*.75);for(let Ge of[-1,1])K.box(.006,.014,.008,"#f4f0e6",Ge*.01,.052,-.01);let ge=K.mesh(pe);return D.add(ge),{g:D,mag:null,muzzle:Ue(0,0,-.41),hip:Ue(.17,-.175,-.46),adsP:Ue(0,-.058,-.36),eject:Ue(.03,.03,-.08)}}function pt(){let D=new Gt,K=new It;K.box(.02,.03,.11,"#1a1a1a",0,0,.02),K.box(.004,.035,.17,"#d8dde2",0,.006,-.12),K.box(.03,.012,.01,"#555",0,0,-.035);let ie=new It;return ie.box(.05,.07,.08,"#1a1a1a",0,-.01,.03),Ae(ie,Ue(0,-.03,.06),Ue(.12,-.25,.32),.042,"#24282c"),D.add(K.mesh(pe),ie.mesh(Ie)),D.visible=!1,D}let vt={ar:Z(),pistol:Vt()},Pe=pt(),Ft=new Gt;Oe.add(Ft),Ft.add(vt.ar.g,vt.pistol.g,Pe);let Ze=new es(new zi({map:U,blending:pi,depthWrite:!1,transparent:!0}));Ze.visible=!1,Ft.add(Ze);let Qe=[],O=new fi(.0045,.0045,.022,6),T=new Yt({color:"#d8a23a",metalness:1,roughness:.3}),ee=new rn(1,1,{type:mn,samples:o?0:4}),xe=new $l(c,ee),me=new Fa(l,h),be=new Fa(Oe,He);be.clear=!1,be.clearDepth=!0,xe.addPass(me),xe.addPass(be);let Ee=new Sr(new _e(256,256),.22,.5,2.6);o||xe.addPass(Ee),xe.addPass(new Zl);function fe(){let D=a.root.clientWidth||innerWidth,K=a.root.clientHeight||innerHeight;c.setSize(D,K,!1),xe.setSize(D,K),h.aspect=He.aspect=D/K,h.updateProjectionMatrix(),He.updateProjectionMatrix()}let de=new ResizeObserver(fe);de.observe(a.root),fe();let N={x:0,y:0,z:0,vx:0,vz:0,vy:0,yaw:0,pitch:0,ground:!0,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,inside:!1},y=null,oe=Sd(l,m,g,{accuracy:()=>1,shoot(D,K,ie,ge){if(!y||je!=="play")return;let Ge=Jn(-Math.sin(Qn(N.yaw+Math.PI,Math.atan2(D.x-N.x,D.z-N.z))),-1,1)*.8;E&&E.enemyShot(ge,Ge,N.inside);let dt=new G(N.x,N.y+N.eye-.35,N.z);K||(dt.x+=Ut(-.9,.9),dt.y+=Ut(-.5,.7),dt.z+=Ut(-.9,.9),ge<25&&Math.random()<.5&&E&&E.whiz(Ge));let qe=dt.clone().sub(ie),Ct=qe.length();qe.divideScalar(Ct);let xt=g.ray(ie.x,ie.y,ie.z,qe.x,qe.y,qe.z,Ct,"R");if(xt){let mt=ie.x+qe.x*xt.t,ht=ie.y+qe.y*xt.t,Dt=ie.z+qe.z*xt.t;Ce(ie,new G(mt,ht,Dt)),re(mt,ht,Dt,xt.nx,xt.ny,xt.nz),j(mt,ht,Dt,4,["#bbb","#888"],1.5,.4,6,.025,xt.nx,xt.ny,xt.nz);return}Ye(ie,qe,Ct),Ce(ie,dt),K&&te(7+Math.random()*3,D)},died(D,K,ie){y.kills++,K&&y.heads++,ie==="knife"&&y.knives++,$(K?n("HEADSHOT","COLPO ALLA TESTA")+" +150":ie==="knife"?n("SILENT TAKEDOWN","ELIMINAZIONE SILENZIOSA")+" +150":n("ELIMINATED","ELIMINATO")+" +100",K||ie==="knife"),y.score+=K||ie==="knife"?150:100,A(!0),E&&E.kill();let ge=new It;ge.box(.05,.18,.09,"#222",0,.045,0,0,0,Math.PI/2),ge.box(.052,.03,.092,"#d6a521",.08,.045,0,0,0,Math.PI/2);let Ge=ge.mesh(new Yt({vertexColors:!0,roughness:.4,metalness:.4,emissive:"#3a2a00"}));Ge.position.set(D.x+Math.sin(D.yaw)*.6,D.y+.02,D.z+Math.cos(D.yaw)*.6),l.add(Ge),_.push({kind:"mag",mesh:Ge,p:Ge.position.clone(),on:!0})},spotted(D,K){y&&(y.spotted||(y.spotted=!0,$(n("SPOTTED!","SCOPERTO!"),!1,!0)),E&&E.spotted())},shout(D){let K=Jn(-Math.sin(Qn(N.yaw+Math.PI,Math.atan2(D.x-N.x,D.z-N.z))),-1,1);E&&E.shout(K)},heard(){},doorOpened(){}},U),x={},R=!1,P=!1,F=!1,Y=0,Q=0,q=(D,K)=>{if(je!=="play"){K&&D.code;return}x[D.code]=K,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(D.code)&&D.preventDefault(),K&&(D.code==="KeyR"&&Ne(),D.code==="Digit1"&&We("ar"),D.code==="Digit2"&&We("pistol"),(D.code==="KeyV"||D.code==="KeyF")&&vn(),D.code==="KeyC"&&Ke(),D.code==="KeyP"&&Yi(),D.code==="KeyM"&&(r.mute=!r.mute,E&&E.setMute(r.mute),i.save()))},ue=D=>q(D,!0),he=D=>q(D,!1),le=D=>{F&&je==="play"&&!kt&&(Y+=D.movementX||0,Q+=D.movementY||0)},Me=D=>{je!=="play"||kt||(E&&E.resume(),F||$t(),D.button===0&&(R=!0),D.button===2&&(P=!0))},Te=D=>{D.button===0&&(R=!1),D.button===2&&(P=!1)},Re=D=>{je==="play"&&F&&We(y.cur==="ar"?"pistol":"ar")},yt=D=>D.preventDefault(),Pt=()=>{F=document.pointerLockElement===a.canvas,a.lock.hidden=F||je!=="play"||kt,!F&&je==="play"&&!kt&&Yi()};addEventListener("keydown",ue),addEventListener("keyup",he),addEventListener("mousemove",le),a.canvas.addEventListener("mousedown",Me),addEventListener("mouseup",Te),a.canvas.addEventListener("wheel",Re,{passive:!0}),a.root.addEventListener("contextmenu",yt),document.addEventListener("pointerlockchange",Pt);function $t(){try{let D=a.canvas.requestPointerLock({unadjustedMovement:!0});D&&D.catch&&D.catch(()=>{try{a.canvas.requestPointerLock()}catch{}})}catch{try{a.canvas.requestPointerLock()}catch{}}}let je="menu",kt=!1,on=0,ln=performance.now(),Tn=0,Vn=0,en=0,Wn=[];function ei(){for(let D of m.glass)D.broken=!1,D.mesh.visible=!0;m.slider.broken=!1,m.slider.block.on=!0,m.doorOpen=!1,m.doorBox.on=!0,m.door.rotation.y=0,m.duckRoot.visible=!0,m.duckRoot.userData.case.visible=!0;for(let D of oe.list)l.remove(D.m.root);oe.list.length=0;for(let D of m.guards)oe.spawn(D[0],D[1],D[2],D[3],D[4]);oe.setAlarm(!1,N);for(let D of _)l.remove(D.mesh);_.length=0,m.medkits.forEach(D=>C("med",D)),m.ammo.forEach(D=>C("ammo",D));for(let D of ae)l.remove(D);ae.length=0,w.length=0,L.visible=!1,S.on=!1,Object.assign(N,{x:m.spawn.x,y:0,z:m.spawn.z,vx:0,vz:0,vy:0,yaw:-.08,pitch:.02,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,ground:!0}),y={t:0,stage:0,kills:0,heads:0,knives:0,shots:0,hits:0,score:0,spotted:!1,cur:"ar",ammo:{ar:{mag:qi.ar.mag,res:qi.ar.res},pistol:{mag:qi.pistol.mag,res:qi.pistol.res}},fireCD:0,reload:0,swap:0,ads:0,bloom:0,kick:0,recoilDebt:0,knife:0,use:0,useKind:null,lastHurt:-9,stepD:0,bob:0,swayX:0,swayY:0,suvT:-1,radioT:0,heartT:0,alarm:!1,grabT:0,done:!1,lowAmmo:!1},Wn.length=0,a.dirs.innerHTML="",a.feed.innerHTML="",vt.ar.g.visible=!0,vt.pistol.g.visible=!1,zn()}function zn(){let D=y.stage;a.obj.textContent=D===0?n("Break into the house","Entra in casa"):D===1?n("Find the Golden Dueck","Trova il Dueck d'Oro"):n("Get back to the van!","Torna al furgone!"),a.objSub.textContent=D===0?n("Pick the front door lock, shoot out the back slider, or try the open garage.","Scassina la porta, spara alla vetrata sul retro o prova il garage aperto."):D===1?n("It's upstairs, in the bonus room.","\xC8 di sopra, nella stanza dei giochi."):n("Security is calling in backup. Move!","La sicurezza chiama rinforzi. Muoviti!")}function Ri(){ei(),je="play",kt=!1,a.menu.hidden=!0,a.title.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.hud.hidden=!1,a.root.classList.add("play"),a.x.hidden=!0,E&&E.resume(),$t(),ce(n("GOLDEN DUECK HEIST","IL COLPO DEL DUECK D'ORO"),n("Get in. Get the duck. Get out.","Entra. Prendi il papero. Esci."))}function Yi(){if(!(je!=="play"||kt)){kt=!0,R=P=!1;for(let D in x)x[D]=!1;document.pointerLockElement&&document.exitPointerLock(),a.pause.hidden=!1,a.lock.hidden=!0,a.x.hidden=!1,a.pause.innerHTML=`<h2>${n("Paused","In pausa")}</h2><button class="gh-go" data-a="resume">${n("Resume","Riprendi")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn" data-a="restart">${n("Restart","Ricomincia")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button><button class="gh-btn" data-a="quit">${n("Quit","Esci")}</button></div>`}}function Ls(){kt=!1,a.pause.hidden=!0,a.x.hidden=!0,ln=performance.now(),$t()}function Ds(){je="menu",kt=!1,a.hud.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.lock.hidden=!0,a.title.hidden=!1,a.menu.hidden=!1,a.x.hidden=!1,a.root.classList.remove("play"),document.pointerLockElement&&document.exitPointerLock();let D=r.best?ti(r.best):"\u2014";a.menu.innerHTML=`<div class="gh-stats"><div><small>${n("Heists","Colpi")}</small><b>${r.wins||0}</b></div><div><small>${n("Best time","Record")}</small><b>${D}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${r.kills||0}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${r.heads||0}</b></div></div>
      <button class="gh-go" data-a="play">${n("Start the heist","Inizia il colpo")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn ${r.gfx!=="lo"?"on":""}" data-a="gfx">${r.gfx==="lo"?n("Graphics: fast","Grafica: veloce"):n("Graphics: high","Grafica: alta")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button></div>
      <div class="gh-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${n("move","muoviti")} \xB7 ${n("mouse","mouse")} ${n("look","guarda")} \xB7 <kbd>click</kbd> ${n("shoot","spara")} \xB7 <kbd>right-click</kbd>/<kbd>Q</kbd> ${n("aim","mira")}<br><kbd>R</kbd> ${n("reload","ricarica")} \xB7 <kbd>1</kbd><kbd>2</kbd> ${n("rifle / silenced pistol","fucile / pistola silenziata")} \xB7 <kbd>V</kbd> ${n("knife","coltello")} \xB7 <kbd>E</kbd> ${n("use","usa")}<br><kbd>C</kbd> ${n("crouch","accovacciati")} \xB7 <kbd>Shift</kbd> ${n("sprint","corri")} \xB7 <kbd>Space</kbd> ${n("jump","salta")} \xB7 <kbd>Esc</kbd> ${n("pause","pausa")}<br>${n("The rifle is loud and brings everyone running. The pistol is silenced. A knife from behind is silent too.","Il fucile \xE8 rumoroso e attira tutti. La pistola \xE8 silenziata. Anche il coltello alle spalle \xE8 silenzioso.")}</div>`}let ti=D=>(D=Math.round(D),Math.floor(D/60)+":"+String(D%60).padStart(2,"0"));function Ar(D){if(je!=="play")return;je="over",y.done=!0,R=P=!1;for(let Ct in x)x[Ct]=!1;document.pointerLockElement&&document.exitPointerLock(),E&&E.alarm(!1),E&&E.music(0),E&&(D?E.win():E.lose());let K=D&&!y.spotted,ie=y.t,ge=D?30+y.kills*1.5+y.heads+y.knives+(K?25:0)+Math.max(0,(300-ie)/12):y.kills*.6,Ge=ge>0?i.pay(ge):0;r.runs=(r.runs||0)+1,r.kills=(r.kills||0)+y.kills,r.heads=(r.heads||0)+y.heads,r.earned=(r.earned||0)+Ge;let dt=!1;D&&(r.wins=(r.wins||0)+1,K&&(r.ghosts=(r.ghosts||0)+1),(!r.best||ie<r.best)&&(r.best=Math.round(ie),dt=!0)),i.save();let qe=y.shots?Math.round(y.hits/y.shots*100):0;a.hud.hidden=!0,a.root.classList.remove("play"),a.over.hidden=!1,a.x.hidden=!1,a.lock.hidden=!0,a.over.innerHTML=`<h2 class="${D?"":"bad"}">${D?n("Heist <i>complete</i>","Colpo <i>riuscito</i>"):n("<i>Busted</i>","<i>Preso</i>")}</h2>
      <p class="sub">${D?K?n("In and out without anyone seeing you. A ghost.","Dentro e fuori senza farti vedere. Un fantasma."):n("The Golden Dueck is in the van. Drive!","Il Dueck d'Oro \xE8 nel furgone. Vai!"):n("Security got you. The duck stays in the house.","La sicurezza ti ha preso. Il papero resta in casa.")}</p>
      <div class="gh-stats"><div><small>${n("Time","Tempo")}</small><b>${ti(ie)}${dt?" \u2605":""}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${y.kills}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${y.heads}</b></div><div><small>${n("Accuracy","Precisione")}</small><b>${qe}%</b></div><div><small>${n("Knife","Coltello")}</small><b>${y.knives}</b></div><div><small>${n("Score","Punti")}</small><b>${y.score+(D?1e3:0)}</b></div></div>
      ${Ge?`<div class="gh-pay">+ ${Lh(i.fmt(Ge))} Duecks</div>`:""}
      <button class="gh-go" data-a="play">${D?n("Do it again","Ancora"):n("Try again","Riprova")}</button>
      <div class="gh-row"><button class="gh-btn" data-a="menu">${n("Menu","Menu")}</button><button class="gh-btn" data-a="quit">${n("Back to the games","Torna ai giochi")}</button></div>`}a.root.addEventListener("click",D=>{let K=D.target.closest("[data-a]");if(!K||K.tagName==="INPUT")return;let ie=K.dataset.a;E&&E.resume(),ie==="play"?Ri():ie==="resume"?Ls():ie==="restart"?(a.pause.hidden=!0,Ri()):ie==="menu"?Ds():ie==="quit"?i.close():ie==="mute"?(r.mute=!r.mute,E&&E.setMute(r.mute),i.save(),K.textContent=r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")):ie==="gfx"&&(r.gfx=r.gfx==="lo"?"hi":"lo",i.save(),K.textContent=r.gfx==="lo"?n("Graphics: fast (next time)","Grafica: veloce (alla prossima)"):n("Graphics: high (next time)","Grafica: alta (alla prossima)"),K.classList.toggle("on",r.gfx!=="lo"))}),a.root.addEventListener("input",D=>{D.target.dataset.a==="sens"&&(r.sens=+D.target.value,i.save())}),a.lock.addEventListener("click",()=>$t()),a.x.onclick=()=>i.close();let fs=0;function A(D,K){a.hm.classList.toggle("k",!!D),a.hm.classList.toggle("h",!D&&!!K),a.hm.style.opacity=1,fs=.18}function $(D,K,ie){let ge=document.createElement("div");for(ge.textContent=D,K&&(ge.className="h"),ie&&(ge.style.color="#ff5a4a"),a.feed.appendChild(ge),setTimeout(()=>ge.remove(),1500);a.feed.children.length>4;)a.feed.firstChild.remove()}function ce(D,K){a.msg.querySelector("b").textContent=D,a.msg.querySelector("span").textContent=K,a.msg.classList.remove("show"),a.msg.offsetWidth,a.msg.classList.add("show")}function te(D,K){if(!N.alive)return;N.hp-=D,y.lastHurt=Tn,en=Math.min(1,en+.35),a.flash.style.opacity=.25,E&&Math.random()<.4&&E.hurt();let ie=document.createElement("i");a.dirs.appendChild(ie),Wn.push({el:ie,x:K.x,z:K.z,t:1.2}),N.hp<=0&&(N.hp=0,N.alive=!1,setTimeout(()=>Ar(!1),1300),ce(n("DOWN","A TERRA"),""))}let ne=()=>qi[y.cur],Le=()=>y.ammo[y.cur];function We(D){!y||y.cur===D||y.swap>0||je!=="play"||(y.cur=D,y.swap=.45,y.reload=0,E&&E.swap())}function Ne(){let D=ne(),K=Le();y.reload>0||y.swap>0||K.mag>=D.mag||K.res<=0||(y.reload=D.reload,E&&E.reload(D.reload/2))}function ze(){let D=ne(),K=Le(),ie=Math.min(D.mag-K.mag,K.res);K.mag+=ie,K.res-=ie}function Ke(){N.crouch?g.ceilingAt(N.x,N.z,.3,N.y+1.2)>N.y+1.78&&(N.crouch=!1):N.crouch=!0}function lt(D,K,ie,ge,Ge,dt,qe){let Ct=1/(ge||1e-12),xt=1/(Ge||1e-12),mt=1/(dt||1e-12),ht=(qe.x0-D)*Ct,Dt=(qe.x1-D)*Ct;ht>Dt&&([ht,Dt]=[Dt,ht]);let wn=(qe.y0-K)*xt,wt=(qe.y1-K)*xt;wn>wt&&([wn,wt]=[wt,wn]),ht=Math.max(ht,wn),Dt=Math.min(Dt,wt);let Bt=(qe.z0-ie)*mt,Xt=(qe.z1-ie)*mt;return Bt>Xt&&([Bt,Xt]=[Xt,Bt]),ht=Math.max(ht,Bt),Dt=Math.min(Dt,Xt),Dt>=ht&&Dt>=0?Math.max(0,ht):-1}function bt(D){if(D.broken)return;D.broken=!0,D.mesh.visible=!1,D.door&&(m.slider.broken=!0,m.slider.block.on=!1);let K=D.center;j(K.x,K.y,K.z,40,["#cfe6f2","#ffffff","#9fc4d8"],2.2,1.2,10,.05),E&&E.glass(Math.hypot(K.x-N.x,K.z-N.z)),oe.noise(K.x,K.y,K.z,D.door?16:12,"glass")}function Ye(D,K,ie){for(let ge of m.glass){if(ge.broken)continue;let Ge=lt(D.x,D.y,D.z,K.x,K.y,K.z,ge.b);Ge>=0&&Ge<ie&&bt(ge)}}let ct=new G,Zt=new G,Ot=new G;function zt(){let D=ne(),K=Le(),ie=vt[y.cur];K.mag--,y.fireCD=60/D.rpm,y.kick=1,y.shots++,E&&(y.cur==="ar"?E.rifle():E.pistol()),oe.noise(N.x,N.y,N.z,D.noise,"shot"),Ze.visible=!0,Ze.material.rotation=Math.random()*6;let ge=y.cur==="ar"?Ut(.16,.22):.09;Ze.scale.set(ge,ge,ge),y.flashT=.045,h.getWorldDirection(ct),Ve.position.copy(h.position).addScaledVector(ct,.8),Ve.intensity=y.cur==="ar"?26:6;let Ge=Qe.find(tn=>tn.life<=0);Ge||(Ge={mesh:new at(O,T),life:0},Ft.add(Ge.mesh),Qe.push(Ge)),Ge.mesh.position.copy(ie.eject).applyMatrix4(ie.g.matrix),Ge.v=new G(Ut(.8,1.3),Ut(.9,1.4),Ut(0,.3)),Ge.life=.6,Ge.mesh.visible=!0,Ge.mesh.rotation.set(Ut(0,3),Ut(0,3),0);let dt=Math.hypot(N.vx,N.vz),qe=Tr(D.hip,D.ads,y.ads)+y.bloom+(N.ground?0:.05)+dt*(1-y.ads*.7)*.006-(N.crouch?.006:0);Zt.set(1,0,0).applyQuaternion(h.quaternion),Ot.set(0,1,0).applyQuaternion(h.quaternion);let Ct=Math.random()*6.283,xt=Math.sqrt(Math.random())*Math.max(0,qe),mt=ct.clone().addScaledVector(Zt,Math.cos(Ct)*xt).addScaledVector(Ot,Math.sin(Ct)*xt).normalize(),ht=h.position,Dt=g.ray(ht.x,ht.y,ht.z,mt.x,mt.y,mt.z,200,"R"),wn=Dt?Dt.t:200,wt=oe.rayHit(ht.x,ht.y,ht.z,mt.x,mt.y,mt.z,wn),Bt=wt?wt.t:wn;if(Ye(ht,mt,Bt),wt){y.hits++;let tn=ht.x+mt.x*wt.t,Nn=ht.y+mt.y*wt.t,Xn=ht.z+mt.z*wt.t;j(tn,Nn,Xn,wt.head?14:8,["#8a0a0a","#b01515","#5a0505"],1.6,.5,8,.03,-mt.x,-mt.y,-mt.z),oe.damage(wt.g,wt.head?D.head:D.dmg*Ut(.9,1.1),wt.head,N,"gun")?wt.head&&E&&E.head():(A(!1,wt.head),E&&(wt.head?E.head():E.hit()),y.score+=10)}else if(Dt){let tn=ht.x+mt.x*wn,Nn=ht.y+mt.y*wn,Xn=ht.z+mt.z*wn;re(tn,Nn,Xn,Dt.nx,Dt.ny,Dt.nz),j(tn,Nn,Xn,6,["#d8d2c4","#a8a296","#6a665e"],1.8,.5,7,.03,Dt.nx,Dt.ny,Dt.nz),Math.random()<.3&&j(tn,Nn,Xn,3,["#ffd27a","#fff2c0"],3,.18,4,.012,Dt.nx,Dt.ny,Dt.nz),E&&Math.hypot(tn-N.x,Xn-N.z)<20&&E.impact("wall")}if(y.cur==="ar"&&y.shots%2===0){let tn=new G().copy(ie.muzzle).applyMatrix4(ie.g.matrix),Nn=h.position.clone().addScaledVector(ct,.6).addScaledVector(Zt,.12).addScaledVector(Ot,-.1);Ce(Nn,ht.clone().addScaledVector(mt,Math.min(Bt,60)))}y.bloom=Math.min(.08,y.bloom+D.bloom);let Xt=D.recoil*(1-y.ads*.35)*(N.crouch?.75:1);N.pitch+=Xt,y.recoilDebt+=Xt,N.yaw+=Ut(-1,1)*D.recoil*.3}function vn(){if(!y||y.knife>0||y.reload>0||je!=="play")return;y.knife=.55,E&&E.knife(),h.getWorldDirection(ct);let D=null,K=2.1;for(let ie of oe.list){if(ie.state==="dead")continue;let ge=ie.x-N.x,Ge=ie.z-N.z,dt=Math.hypot(ge,Ge);dt>K||Math.abs(ie.y-N.y)>1||Math.acos(Jn((ge*ct.x+Ge*ct.z)/(dt*Math.hypot(ct.x,ct.z)||1),-1,1))>.7||(D=ie,K=dt)}if(D){let ie=Math.abs(Qn(D.yaw,Math.atan2(N.x-D.x,N.z-D.z)))>1.9,ge=D.state!=="combat"||ie;setTimeout(()=>{if(D.state==="dead"||!y||y.done)return;let Ge=oe.damage(D,ge?999:60,!1,N,"knife");j(D.x,D.y+1.2,D.z,10,["#8a0a0a","#b01515"],1.5,.5,8,.03),Ge?y.score+=50:A(!1)},140)}for(let ie of m.glass)if(!ie.broken&&ie.center.distanceTo(h.position)<1.6){bt(ie);break}oe.noise(N.x,N.y,N.z,1.5,"knife")}let Xe=new G;function En(D){if(Tn+=D,m.update(D,Tn),je==="play"&&!kt)Lt(D);else if(je!=="play"){Vn+=D*.05;let ie=Math.sin(Vn)*.9,ge=31;h.position.set(1.5+Math.sin(ie)*ge,7.5+Math.sin(Vn*.7)*1.2,-3+Math.cos(ie)*ge),h.lookAt(1.5,3.6,-4),h.fov=50,h.updateProjectionMatrix(),oe.update(D,{x:0,y:-50,z:200,alive:!1,eye:1.6,speed:0},Tn)}let K=0;for(let ie=w.length-1;ie>=0;ie--){let ge=w[ie];if(ge.t+=D,ge.t>=ge.life){w.splice(ie,1);continue}ge.vy-=ge.g*D,ge.x+=ge.vx*D,ge.y+=ge.vy*D,ge.z+=ge.vz*D,ge.vx*=.97,ge.vz*=.97,ge.y<.01&&(ge.y=.01,ge.vy*=-.3,ge.vx*=.6,ge.vz*=.6);let Ge=1-ge.t/ge.life,dt=ge.s*(.4+Ge*.6);V.set(ge.r+ge.t*5,ge.r,0),z.setFromEuler(V),k.compose(H.set(ge.x,ge.y,ge.z),z,W.set(dt,dt,dt)),X.setMatrixAt(K,k),X.setColorAt(K,J.set(ge.c)),K++}X.count=K,K&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor.needsUpdate=!0);for(let ie of ve)ie.life>0&&(ie.life-=D,ie.life<=0&&(ie.mesh.visible=!1));Ve.intensity>0&&(Ve.intensity=Math.max(0,Ve.intensity-D*600));for(let ie of _)ie.on&&(ie.mesh.rotation.y+=D*1.5);m.duckRoot.visible&&(m.duckRoot.rotation.y+=D*.6,m.duckRoot.position.y=Se+1.12+Math.sin(Tn*1.4)*.015)}function Lt(D){y.t+=D;let K=ne(),ie=Le(),ge=vt[y.cur],Ge=(r.sens||1)*.0021*(1-y.ads*.45);N.yaw-=Y*Ge,N.pitch-=Q*Ge,y.swayX+=Y*25e-5,y.swayY+=Q*25e-5,Y=Q=0;let dt=(x.ArrowLeft?1:0)-(x.ArrowRight?1:0),qe=(x.ArrowUp?1:0)-(x.ArrowDown?1:0);if(N.yaw+=dt*D*2.2*(r.sens||1),N.pitch+=qe*D*1.6*(r.sens||1),!R||ie.mag===0){let it=Math.min(y.recoilDebt,y.recoilDebt*D*7+D*.01);N.pitch-=it,y.recoilDebt-=it}if(N.pitch=Jn(N.pitch,-1.45,1.45),N.alive){let it=(x.KeyW?1:0)-(x.KeyS?1:0),Ga=(x.KeyD?1:0)-(x.KeyA?1:0),Ns=x.ShiftLeft&&it>0&&!N.crouch&&y.ads<.3&&y.reload<=0,Va=N.crouch?2.2:y.ads>.5?2.7:Ns?6.6:4.4,Ad=-Math.sin(N.yaw),Rd=-Math.cos(N.yaw),Cd=Math.cos(N.yaw),Pd=-Math.sin(N.yaw),tc=Ad*it+Cd*Ga,nc=Rd*it+Pd*Ga,ic=Math.hypot(tc,nc);ic>0&&(tc/=ic,nc/=ic);let Fh=N.ground?12:2.5;N.vx+=(tc*Va-N.vx)*Math.min(1,D*Fh),N.vz+=(nc*Va-N.vz)*Math.min(1,D*Fh),x.Space&&N.ground&&(N.vy=5.4,N.ground=!1,N.crouch&&Ke()),N.sprint=Ns}else N.vx*=.9,N.vz*=.9;let Ct=N.x,xt=N.z;N.x+=N.vx*D,N.z+=N.vz*D,g.collide(N,.32,N.h),N.vy-=17*D;let mt=N.y+N.vy*D,ht=g.groundAt(N.x,N.z,.26,N.y);if(N.vy>0){let it=g.ceilingAt(N.x,N.z,.3,N.y+.3);mt+N.h>it&&(mt=it-N.h,N.vy=0)}mt<=ht||N.ground&&N.vy<=0&&N.y-ht<.48?(!N.ground&&N.vy<-5&&E&&E.land(),ht>N.y+.02&&(N.eyeS-=ht-N.y),N.y=ht,N.vy=0,N.ground=!0):(N.y=mt,N.ground=!1),N.speed=Math.hypot(N.x-Ct,N.z-xt)/D;let Dt=N.crouch?1.15:1.75;if(N.h+=(Dt-N.h)*Math.min(1,D*12),N.eye=N.h-.13,N.eyeS+=(N.eye-N.eyeS)*Math.min(1,D*14),N.inside=m.inside(N),N.ground&&N.speed>.5&&(y.stepD+=N.speed*D,y.bob+=N.speed*D*1.9,y.stepD>(N.sprint?1.9:1.6))){y.stepD=0;let it=N.inside?N.y>2||N.x<-3&&N.z>-5?"carpet":"hard":N.z>34.4||N.x>-6&&N.x<-1&&N.z>2.8||N.x>15&&N.x<19.6?"hard":"grass";E&&E.step(it,N.sprint),N.sprint?oe.noise(N.x,N.y,N.z,7,"steps"):N.crouch||oe.noise(N.x,N.y,N.z,2.2,"steps")}y.fireCD-=D,y.knife-=D,y.bloom=Math.max(0,y.bloom-D*.12),y.kick*=Math.exp(-D*16),y.flashT>0&&(y.flashT-=D,y.flashT<=0&&(Ze.visible=!1)),y.swap>0&&(y.swap-=D,vt.ar.g.visible=y.cur==="ar"||y.swap>.22&&y.cur!=="ar",vt.pistol.g.visible=!vt.ar.g.visible),y.reload>0&&(y.reload-=D,y.reload<=0&&ze());let wn=(P||x.KeyQ)&&y.reload<=0&&y.swap<=0&&!N.sprint&&y.knife<=0&&N.alive;y.ads+=((wn?1:0)-y.ads)*Math.min(1,D*12),R&&N.alive&&y.fireCD<=0&&y.reload<=0&&y.swap<=0&&y.knife<=0&&!N.sprint&&(ie.mag>0?(zt(),K.auto||(R=!1)):(E&&E.dry(),y.fireCD=.3,R=!1,Ne()));let wt=null;!m.doorOpen&&N.z>-.2&&Math.hypot(N.x-m.frontDoor.x,N.z-m.frontDoor.z)<1.3&&(wt={k:"door",need:2.2,txt:n("Hold <kbd>E</kbd> to pick the lock","Tieni premuto <kbd>E</kbd> per scassinare")}),y.stage<2&&Math.hypot(N.x-m.DUCK.x,N.z-m.DUCK.z)<1.9&&Math.abs(N.y-Se)<.6&&(wt={k:"duck",need:.9,txt:n("Hold <kbd>E</kbd> to take the Golden Dueck","Tieni premuto <kbd>E</kbd> per prendere il Dueck d'Oro")}),wt&&x.KeyE&&N.alive?(y.useKind!==wt.k&&(y.useKind=wt.k,y.use=0),y.use+=D,wt.k==="door"&&Math.random()<D*9&&E&&E.pick(),y.use>=wt.need&&(y.use=0,y.useKind=null,yn(wt.k),wt=null)):(y.use=0,y.useKind=null),wt?(a.prompt.hidden=!1,a.promptT._h!==wt.txt&&(a.promptT.innerHTML=wt.txt,a.promptT._h=wt.txt),a.promptB.style.width=y.use/wt.need*100+"%",a.promptBar.style.visibility=y.use>0?"visible":"hidden"):a.prompt.hidden=!0;for(let it of _)!it.on||Math.abs(it.p.y-N.y)>1||Math.hypot(it.p.x-N.x,it.p.z-N.z)>1.1||(it.kind==="med"&&N.hp<100?(N.hp=100,oi(it),$(n("+ HEALTH","+ SALUTE")),E&&E.heal()):it.kind==="ammo"?(y.ammo.ar.res=Math.max(y.ammo.ar.res,qi.ar.max*.75|0),y.ammo.pistol.res=Math.max(y.ammo.pistol.res,qi.pistol.max*.75|0),oi(it),$(n("+ AMMO","+ MUNIZIONI")),E&&E.pickup()):it.kind==="mag"&&(y.ammo.ar.res=Math.min(qi.ar.max,y.ammo.ar.res+15),y.ammo.pistol.res=Math.min(qi.pistol.max,y.ammo.pistol.res+6),oi(it),E&&E.pickup()));if(y.stage===0&&N.inside&&(y.stage=1,zn()),y.stage===2&&Math.hypot(N.x-m.van.x,N.z-m.van.z)<4.2&&N.alive){Ar(!0);return}if(N.alive&&Tn-y.lastHurt>4.5&&N.hp<100&&(N.hp=Math.min(100,N.hp+D*22)),N.alive&&N.hp<35&&(y.heartT-=D,y.heartT<=0&&(y.heartT=.9,E&&E.heart())),y.suvT>=0){y.suvT+=D;let it=Jn(y.suvT/3.2,0,1),Ga=1-Math.pow(1-it,3);if(L.visible=!0,L.position.set(Tr(80,11,Ga),0,41.3),it>=1&&!y.suvDone){y.suvDone=!0,S.on=!0;for(let Ns=0;Ns<4;Ns++){let Va=oe.spawn(9+Ns*1.1,0,39.3,Math.PI,null);oe.toAlert(Va,N.x,N.y,N.z,"alarm")}$(n("BACKUP HAS ARRIVED","SONO ARRIVATI I RINFORZI"),!1,!0)}}y.alarm&&(y.radioT-=D,y.radioT<=0&&(y.radioT=3,oe.radio(N))),oe.update(D,N,Tn),en=Math.max(0,en-D*2.5);let Bt=N.ground?Math.min(1,N.speed/4.4)*(1-y.ads*.85):0;h.position.set(N.x,N.y+N.eyeS+Math.abs(Math.cos(y.bob))*.045*Bt-.02*Bt,N.z),h.rotation.set(N.pitch+(Math.random()-.5)*en*.02,N.yaw+(Math.random()-.5)*en*.02,0);let Xt=Tr(74,K.fov,y.ads)+(N.sprint?4:0);Math.abs(h.fov-Xt)>.05&&(h.fov+=(Xt-h.fov)*Math.min(1,D*14),h.updateProjectionMatrix()),He.fov=Tr(58,44,y.ads),He.updateProjectionMatrix(),c.toneMappingExposure+=((N.inside?1.12:.92)-c.toneMappingExposure)*Math.min(1,D*2),nt.intensity=N.inside?.55:1.15,tt.intensity=N.inside?.6:2.2,y.swayX*=Math.exp(-D*10),y.swayY*=Math.exp(-D*10);let tn=ge.hip.clone().lerp(ge.adsP,y.ads),Nn=Math.sin(y.bob)*.012*Bt,Xn=-Math.abs(Math.cos(y.bob))*.01*Bt,ec=N.sprint?1:0;y.sprintK=(y.sprintK||0)+(ec-(y.sprintK||0))*Math.min(1,D*8);let Rr=0;if(y.reload>0){let it=1-y.reload/K.reload;Rr=Math.sin(Math.min(1,it)*Math.PI)}let Nh=0;y.swap>0&&(Nh=Math.sin((1-y.swap/.45)*Math.PI));let Uh=0;if(y.knife>0&&(Uh=Math.sin((1-y.knife/.55)*Math.PI)),ge.g.position.set(tn.x+Nn-y.swayX*(1-y.ads*.8)+y.sprintK*.03,tn.y+Xn+y.swayY*(1-y.ads*.8)-Rr*.06-Nh*.25-Uh*.2-y.sprintK*.03,tn.z+y.kick*(y.cur==="ar"?.045:.03)*(1-y.ads*.4)),ge.g.rotation.set(y.kick*.06*(1-y.ads*.6)+Rr*.3-y.sprintK*.25,y.sprintK*.6+Rr*.15,Rr*.5+y.sprintK*.15),ge.mag&&(ge.mag.position.copy(ge.magHome),y.reload>0)){let it=1-y.reload/K.reload;it>.15&&it<.6&&(ge.mag.position.y-=Math.min(1,(it-.15)/.15)*.25)}if(ge.g.updateMatrix(),Ze.position.copy(ge.muzzle).applyMatrix4(ge.g.matrix),Pe.visible=y.knife>0,Pe.visible){let it=1-y.knife/.55;Pe.position.set(.18-it*.3,-.12+Math.sin(it*Math.PI)*.05,-.3-Math.sin(it*Math.PI)*.12),Pe.rotation.set(-.3,.9-it*1.8,-.6+it*.4)}for(let it of Qe)it.life>0&&(it.life-=D,it.v.y-=6*D,it.mesh.position.addScaledVector(it.v,D*.35),it.mesh.rotation.x+=D*20,it.life<=0&&(it.mesh.visible=!1));let Ha=0;for(let it of oe.list){if(it.state==="combat"){Ha=2;break}it.detect>.3&&it.state!=="dead"&&(Ha=1)}y.alarm&&(Ha=2),E&&E.music(Ha),E&&E.tick(D,!N.inside),Ci(D)}function oi(D){D.on=!1,l.remove(D.mesh)}function yn(D){if(D==="door"&&(m.openDoor(),E&&E.unlock(),$(n("DOOR UNLOCKED","PORTA APERTA")),oe.noise(m.frontDoor.x,m.frontDoor.y,m.frontDoor.z,3,"door")),D==="duck"){y.stage=2,y.alarm=!0,m.duckRoot.visible=!1,m.duckRoot.userData.case.visible=!1,y.ghostSoFar=!y.spotted,E&&E.grab(),setTimeout(()=>E&&y&&!y.done&&E.alarm(!0),700),oe.setAlarm(!0,N),y.suvT=-1,setTimeout(()=>{y&&!y.done&&(y.suvT=0,E&&E.engine(Math.hypot(N.x-11,N.z-41)))},6e3),y.score+=500,ce(n("YOU HAVE THE GOLDEN DUECK","HAI IL DUECK D'ORO"),n("The alarm is going off. Get to the van!","L'allarme suona. Corri al furgone!")),a.alarm.hidden=!1,a.carry.hidden=!1,zn();let K=m.duckRoot.position;j(K.x,K.y+.2,K.z,30,["#ffd23f","#fff2a0","#ffb000"],2,.9,3,.03)}}let ds={},Cn=(D,K,ie)=>{ds[K]!==ie&&(ds[K]=ie,D.innerHTML=ie)};function Ci(D){let K=ne(),ie=Le();Cn(a.time,"time",ti(y.t)),Cn(a.ammoN,"ammo",`${ie.mag}<small>/${ie.res}</small>`),a.ammoN.classList.toggle("low",ie.mag<=Math.ceil(K.mag*.25)),Cn(a.ammoW,"wn",Lh(s(K.name))),Cn(a.ammoR,"ar",y.reload>0?n("RELOADING","RICARICA"):ie.mag===0&&ie.res>0?n("PRESS R","PREMI R"):ie.mag===0?n("NO AMMO","SENZA COLPI"):""),a.hp.style.width=N.hp+"%",a.hp.classList.toggle("low",N.hp<35),a.alarm.hidden=!y.alarm,a.carry.hidden=y.stage<2,a.vig.style.opacity=Jn((100-N.hp)/70,0,1)*.95;let ge=parseFloat(a.flash.style.opacity||0);ge>0&&(a.flash.style.opacity=Math.max(0,ge-D*1.6)),a.canvas.style.filter=N.hp<45?`saturate(${(.3+N.hp/45*.7).toFixed(2)})`:"";let Ge=Math.hypot(N.vx,N.vz),qe=6+(Tr(K.hip,K.ads,y.ads)+y.bloom+Ge*.006)*260,Ct=1-y.ads*1.4,xt=a.ch.children;xt[0].style.top=-qe-9+"px",xt[1].style.top=qe+"px",xt[2].style.left=-qe-9+"px",xt[3].style.left=qe+"px",a.ch.style.opacity=Math.max(0,Ct),a.ch.style.display=N.sprint?"none":"",fs>0&&(fs-=D,fs<=0&&(a.hm.style.opacity=0));for(let Bt=Wn.length-1;Bt>=0;Bt--){let Xt=Wn[Bt];if(Xt.t-=D,Xt.t<=0){Xt.el.remove(),Wn.splice(Bt,1);continue}let tn=Qn(N.yaw+Math.PI,Math.atan2(Xt.x-N.x,Xt.z-N.z));Xt.el.style.transform=`rotate(${-tn}rad)`,Xt.el.style.opacity=Math.min(1,Xt.t*1.5)}let mt="";for(let Bt of oe.list){if(Bt.state==="dead"||Bt.state==="combat"||Bt.detect<.05)continue;let Xt=Qn(N.yaw+Math.PI,Math.atan2(Bt.x-N.x,Bt.z-N.z)),tn=Bt.detect>.6?"#ff5a4a":Bt.detect>.3?"#ffc52e":"#ffffff";mt+=`<i style="transform:rotate(${(-Xt).toFixed(3)}rad);border-color:${tn};opacity:${(.3+Bt.detect*.7).toFixed(2)}"></i>`}Cn(a.dets,"dets",mt);let ht=y.stage===0?Xe.set(m.frontDoor.x,m.frontDoor.y+1.2,m.frontDoor.z):y.stage===1?Xe.set(m.DUCK.x,m.DUCK.y+1.3,m.DUCK.z):Xe.set(m.van.x,2.6,m.van.z),Dt=Math.hypot(ht.x-N.x,ht.z-N.z),wn=!(y.stage===0&&N.inside)&&Dt>2.5,wt="";if(wn){let Bt=ht.clone().project(h),Xt=a.root.clientWidth,tn=a.root.clientHeight,Nn=(Bt.x*.5+.5)*Xt,Xn=(-Bt.y*.5+.5)*tn;Bt.z>1&&(Nn=Xt-Nn,Xn=tn-60),Nn=Jn(Nn,50,Xt-50),Xn=Jn(Xn,70,tn-90),wt=`<div class="gh-wp" style="left:${Nn|0}px;top:${Xn|0}px">${Math.round(Dt)} m</div>`}Cn(a.wps,"wp",wt),Cn(a.score,"sc",n(`Kills ${y.kills} \xB7 Score ${y.score}`,`Uccisioni ${y.kills} \xB7 Punti ${y.score}`)),un(ht)}let Rt=a.mm.getContext("2d");function un(D){let K=Rt,ie=340,ge=ie/50,Ge=ie/2;K.setTransform(1,0,0,1,0,0),K.clearRect(0,0,ie,ie),K.fillStyle="rgba(10,14,20,.6)",K.fillRect(0,0,ie,ie),K.save(),K.translate(Ge,Ge),K.rotate(N.yaw);let dt=N.y+1;K.fillStyle="rgba(200,190,170,.5)";for(let qe of m.boxes){if(!qe.on||!qe.P||qe.y1-qe.y0<1.2||qe.y0>dt+.5||qe.y1<dt-.5)continue;let Ct=(qe.x0-N.x)*ge,xt=(qe.z0-N.z)*ge,mt=(qe.x1-qe.x0)*ge,ht=(qe.z1-qe.z0)*ge;Ct>ie||xt>ie||Ct+mt<-ie||xt+ht<-ie||K.fillRect(Ct,xt,mt,ht)}for(let qe of oe.list){if(qe.state==="dead")continue;let Ct=Math.hypot(qe.x-N.x,qe.z-N.z);qe.state!=="combat"&&Ct>10&&!y.alarm||(K.fillStyle="#ff4a3a",K.beginPath(),K.arc((qe.x-N.x)*ge,(qe.z-N.z)*ge,6,0,7),K.fill())}{let qe=(D.x-N.x)*ge,Ct=(D.z-N.z)*ge,xt=Math.hypot(qe,Ct),mt=xt>ie*.45?ie*.45/xt:1;K.fillStyle="#ffd84a",K.fillRect(qe*mt-8,Ct*mt-8,16,16)}K.restore(),K.fillStyle="#fff",K.beginPath(),K.moveTo(Ge,Ge-12),K.lineTo(Ge+8,Ge+8),K.lineTo(Ge-8,Ge+8),K.fill()}if(ei(),Ds(),i.debug&&Object.assign(i.debug,{P:N,W:m,G:oe,camera:h,scene:l,renderer:c,startGame:Ri,endRun:Ar,run:()=>y,state:()=>je,keys:x,mouse:(D,K)=>{R=D,P=K},look:(D,K)=>{Y+=D,Q+=K},setLocked:D=>{F=D}}),c.compileAsync)try{await c.compileAsync(l,h)}catch{}a.load.remove();function kn(D){on=requestAnimationFrame(kn);let K=Math.min(.05,(D-ln)/1e3);ln=D,En(K),Ft.visible=je==="play"&&N.alive,xe.render(K)}return on=requestAnimationFrame(kn),{destroy(){cancelAnimationFrame(on),de.disconnect(),removeEventListener("keydown",ue),removeEventListener("keyup",he),removeEventListener("mousemove",le),removeEventListener("mouseup",Te),document.removeEventListener("pointerlockchange",Pt),document.pointerLockElement&&document.exitPointerLock(),E&&E.destroy(),l.traverse(D=>{D.geometry&&D.geometry.dispose(),D.material&&(Array.isArray(D.material)?D.material:[D.material]).forEach(K=>{for(let ie in K)K[ie]&&K[ie].isTexture&&K[ie].dispose();K.dispose()})}),xe.dispose&&xe.dispose(),ee.dispose(),d.dispose(),c.dispose();try{c.forceContextLoss()}catch{}}}}export{VM as boot};
