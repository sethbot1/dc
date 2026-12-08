var Tu=0,Wc=1,Eu=2;var As=1,Au=2,pr=3,os=0,mn=1,bn=2,Vi=0,ls=1,Cn=2,Xc=3,qc=4,Ru=5;var Rs=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,Yc=204,$c=205,Ou=206,Bu=207,zu=208,ku=209,Hu=210,Gu=211,Vu=212,Wu=213,Xu=214,mo=0,go=1,xo=2,er=3,_o=4,vo=5,yo=6,Mo=7,$o=0,qu=1,Yu=2,Ai=0,ca=1,ha=2,ua=3,Cs=4,da=5,fa=6,pa=7;var Zc=300,Ps=301,mr=302,Zo=303,Jo=304,es=1e3,Mi=1001,bo=1002,Mn=1003,$u=1004;var ma=1005;var Bn=1006,Ko=1007;var Wi=1008;var Yn=1009,Jc=1010,Kc=1011,gr=1012,Qo=1013,gi=1014,oi=1015,gn=1016,jo=1017,tl=1018,Is=1020,Qc=35902,jc=35899,th=1021,eh=1022,xi=1023,ki=1026,Xi=1027,el=1028,nl=1029,cs=1030,il=1031;var sl=1033,ga=33776,xa=33777,_a=33778,va=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,ya=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,Ma=36285,Nl=36286;var Ur=2300,So=2301,fo=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var Zu=3200;var ba=0,Ju=1,_i="",On="srgb",Fr="srgb-linear",Or="linear",Be="srgb";var po=7680;var Ku=519,Qu=512,ju=513,td=514,nh=515,ed=516,nd=517,ih=518,sh=519,rh=35044,hs=35048;var ah="300 es",ri=2e3,nr=2001;function Df(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Br("canvas");return s.style.display="block",s}var Vh={},ir=null;function zr(...s){let t="THREE."+s.shift();ir?ir("log",t,...s):console.log(t,...s)}function sd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function re(...s){s=sd(s);let t="THREE."+s.shift();if(ir)ir("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function he(...s){s=sd(s);let t="THREE."+s.shift();if(ir)ir("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vs(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,re(...s))}function rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[mo]:mo,[xo]:yo,[_o]:_o,[er]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:er},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,kr=180/Math.PI;function Ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Uf(s,t){return(s%t+t)%t}function cc(s,t,e){return(1-e)*s+e*t}function od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cd(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var $t=dh,Si=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],m=r[a+2],g=r[a+3];if(f!==g||l!==p||c!==u||h!==m){let x=l*p+c*u+h*m+f*g;x<0&&(p=-p,u=-u,m=-m,g=-g,x=-x);let _=1-o;if(x<.9995){let S=Math.acos(x),I=Math.sin(S);_=Math.sin(_*S)/I,o=Math.sin(o*S)/I,l=l*_+p*o,c=c*_+u*o,h=h*_+m*o,f=f*_+g*o}else{l=l*_+p*o,c=c*_+u*o,h=h*_+m*o,f=f*_+g*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*p,t[e+1]=l*m+h*p+c*f-o*u,t[e+2]=c*m+h*u+o*p-l*f,t[e+3]=h*m-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"YXZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"ZXY":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"ZYX":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"YZX":this._x=p*h*f+c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f-p*u*m;break;case"XZY":this._x=p*h*f-c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f+p*u*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var V=fh,hc=new V,Wh=new Si,ph=class ph{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],m=n[8],g=i[0],x=i[3],_=i[6],S=i[1],I=i[4],E=i[7],D=i[2],R=i[5],y=i[8];return r[0]=a*g+o*S+l*D,r[3]=a*x+o*I+l*R,r[6]=a*_+o*E+l*y,r[1]=c*g+h*S+f*D,r[4]=c*x+h*I+f*R,r[7]=c*_+h*E+f*y,r[2]=p*g+u*S+m*D,r[5]=p*x+u*I+m*R,r[8]=p*_+u*E+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,m=e*f+n*p+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=p*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var fe=ph,uc=new fe,Xh=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),s}var Ie=Ff();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Br("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dc(i[a].image)):r.push(dc(i[a]))}else r=dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Bf=0,fc=new V,zn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=Bn,a=Wi,o=xi,l=Yn,c=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ls(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Zc;zn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],m=l[9],g=l[2],x=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(u+1)/2,D=(_+1)/2,R=(h+p)/4,y=(f+g)/4,A=(m+x)/4;return I>E&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=R/n,r=y/n):E>D?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=R/i,r=A/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=y/r,i=A/r),this.set(n,i,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(f-g)/S,this.z=(p-h)/S,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var je=mh,To=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,m,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,m,g,x)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,m,g,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=p,_[3]=u,_[7]=m,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,m=c*h,g=c*f;e[0]=p+g*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=g+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,m=c*h,g=c*f;e[0]=p-g*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-p*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=p-g*f}else if(t.order==="XZY"){let p=a*l,u=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+g,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,n){let i=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ji.crossVectors(n,Jn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ji.crossVectors(n,Jn)),Ji.normalize(),Ba.crossVectors(Jn,Ji),i[0]=Ji.x,i[4]=Ba.x,i[8]=Jn.x,i[1]=Ji.y,i[5]=Ba.y,i[9]=Jn.y,i[2]=Ji.z,i[6]=Ba.z,i[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],m=n[2],g=n[6],x=n[10],_=n[14],S=n[3],I=n[7],E=n[11],D=n[15],R=i[0],y=i[4],A=i[8],B=i[12],C=i[1],z=i[5],k=i[9],Y=i[13],U=i[2],J=i[6],nt=i[10],tt=i[14],gt=i[3],it=i[7],ft=i[11],Mt=i[15];return r[0]=a*R+o*C+l*U+c*gt,r[4]=a*y+o*z+l*J+c*it,r[8]=a*A+o*k+l*nt+c*ft,r[12]=a*B+o*Y+l*tt+c*Mt,r[1]=h*R+f*C+p*U+u*gt,r[5]=h*y+f*z+p*J+u*it,r[9]=h*A+f*k+p*nt+u*ft,r[13]=h*B+f*Y+p*tt+u*Mt,r[2]=m*R+g*C+x*U+_*gt,r[6]=m*y+g*z+x*J+_*it,r[10]=m*A+g*k+x*nt+_*ft,r[14]=m*B+g*Y+x*tt+_*Mt,r[3]=S*R+I*C+E*U+D*gt,r[7]=S*y+I*z+E*J+D*it,r[11]=S*A+I*k+E*nt+D*ft,r[15]=S*B+I*Y+E*tt+D*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],m=t[3],g=t[7],x=t[11],_=t[15],S=l*u-c*p,I=o*u-c*f,E=o*p-l*f,D=a*u-c*h,R=a*p-l*h,y=a*f-o*h;return e*(g*S-x*I+_*E)-n*(m*S-x*D+_*R)+i*(m*I-g*D+_*y)-r*(m*E-g*R+x*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],m=t[12],g=t[13],x=t[14],_=t[15],S=e*o-n*a,I=e*l-i*a,E=e*c-r*a,D=n*l-i*o,R=n*c-r*o,y=i*c-r*l,A=h*g-f*m,B=h*x-p*m,C=h*_-u*m,z=f*x-p*g,k=f*_-u*g,Y=p*_-u*x,U=S*Y-I*k+E*z+D*C-R*B+y*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/U;return t[0]=(o*Y-l*k+c*z)*J,t[1]=(i*k-n*Y-r*z)*J,t[2]=(g*y-x*R+_*D)*J,t[3]=(p*R-f*y-u*D)*J,t[4]=(l*C-a*Y-c*B)*J,t[5]=(e*Y-i*C+r*B)*J,t[6]=(x*E-m*y-_*I)*J,t[7]=(h*y-p*E+u*I)*J,t[8]=(a*k-o*C+c*A)*J,t[9]=(n*C-e*k-r*A)*J,t[10]=(m*R-g*E+_*S)*J,t[11]=(f*E-h*R-u*S)*J,t[12]=(o*B-a*z-l*A)*J,t[13]=(e*z-n*B+i*A)*J,t[14]=(g*I-m*D-x*S)*J,t[15]=(h*D-f*I+p*S)*J,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,m=r*f,g=a*h,x=a*f,_=o*f,S=l*c,I=l*h,E=l*f,D=n.x,R=n.y,y=n.z;return i[0]=(1-(g+_))*D,i[1]=(u+E)*D,i[2]=(m-I)*D,i[3]=0,i[4]=(u-E)*R,i[5]=(1-(p+_))*R,i[6]=(x+S)*R,i[7]=0,i[8]=(m+I)*y,i[9]=(x-S)*y,i[10]=(1-(p+g))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),l=Os.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,f=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===ri)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===ri)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===nr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var He=Yo,Os=new V,ui=new He,zf=new V(0,0,0),kf=new V(1,1,1),Ji=new V,Ba=new V,Jn=new V,Yh=new He,$h=new Si,wi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,Zh=new V,Bs=new Si,Di=new He,za=new V,Tr=new V,Gf=new V,Vf=new Si,Jh=new V(1,0,0),Kh=new V(0,1,0),Qh=new V(0,0,1),jh={type:"added"},Wf={type:"removed"},zs={type:"childadded",child:null},pc={type:"childremoved",child:null},qe=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new wi,n=new Si,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new fe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Tr,za,this.up):Di.lookAt(za,Tr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(Di),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),zs.child=t,this.dispatchEvent(zs),zs.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.DEFAULT_UP=new V(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),_=this._getHandJoint(c,g);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&p>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ka={h:0,s:0,l:0};function mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ie.workingColorSpace){if(t=Uf(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,i),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Ie.workingToColorSpace(An.copy(this),t),Math.round(Re(An.r*255,0,255))*65536+Math.round(Re(An.g*255,0,255))*256+Math.round(Re(An.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(An.copy(this),e);let n=An.r,i=An.g,r=An.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=On){Ie.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,i=An.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(ka);let n=cc(Ki.h,ka.h,e),i=cc(Ki.s,ka.s,e),r=cc(Ki.l,ka.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Xt;Xt.NAMES=hd;var Vr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new V,Ni=new V,gc=new V,Ui=new V,ks=new V,Hs=new V,tu=new V,xc=new V,_c=new V,vc=new V,yc=new je,Mc=new je,bc=new je,Bi=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Ni.subVectors(n,e),gc.subVectors(t,e);let a=di.dot(di),o=di.dot(Ni),l=di.dot(gc),c=Ni.dot(Ni),h=Ni.dot(gc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return yc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Ni.subVectors(t,e),di.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),di.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ks.subVectors(i,n),Hs.subVectors(r,n),xc.subVectors(t,n);let l=ks.dot(xc),c=Hs.dot(xc);if(l<=0&&c<=0)return e.copy(n);_c.subVectors(t,i);let h=ks.dot(_c),f=Hs.dot(_c);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);vc.subVectors(t,r);let u=ks.dot(vc),m=Hs.dot(vc);if(m>=0&&u<=m)return e.copy(r);let g=u*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Hs,o);let x=h*m-u*f;if(x<=0&&f-h>=0&&u-m>=0)return tu.subVectors(r,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(tu,o);let _=1/(x+g+p);return a=g*_,o=p*_,e.copy(n).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Ga.subVectors(this.max,Er),Gs.subVectors(t.a,Er),Vs.subVectors(t.b,Er),Ws.subVectors(t.c,Er),Qi.subVectors(Vs,Gs),ji.subVectors(Ws,Vs),ms.subVectors(Gs,Ws);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-ms.z,ms.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,ms.z,0,-ms.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-ms.y,ms.x,0];return!Sc(e,Gs,Vs,Ws,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Gs,Vs,Ws,Ga))?!1:(Va.crossVectors(Qi,ji),e=[Va.x,Va.y,Va.z],Sc(e,Gs,Vs,Ws,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new V,new V,new V,new V,new V,new V,new V,new V],fi=new V,Ha=new Ti,Gs=new V,Vs=new V,Ws=new V,Qi=new V,ji=new V,ms=new V,Er=new V,Ga=new V,Va=new V,gs=new V;function Sc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gs.fromArray(s,r);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new V,Wa=new $t,qf=0,Xe=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Ms=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bs=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new Ti,Ar=new V,wc=new V,Ei=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(wc)),this.expandByPoint(Ar.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$f=0,si=new He,Tc=new qe,Xs=new V,Kn=new Ti,Rr=new Ti,yn=new V,Ge=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?bs:Ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Kn.min,Rr.min),Kn.expandByPoint(yn),yn.addVectors(Kn.max,Rr.max),Kn.expandByPoint(yn)):(Kn.expandByPoint(Rr.min),Kn.expandByPoint(Rr.max))}Kn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),yn.add(Xs)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new V,l[B]=new V;let h=new V,f=new V,p=new V,u=new $t,m=new $t,g=new $t,x=new V,_=new V;function S(B,C,z){c[B]=c[C]=c[z]=1,h.fromBufferAttribute(n,B),f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,z),u.fromBufferAttribute(r,B),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,z),f.sub(h),p.sub(h),m.sub(u),g.sub(u);let k=1/(m.x*g.y-g.x*m.y);isFinite(k)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(k),_.copy(p).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(k),o[B].add(x),o[C].add(x),o[z].add(x),l[B].add(_),l[C].add(_),l[z].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,C=I.length;B<C;++B){let z=I[B],k=z.start,Y=z.count;for(let U=k,J=k+Y;U<J;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new V,D=new V,R=new V,y=new V;function A(B){R.fromBufferAttribute(i,B),y.copy(R);let C=o[B];E.copy(C),E.sub(R.multiplyScalar(R.dot(C))).normalize(),D.crossVectors(y,C);let k=D.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,k)}for(let B=0,C=n.count;B<C;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let p=0,u=t.count;p<u;p+=3){let m=t.getX(p+0),g=t.getX(p+1),x=t.getX(p+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let _=0;_<h;_++)p[m++]=c[u++]}return new Xe(p,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ls()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new V,ar=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.data.array)}},Ec=new V,Zf=new V,Jf=new fe,pi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ec.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),i=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,ai=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=ls,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Cr=new V,Ys=new V,$s=new V,Zs=new $t,Pr=new $t,ud=new He,Xa=new V,Ir=new V,qa=new V,nu=new $t,Ac=new $t,iu=new $t,Xr=class extends qe{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new ar(n,3,0,!1)),qs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new $t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-$s.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ya(Xa.set(-.5,-.5,0),$s,a,Ys,i,r),Ya(Ir.set(.5,-.5,0),$s,a,Ys,i,r),Ya(qa.set(.5,.5,0),$s,a,Ys,i,r),nu.set(0,0),Ac.set(1,0),iu.set(1,1);let o=t.ray.intersectTriangle(Xa,Ir,qa,!1,Cr);if(o===null&&(Ya(Ir.set(-.5,.5,0),$s,a,Ys,i,r),Ac.set(0,1),o=t.ray.intersectTriangle(Xa,qa,Ir,!1,Cr),o===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Bi.getInterpolation(Cr,Xa,Ir,qa,nu,Ac,iu,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ya(s,t,e,n,i,r){Zs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*Zs.x-i*Zs.y,Pr.y=i*Zs.x+r*Zs.y):Pr.copy(Zs),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(ud)}var Oi=new V,Rc=new V,$a=new V,Za=new V,lr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-a*a),f,p,u,m;if(h>0)if(f=a*l-o,p=a*o-l,m=r*h,f>=0)if(p>=-m)if(p<=m){let g=1/h;f*=g,p*=g,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Rc).addScaledVector($a,p),u}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,m=e.x-a.x,g=e.y-a.y,x=e.z-a.z,_=n.x-a.x,S=n.y-a.y,I=n.z-a.z,E=Math.abs(l),D=Math.abs(c),R=Math.abs(h),y,A,B,C,z,k,Y,U,J,nt,tt,gt;if(E>=D&&E>=R?(B=l,k=f,J=m,gt=_,l>=0?(y=c,A=h,C=p,z=u,Y=g,U=x,nt=S,tt=I):(y=h,A=c,C=u,z=p,Y=x,U=g,nt=I,tt=S)):D>=R?(B=c,k=p,J=g,gt=S,c>=0?(y=h,A=l,C=u,z=f,Y=x,U=m,nt=I,tt=_):(y=l,A=h,C=f,z=u,Y=m,U=x,nt=_,tt=I)):(B=h,k=u,J=x,gt=I,h>=0?(y=l,A=c,C=f,z=p,Y=m,U=g,nt=_,tt=S):(y=c,A=l,C=p,z=f,Y=g,U=m,nt=S,tt=_)),B===0)return null;let it=y/B,ft=A/B,Mt=1/B,Ct=C-it*k,lt=z-ft*k,et=Y-it*J,pt=U-ft*J,wt=nt-it*gt,xt=tt-ft*gt,_t=wt*pt-xt*et,kt=Ct*xt-lt*wt,ue=et*lt-pt*Ct;if(i){if(_t<0||kt<0||ue<0)return null}else if((_t<0||kt<0||ue<0)&&(_t>0||kt>0||ue>0))return null;let Bt=_t+kt+ue;if(Bt===0)return null;let Gt=Mt*(_t*k+kt*J+ue*gt);return(Bt>0?Gt<0:Gt>0)?null:this.at(Gt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new He,xs=new lr,Ja=new Ei,ru=new V,Ka=new V,Qa=new V,ja=new V,Cc=new V,to=new V,au=new V,eo=new V,ie=class extends qe{constructor(t=new Ge,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Cc.fromBufferAttribute(f,t),a?to.addScaledVector(Cc,h):to.addScaledVector(Cc.sub(e),h))}e.add(to)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ja.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ja,ru)===null||xs.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),xs.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=p.length;m<g;m++){let x=p[m],_=a[x.materialIndex],S=Math.max(x.start,u.start),I=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let E=S,D=I;E<D;E+=3){let R=o.getX(E),y=o.getX(E+1),A=o.getX(E+2);i=no(this,_,t,n,c,h,f,R,y,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let x=m,_=g;x<_;x+=3){let S=o.getX(x),I=o.getX(x+1),E=o.getX(x+2);i=no(this,a,t,n,c,h,f,S,I,E),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=p.length;m<g;m++){let x=p[m],_=a[x.materialIndex],S=Math.max(x.start,u.start),I=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let E=S,D=I;E<D;E+=3){let R=E,y=E+1,A=E+2;i=no(this,_,t,n,c,h,f,R,y,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let x=m,_=g;x<_;x+=3){let S=x,I=x+1,E=x+2;i=no(this,a,t,n,c,h,f,S,I,E),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Qf(s,t,e,n,i,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===os,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ka),s.getVertexPosition(l,Qa),s.getVertexPosition(c,ja);let h=Qf(s,t,e,n,Ka,Qa,ja,au);if(h){let f=new V;Bi.getBarycoord(au,Ka,Qa,ja,f),i&&(h.uv=Bi.getInterpolatedAttribute(i,o,l,c,f,new $t)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,f,new $t)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new V,materialIndex:0};Bi.getNormal(Ka,Qa,ja,p.normal),h.face=p,h.barycoord=f}return h}var qr=class extends zn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Mn,h=Mn,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new He,ou=new He,io=[],lu=new Ti,jf=new He,Lr=new ie,Dr=new Ei,mi=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),lu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Dr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Js),ou.multiplyMatrices(n,Js),Lr.matrixWorld=ou,Lr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(i*this.count),i,this.count,el,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new Ei,tp=new $t(.5,.5),so=new V,ns=class{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,a=new pi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],m=r[8],g=r[9],x=r[10],_=r[11],S=r[12],I=r[13],E=r[14],D=r[15];if(i[0].setComponents(c-a,u-h,_-m,D-S).normalize(),i[1].setComponents(c+a,u+h,_+m,D+S).normalize(),i[2].setComponents(c+o,u+f,_+g,D+I).normalize(),i[3].setComponents(c-o,u-f,_-g,D-I).normalize(),n)i[4].setComponents(l,p,x,E).normalize(),i[5].setComponents(c-l,u-p,_-x,D-E).normalize();else if(i[4].setComponents(c-l,u-p,_-x,D-E).normalize(),e===ri)i[5].setComponents(c+l,u+p,_+x,D+E).normalize();else if(e===nr)i[5].setComponents(l,p,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=tp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new He,Ao=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ns),n[i].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ro=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new V,Po=new V,hu=new He,Nr=new lr,ro=new Ei,Pc=new V,uu=new V,Io=class extends qe{constructor(t=new Ge,e=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Co.fromBufferAttribute(e,i-1),Po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new ye(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;hu.copy(i).invert(),Nr.copy(t.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=u,x=m-1;g<x;g+=c){let _=h.getX(g),S=h.getX(g+1),I=ao(this,t,Nr,l,_,S,g);I&&e.push(I)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(u),_=ao(this,t,Nr,l,g,x,m-1);_&&e.push(_)}}else{let u=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let g=u,x=m-1;g<x;g+=c){let _=ao(this,t,Nr,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=ao(this,t,Nr,l,m-1,u,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Co.fromBufferAttribute(o,i),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Pc,uu)>n)return;Pc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var du=new V,fu=new V,Yr=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)du.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+du.distanceTo(fu);t.setAttribute("lineDistance",new ye(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lo=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new He,zc=new lr,oo=new Ei,lo=new V,$r=class extends qe{constructor(t=new Ge,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;pu.copy(i).invert(),zc.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=p,g=u;m<g;m++){let x=c.getX(m);lo.fromBufferAttribute(f,x),mu(lo,x,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=p,g=u;m<g;m++)lo.fromBufferAttribute(f,m),mu(lo,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,t,e,n,i,r,a){let o=zc.distanceSqToPoint(s);if(o<e){let l=new V;zc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends zn{constructor(t=[],e=Ps,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ss=class extends zn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends zn{constructor(t,e,n=gi,i,r,a,o=Mn,l=Mn,c,h=ki,f=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Hi{constructor(t,e=gi,n=Ps,i,r,a=Mn,o=Mn,l,c=ki){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends Ge{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function m(g,x,_,S,I,E,D,R,y,A,B){let C=E/y,z=D/A,k=E/2,Y=D/2,U=R/2,J=y+1,nt=A+1,tt=0,gt=0,it=new V;for(let ft=0;ft<nt;ft++){let Mt=ft*z-Y;for(let Ct=0;Ct<J;Ct++){let lt=Ct*C-k;it[g]=lt*S,it[x]=Mt*I,it[_]=U,c.push(it.x,it.y,it.z),it[g]=0,it[x]=0,it[_]=R>0?1:-1,h.push(it.x,it.y,it.z),f.push(Ct/y),f.push(1-ft/A),tt+=1}}for(let ft=0;ft<A;ft++)for(let Mt=0;Mt<y;Mt++){let Ct=p+Mt+J*ft,lt=p+Mt+J*(ft+1),et=p+(Mt+1)+J*(ft+1),pt=p+(Mt+1)+J*ft;l.push(Ct,lt,pt),l.push(lt,et,pt),gt+=6}o.addGroup(u,gt,B),u+=gt,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ws=class s extends Ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new $t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class s extends Ge{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],m=0,g=[],x=n/2,_=0;S(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(u,2));function S(){let E=new V,D=new V,R=0,y=(e-t)/n;for(let A=0;A<=r;A++){let B=[],C=A/r,z=C*(e-t)+t;for(let k=0;k<=i;k++){let Y=k/i,U=Y*l+o,J=Math.sin(U),nt=Math.cos(U);D.x=z*J,D.y=-C*n+x,D.z=z*nt,f.push(D.x,D.y,D.z),E.set(J,y,nt).normalize(),p.push(E.x,E.y,E.z),u.push(Y,1-C),B.push(m++)}g.push(B)}for(let A=0;A<i;A++)for(let B=0;B<r;B++){let C=g[B][A],z=g[B+1][A],k=g[B+1][A+1],Y=g[B][A+1];(t>0||B!==0)&&(h.push(C,z,Y),R+=3),(e>0||B!==r-1)&&(h.push(z,k,Y),R+=3)}c.addGroup(_,R,0),_+=R}function I(E){let D=m,R=new $t,y=new V,A=0,B=E===!0?t:e,C=E===!0?1:-1;for(let k=1;k<=i;k++)f.push(0,x*C,0),p.push(0,C,0),u.push(.5,.5),m++;let z=m;for(let k=0;k<=i;k++){let U=k/i*l+o,J=Math.cos(U),nt=Math.sin(U);y.x=B*nt,y.y=x*C,y.z=B*J,f.push(y.x,y.y,y.z),p.push(0,C,0),R.x=J*.5+.5,R.y=nt*.5*C+.5,u.push(R.x,R.y),m++}for(let k=0;k<i;k++){let Y=D+k,U=z+k;E===!0?h.push(U,U+1,Y):h.push(U+1,U,Y),A+=3}c.addGroup(_,A,E===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Do=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new $t:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],a=[],o=new V,l=new He;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Re(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Re(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function oh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var gu=new V,xu=new V,Ic=new oh,Lc=new oh,Dc=new oh,Qr=class extends Do{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xu.subVectors(i[0],i[1]).add(i[0]),c=xu);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Ic.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,m,g,x),Lc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,m,g,x),Dc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Lc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Dc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var jr=class s extends Ge{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Re(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new V,p=new $t,u=new V,m=new V,g=new V,x=0,_=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,u.x=_*1,u.y=-x,u.z=_*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,u.x=_*1,u.y=-x,u.z=_*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(m)}for(let S=0;S<=e;S++){let I=n+S*h*i,E=Math.sin(I),D=Math.cos(I);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*E,f.y=t[R].y,f.z=t[R].x*D,a.push(f.x,f.y,f.z),p.x=S/e,p.y=R/(t.length-1),o.push(p.x,p.y);let y=l[3*R+0]*E,A=l[3*R+1],B=l[3*R+0]*D;c.push(y,A,B)}}for(let S=0;S<e;S++)for(let I=0;I<t.length-1;I++){let E=I+S*t.length,D=E,R=E+t.length,y=E+t.length+1,A=E+1;r.push(D,R,A),r.push(y,A,R)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class s extends Ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],m=[],g=[],x=[];for(let _=0;_<h;_++){let S=_*p-a;for(let I=0;I<c;I++){let E=I*f-r;m.push(E,-S,0),g.push(0,0,1),x.push(I/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){let I=S+c*_,E=S+c*(_+1),D=S+1+c*(_+1),R=S+1+c*_;u.push(I,E,R),u.push(E,D,R)}this.setIndex(u),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ta=class s extends Ge{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new V,m=new $t;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let _=r+x/n*a;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=p}for(let g=0;g<i;g++){let x=g*(n+1);for(let _=0;_<n;_++){let S=_+x,I=S,E=S+n+1,D=S+n+2,R=S+1;o.push(I,E,R),o.push(E,D,R)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var hr=class s extends Ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,p=new V,u=[],m=[],g=[],x=[];for(let _=0;_<=n;_++){let S=[],I=_/n,E=a+I*o,D=t*Math.cos(E),R=Math.sqrt(t*t-D*D),y=0;_===0&&a===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let B=A/e,C=i+B*r;f.x=-R*Math.cos(C),f.y=D,f.z=R*Math.sin(C),m.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),x.push(B+y,1-I),S.push(c++)}h.push(S)}for(let _=0;_<n;_++)for(let S=0;S<e;S++){let I=h[_][S+1],E=h[_][S],D=h[_+1][S],R=h[_+1][S+1];(_!==0||a>0)&&u.push(I,E,R),(_!==n-1||l<Math.PI)&&u.push(E,D,R)}this.setIndex(u),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class s extends Ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new V,u=new V,m=new V;for(let g=0;g<=n;g++){let x=a+g/n*o;for(let _=0;_<=i;_++){let S=_/i*r;u.x=(t+e*Math.cos(x))*Math.cos(S),u.y=(t+e*Math.cos(x))*Math.sin(S),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),m.subVectors(u,p).normalize(),h.push(m.x,m.y,m.z),f.push(_/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let x=1;x<=i;x++){let _=(i+1)*g+x-1,S=(i+1)*(g-1)+x-1,I=(i+1)*(g-1)+x,E=(i+1)*g+x;l.push(_,S,E),l.push(S,I,E)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(_u(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_u(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Pn(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function _u(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ep(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var qi={clone:Ds,merge:Pn},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new He().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ur=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},is=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case Bc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case Bc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),g=m*m,x=g*m,_=-p*x+2*p*g-p*m,S=(1+p)*x+(-1.5-2*p)*g+(-.5+p)*m+1,I=(-1-u)*x+(1.5+u)*g+.5*m,E=u*x-u*g;for(let D=0;D!==o;++D)r[D]=_*a[h+D]+S*a[c+D]+I*a[l+D]+E*a[f+D];return r}},Oo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Bo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),g=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*g+a[l+x]*m;return r}let p=o*2,u=t-1;for(let m=0;m!==o;++m){let g=a[c+m],x=a[l+m],_=u*p+m*2,S=f[_],I=f[_+1],E=t*p+m*2,D=h[E],R=h[E+1],y=rp(n,e,S,D,i);r[m]=dd(y,g,I,R,x)}return r}};function dd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function sp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function rp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=dd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=sp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),co(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;co(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;co(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Nf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[p+m]||g!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function vu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function yu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=So;var rs=class extends jn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ur;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="color";var Ho=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="number";var Go=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends jn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ur;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};Vo.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new He,Mu=new V,bu=new V,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new V,uo=new Si,yi=new V,ra=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ho,uo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new V,Su=new $t,wu=new $t,Rn=class extends ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kc=class extends sa{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=kr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},aa=class extends dr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Es=class extends ra{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends sa{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,js=1,fr=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rn(Qs,js,t,e);i.layers=this.layers,this.add(i);let r=new Rn(Qs,js,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Qs,js,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Qs,js,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Qs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qo=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ap.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ap(){this._document.hidden===!1&&this.reset()}var ch="\\[\\]\\.:\\/",op=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",lp="[^"+ch.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",hh),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),fp=new RegExp("^"+cp+hp+up+dp+"$"),pp=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let i=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Gc;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var gh=class gh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};gh.prototype.isMatrix2=!0;var Vc=gh;function uh(s,t,e,n){let i=mp(n);switch(e){case th:return s*t;case el:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case eh:return s*t*3/i.components*i.byteLength;case xi:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(s,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ul:case ya:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ma:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(s){switch(s){case Yn:case Jc:return{byteLength:1,components:1};case gr:case Kc:case gn:return{byteLength:2,components:1};case jo:case tl:return{byteLength:2,components:4};case gi:case Qo:case oi:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ud(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<f.length;u++){let m=f[p],g=f[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++p,f[p]=g)}f.length=p+1;for(let u=0,m=f.length;u<m;u++){let g=f[u];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,vm=`uniform sampler2D dfgLUT;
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
}`,ym=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,$0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:$p,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:$m,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:$0,points_vert:Z0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tg},Wt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ci={basic:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Pn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Pn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Pn([Wt.points,Wt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Pn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Pn([Wt.common,Wt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Pn([Wt.sprite,Wt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Pn([Wt.common,Wt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Pn([Wt.lights,Wt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ci.physical={uniforms:Pn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Fl={r:0,b:0,g:0},eg=new He,Fd=new fe;Fd.set(-1,0,0,0,1,0,0,0,1);function ng(s,t,e,n,i,r){let a=new Xt(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(S){let I=S.isScene===!0?S.background:null;if(I&&I.isTexture){let E=S.backgroundBlurriness>0;I=t.get(I,E)}return I}function m(S){let I=!1,E=u(S);E===null?x(a,o):E&&E.isColor&&(x(E,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,I){let E=u(I);E&&E.isCubeTexture?(c===void 0&&(c=new ie(new Gi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Be,(h!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ie(new kn(2,2),new tn({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Be,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,I){S.getRGB(Fl,lh(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,I,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,I=1){a.set(S),o=I,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,x(a,o)},render:m,addToRenderList:g,dispose:_}}function ig(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(z,k,Y,U,J){let nt=!1,tt=f(z,U,Y,k);r!==tt&&(r=tt,c(r.object)),nt=u(z,U,Y,J),nt&&m(z,U,Y,J),J!==null&&t.update(J,s.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,E(z,k,Y,U),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function f(z,k,Y,U){let J=U.wireframe===!0,nt=n[k.id];nt===void 0&&(nt={},n[k.id]=nt);let tt=z.isInstancedMesh===!0?z.id:0,gt=nt[tt];gt===void 0&&(gt={},nt[tt]=gt);let it=gt[Y.id];it===void 0&&(it={},gt[Y.id]=it);let ft=it[J];return ft===void 0&&(ft=p(l()),it[J]=ft),ft}function p(z){let k=[],Y=[],U=[];for(let J=0;J<e;J++)k[J]=0,Y[J]=0,U[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:U,object:z,attributes:{},index:null}}function u(z,k,Y,U){let J=r.attributes,nt=k.attributes,tt=0,gt=Y.getAttributes();for(let it in gt)if(gt[it].location>=0){let Mt=J[it],Ct=nt[it];if(Ct===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(Ct=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(Ct=z.instanceColor)),Mt===void 0||Mt.attribute!==Ct||Ct&&Mt.data!==Ct.data)return!0;tt++}return r.attributesNum!==tt||r.index!==U}function m(z,k,Y,U){let J={},nt=k.attributes,tt=0,gt=Y.getAttributes();for(let it in gt)if(gt[it].location>=0){let Mt=nt[it];Mt===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor));let Ct={};Ct.attribute=Mt,Mt&&Mt.data&&(Ct.data=Mt.data),J[it]=Ct,tt++}r.attributes=J,r.attributesNum=tt,r.index=U}function g(){let z=r.newAttributes;for(let k=0,Y=z.length;k<Y;k++)z[k]=0}function x(z){_(z,0)}function _(z,k){let Y=r.newAttributes,U=r.enabledAttributes,J=r.attributeDivisors;Y[z]=1,U[z]===0&&(s.enableVertexAttribArray(z),U[z]=1),J[z]!==k&&(s.vertexAttribDivisor(z,k),J[z]=k)}function S(){let z=r.newAttributes,k=r.enabledAttributes;for(let Y=0,U=k.length;Y<U;Y++)k[Y]!==z[Y]&&(s.disableVertexAttribArray(Y),k[Y]=0)}function I(z,k,Y,U,J,nt,tt){tt===!0?s.vertexAttribIPointer(z,k,Y,J,nt):s.vertexAttribPointer(z,k,Y,U,J,nt)}function E(z,k,Y,U){g();let J=U.attributes,nt=Y.getAttributes(),tt=k.defaultAttributeValues;for(let gt in nt){let it=nt[gt];if(it.location>=0){let ft=J[gt];if(ft===void 0&&(gt==="instanceMatrix"&&z.instanceMatrix&&(ft=z.instanceMatrix),gt==="instanceColor"&&z.instanceColor&&(ft=z.instanceColor)),ft!==void 0){let Mt=ft.normalized,Ct=ft.itemSize,lt=t.get(ft);if(lt===void 0)continue;let et=lt.buffer,pt=lt.type,wt=lt.bytesPerElement,xt=pt===s.INT||pt===s.UNSIGNED_INT||ft.gpuType===Qo;if(ft.isInterleavedBufferAttribute){let _t=ft.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ue=ft.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Bt=0;Bt<it.locationSize;Bt++)_(it.location+Bt,_t.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Bt=0;Bt<it.locationSize;Bt++)x(it.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Bt=0;Bt<it.locationSize;Bt++)I(it.location+Bt,Ct/it.locationSize,pt,Mt,kt*wt,(ue+Ct/it.locationSize*Bt)*wt,xt)}else{if(ft.isInstancedBufferAttribute){for(let _t=0;_t<it.locationSize;_t++)_(it.location+_t,ft.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let _t=0;_t<it.locationSize;_t++)x(it.location+_t);s.bindBuffer(s.ARRAY_BUFFER,et);for(let _t=0;_t<it.locationSize;_t++)I(it.location+_t,Ct/it.locationSize,pt,Mt,Ct*wt,Ct/it.locationSize*_t*wt,xt)}}else if(tt!==void 0){let Mt=tt[gt];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(it.location,Mt);break;case 3:s.vertexAttrib3fv(it.location,Mt);break;case 4:s.vertexAttrib4fv(it.location,Mt);break;default:s.vertexAttrib1fv(it.location,Mt)}}}}S()}function D(){B();for(let z in n){let k=n[z];for(let Y in k){let U=k[Y];for(let J in U){let nt=U[J];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete U[J]}}delete n[z]}}function R(z){if(n[z.id]===void 0)return;let k=n[z.id];for(let Y in k){let U=k[Y];for(let J in U){let nt=U[J];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete U[J]}}delete n[z.id]}function y(z){for(let k in n){let Y=n[k];for(let U in Y){let J=Y[U];if(J[z.id]===void 0)continue;let nt=J[z.id];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete J[z.id]}}}function A(z){for(let k in n){let Y=n[k],U=z.isInstancedMesh===!0?z.id:0,J=Y[U];if(J!==void 0){for(let nt in J){let tt=J[nt];for(let gt in tt)h(tt[gt].object),delete tt[gt];delete J[nt]}delete Y[U],Object.keys(Y).length===0&&delete n[k]}}}function B(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:B,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function sg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==xi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Yn&&y!==oi&&!A&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:E,maxSamples:D,samples:R}}function ag(s){let t=this,e=null,n=0,i=!1,r=!1,a=new pi,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,_=s.get(f);if(!i||m===null||m.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,I=S*4,E=_.clippingState||null;l.value=E,E=h(m,p,I,u);for(let D=0;D!==I;++D)E[D]=e[D];_.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let _=u+g*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,E=u;I!==g;++I,E+=4)a.copy(f[I]).applyMatrix4(S,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}var Ta=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new ie(i,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Bn),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},pd=256,og=3,lg=20,Od=256,Bd=16,cg=3,hg=new V,ug=new Xt,_r=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new ie(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=hg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(ug));let x=new fr(n,i,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,od(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===mr?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=md(t,!1,!1),n=Math.log2(t)-og;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-cg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Od*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function md(s,t,e){return new Ta(s,{minFilter:Wi,generateMipmaps:t,type:gn,colorSpace:Fr,depthBuffer:e})}function Ea(s,t,e){return new tn({name:s,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:mn,blending:Vi,depthTest:!1,depthWrite:!1})}function dg(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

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
	`)}function fg(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function pg(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function gd(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xd(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Zo||u===Jo)if(t.has(p)){let m=t.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let g=new Ta(m.height);return g.fromEquirectangularTexture(s,p),t.set(p,g),p.addEventListener("dispose",c),o(g.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,m=u===Zo||u===Jo,g=u===Ps||u===mr;if(m||g){let x=e.get(p),_=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new _r(s)),x=m?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let S=p.image;return m&&S&&S.height>0||g&&S&&l(S)?(n===null&&(n=new _r(s)),x=m?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",h),x.texture):null}}}return p}function o(p,u){return u===Zo?p.mapping=Ps:u===Jo&&(p.mapping=mr),p}function l(p){let u=0,m=6;for(let g=0;g<m;g++)p[g]!==void 0&&u++;return u===m}function c(p){let u=p.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function gg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vs("WebGLRenderer: "+n+" extension not supported."),i}}}function xg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let x in g)t.update(g[x],s.ARRAY_BUFFER)}function f(m){let g=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let S=g!==null?g.array.length:x.array.length/3-1,I=x.count>=65535?bs:Ms,E=new I(Math.ceil(S/3)*6,1),D=E.array;if(g!==null){let y=g.array;_=g.version;for(let A=0,B=0;A<S;A+=3){let C=y[A+0],z=y[A+1],k=y[A+2];D[B++]=C,D[B++]=z,D[B++]=z,D[B++]=k,D[B++]=k,D[B++]=C}}else{_=x.version;for(let y=0,A=0;y<S;y+=3){let B=y+0,C=y+1,z=y+2;D[A++]=B,D[A++]=C,D[A++]=C,D[A++]=z,D[A++]=z,D[A++]=B}}E.version=_;let R=r.get(m);R&&t.remove(R),r.set(m,E)}function p(m){let g=r.get(m);if(g){let x=m.index;x!==null&&g.version<x.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in i){let g=i[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function _g(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let g=0;for(let x=0;x<u;x++)g+=p[x];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yg(s,t,e){let n=new WeakMap,i=new je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let B=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",B)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;u===!0&&(I=1),m===!0&&(I=2),g===!0&&(I=3);let E=o.attributes.position.count*I,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*D*4*f),y=new Hr(R,E,D,f);y.type=oi,y.needsUpdate=!0;let A=I*4;for(let C=0;C<f;C++){let z=x[C],k=_[C],Y=S[C],U=E*D*4*C;for(let J=0;J<z.count;J++){let nt=J*A;u===!0&&(i.fromBufferAttribute(z,J),R[U+nt+0]=i.x,R[U+nt+1]=i.y,R[U+nt+2]=i.z,R[U+nt+3]=0),m===!0&&(i.fromBufferAttribute(k,J),R[U+nt+4]=i.x,R[U+nt+5]=i.y,R[U+nt+6]=i.z,R[U+nt+7]=0),g===!0&&(i.fromBufferAttribute(Y,J),R[U+nt+8]=i.x,R[U+nt+9]=i.y,R[U+nt+10]=i.z,R[U+nt+11]=Y.itemSize===4?i.w:1)}}p={count:f,texture:y,size:new $t(E,D)},n.set(o,p),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Mg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bg={[ca]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[da]:"CUSTOM_TONE_MAPPING"};function Sg(s,t,e,n,i,r){let a=new hn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let f=new ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ie(h,f),u=new Es(-1,1,1,-1,0,1),m=null,g=null,x=!1,_,S=null,I=[],E=!1;this.setSize=function(D,R){a.setSize(D,R),o!==null&&o.setSize(D,R),l!==null&&l.setSize(D,R);for(let y=0;y<I.length;y++){let A=I[y];A.setSize&&A.setSize(D,R)}},this.setEffects=function(D){I=D,E=I.length>0&&I[0].isRenderPass===!0;let R=a.width,y=a.height;I.length>0&&o===null&&(o=new hn(R,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(R,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&I.some(B=>B.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Hi(R,y),r===!0&&(c.format=Xi,c.type=Is)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let B=0;B<I.length;B++){let C=I[B];C.setSize&&C.setSize(R,y),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(D,R){if(x||D.toneMapping===Ai&&I.length===0)return!1;if(S=R,R!==null){let y=R.width,A=R.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return E===!1&&D.setRenderTarget(a),_=D.toneMapping,D.toneMapping=Ai,!0},this.hasRenderPass=function(){return E},this.end=function(D,R){D.toneMapping=_,x=!0;let y=a,A=o;for(let B=0;B<I.length;B++){let C=I[B];C.enabled!==!1&&(C.render(D,A,y,R),C.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(m!==D.outputColorSpace||g!==D.toneMapping){m=D.outputColorSpace,g=D.toneMapping,f.defines={},Ie.getTransfer(m)===Be&&(f.defines.SRGB_TRANSFER="");let B=bg[g];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(S),D.render(p,u),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var zd=new zn,kd=new Hi(1,1),Hd=new Jr(1),Gd=new Hr,Vd=new Eo,Wd=new Zr,_d=[],vd=[],yd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function vr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=_d[i];if(r===void 0&&(r=new Float32Array(i),_d[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function xn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function _n(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zl(s,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;s.uniform2fv(this.addr,t),_n(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;s.uniform3fv(this.addr,t),_n(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;s.uniform4fv(this.addr,t),_n(e,t)}}function Rg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;bd.set(n),s.uniformMatrix2fv(this.addr,!1,bd),_n(e,n)}}function Cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Md.set(n),s.uniformMatrix3fv(this.addr,!1,Md),_n(e,n)}}function Pg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;yd.set(n),s.uniformMatrix4fv(this.addr,!1,yd),_n(e,n)}}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;s.uniform2iv(this.addr,t),_n(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;s.uniform3iv(this.addr,t),_n(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;s.uniform4iv(this.addr,t),_n(e,t)}}function Ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;s.uniform2uiv(this.addr,t),_n(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;s.uniform3uiv(this.addr,t),_n(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;s.uniform4uiv(this.addr,t),_n(e,t)}}function kl(s){return s.version===0&&(s.compareFunction=sh,s.needsUpdate=!0),s}function zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kl(kd):r=zd,e.setTexture2D(t||r,i)}function kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vd,i)}function Hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kl(Hd):r=Wd,e.setTextureCube(t||r,i)}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gd,i)}function Vg(s){switch(s){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(s,t){s.uniform1fv(this.addr,t)}function Xg(s,t){let e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function qg(s,t){let e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Yg(s,t){let e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function $g(s,t){let e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zg(s,t){let e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jg(s,t){let e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kg(s,t){s.uniform1iv(this.addr,t)}function Qg(s,t){s.uniform2iv(this.addr,t)}function jg(s,t){s.uniform3iv(this.addr,t)}function tx(s,t){s.uniform4iv(this.addr,t)}function ex(s,t){s.uniform1uiv(this.addr,t)}function nx(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function sx(s,t){s.uniform4uiv(this.addr,t)}function rx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);xn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kl(kd):a=zd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ax(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);xn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vd,r[a])}function ox(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);xn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kl(Hd):a=Wd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function lx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);xn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function cx(s){switch(s){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Sd(s,t){s.seq.push(t),s.map[t.id]=t}function hx(s,t,e){let n=s.name,i=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sd(e,c===void 0?new vh(o,s,t):new yh(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Mh(o),Sd(e,f)),e=f}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function wd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ux=37297,dx=0;function fx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Td=new fe;function px(s){Ie._getMatrix(Td,Ie.workingColorSpace,s);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ed(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fx(s.getShaderSource(t),o)}else return r}function mx(s,t){let e=px(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[ca]:"Linear",[ha]:"Reinhard",[ua]:"Cineon",[Cs]:"ACESFilmic",[fa]:"AgX",[pa]:"Neutral",[da]:"Custom"};function xx(s,t){let e=gx[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new V;function _x(){Ie.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function yx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wa(s){return s!==""}function Ad(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(s){return s.replace(bx,Sx)}function Sx(s,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(s){return s.replace(wx,Tx)}function Tx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[As]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return Ex[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[mr]:"ENVMAP_MODE_REFRACTION"};function Cx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[$o]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Ix(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Px[s.combine]||"ENVMAP_BLENDING_NONE"}function Lx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ax(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(e),f=Ix(e),p=vx(e),u=yx(r),m=i.createProgram(),g,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),x.length>0&&(x+=`
`)):(g=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),x=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?we.tonemapping_pars_fragment:"",e.toneMapping!==Ai?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=bh(a),a=Ad(a,e),a=Rd(a,e),o=bh(o),o=Ad(o,e),o=Rd(o,e),a=Cd(a),o=Cd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=_+g+a,I=_+x+o,E=wd(i,i.VERTEX_SHADER,S),D=wd(i,i.FRAGMENT_SHADER,I);i.attachShader(m,E),i.attachShader(m,D),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function R(C){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m)||"",k=i.getShaderInfoLog(E)||"",Y=i.getShaderInfoLog(D)||"",U=z.trim(),J=k.trim(),nt=Y.trim(),tt=!0,gt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(tt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,D);else{let it=Ed(i,E,"vertex"),ft=Ed(i,D,"fragment");he("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+it+`
`+ft)}else U!==""?re("WebGLProgram: Program Info Log:",U):(J===""||nt==="")&&(gt=!1);gt&&(C.diagnostics={runnable:tt,programLog:U,vertexShader:{log:J,prefix:g},fragmentShader:{log:nt,prefix:x}})}i.deleteShader(E),i.deleteShader(D),y=new xr(i,m),A=Mx(i,m)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(m,ux)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=D,this}var Dx=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Nx(s){return s===cs||s===ya||s===Ma}function Ux(s,t,e,n,i,r){let a=new Gr,o=new Sh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,A,B,C,z,k){let Y=C.fog,U=z.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,tt=t.get(y.envMap||J,nt),gt=p[y.type],it=n.precision;y.precision!==null&&(it=n.getMaxPrecision(y.precision),it!==y.precision&&re("WebGLProgram.getParameters:",y.precision,"not supported, using",it,"instead."));let ft=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Mt=ft!==void 0?ft.length:0,Ct=0;U.morphAttributes.position!==void 0&&(Ct=1),U.morphAttributes.normal!==void 0&&(Ct=2),U.morphAttributes.color!==void 0&&(Ct=3);let lt,et,pt,wt;if(gt){let Ut=Ci[gt];lt=Ut.vertexShader,et=Ut.fragmentShader}else{lt=y.vertexShader,et=y.fragmentShader;let Ut=o.getVertexShaderStage(y),Le=o.getFragmentShaderStage(y);o.update(y,Ut,Le),pt=Ut.id,wt=Le.id}let xt=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),kt=z.isInstancedMesh===!0,ue=z.isBatchedMesh===!0,Bt=!!y.map,Gt=!!y.matcap,Qt=!!tt,Zt=Qt&&tt.isPMREMTexture===!0,Se=!!y.aoMap,pe=!!y.lightMap,ge=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Te=!!y.displacementMap,Me=!!y.emissiveMap,Nt=!!y.metalnessMap,be=!!y.roughnessMap,de=y.anisotropy>0,W=y.clearcoat>0,fn=y.diffuseRoughness>0,Fe=y.dispersion>0,Ne=y.retroreflectivity>0,st=y.iridescence>0,oe=y.sheen>0,Yt=y.transmission>0,Jt=de&&!!y.anisotropyMap,L=W&&!!y.clearcoatMap,w=W&&!!y.clearcoatNormalMap,Q=W&&!!y.clearcoatRoughnessMap,Et=fn&&!!y.diffuseRoughnessMap,dt=st&&!!y.iridescenceMap,Lt=st&&!!y.iridescenceThicknessMap,At=oe&&!!y.sheenColorMap,K=oe&&!!y.sheenRoughnessMap,ot=!!y.specularMap,Tt=!!y.specularColorMap,F=!!y.specularIntensityMap,ut=Yt&&!!y.transmissionMap,ht=Yt&&!!y.thicknessMap,Ft=!!y.gradientMap,Pt=!!y.alphaMap,Ht=y.alphaTest>0,G=!!y.alphaHash,se=!!y.extensions,bt=Ai;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(bt=s.toneMapping);let Kt=Zt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,ne={shaderID:gt,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:et,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:it,batching:ue,batchingColor:ue&&z._colorsTexture!==null,instancing:kt,instancingColor:kt&&z.instanceColor!==null,instancingMorph:kt&&z.morphTexture!==null,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:Gt,envMap:Qt,envMapMode:Qt&&tt.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Kt.length-1:null,envMapSize:Zt?Kt[0].width:null,aoMap:Se,lightMap:pe,bumpMap:ge,normalMap:xe,displacementMap:Te,emissiveMap:Me,normalMapObjectSpace:xe&&y.normalMapType===Ju,normalMapTangentSpace:xe&&y.normalMapType===ba,packedNormalMap:xe&&y.normalMapType===ba&&Nx(y.normalMap.format),metalnessMap:Nt,roughnessMap:be,anisotropy:de,anisotropyMap:Jt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:fn,diffuseRoughnessMap:Et,dispersion:Fe,retroreflection:Ne,iridescence:st,iridescenceMap:dt,iridescenceThicknessMap:Lt,sheen:oe,sheenColorMap:At,sheenRoughnessMap:K,specularMap:ot,specularColorMap:Tt,specularIntensityMap:F,transmission:Yt,transmissionMap:ut,thicknessMap:ht,gradientMap:Ft,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ht,alphaHash:G,combine:y.combine,mapUv:Bt&&u(y.map.channel),aoMapUv:Se&&u(y.aoMap.channel),lightMapUv:pe&&u(y.lightMap.channel),bumpMapUv:ge&&u(y.bumpMap.channel),normalMapUv:xe&&u(y.normalMap.channel),displacementMapUv:Te&&u(y.displacementMap.channel),emissiveMapUv:Me&&u(y.emissiveMap.channel),metalnessMapUv:Nt&&u(y.metalnessMap.channel),roughnessMapUv:be&&u(y.roughnessMap.channel),anisotropyMapUv:Jt&&u(y.anisotropyMap.channel),clearcoatMapUv:L&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(y.sheenRoughnessMap.channel),specularMapUv:ot&&u(y.specularMap.channel),specularColorMapUv:Tt&&u(y.specularColorMap.channel),specularIntensityMapUv:F&&u(y.specularIntensityMap.channel),transmissionMapUv:ut&&u(y.transmissionMap.channel),thicknessMapUv:ht&&u(y.thicknessMap.channel),alphaMapUv:Pt&&u(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||de),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Bt||Pt),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ct,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:k.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===Be,decodeVideoTextureEmissive:Me&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===Be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:se&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&y.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)A.push(B),A.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(x(A,y),_(A,y),A.push(s.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function x(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function _(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let A=p[y.type],B;if(A){let C=Ci[A];B=qi.clone(C.uniforms)}else B=y.uniforms;return B}function I(y,A){let B=h.get(A);return B!==void 0?++B.usedTimes:(B=new Lx(s,A,y,i),c.push(B),h.set(A,B)),B}function E(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){o.remove(y)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:S,acquireProgram:I,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:R}}function Fx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ox(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Id(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ld(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,m,g,x,_){let S=s[t];return S===void 0?(S={id:p.id,object:p,geometry:u,material:m,materialVariant:a(p),groupOrder:g,renderOrder:p.renderOrder,z:x,group:_},s[t]=S):(S.id=p.id,S.object=p,S.geometry=u,S.material=m,S.materialVariant=a(p),S.groupOrder=g,S.renderOrder=p.renderOrder,S.z=x,S.group=_),t++,S}function l(p,u,m,g,x,_,S){S.reversedDepth===!0&&(x=-x);let I=o(p,u,m,g,x,_);m.transmission>0?n.push(I):m.transparent===!0?i.push(I):e.push(I)}function c(p,u,m,g,x,_){let S=o(p,u,m,g,x,_);m.transmission>0?n.unshift(S):m.transparent===!0?i.unshift(S):e.unshift(S)}function h(p,u){e.length>1&&e.sort(p||Ox),n.length>1&&n.sort(u||Id),i.length>1&&i.sort(u||Id)}function f(){for(let p=t,u=s.length;p<u;p++){let m=s[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Bx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ld,s.set(n,[a])):i>=r.length?(a=new Ld,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function kx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Hx=0;function Gx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vx(s){let t=new zx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,r=new He,a=new He;function o(c){let h=0,f=0,p=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,m=0,g=0,x=0,_=0,S=0,I=0,E=0,D=0,R=0,y=0,A=0,B=0,C=0;c.sort(Gx);for(let k=0,Y=c.length;k<Y;k++){let U=c[k],J=U.color,nt=U.intensity,tt=U.distance,gt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===cs?gt=U.shadow.map.texture:gt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=J.r*nt,f+=J.g*nt,p+=J.b*nt;else if(U.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(U.sh.coefficients[it],nt);C++}else if(U.isSunLight){let it=t.get(U);if(it.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ft=U.shadow,Mt=e.get(U);Mt.shadowIntensity=ft.intensity,Mt.shadowBias=ft.bias,Mt.shadowNormalBias=ft.normalBias,Mt.shadowRadius=ft.radius,Mt.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),n.sunShadow[m]=Mt,n.sunShadowMap[m]=gt;let Ct=ft.getViewportCount();for(let lt=0;lt<Ct;lt++)n.sunShadowMatrix[g+lt]=ft.getMatrix(lt),n.sunShadowCascade[g+lt]=ft._cascadeData[lt];g+=Ct,m++}n.sun[u]=it,u++}else if(U.isDirectionalLight){let it=t.get(U);if(it.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ft=U.shadow,Mt=e.get(U);Mt.shadowIntensity=ft.intensity,Mt.shadowBias=ft.bias,Mt.shadowNormalBias=ft.normalBias,Mt.shadowRadius=ft.radius,Mt.shadowMapSize=ft.mapSize,n.directionalShadow[x]=Mt,n.directionalShadowMap[x]=gt,n.directionalShadowMatrix[x]=U.shadow.matrix,D++}n.directional[x]=it,x++}else if(U.isSpotLight){let it=t.get(U);it.position.setFromMatrixPosition(U.matrixWorld),it.color.copy(J).multiplyScalar(nt),it.distance=tt,it.coneCos=Math.cos(U.angle),it.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),it.decay=U.decay,n.spot[S]=it;let ft=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,ft.updateMatrices(U),U.castShadow&&B++),n.spotLightMatrix[S]=ft.matrix,U.castShadow){let Mt=e.get(U);Mt.shadowIntensity=ft.intensity,Mt.shadowBias=ft.bias,Mt.shadowNormalBias=ft.normalBias,Mt.shadowRadius=ft.radius,Mt.shadowMapSize=ft.mapSize,n.spotShadow[S]=Mt,n.spotShadowMap[S]=gt,y++}S++}else if(U.isRectAreaLight){let it=t.get(U);it.color.copy(J).multiplyScalar(nt),it.halfWidth.set(U.width*.5,0,0),it.halfHeight.set(0,U.height*.5,0),n.rectArea[I]=it,I++}else if(U.isPointLight){let it=t.get(U);if(it.color.copy(U.color).multiplyScalar(U.intensity),it.distance=U.distance,it.decay=U.decay,U.castShadow){let ft=U.shadow,Mt=e.get(U);Mt.shadowIntensity=ft.intensity,Mt.shadowBias=ft.bias,Mt.shadowNormalBias=ft.normalBias,Mt.shadowRadius=ft.radius,Mt.shadowMapSize=ft.mapSize,Mt.shadowCameraNear=ft.camera.near,Mt.shadowCameraFar=ft.camera.far,n.pointShadow[_]=Mt,n.pointShadowMap[_]=gt,n.pointShadowMatrix[_]=U.shadow.matrix,R++}n.point[_]=it,_++}else if(U.isHemisphereLight){let it=t.get(U);it.skyColor.copy(U.color).multiplyScalar(nt),it.groundColor.copy(U.groundColor).multiplyScalar(nt),n.hemi[E]=it,E++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let z=n.hash;(z.sunLength!==u||z.directionalLength!==x||z.pointLength!==_||z.spotLength!==S||z.rectAreaLength!==I||z.hemiLength!==E||z.numSunShadows!==m||z.numDirectionalShadows!==D||z.numPointShadows!==R||z.numSpotShadows!==y||z.numSpotMaps!==A||z.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=x,n.spot.length=S,n.rectArea.length=I,n.point.length=_,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+A-B,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=C,z.sunLength=u,z.directionalLength=x,z.pointLength=_,z.spotLength=S,z.rectAreaLength=I,z.hemiLength=E,z.numSunShadows=m,z.numDirectionalShadows=D,z.numPointShadows=R,z.numSpotShadows=y,z.numSpotMaps=A,z.numLightProbes=C,n.version=Hx++)}function l(c,h){let f=0,p=0,u=0,m=0,g=0,x=0,_=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let E=c[S];if(E.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(_),f++}else if(E.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(_),p++}else if(E.isSpotLight){let D=n.spot[m];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(_),m++}else if(E.isRectAreaLight){let D=n.rectArea[g];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),u++}else if(E.isHemisphereLight){let D=n.hemi[x];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function Dd(s){let t=new Vx(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Dd(s),t.set(i,[o])):r>=a.length?(o=new Dd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],$x=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Nd=new He,Sa=new V,_h=new V;function Zx(s,t,e){let n=new ns,i=new $t,r=new $t,a=new je,o=new No,l=new Uo,c={},h=e.maxTextureSize,f={[os]:mn,[mn]:os,[bn]:bn},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ie(m,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let _=this.type;this.render=function(R,y,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===Au&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let B=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Vi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=_!==this.type;Y&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(J=>J.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,J=R.length;U<J;U++){let nt=R[U],tt=nt.shadow;if(tt===void 0){re("WebGLShadowMap:",nt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;i.copy(tt.mapSize);let gt=tt.getFrameExtents();i.multiply(gt),r.copy(tt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/gt.x),i.x=r.x*gt.x,tt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/gt.y),i.y=r.y*gt.y,tt.mapSize.y=r.y));let it=s.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=it,tt.map===null||Y===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===pr){if(nt.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new hn(i.x,i.y,{format:cs,type:gn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),tt.map.texture.name=nt.name+".shadowMap",tt.map.depthTexture=new Hi(i.x,i.y,oi),tt.map.depthTexture.name=nt.name+".shadowMapDepth",tt.map.depthTexture.format=ki,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Mn,tt.map.depthTexture.magFilter=Mn}else nt.isPointLight?(tt.map=new Ta(i.x),tt.map.depthTexture=new Jr(i.x,gi)):(tt.map=new hn(i.x,i.y),tt.map.depthTexture=new Hi(i.x,i.y,gi)),tt.map.depthTexture.name=nt.name+".shadowMap",tt.map.depthTexture.format=ki,this.type===As?(tt.map.depthTexture.compareFunction=it?ih:nh,tt.map.depthTexture.minFilter=Bn,tt.map.depthTexture.magFilter=Bn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Mn,tt.map.depthTexture.magFilter=Mn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==i.x||tt.map.height!==i.y)&&tt.map.setSize(i.x,i.y);let ft=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();nt.isPointLight!==!0&&tt.updateMatrices(nt,A);let Mt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:A.layers;for(let Ct=0;Ct<ft;Ct++){let lt=tt.getCamera(Ct);if(nt.isPointLight){let et=tt.camera,pt=tt.matrix,wt=nt.distance||et.far;wt!==et.far&&(et.far=wt,et.updateProjectionMatrix()),Sa.setFromMatrixPosition(nt.matrixWorld),et.position.copy(Sa),_h.copy(et.position),_h.add(Yx[Ct]),et.up.copy($x[Ct]),et.lookAt(_h),et.updateMatrixWorld(),pt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Nd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Nd,et.coordinateSystem,et.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)s.setRenderTarget(tt.map,Ct),s.clear();else{Ct===0&&(s.setRenderTarget(tt.map),s.clear());let et=tt.getViewport(Ct);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),k.viewport(a)}n=tt.getFrustum(Ct),E(y,A,lt,nt,Mt,this.type)}tt.isPointLightShadow!==!0&&this.type===pr&&S(tt,A),tt.needsUpdate=!1}_=this.type,x.needsUpdate=!1,s.setRenderTarget(B,C,z)};function S(R,y){let A=t.update(g);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new hn(i.x,i.y,{format:cs,type:gn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(y,null,A,p,g,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(y,null,A,u,g,null)}function I(R,y,A,B){let C=null,z=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)C=z;else if(C=A.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=C.uuid,Y=y.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let J=U[Y];J===void 0&&(J=C.clone(),U[Y]=J,y.addEventListener("dispose",D)),C=J}if(C.visible=y.visible,C.wireframe=y.wireframe,B===pr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:f[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=s.properties.get(C);k.light=A}return C}function E(R,y,A,B,C,z){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&z===pr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let U=t.update(R),J=R.material;if(Array.isArray(J)){let nt=U.groups;for(let tt=0,gt=nt.length;tt<gt;tt++){let it=nt[tt],ft=J[it.materialIndex];if(ft&&ft.visible){let Mt=I(R,ft,B,z);R.onBeforeShadow(s,R,y,A,U,Mt,it),s.renderBufferDirect(A,null,U,Mt,R,it),R.onAfterShadow(s,R,y,A,U,Mt,it)}}}else if(J.visible){let nt=I(R,J,B,z);R.onBeforeShadow(s,R,y,A,U,nt,null),s.renderBufferDirect(A,null,U,nt,R,null),R.onAfterShadow(s,R,y,A,U,nt,null)}}let Y=R.children;for(let U=0,J=Y.length;U<J;U++)E(Y[U],y,A,B,C,z)}function D(R){R.target.removeEventListener("dispose",D);for(let A in c){let B=c[A],C=R.target.uuid;C in B&&(B[C].dispose(),delete B[C])}}}function Jx(s,t){function e(){let F=!1,ut=new je,ht=null,Ft=new je(0,0,0,0);return{setMask:function(Pt){ht!==Pt&&!F&&(s.colorMask(Pt,Pt,Pt,Pt),ht=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Ht,G,se,bt){bt===!0&&(Pt*=se,Ht*=se,G*=se),ut.set(Pt,Ht,G,se),Ft.equals(ut)===!1&&(s.clearColor(Pt,Ht,G,se),Ft.copy(ut))},reset:function(){F=!1,ht=null,Ft.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,ht=null,Ft=null,Pt=null;return{setReversed:function(Ht){if(ut!==Ht){let G=t.get("EXT_clip_control");Ht?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),ut=Ht;let se=Pt;Pt=null,this.setClear(se)}},getReversed:function(){return ut},setTest:function(Ht){Ht?_t(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(Ht){ht!==Ht&&!F&&(s.depthMask(Ht),ht=Ht)},setFunc:function(Ht){if(ut&&(Ht=ad[Ht]),Ft!==Ht){switch(Ht){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=Ht}},setLocked:function(Ht){F=Ht},setClear:function(Ht){Pt!==Ht&&(Pt=Ht,ut&&(Ht=1-Ht),s.clearDepth(Ht))},reset:function(){F=!1,ht=null,Ft=null,Pt=null,ut=!1}}}function i(){let F=!1,ut=null,ht=null,Ft=null,Pt=null,Ht=null,G=null,se=null,bt=null;return{setTest:function(Kt){F||(Kt?_t(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Kt){ut!==Kt&&!F&&(s.stencilMask(Kt),ut=Kt)},setFunc:function(Kt,ne,Ut){(ht!==Kt||Ft!==ne||Pt!==Ut)&&(s.stencilFunc(Kt,ne,Ut),ht=Kt,Ft=ne,Pt=Ut)},setOp:function(Kt,ne,Ut){(Ht!==Kt||G!==ne||se!==Ut)&&(s.stencilOp(Kt,ne,Ut),Ht=Kt,G=ne,se=Ut)},setLocked:function(Kt){F=Kt},setClear:function(Kt){bt!==Kt&&(s.clearStencil(Kt),bt=Kt)},reset:function(){F=!1,ut=null,ht=null,Ft=null,Pt=null,Ht=null,G=null,se=null,bt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,m=[],g=null,x=!1,_=null,S=null,I=null,E=null,D=null,R=null,y=null,A=new Xt(0,0,0),B=0,C=!1,z=null,k=null,Y=null,U=null,J=null,nt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,gt=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(it)[1]),tt=gt>=1):it.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),tt=gt>=2);let ft=null,Mt={},Ct=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),et=new je().fromArray(Ct),pt=new je().fromArray(lt);function wt(F,ut,ht,Ft){let Pt=new Uint8Array(4),Ht=s.createTexture();s.bindTexture(F,Ht),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let G=0;G<ht;G++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(ut+G,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Ht}let xt={};xt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),a.setFunc(er),ge(!1),xe(Wc),_t(s.CULL_FACE),Se(Vi);function _t(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function ue(F,ut){return p[F]!==ut?(s.bindFramebuffer(F,ut),p[F]=ut,F===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ut),F===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Bt(F,ut){let ht=m,Ft=!1;if(F){ht=u.get(ut),ht===void 0&&(ht=[],u.set(ut,ht));let Pt=F.textures;if(ht.length!==Pt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Ht=0,G=Pt.length;Ht<G;Ht++)ht[Ht]=s.COLOR_ATTACHMENT0+Ht;ht.length=Pt.length,Ft=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(ht)}function Gt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Qt={[Rs]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};Qt[Iu]=s.MIN,Qt[Lu]=s.MAX;let Zt={[Du]:s.ZERO,[Nu]:s.ONE,[Uu]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[$c]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Bu]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(F,ut,ht,Ft,Pt,Ht,G,se,bt,Kt){if(F===Vi){x===!0&&(kt(s.BLEND),x=!1);return}if(x===!1&&(_t(s.BLEND),x=!0),F!==Ru){if(F!==_||Kt!==C){if((S!==Rs||D!==Rs)&&(s.blendEquation(s.FUNC_ADD),S=Rs,D=Rs),Kt)switch(F){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:he("WebGLState: Invalid blending: ",F);break}else switch(F){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",F);break}I=null,E=null,R=null,y=null,A.set(0,0,0),B=0,_=F,C=Kt}return}Pt=Pt||ut,Ht=Ht||ht,G=G||Ft,(ut!==S||Pt!==D)&&(s.blendEquationSeparate(Qt[ut],Qt[Pt]),S=ut,D=Pt),(ht!==I||Ft!==E||Ht!==R||G!==y)&&(s.blendFuncSeparate(Zt[ht],Zt[Ft],Zt[Ht],Zt[G]),I=ht,E=Ft,R=Ht,y=G),(se.equals(A)===!1||bt!==B)&&(s.blendColor(se.r,se.g,se.b,bt),A.copy(se),B=bt),_=F,C=!1}function pe(F,ut){F.side===bn?kt(s.CULL_FACE):_t(s.CULL_FACE);let ht=F.side===mn;ut&&(ht=!ht),ge(ht),F.blending===ls&&F.transparent===!1?Se(Vi):Se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ft=F.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Me(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){z!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),z=F)}function xe(F){F!==Tu?(_t(s.CULL_FACE),F!==k&&(F===Wc?s.cullFace(s.BACK):F===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),k=F}function Te(F){F!==Y&&(tt&&s.lineWidth(F),Y=F)}function Me(F,ut,ht){F?(_t(s.POLYGON_OFFSET_FILL),(U!==ut||J!==ht)&&(U=ut,J=ht,a.getReversed()&&(ut=-ut,ht=-ht),s.polygonOffset(ut,ht))):kt(s.POLYGON_OFFSET_FILL)}function Nt(F){F?_t(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function be(F){F===void 0&&(F=s.TEXTURE0+nt-1),ft!==F&&(s.activeTexture(F),ft=F)}function de(F,ut,ht){ht===void 0&&(ft===null?ht=s.TEXTURE0+nt-1:ht=ft);let Ft=Mt[ht];Ft===void 0&&(Ft={type:void 0,texture:void 0},Mt[ht]=Ft),(Ft.type!==F||Ft.texture!==ut)&&(ft!==ht&&(s.activeTexture(ht),ft=ht),s.bindTexture(F,ut||xt[F]),Ft.type=F,Ft.texture=ut)}function W(){let F=Mt[ft];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function fn(){try{s.compressedTexImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function Fe(){try{s.compressedTexImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function Ne(){try{s.texSubImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function st(){try{s.texSubImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function oe(){try{s.compressedTexSubImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function Jt(){try{s.texStorage2D(...arguments)}catch(F){he("WebGLState:",F)}}function L(){try{s.texStorage3D(...arguments)}catch(F){he("WebGLState:",F)}}function w(){try{s.texImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function Q(){try{s.texImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function Et(F){return f[F]!==void 0?f[F]:s.getParameter(F)}function dt(F,ut){f[F]!==ut&&(s.pixelStorei(F,ut),f[F]=ut)}function Lt(F){et.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),et.copy(F))}function At(F){pt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),pt.copy(F))}function K(F,ut){let ht=c.get(ut);ht===void 0&&(ht=new WeakMap,c.set(ut,ht));let Ft=ht.get(F);Ft===void 0&&(Ft=s.getUniformBlockIndex(ut,F.name),s.uniformBlockBinding(ut,Ft,Ft),ht.set(F,Ft))}function ot(F,ut,ht){let Pt=c.get(ut).get(F);l[Pt]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,ht),l[Pt]=ht)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},ft=null,Mt={},p={},l={},u=new WeakMap,m=[],g=null,x=!1,_=null,S=null,I=null,E=null,D=null,R=null,y=null,A=new Xt(0,0,0),B=0,C=!1,z=null,k=null,Y=null,U=null,J=null,et.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:kt,bindFramebuffer:ue,drawBuffers:Bt,useProgram:Gt,setBlending:Se,setMaterial:pe,setFlipSided:ge,setCullFace:xe,setLineWidth:Te,setPolygonOffset:Me,setScissorTest:Nt,activeTexture:be,bindTexture:de,unbindTexture:W,compressedTexImage2D:fn,compressedTexImage3D:Fe,texImage2D:w,texImage3D:Q,pixelStorei:dt,getParameter:Et,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:Jt,texStorage3D:L,texSubImage2D:Ne,texSubImage3D:st,compressedTexSubImage2D:oe,compressedTexSubImage3D:Yt,scissor:Lt,viewport:At,reset:Tt}}function Kx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f=new Set,p,u=new WeakMap,m=new Set,g=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,w){return x?new OffscreenCanvas(L,w):Br("canvas")}function S(L,w,Q){let Et=1,dt=Jt(L);if((dt.width>Q||dt.height>Q)&&(Et=Q/Math.max(dt.width,dt.height)),Et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Lt=Math.floor(Et*dt.width),At=Math.floor(Et*dt.height);p===void 0&&(p=_(Lt,At));let K=w?_(Lt,At):p;return K.width=Lt,K.height=At,K.getContext("2d").drawImage(L,0,0,Lt,At),re("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Lt+"x"+At+")."),K}else return"data"in L&&re("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function I(L){return L.generateMipmaps}function E(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(L,w,Q,Et,dt,Lt=!1){if(L!==null){if(s[L]!==void 0)return s[L];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;Et&&(At=t.get("EXT_texture_norm16"),At||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(Q===s.FLOAT&&(K=s.R32F),Q===s.HALF_FLOAT&&(K=s.R16F),Q===s.UNSIGNED_BYTE&&(K=s.R8),Q===s.UNSIGNED_SHORT&&At&&(K=At.R16_EXT),Q===s.SHORT&&At&&(K=At.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(K=s.R8UI),Q===s.UNSIGNED_SHORT&&(K=s.R16UI),Q===s.UNSIGNED_INT&&(K=s.R32UI),Q===s.BYTE&&(K=s.R8I),Q===s.SHORT&&(K=s.R16I),Q===s.INT&&(K=s.R32I)),w===s.RG&&(Q===s.FLOAT&&(K=s.RG32F),Q===s.HALF_FLOAT&&(K=s.RG16F),Q===s.UNSIGNED_BYTE&&(K=s.RG8),Q===s.UNSIGNED_SHORT&&At&&(K=At.RG16_EXT),Q===s.SHORT&&At&&(K=At.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(K=s.RG8UI),Q===s.UNSIGNED_SHORT&&(K=s.RG16UI),Q===s.UNSIGNED_INT&&(K=s.RG32UI),Q===s.BYTE&&(K=s.RG8I),Q===s.SHORT&&(K=s.RG16I),Q===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(K=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(K=s.RGB16UI),Q===s.UNSIGNED_INT&&(K=s.RGB32UI),Q===s.BYTE&&(K=s.RGB8I),Q===s.SHORT&&(K=s.RGB16I),Q===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),Q===s.UNSIGNED_INT&&(K=s.RGBA32UI),Q===s.BYTE&&(K=s.RGBA8I),Q===s.SHORT&&(K=s.RGBA16I),Q===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(Q===s.UNSIGNED_SHORT&&At&&(K=At.RGB16_EXT),Q===s.SHORT&&At&&(K=At.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let ot=Lt?Or:Ie.getTransfer(dt);Q===s.FLOAT&&(K=s.RGBA32F),Q===s.HALF_FLOAT&&(K=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(K=ot===Be?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&At&&(K=At.RGBA16_EXT),Q===s.SHORT&&At&&(K=At.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(L,w){let Q;return L?w===null||w===gi||w===Is?Q=s.DEPTH24_STENCIL8:w===oi?Q=s.DEPTH32F_STENCIL8:w===gr&&(Q=s.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gi||w===Is?Q=s.DEPTH_COMPONENT24:w===oi?Q=s.DEPTH_COMPONENT32F:w===gr&&(Q=s.DEPTH_COMPONENT16),Q}function A(L,w){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function B(L){let w=new WeakRef(L);n.get(L).__ref=w,m.add(w),g.register(L,w,w)}function C(L){let w=n.get(L).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function z(L){Y(L.target)}function k(L){U(L.target)}function Y(L){L.removeEventListener("dispose",z),C(L),nt(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function U(L){L.removeEventListener("dispose",k),C(L),gt(L)}function J(){for(let L of m){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):Y(w))}m.clear(),f.clear()}function nt(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Q=L.source,Et=u.get(Q);if(Et){let dt=Et[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&tt(L),Object.keys(Et).length===0&&u.delete(Q)}n.remove(L)}function tt(L){let w=n.get(L);s.deleteTexture(w.__webglTexture);let Q=L.source,Et=u.get(Q);delete Et[w.__cacheKey],a.memory.textures--}function gt(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&Y(Q),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(w.__webglFramebuffer[dt]))for(let Lt=0;Lt<w.__webglFramebuffer[dt].length;Lt++)s.deleteFramebuffer(w.__webglFramebuffer[dt][Lt]);else s.deleteFramebuffer(w.__webglFramebuffer[dt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[dt])}else{if(Array.isArray(w.__webglFramebuffer))for(let dt=0;dt<w.__webglFramebuffer.length;dt++)s.deleteFramebuffer(w.__webglFramebuffer[dt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let dt=0;dt<w.__webglColorRenderbuffer.length;dt++)w.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[dt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Et=L.textures;for(let dt=0,Lt=Et.length;dt<Lt;dt++){let At=n.get(Et[dt]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(Et[dt])}n.remove(L)}let it=0;function ft(){it=0}function Mt(){return it}function Ct(L){it=L}function lt(){let L=it;return L>=i.maxTextures&&re("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),it+=1,L}function et(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function pt(L,w){let Q=n.get(L);if(L.isVideoTexture&&oe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let Et=L.image;if(Et===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(Q,L,w);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+w)}function wt(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){pe(Q,L,w);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+w)}function xt(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){pe(Q,L,w);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+w)}function _t(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){ge(Q,L,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+w)}let kt={[es]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[bo]:s.MIRRORED_REPEAT},ue={[Mn]:s.NEAREST,[$u]:s.NEAREST_MIPMAP_NEAREST,[ma]:s.NEAREST_MIPMAP_LINEAR,[Bn]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},Bt={[Qu]:s.NEVER,[sh]:s.ALWAYS,[ju]:s.LESS,[nh]:s.LEQUAL,[td]:s.EQUAL,[ih]:s.GEQUAL,[ed]:s.GREATER,[nd]:s.NOTEQUAL};function Gt(L,w){if(w.type===oi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===Ko||w.magFilter===ma||w.magFilter===Wi||w.minFilter===Bn||w.minFilter===Ko||w.minFilter===ma||w.minFilter===Wi)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,kt[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,kt[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,kt[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ue[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==ma&&w.minFilter!==Wi||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(L,w){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",z),B(w));let Et=w.source,dt=u.get(Et);dt===void 0&&(dt={},u.set(Et,dt));let Lt=et(w);if(Lt!==L.__cacheKey){dt[Lt]===void 0&&(dt[Lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),dt[Lt].usedTimes++;let At=dt[L.__cacheKey];At!==void 0&&(dt[L.__cacheKey].usedTimes--,At.usedTimes===0&&tt(w)),L.__cacheKey=Lt,L.__webglTexture=dt[Lt].texture}return Q}function Zt(L,w,Q){return Math.floor(Math.floor(L/Q)/w)}function Se(L,w,Q,Et){let Lt=L.updateRanges;if(Lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Q,Et,w.data);else{Lt.sort((F,ut)=>F.start-ut.start);let At=0;for(let F=1;F<Lt.length;F++){let ut=Lt[At],ht=Lt[F],Ft=ut.start+ut.count,Pt=Zt(ht.start,w.width,4),Ht=Zt(ut.start,w.width,4);ht.start<=Ft+1&&Pt===Ht&&Zt(ht.start+ht.count-1,w.width,4)===Pt?ut.count=Math.max(ut.count,ht.start+ht.count-ut.start):(++At,Lt[At]=ht)}Lt.length=At+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),ot=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let F=0,ut=Lt.length;F<ut;F++){let ht=Lt[F],Ft=Math.floor(ht.start/4),Pt=Math.ceil(ht.count/4),Ht=Ft%w.width,G=Math.floor(Ft/w.width),se=Pt,bt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,G),e.texSubImage2D(s.TEXTURE_2D,0,Ht,G,se,bt,Q,Et,w.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function pe(L,w,Q){let Et=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Et=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Et=s.TEXTURE_3D);let dt=Qt(L,w),Lt=w.source;e.bindTexture(Et,L.__webglTexture,s.TEXTURE0+Q);let At=n.get(Lt);if(Lt.version!==At.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let bt=Ie.getPrimaries(Ie.workingColorSpace),Kt=w.colorSpace===_i?null:Ie.getPrimaries(w.colorSpace),ne=w.colorSpace===_i||bt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let ot=S(w.image,!1,i.maxTextureSize);ot=Yt(w,ot);let Tt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),ut=R(w.internalFormat,Tt,F,w.normalized,w.colorSpace,w.isVideoTexture);Gt(Et,w);let ht,Ft=w.mipmaps,Pt=w.isVideoTexture!==!0,Ht=At.__version===void 0||dt===!0,G=Lt.dataReady,se=A(w,ot);if(w.isDepthTexture)ut=y(w.format===Xi,w.type),Ht&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,ut,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,ut,ot.width,ot.height,0,Tt,F,null));else if(w.isDataTexture)if(Ft.length>0){Pt&&Ht&&e.texStorage2D(s.TEXTURE_2D,se,ut,Ft[0].width,Ft[0].height);for(let bt=0,Kt=Ft.length;bt<Kt;bt++)ht=Ft[bt],Pt?G&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,ht.width,ht.height,Tt,F,ht.data):e.texImage2D(s.TEXTURE_2D,bt,ut,ht.width,ht.height,0,Tt,F,ht.data);w.generateMipmaps=!1}else Pt?(Ht&&e.texStorage2D(s.TEXTURE_2D,se,ut,ot.width,ot.height),G&&Se(w,ot,Tt,F)):e.texImage2D(s.TEXTURE_2D,0,ut,ot.width,ot.height,0,Tt,F,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Pt&&Ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,se,ut,Ft[0].width,Ft[0].height,ot.depth);for(let bt=0,Kt=Ft.length;bt<Kt;bt++)if(ht=Ft[bt],w.format!==xi)if(Tt!==null)if(Pt){if(G)if(w.layerUpdates.size>0){let ne=uh(ht.width,ht.height,w.format,w.type);for(let Ut of w.layerUpdates){let Le=ht.data.subarray(Ut*ne/ht.data.BYTES_PER_ELEMENT,(Ut+1)*ne/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,Ut,ht.width,ht.height,1,Tt,Le)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,ot.depth,Tt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,ut,ht.width,ht.height,ot.depth,0,ht.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,ot.depth,Tt,F,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,ut,ht.width,ht.height,ot.depth,0,Tt,F,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Pt&&Ht&&e.texStorage2D(s.TEXTURE_2D,se,ut,Ft[0].width,Ft[0].height);for(let bt=0,Kt=Ft.length;bt<Kt;bt++)ht=Ft[bt],w.format!==xi?Tt!==null?Pt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,ht.width,ht.height,Tt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,ut,ht.width,ht.height,0,ht.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?G&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,ht.width,ht.height,Tt,F,ht.data):e.texImage2D(s.TEXTURE_2D,bt,ut,ht.width,ht.height,0,Tt,F,ht.data)}else if(w.isDataArrayTexture)if(Pt){if(Ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,se,ut,ot.width,ot.height,ot.depth),G)if(w.layerUpdates.size>0){let bt=uh(ot.width,ot.height,w.format,w.type);for(let Kt of w.layerUpdates){let ne=ot.data.subarray(Kt*bt/ot.data.BYTES_PER_ELEMENT,(Kt+1)*bt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,ot.width,ot.height,1,Tt,F,ne)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,F,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,ot.width,ot.height,ot.depth,0,Tt,F,ot.data);else if(w.isData3DTexture)Pt?(Ht&&e.texStorage3D(s.TEXTURE_3D,se,ut,ot.width,ot.height,ot.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,F,ot.data)):e.texImage3D(s.TEXTURE_3D,0,ut,ot.width,ot.height,ot.depth,0,Tt,F,ot.data);else if(w.isFramebufferTexture){if(Ht)if(Pt)e.texStorage2D(s.TEXTURE_2D,se,ut,ot.width,ot.height);else{let bt=ot.width,Kt=ot.height;for(let ne=0;ne<se;ne++)e.texImage2D(s.TEXTURE_2D,ne,ut,bt,Kt,0,Tt,F,null),bt>>=1,Kt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let bt=s.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ot.parentNode!==bt){bt.appendChild(ot),f.add(w),bt.onpaint=Kt=>{let ne=Kt.changedElements;for(let Ut of f)ne.includes(Ut.image)&&(Ut.needsUpdate=!0)},bt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ot);else{let ne=s.RGBA,Ut=s.RGBA,Le=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ne,Ut,Le,ot)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Pt&&Ht){let bt=Jt(Ft[0]);e.texStorage2D(s.TEXTURE_2D,se,ut,bt.width,bt.height)}for(let bt=0,Kt=Ft.length;bt<Kt;bt++)ht=Ft[bt],Pt?G&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Tt,F,ht):e.texImage2D(s.TEXTURE_2D,bt,ut,Tt,F,ht);w.generateMipmaps=!1}else if(Pt){if(Ht){let bt=Jt(ot);e.texStorage2D(s.TEXTURE_2D,se,ut,bt.width,bt.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,F,ot)}else e.texImage2D(s.TEXTURE_2D,0,ut,Tt,F,ot);I(w)&&w.mipmapsAutoUpdate===!0&&E(Et),At.__version=Lt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ge(L,w,Q){if(w.image.length!==6)return;let Et=Qt(L,w),dt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Q);let Lt=n.get(dt);if(dt.version!==Lt.__version||Et===!0){e.activeTexture(s.TEXTURE0+Q);let At=Ie.getPrimaries(Ie.workingColorSpace),K=w.colorSpace===_i?null:Ie.getPrimaries(w.colorSpace),ot=w.colorSpace===_i||At===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let Ut=0;Ut<6;Ut++)!Tt&&!F?ut[Ut]=S(w.image[Ut],!0,i.maxCubemapSize):ut[Ut]=F?w.image[Ut].image:w.image[Ut],ut[Ut]=Yt(w,ut[Ut]);let ht=ut[0],Ft=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Ht=R(w.internalFormat,Ft,Pt,w.normalized,w.colorSpace),G=w.isVideoTexture!==!0,se=Lt.__version===void 0||Et===!0,bt=dt.dataReady,Kt=A(w,ht);Gt(s.TEXTURE_CUBE_MAP,w);let ne;if(w.isDepthTexture){if(Ht=y(w.format===Xi,w.type),se)if(G)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ht,ht.width,ht.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ht,ht.width,ht.height,0,Ft,Pt,null)}else if(Tt){G&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Ht,ht.width,ht.height);for(let Ut=0;Ut<6;Ut++){ne=ut[Ut].mipmaps;for(let Le=0;Le<ne.length;Le++){let on=ne[Le];w.format!==xi?Ft!==null?G?bt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le,0,0,on.width,on.height,Ft,on.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le,Ht,on.width,on.height,0,on.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le,0,0,on.width,on.height,Ft,Pt,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le,Ht,on.width,on.height,0,Ft,Pt,on.data)}}}else{if(ne=w.mipmaps,G&&se){ne.length>0&&Kt++;let Ut=Jt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Ht,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(F){G?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,ut[Ut].width,ut[Ut].height,Ft,Pt,ut[Ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ht,ut[Ut].width,ut[Ut].height,0,Ft,Pt,ut[Ut].data);for(let Le=0;Le<ne.length;Le++){let Sn=ne[Le].image[Ut].image;G?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le+1,0,0,Sn.width,Sn.height,Ft,Pt,Sn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le+1,Ht,Sn.width,Sn.height,0,Ft,Pt,Sn.data)}}else{G?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Ft,Pt,ut[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ht,Ft,Pt,ut[Ut]);for(let Le=0;Le<ne.length;Le++){let on=ne[Le];G?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le+1,0,0,Ft,Pt,on.image[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Le+1,Ht,Ft,Pt,on.image[Ut])}}}I(w)&&w.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),Lt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function xe(L,w,Q,Et,dt,Lt){let At=r.convert(Q.format,Q.colorSpace),K=r.convert(Q.type),ot=R(Q.internalFormat,At,K,Q.normalized,Q.colorSpace),Tt=n.get(w),F=n.get(Q);if(F.__renderTarget=w,!Tt.__hasExternalTextures){let ut=Math.max(1,w.width>>Lt),ht=Math.max(1,w.height>>Lt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,Lt,ot,ut,ht,w.depth,0,At,K,null):e.texImage2D(dt,Lt,ot,ut,ht,0,At,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,dt,F.__webglTexture,0,Ne(w)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Et,dt,F.__webglTexture,Lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(L,w,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){let Et=w.depthTexture,dt=Et&&Et.isDepthTexture?Et.type:null,Lt=y(w.stencilBuffer,dt),At=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;st(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(w),Lt,w.width,w.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(w),Lt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,L)}else{let Et=w.textures;for(let dt=0;dt<Et.length;dt++){let Lt=Et[dt],At=r.convert(Lt.format,Lt.colorSpace),K=r.convert(Lt.type),ot=R(Lt.internalFormat,At,K,Lt.normalized,Lt.colorSpace);st(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(w),ot,w.width,w.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(w),ot,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ot,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(L,w,Q){let Et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(w.depthTexture);dt.__renderTarget=w;let Lt=Et?w.depthTexture.image[0]:w.depthTexture.image;(!dt.__webglTexture||Lt.width!==w.width||Lt.height!==w.height)&&(Lt.width=w.width,Lt.height=w.height,w.depthTexture.needsUpdate=!0),Et?_t(w.depthTexture,0):pt(w.depthTexture,0);let At=dt.__webglTexture,K=Ne(w),ot=Et?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Tt=w.depthTexture.format===Xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,ot,At,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,ot,At,0);else if(w.depthTexture.format===Xi)st(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,ot,At,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,ot,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(L){let w=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Et=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Et){let dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Et.removeEventListener("dispose",dt)};Et.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=Et}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let Et=0;Et<6;Et++)Me(w.__webglFramebuffer[Et],L,Et);else L.texture.mipmaps.length>0?Me(w.__webglFramebuffer[0],L,0):Me(w.__webglFramebuffer,L,0);else if(Q){w.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Et]),w.__webglDepthbuffer[Et]===void 0)w.__webglDepthbuffer[Et]=s.createRenderbuffer(),Te(w.__webglDepthbuffer[Et],L,!1);else{let dt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=w.__webglDepthbuffer[Et];s.bindRenderbuffer(s.RENDERBUFFER,Lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Te(w.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function be(L,w,Q){let Et=n.get(L);w!==void 0&&xe(Et.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Nt(L)}function de(L){let w=L.texture,Q=n.get(L),Et=n.get(w);L.addEventListener("dispose",k),B(L);let dt=L.textures,Lt=L.isWebGLCubeRenderTarget===!0,At=dt.length>1;if(At||(Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture()),Et.__version=w.version,a.memory.textures++),Lt){Q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){Q.__webglFramebuffer[K]=[];for(let ot=0;ot<w.mipmaps.length;ot++)Q.__webglFramebuffer[K][ot]=s.createFramebuffer()}else Q.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)Q.__webglFramebuffer[K]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(At)for(let K=0,ot=dt.length;K<ot;K++){let Tt=n.get(dt[K]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&st(L)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let K=0;K<dt.length;K++){let ot=dt[K];Q.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[K]);let Tt=r.convert(ot.format,ot.colorSpace),F=r.convert(ot.type),ut=R(ot.internalFormat,Tt,F,ot.normalized,ot.colorSpace,L.isXRRenderTarget===!0),ht=Ne(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ut,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,Q.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(s.TEXTURE_CUBE_MAP,Et.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)xe(Q.__webglFramebuffer[K][ot],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ot);else xe(Q.__webglFramebuffer[K],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);I(w)?E(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let K=0,ot=dt.length;K<ot;K++){let Tt=dt[K],F=n.get(Tt),ut=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,F.__webglTexture),Gt(ut,Tt),xe(Q.__webglFramebuffer,L,Tt,s.COLOR_ATTACHMENT0+K,ut,0),I(Tt)&&E(ut)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,Et.__webglTexture),Gt(K,w),w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)xe(Q.__webglFramebuffer[ot],L,w,s.COLOR_ATTACHMENT0,K,ot);else xe(Q.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,K,0);I(w)?E(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Nt(L)}function W(L){let w=L.textures;for(let Q=0,Et=w.length;Q<Et;Q++){let dt=w[Q];if(I(dt)&&dt.mipmapsAutoUpdate===!0){let Lt=D(L),At=n.get(dt).__webglTexture;e.bindTexture(Lt,At),E(Lt),e.unbindTexture()}}}let fn=[];function Fe(L){if(L.samples>0){if(st(L)===!1){let w=L.textures,Q=L.width,Et=L.height,dt=s.COLOR_BUFFER_BIT,Lt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(L),K=w.length>1;if(K)for(let Tt=0;Tt<w.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<w.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let F=n.get(w[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,Q,Et,0,0,Q,Et,dt,s.NEAREST),l===!0&&(fn.length=0,fn.push(s.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&fn.push(Lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let Tt=0;Tt<w.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let F=n.get(w[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ne(L){return Math.min(i.maxSamples,L.samples)}function st(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function oe(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Yt(L,w){let Q=L.colorSpace,Et=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Fr&&Q!==_i&&(Ie.getTransfer(Q)===Be?(Et!==xi||dt!==Yn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",Q)),w}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=ft,this.getTextureUnits=Mt,this.setTextureUnits=Ct,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=xt,this.setTextureCube=_t,this.rebindTextures=be,this.setupRenderTarget=de,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=st,this.dispose=J}function Qx(s,t){function e(n,i=_i){let r,a=Ie.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return s.BYTE;if(n===Kc)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Qo)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===oi)return s.FLOAT;if(n===gn)return s.HALF_FLOAT;if(n===th)return s.ALPHA;if(n===eh)return s.RGB;if(n===xi)return s.RGBA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===el)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===ya||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Ma||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:jx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,m=null,g=typeof XRWebGLBinding<"u",x=new Th,_={},S=e.getContextAttributes(),I=null,E=null,D=[],R=[],y=new $t,A=null,B=null,C=new Rn;C.viewport=new je;let z=new Rn;z.viewport=new je;let k=[C,z],Y=new qo,U=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=D[et];return pt===void 0&&(pt=new rr,D[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=D[et];return pt===void 0&&(pt=new rr,D[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=D[et];return pt===void 0&&(pt=new rr,D[et]=pt),pt.getHandSpace()};function nt(et){let pt=R.indexOf(et.inputSource);if(pt===-1)return;let wt=D[pt];wt!==void 0&&(wt.update(et.inputSource,et.frame,c||a),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function tt(){i.removeEventListener("select",nt),i.removeEventListener("selectstart",nt),i.removeEventListener("selectend",nt),i.removeEventListener("squeeze",nt),i.removeEventListener("squeezestart",nt),i.removeEventListener("squeezeend",nt),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",gt);for(let et=0;et<D.length;et++){let pt=R[et];pt!==null&&(R[et]=null,D[et].disconnect(pt))}U=null,J=null,x.reset();for(let et in _)delete _[et];if(t.setRenderTarget(I),u=null,p=null,f=null,i=null,E=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),B!==null){let et=B.camera;et.fov=B.fov,et.zoom=B.zoom,et.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",nt),i.addEventListener("selectstart",nt),i.addEventListener("selectend",nt),i.addEventListener("squeeze",nt),i.addEventListener("squeezestart",nt),i.addEventListener("squeezeend",nt),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,xt=null,_t=null;S.depth&&(_t=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=S.stencil?Xi:ki,xt=S.stencil?Is:gi);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(kt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new hn(p.textureWidth,p.textureHeight,{format:xi,type:Yn,depthTexture:new Hi(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let wt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new hn(u.framebufferWidth,u.framebufferHeight,{format:xi,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function gt(et){for(let pt=0;pt<et.removed.length;pt++){let wt=et.removed[pt],xt=R.indexOf(wt);xt>=0&&(R[xt]=null,D[xt].disconnect(wt))}for(let pt=0;pt<et.added.length;pt++){let wt=et.added[pt],xt=R.indexOf(wt);if(xt===-1){for(let kt=0;kt<D.length;kt++)if(kt>=R.length){R.push(wt),xt=kt;break}else if(R[kt]===null){R[kt]=wt,xt=kt;break}if(xt===-1)break}let _t=D[xt];_t&&_t.connect(wt)}}function it(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let pt=et.near,wt=et.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),Y.near=z.near=C.near=pt,Y.far=z.far=C.far=wt,(U!==Y.near||J!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),U=Y.near,J=Y.far),Y.layers.mask=et.layers.mask|6,C.layers.mask=Y.layers.mask&-5,z.layers.mask=Y.layers.mask&-3;let xt=et.parent,_t=Y.cameras;it(Y,xt);for(let kt=0;kt<_t.length;kt++)it(_t[kt],xt);Y.projectionMatrix.copy(C.projectionMatrix),Y.projectionMatrixInverse.copy(C.projectionMatrixInverse),B===null&&et.isPerspectiveCamera&&(B={camera:et,fov:et.fov,zoom:et.zoom}),ft(et,Y,xt)};function ft(et,pt,wt){wt===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=kr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Y)},this.getCameraTexture=function(et){return _[et]};let Mt=null;function Ct(et,pt){if(h=pt.getViewerPose(c||a),m=pt,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let xt=!1;wt.length!==Y.cameras.length&&(Y.cameras.length=0,xt=!0);for(let Bt=0;Bt<wt.length;Bt++){let Gt=wt[Bt],Qt=null;if(u!==null)Qt=u.getViewport(Gt);else{let Se=f.getViewSubImage(p,Gt);Qt=Se.viewport,Bt===0&&(t.setRenderTargetTextures(E,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(E))}let Zt=k[Bt];Zt===void 0&&(Zt=new Rn,Zt.layers.enable(Bt),Zt.viewport=new je,k[Bt]=Zt),Zt.matrix.fromArray(Gt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Gt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Bt===0&&(Y.matrix.copy(Zt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),xt===!0&&Y.cameras.push(Zt)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Bt=f.getDepthInformation(wt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(Bt,i.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<wt.length;Bt++){let Gt=wt[Bt].camera;if(Gt){let Qt=_[Gt];Qt||(Qt=new Kr,_[Gt]=Qt);let Zt=f.getCameraImage(Gt);Qt.sourceTexture=Zt}}}}for(let wt=0;wt<D.length;wt++){let xt=R[wt],_t=D[wt];xt!==null&&_t!==void 0&&_t.update(xt,pt,c||a)}Mt&&Mt(et,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}let lt=new Ud;lt.setAnimationLoop(Ct),this.setAnimationLoop=function(et){Mt=et},this.dispose=function(){}}},e_=new He,Xd=new fe;Xd.set(-1,0,0,0,1,0,0,0,1);function n_(s,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,lh(s)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function i(x,_,S,I,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),f(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),p(x,_),_.isMeshPhysicalMaterial&&u(x,_,E)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),g(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,S,I):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===mn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===mn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let S=t.get(_),I=S.envMap,E=S.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xd),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,S,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*S,x.scale.value=I*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function f(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function p(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function u(x,_,S){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function g(x,_){let S=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i_(s,t,e,n){let i={},r={};function a(S,I){let E=I.program;n.uniformBlockBinding(S,E,i[S.id])}function o(S,I){let E=i[S.id];E===void 0&&(m(S),E=l(S),i[S.id]=E,S.addEventListener("dispose",x));let D=I.program;n.updateUBOMapping(S,D);let R=t.render.frame;r[S.id]!==R&&(c(S),r[S.id]=R)}function l(S){let I=s.createBuffer(),E=S.__size,D=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,E,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(S){let I=i[S.id],E=S.uniforms,D=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let R=0,y=E.length;R<y;R++){let A=E[R];if(Array.isArray(A))for(let B=0,C=A.length;B<C;B++)h(A[B],R,B,D);else h(A,R,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,I,E,D){if(p(S,I,E,D)===!0){let R=S.__offset,y=S.value;if(Array.isArray(y)){let A=0;for(let B=0;B<y.length;B++){let C=y[B],z=g(C,!0);f(C,S.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,S.__data)}}function f(S,I,E){typeof S=="number"||typeof S=="boolean"?I[E]=S:S.isMatrix3?(I[E]=S.elements[0],I[E+1]=S.elements[1],I[E+2]=S.elements[2],I[E+3]=0,I[E+4]=S.elements[3],I[E+5]=S.elements[4],I[E+6]=S.elements[5],I[E+7]=0,I[E+8]=S.elements[6],I[E+9]=S.elements[7],I[E+10]=S.elements[8],I[E+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-E),E):S.toArray(I,E)}function p(S,I,E,D){let R=S.value,y=I+"_"+E;if(Array.isArray(R)){D[y]===void 0&&(D[y]=[]);let A=D[y],B=!1;for(let C=0;C<R.length;C++)u(R[C],A,C)===!0&&(B=!0);return B}return u(R,D,y)}function u(S,I,E){if(I[E]===void 0)return typeof S=="number"||typeof S=="boolean"?I[E]=S:ArrayBuffer.isView(S)?I[E]=S.slice():I[E]=S.clone(),!0;{let D=I[E];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return I[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function m(S){let I=S.uniforms,E=0,D=16;for(let y=0,A=I.length;y<A;y++){let B=Array.isArray(I[y])?I[y]:[I[y]];for(let C=0,z=B.length;C<z;C++){let k=B[C],Y=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(I[y])||Array.isArray(k.value),J=E;for(let tt=0,gt=Y.length;tt<gt;tt++){let it=Y[tt],ft=g(it,U),Mt=E%D,Ct=Mt%ft.boundary,lt=Mt+Ct;E+=Ct,lt!==0&&D-lt<ft.storage&&(E+=D-lt),tt===0&&(J=E),E+=ft.storage}let nt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new nt((E-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let R=E%D;return R>0&&(E+=D-R),S.__size=E,S.__cache={},this}function g(S,I){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):re("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(S){let I=S.target;I.removeEventListener("dispose",x),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:_}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function r_(){return Ri===null&&(Ri=new qr(s_,16,16,cs,gn),Ri.name="DFG_LUT",Ri.minFilter=Bn,Ri.magFilter=Bn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Bl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Yn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=u,x=new Set([sl,il,nl]),_=new Set([Yn,gi,gr,Is,jo,tl]),S=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,R=null,y=[],A=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,k=null,Y=null,U=null,J=null;this._outputColorSpace=On;let nt=0,tt=0,gt=null,it=-1,ft=null,Mt=new je,Ct=new je,lt=null,et=new Xt(0),pt=0,wt=e.width,xt=e.height,_t=1,kt=null,ue=null,Bt=new je(0,0,wt,xt),Gt=new je(0,0,wt,xt),Qt=!1,Zt=new ns,Se=new Ao,pe=!1,ge=!1,xe=new He,Te=new V,Me=new je,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function de(){return gt===null?_t:1}let W=n;function fn(d,v){return e.getContext(d,v)}let Fe,Ne,st,oe,Yt,Jt,L,w,Q,Et,dt,Lt,At,K,ot,Tt,F,ut,ht,Ft,Pt,Ht,G;try{let d={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),W===null){let v="webgl2";if(W=fn(v,d),W===null)throw fn(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(d){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),he("WebGLRenderer: "+d.message),d}function se(){Fe=new gg(W),Fe.init(),Pt=new Qx(W,Fe),Ne=new rg(W,Fe,t,Pt),st=new Jx(W,Fe),Ne.reversedDepthBuffer&&p&&st.buffers.depth.setReversed(!0),Y=W.createFramebuffer(),U=W.createFramebuffer(),J=W.createFramebuffer(),oe=new vg(W),Yt=new Fx,Jt=new Kx(W,Fe,st,Yt,Ne,Pt,oe),L=new mg(C),w=new Mp(W),Ht=new ig(W,w),Q=new xg(W,w,oe,Ht),Et=new Mg(W,Q,w,Ht,oe),ut=new yg(W,Ne,Jt),ot=new ag(Yt),dt=new Ux(C,L,Fe,Ne,Ht,ot),Lt=new n_(C,Yt),At=new Bx,K=new Wx(Fe),F=new ng(C,L,st,Et,m,l),Tt=new Zx(C,Et,Ne),G=new i_(W,oe,Ne,st),ht=new sg(W,Fe,oe),Ft=new _g(W,Fe,oe),oe.programs=dt.programs,C.capabilities=Ne,C.extensions=Fe,C.properties=Yt,C.renderLists=At,C.shadowMap=Tt,C.state=st,C.info=oe}g!==Yn&&(B=new Sg(g,e.width,e.height,o,i,r));let bt=new Eh(C,W);this.xr=bt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let d=Fe.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=Fe.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(d){d!==void 0&&(_t=d,this.setSize(wt,xt,!1))},this.getSize=function(d){return d.set(wt,xt)},this.setSize=function(d,v,T=!0){if(bt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=d,xt=v,e.width=Math.floor(d*_t),e.height=Math.floor(v*_t),T===!0&&(e.style.width=d+"px",e.style.height=v+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,d,v)},this.getDrawingBufferSize=function(d){return d.set(wt*_t,xt*_t).floor()},this.setDrawingBufferSize=function(d,v,T){wt=d,xt=v,_t=T,e.width=Math.floor(d*T),e.height=Math.floor(v*T),this.setViewport(0,0,d,v)},this.setEffects=function(d){if(g===Yn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let v=0;v<d.length;v++)if(d[v].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(Mt)},this.getViewport=function(d){return d.copy(Bt)},this.setViewport=function(d,v,T,b){d.isVector4?Bt.set(d.x,d.y,d.z,d.w):Bt.set(d,v,T,b),st.viewport(Mt.copy(Bt).multiplyScalar(de()).round())},this.getScissor=function(d){return d.copy(Gt)},this.setScissor=function(d,v,T,b){d.isVector4?Gt.set(d.x,d.y,d.z,d.w):Gt.set(d,v,T,b),st.scissor(Ct.copy(Gt).multiplyScalar(de()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(d){st.setScissorTest(Qt=d)},this.setOpaqueSort=function(d){kt=d},this.setTransparentSort=function(d){ue=d},this.getClearColor=function(d){return d.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(d=!0,v=!0,T=!0){let b=0;if(d){let P=!1;if(gt!==null){let O=gt.texture.format;P=x.has(O)}if(P){let O=gt.texture.type,Z=_.has(O),H=F.getClearColor(),X=F.getClearAlpha(),$=H.r,ct=H.g,vt=H.b;Z?(S[0]=$,S[1]=ct,S[2]=vt,S[3]=X,W.clearBufferuiv(W.COLOR,0,S)):(I[0]=$,I[1]=ct,I[2]=vt,I[3]=X,W.clearBufferiv(W.COLOR,0,I))}else b|=W.COLOR_BUFFER_BIT}v&&(b|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),T&&(b|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&W.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),k=d},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),F.dispose(),At.dispose(),K.dispose(),Jt.dispose(),Yt.dispose(),L.dispose(),Et.dispose(),Q.dispose(),Ht.dispose(),G.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",fs),bt.removeEventListener("sessionend",vi),Nn.stop()};function Kt(d){d.preventDefault(),zr("WebGLRenderer: Context Lost."),z=!0}function ne(){zr("WebGLRenderer: Context Restored."),z=!1;let d=oe.autoReset,v=Tt.enabled,T=Tt.autoUpdate,b=Tt.needsUpdate,P=Tt.type;se(),oe.autoReset=d,Tt.enabled=v,Tt.autoUpdate=T,Tt.needsUpdate=b,Tt.type=P}function Ut(d){he("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function Le(d){let v=d.target;v.removeEventListener("dispose",Le),on(v)}function on(d){Sn(d),Yt.remove(d)}function Sn(d){let v=Yt.get(d).programs;v!==void 0&&(v.forEach(function(T){dt.releaseProgram(T)}),d.isShaderMaterial&&dt.releaseShaderCache(d))}this.renderBufferDirect=function(d,v,T,b,P,O){v===null&&(v=Nt);let Z=P.isMesh&&P.matrixWorld.determinantAffine()<0,H=ps(d,v,T,b,P);st.setMaterial(b,Z);let X=T.index,$=1;if(b.wireframe===!0){if(X=Q.getWireframeAttribute(T),X===void 0)return;$=2}let ct=T.drawRange,vt=T.attributes.position,mt=ct.start*$,St=(ct.start+ct.count)*$;O!==null&&(mt=Math.max(mt,O.start*$),St=Math.min(St,(O.start+O.count)*$)),X!==null?(mt=Math.max(mt,0),St=Math.min(St,X.count)):vt!=null&&(mt=Math.max(mt,0),St=Math.min(St,vt.count));let yt=St-mt;if(yt<0||yt===1/0)return;Ht.setup(P,b,H,T,X);let zt,Ot=ht;if(X!==null&&(zt=w.get(X),Ot=Ft,Ot.setIndex(zt)),P.isMesh)b.wireframe===!0?(st.setLineWidth(b.wireframeLinewidth*de()),Ot.setMode(W.LINES)):Ot.setMode(W.TRIANGLES);else if(P.isLine){let jt=b.linewidth;jt===void 0&&(jt=1),st.setLineWidth(jt*de()),P.isLineSegments?Ot.setMode(W.LINES):P.isLineLoop?Ot.setMode(W.LINE_LOOP):Ot.setMode(W.LINE_STRIP)}else P.isPoints?Ot.setMode(W.POINTS):P.isSprite&&Ot.setMode(W.TRIANGLES);if(P.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ot.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let jt=P._multiDrawStarts,Dt=P._multiDrawCounts,Pe=P._multiDrawCount,le=X?w.get(X).bytesPerElement:1,ln=Yt.get(b).currentProgram.getUniforms();for(let ze=0;ze<Pe;ze++)ln.setValue(W,"_gl_DrawID",ze),Ot.render(jt[ze]/le,Dt[ze])}else if(P.isInstancedMesh)Ot.renderInstances(mt,yt,P.count);else if(T.isInstancedBufferGeometry){let jt=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,Dt=Math.min(T.instanceCount,jt);Ot.renderInstances(mt,yt,Dt)}else Ot.render(mt,yt)};function li(d,v,T,b){k!==null&&d.isNodeMaterial&&k.setObject(b,d),pe===!0&&ot.setState(d,T,!1),d.transparent===!0&&d.side===bn&&d.forceSinglePass===!1?(d.side=mn,d.needsUpdate=!0,Oe(d,v,b),d.side=os,d.needsUpdate=!0,Oe(d,v,b),d.side=bn):Oe(d,v,b)}this.compile=function(d,v,T=null){T===null&&(T=d),k!==null&&k.renderStart(d,v,T),R=K.get(T),R.init(v),A.push(R),T.traverseVisible(function(P){P.isLight&&P.layers.test(v.layers)&&(R.pushLight(P),P.castShadow&&R.pushShadow(P))}),d!==T&&d.traverseVisible(function(P){P.isLight&&P.layers.test(v.layers)&&(R.pushLight(P),P.castShadow&&R.pushShadow(P))}),R.setupLights(),k!==null&&k.updateLights(R.state.lightsArray),ge=this.localClippingEnabled,pe=ot.init(this.clippingPlanes,ge),pe===!0&&ot.setGlobalState(this.clippingPlanes,v),k!==null&&Tt.render(R.state.shadowsArray,T,v);let b=new Set;return d.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let O=P.material;if(O)if(Array.isArray(O))for(let Z=0;Z<O.length;Z++){let H=O[Z];li(H,T,v,P),b.add(H)}else li(O,T,v,P),b.add(O)}),R=A.pop(),k!==null&&k.renderEnd(),b},this.compileAsync=function(d,v,T=null){let b=this.compile(d,v,T);return new Promise(P=>{function O(){if(b.forEach(function(Z){let X=Yt.get(Z).currentProgram;(X===void 0||X.isReady())&&b.delete(Z)}),b.size===0){P(d);return}setTimeout(O,10)}Fe.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let vn=null;function Dn(d){vn&&vn(d)}function fs(){Nn.stop()}function vi(){Nn.start()}let Nn=new Ud;Nn.setAnimationLoop(Dn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(d){vn=d,bt.setAnimationLoop(d),d===null?Nn.stop():Nn.start()},bt.addEventListener("sessionstart",fs),bt.addEventListener("sessionend",vi),this.render=function(d,v){if(v!==void 0&&v.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;k!==null&&k.renderStart(d,v);let T=bt.enabled===!0&&bt.isPresenting===!0,b=B!==null&&(gt===null||T)&&B.begin(C,gt);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(v),v=bt.getCamera()),d.isScene===!0&&d.onBeforeRender(C,d,v,gt),R=K.get(d,A.length),R.init(v),R.state.textureUnits=Jt.getTextureUnits(),A.push(R),xe.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?Se.setFromArrayCamera(v):Zt.setFromProjectionMatrix(xe,ri,v.reversedDepth),ge=this.localClippingEnabled,pe=ot.init(this.clippingPlanes,ge),D=At.get(d,y.length),D.init(),y.push(D),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Z=C.xr.getDepthSensingMesh();Z!==null&&Pi(Z,v,-1/0,C.sortObjects)}Pi(d,v,0,C.sortObjects),D.finish(),k!==null&&k.updateLights(R.state.lightsArray),C.sortObjects===!0&&D.sort(kt,ue),be=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,be&&F.addToRenderList(D,d),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ot.beginShadows();let P=R.state.shadowsArray;if(Tt.render(P,d,v),pe===!0&&ot.endShadows(),(b&&B.hasRenderPass())===!1){let Z=D.opaque,H=D.transmissive;if(R.setupLights(),v.isArrayCamera){let X=v.cameras;if(H.length>0)for(let $=0,ct=X.length;$<ct;$++){let vt=X[$];$n(Z,H,d,vt)}be&&F.render(d);for(let $=0,ct=X.length;$<ct;$++){let vt=X[$];Vn(D,d,vt,vt.viewport)}}else H.length>0&&$n(Z,H,d,v),be&&F.render(d),Vn(D,d,v)}gt!==null&&tt===0&&(Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt)),b&&B.end(C),d.isScene===!0&&d.onAfterRender(C,d,v),Ht.resetDefaultState(),it=-1,ft=null,A.pop(),A.length>0?(R=A[A.length-1],Jt.setTextureUnits(R.state.textureUnits),pe===!0&&ot.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,k!==null&&k.renderEnd()};function Pi(d,v,T,b){if(d.visible===!1)return;if(d.layers.test(v.layers)){if(d.isGroup)T=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(v);else if(d.isLight)R.pushLight(d),d.castShadow&&R.pushShadow(d);else if(d.isSprite){let Z=v.isArrayCamera?Se:Zt;if(!d.frustumCulled||d.intersectsFrustum(Z)){b&&Me.setFromMatrixPosition(d.matrixWorld).applyMatrix4(xe);let H=Et.update(d),X=d.material;X.visible&&D.push(d,H,X,T,Me.z,null,v)}}else if(d.isMesh||d.isLine||d.isPoints){let Z=v.isArrayCamera?Se:Zt;if(!d.frustumCulled||d.intersectsFrustum(Z)){let H=Et.update(d),X=d.material;if(b&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),Me.copy(d.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),Me.copy(H.boundingSphere.center)),Me.applyMatrix4(d.matrixWorld).applyMatrix4(xe)),Array.isArray(X)){let $=H.groups;for(let ct=0,vt=$.length;ct<vt;ct++){let mt=$[ct],St=X[mt.materialIndex];St&&St.visible&&D.push(d,H,St,T,Me.z,mt,v)}}else X.visible&&D.push(d,H,X,T,Me.z,null,v)}}}let O=d.children;for(let Z=0,H=O.length;Z<H;Z++)Pi(O[Z],v,T,b)}function Vn(d,v,T,b){let{opaque:P,transmissive:O,transparent:Z}=d;R.setupLightsView(T),pe===!0&&ot.setGlobalState(C.clippingPlanes,T),b&&st.viewport(Mt.copy(b)),P.length>0&&We(P,v,T),O.length>0&&We(O,v,T),Z.length>0&&We(Z,v,T),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function $n(d,v,T,b){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[b.id]===void 0){let mt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[b.id]=new hn(1,1,{generateMipmaps:!0,type:mt?gn:Yn,minFilter:Wi,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let O=R.state.transmissionRenderTarget[b.id],Z=b.viewport||Mt;O.setSize(Z.z*C.transmissionResolutionScale,Z.w*C.transmissionResolutionScale);let H=C.getRenderTarget(),X=C.getActiveCubeFace(),$=C.getActiveMipmapLevel();C.setRenderTarget(O),C.getClearColor(et),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),be&&F.render(T);let ct=C.toneMapping;C.toneMapping=Ai;let vt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),R.setupLightsView(b),pe===!0&&ot.setGlobalState(C.clippingPlanes,b),We(d,T,b),Jt.updateMultisampleRenderTarget(O),Jt.updateRenderTargetMipmap(O),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let St=0,yt=v.length;St<yt;St++){let zt=v[St],{object:Ot,geometry:jt,material:Dt,group:Pe}=zt;if(Dt.side===bn&&Ot.layers.test(b.layers)){let le=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,ci(Ot,T,b,jt,Dt,Pe),Dt.side=le,Dt.needsUpdate=!0,mt=!0}}mt===!0&&(Jt.updateMultisampleRenderTarget(O),Jt.updateRenderTargetMipmap(O))}C.setRenderTarget(H,X,$),C.setClearColor(et,pt),vt!==void 0&&(b.viewport=vt),C.toneMapping=ct}function We(d,v,T){let b=v.isScene===!0?v.overrideMaterial:null;for(let P=0,O=d.length;P<O;P++){let Z=d[P],{object:H,geometry:X,group:$}=Z,ct=Z.material;ct.allowOverride===!0&&b!==null&&(ct=b),H.layers.test(T.layers)&&ci(H,v,T,X,ct,$)}}function ci(d,v,T,b,P,O){k!==null&&P.isNodeMaterial&&k.setObject(d,P),d.onBeforeRender(C,v,T,b,P,O),d.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),P.onBeforeRender(C,v,T,b,d,O),P.transparent===!0&&P.side===bn&&P.forceSinglePass===!1?(P.side=mn,P.needsUpdate=!0,C.renderBufferDirect(T,v,b,P,d,O),P.side=os,P.needsUpdate=!0,C.renderBufferDirect(T,v,b,P,d,O),P.side=bn):C.renderBufferDirect(T,v,b,P,d,O),d.onAfterRender(C,v,T,b,P,O)}function Ii(d){let v=0;for(let T of d)T.texture!==null&&v++;return v}function Oe(d,v,T){v.isScene!==!0&&(v=Nt);let b=Yt.get(d),P=R.state.lights,O=R.state.shadowsArray,Z=P.state.version,H=dt.getParameters(d,P.state,O,v,T,R.state.lightProbeGridArray),X=dt.getProgramCacheKey(H),$=b.programs;b.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,b.fog=v.fog;let ct=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;b.envMap=L.get(d.envMap||b.environment,ct),b.envMapRotation=b.environment!==null&&d.envMap===null?v.environmentRotation:d.envMapRotation,$===void 0&&(d.addEventListener("dispose",Le),$=new Map,b.programs=$,b.programVariants=new Map);let vt=$.get(X);if(vt!==void 0){if(b.currentProgram===vt&&b.lightsStateVersion===Z)return Li(d,H),vt}else H.uniforms=dt.getUniforms(d),k!==null&&d.isNodeMaterial&&k.build(d,T,H),d.onBeforeCompile(H,C),vt=dt.acquireProgram(H,X),$.set(X,vt),b.uniforms=H.uniforms;let mt=b.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(mt.clippingPlanes=ot.uniform),Li(d,H),b.needsLights=Wn(d),b.lightsStateVersion=Z,b.needsLights&&(mt.ambientLightColor.value=P.state.ambient,mt.lightProbe.value=P.state.probe,mt.sunLights.value=P.state.sun,mt.sunLightShadows.value=P.state.sunShadow,mt.directionalLights.value=P.state.directional,mt.directionalLightShadows.value=P.state.directionalShadow,mt.spotLights.value=P.state.spot,mt.spotLightShadows.value=P.state.spotShadow,mt.rectAreaLights.value=P.state.rectArea,mt.ltc_1.value=P.state.rectAreaLTC1,mt.ltc_2.value=P.state.rectAreaLTC2,mt.pointLights.value=P.state.point,mt.pointLightShadows.value=P.state.pointShadow,mt.hemisphereLights.value=P.state.hemi,mt.sunShadowMatrix.value=P.state.sunShadowMatrix,mt.sunShadowCascade.value=P.state.sunShadowCascade,mt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,mt.spotLightMatrix.value=P.state.spotLightMatrix,mt.spotLightMap.value=P.state.spotLightMap,mt.pointShadowMatrix.value=P.state.pointShadowMatrix),b.numLightProbeGrids=Ii(R.state.lightProbeGridArray),b.currentProgram=vt,b.uniformsList=null,vt}function Zn(d,v,T,b,P){let O=Yt.get(d),Z=O.currentProgram.id+","+b+","+P,H=O.programVariants.get(Z);return H===void 0?(H=Oe(d,v,T),O.programVariants.set(Z,H)):(O.currentProgram=H,O.uniformsList=null,O.outputColorSpace=b,O.toneMapping=P),H}function Yi(d){if(d.uniformsList===null){let v=d.currentProgram.getUniforms();d.uniformsList=xr.seqWithValue(v.seq,d.uniforms)}return d.uniformsList}function Li(d,v){let T=Yt.get(d);T.outputColorSpace=v.outputColorSpace,T.batching=v.batching,T.batchingColor=v.batchingColor,T.instancing=v.instancing,T.instancingColor=v.instancingColor,T.instancingMorph=v.instancingMorph,T.skinning=v.skinning,T.morphTargets=v.morphTargets,T.morphNormals=v.morphNormals,T.morphColors=v.morphColors,T.morphTargetsCount=v.morphTargetsCount,T.numClippingPlanes=v.numClippingPlanes,T.numIntersection=v.numClipIntersection,T.vertexAlphas=v.vertexAlphas,T.vertexTangents=v.vertexTangents,T.toneMapping=v.toneMapping}function ps(d,v,T,b,P){v.isScene!==!0&&(v=Nt),Jt.resetTextureUnits();let O=v.fog,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?v.environment:null,H=gt===null?C.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ie.workingColorSpace,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,$=L.get(b.envMap||Z,X),ct=b.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,vt=!!T.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),mt=!!T.morphAttributes.position,St=!!T.morphAttributes.normal,yt=!!T.morphAttributes.color,zt=Ai;b.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(zt=C.toneMapping);let Ot=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,jt=Ot!==void 0?Ot.length:0,Dt=Yt.get(b),Pe=R.state.lights;if(pe===!0&&(ge===!0||d!==ft)){let $e=d===ft&&b.id===it;ot.setState(b,d,$e)}let le=!1,ln=!1;b.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Pe.state.version||P.isBatchedMesh&&Dt.batching===!1||!P.isBatchedMesh&&Dt.batching===!0||P.isBatchedMesh&&Dt.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Dt.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Dt.instancing===!1||!P.isInstancedMesh&&Dt.instancing===!0||P.isSkinnedMesh&&Dt.skinning===!1||!P.isSkinnedMesh&&Dt.skinning===!0||P.isInstancedMesh&&Dt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Dt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Dt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Dt.instancingMorph===!1&&P.morphTexture!==null||Dt.envMap!==$||b.fog===!0&&Dt.fog!==O||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==ct||Dt.vertexTangents!==vt||Dt.morphTargets!==mt||Dt.morphNormals!==St||Dt.morphColors!==yt||Dt.morphTargetsCount!==jt||Dt.numLightProbeGrids!==Ii(R.state.lightProbeGridArray)?le=!0:(Dt.outputColorSpace!==H||Dt.toneMapping!==zt)&&(ln=!0):(le=!0,Dt.__version=b.version);let ze=Dt.currentProgram;(le===!0||ln===!0)&&(ze=ln===!0?Zn(b,v,P,H,zt):Oe(b,v,P),k&&b.isNodeMaterial&&k.onUpdateProgram(b,ze,Dt));let Un=!1,Xn=!1,ni=!1,_e=ze.getUniforms(),pn=Dt.uniforms;if(st.useProgram(ze.program)&&(Un=!0,Xn=!0,ni=!0),b.id!==it&&(it=b.id,Xn=!0),Un||ft!==d){st.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),_e.setValue(W,"projectionMatrix",d.projectionMatrix),_e.setValue(W,"viewMatrix",d.matrixWorldInverse);let cn=_e.map.cameraPosition;cn!==void 0&&cn.setValue(W,Te.setFromMatrixPosition(d.matrixWorld)),Ne.logarithmicDepthBuffer&&_e.setValue(W,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&_e.setValue(W,"isOrthographic",d.isOrthographicCamera===!0),ft!==d&&(ft=d,Xn=!0,ni=!0)}if(Dt.needsLights&&(Pe.state.sunShadowMap.length>0&&_e.setValue(W,"sunShadowMap",Pe.state.sunShadowMap,Jt),Pe.state.directionalShadowMap.length>0&&_e.setValue(W,"directionalShadowMap",Pe.state.directionalShadowMap,Jt),Pe.state.spotShadowMap.length>0&&_e.setValue(W,"spotShadowMap",Pe.state.spotShadowMap,Jt),Pe.state.pointShadowMap.length>0&&_e.setValue(W,"pointShadowMap",Pe.state.pointShadowMap,Jt)),P.isSkinnedMesh){_e.setOptional(W,P,"bindMatrix"),_e.setOptional(W,P,"bindMatrixInverse");let $e=P.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),_e.setValue(W,"boneTexture",$e.boneTexture,Jt))}P.isBatchedMesh&&(_e.setOptional(W,P,"batchingTexture"),_e.setValue(W,"batchingTexture",P._matricesTexture,Jt),_e.setOptional(W,P,"batchingIdTexture"),_e.setValue(W,"batchingIdTexture",P._indirectTexture,Jt),_e.setOptional(W,P,"batchingColorTexture"),P._colorsTexture!==null&&_e.setValue(W,"batchingColorTexture",P._colorsTexture,Jt));let qn=T.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ut.update(P,T,ze),(Xn||Dt.receiveShadow!==P.receiveShadow)&&(Dt.receiveShadow=P.receiveShadow,_e.setValue(W,"receiveShadow",P.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&v.environment!==null&&(pn.envMapIntensity.value=v.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=r_()),Xn){if(_e.setValue(W,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&$i(pn,ni),O&&b.fog===!0&&Lt.refreshFogUniforms(pn,O),Lt.refreshMaterialUniforms(pn,b,_t,xt,R.state.transmissionRenderTarget[d.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let $e=E,cn=0;for(let Tn of R.state.lightProbeGridArray)Tn.texture!==null&&($e.textures[cn]=Tn.texture,$e.min[cn]=Tn.boundingBox.min,$e.max[cn]=Tn.boundingBox.max,$e.resolution[cn]=Tn.resolution,cn++);for(let Tn in $e)$e[Tn].length=cn;pn.probesSH.value=$e.textures,pn.probesMin.value=$e.min,pn.probesMax.value=$e.max,pn.probesResolution.value=$e.resolution}xr.upload(W,Yi(Dt),pn,Jt)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(xr.upload(W,Yi(Dt),pn,Jt),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&_e.setValue(W,"center",P.center),_e.setValue(W,"modelViewMatrix",P.modelViewMatrix),_e.setValue(W,"normalMatrix",P.normalMatrix),_e.setValue(W,"modelMatrix",P.matrixWorld),b.uniformsGroups!==void 0){let $e=b.uniformsGroups;for(let cn=0,Tn=$e.length;cn<Tn;cn++){let La=$e[cn];G.update(La,ze),G.bind(La,ze)}}return ze}function $i(d,v){d.ambientLightColor.needsUpdate=v,d.lightProbe.needsUpdate=v,d.sunLights.needsUpdate=v,d.sunLightShadows.needsUpdate=v,d.directionalLights.needsUpdate=v,d.directionalLightShadows.needsUpdate=v,d.pointLights.needsUpdate=v,d.pointLightShadows.needsUpdate=v,d.spotLights.needsUpdate=v,d.spotLightShadows.needsUpdate=v,d.rectAreaLights.needsUpdate=v,d.hemisphereLights.needsUpdate=v}function Wn(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(d,v,T){let b=Yt.get(d);b.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Yt.get(d.texture).__webglTexture=v,Yt.get(d.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:T,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,v){let T=Yt.get(d);T.__webglFramebuffer=v,T.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(d,v=0,T=0){gt=d,nt=v,tt=T;let b=null,P=!1,O=!1;if(d){let H=Yt.get(d);if(H.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(W.FRAMEBUFFER,H.__webglFramebuffer),Mt.copy(d.viewport),Ct.copy(d.scissor),lt=d.scissorTest,st.viewport(Mt),st.scissor(Ct),st.setScissorTest(lt),it=-1;return}else if(H.__webglFramebuffer===void 0)Jt.setupRenderTarget(d);else if(H.__hasExternalTextures)Jt.rebindTextures(d,Yt.get(d.texture).__webglTexture,Yt.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let ct=d.depthTexture;if(H.__boundDepthTexture!==ct){if(ct!==null&&Yt.has(ct)&&(d.width!==ct.image.width||d.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(d)}}let X=d.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(O=!0);let $=Yt.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray($[v])?b=$[v][T]:b=$[v],P=!0):d.samples>0&&Jt.useMultisampledRTT(d)===!1?b=Yt.get(d).__webglMultisampledFramebuffer:Array.isArray($)?b=$[T]:b=$,Mt.copy(d.viewport),Ct.copy(d.scissor),lt=d.scissorTest}else Mt.copy(Bt).multiplyScalar(_t).floor(),Ct.copy(Gt).multiplyScalar(_t).floor(),lt=Qt;if(T!==0&&(b=Y),st.bindFramebuffer(W.FRAMEBUFFER,b)&&st.drawBuffers(d,b),st.viewport(Mt),st.scissor(Ct),st.setScissorTest(lt),P){let H=Yt.get(d.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+v,H.__webglTexture,T)}else if(O){let H=v;for(let X=0;X<d.textures.length;X++){let $=Yt.get(d.textures[X]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+X,$.__webglTexture,T,H)}}else if(d!==null&&T!==0){let H=Yt.get(d.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,H.__webglTexture,T)}it=-1};function hi(d){let v=Yt.get(d);return(v.__readFormat!==d.format||v.__readType!==d.type)&&(v.__readFormat=d.format,v.__readType=d.type,v.__formatReadable=Ne.textureFormatReadable(d.format),v.__typeReadable=Ne.textureTypeReadable(d.type)),v}this.readRenderTargetPixels=function(d,v,T,b,P,O,Z,H=0){if(!(d&&d.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=Yt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Z!==void 0&&(X=X[Z],Array.isArray(X)&&(X=X[0])),X){st.bindFramebuffer(W.FRAMEBUFFER,X);try{let $=d.textures[H],ct=$.format,vt=$.type;d.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+H);let mt=hi($);if(mt.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=d.width-b&&T>=0&&T<=d.height-P&&W.readPixels(v,T,b,P,Pt.convert(ct),Pt.convert(vt),O)}finally{let $=gt!==null?Yt.get(gt).__webglFramebuffer:null;st.bindFramebuffer(W.FRAMEBUFFER,$)}}},this.readRenderTargetPixelsAsync=async function(d,v,T,b,P,O,Z,H=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=Yt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Z!==void 0&&(X=X[Z],Array.isArray(X)&&(X=X[0])),X)if(v>=0&&v<=d.width-b&&T>=0&&T<=d.height-P){st.bindFramebuffer(W.FRAMEBUFFER,X);let $=d.textures[H],ct=$.format,vt=$.type;d.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+H);let mt=hi($);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.bufferData(W.PIXEL_PACK_BUFFER,O.byteLength,W.STREAM_READ),W.readPixels(v,T,b,P,Pt.convert(ct),Pt.convert(vt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let yt=gt!==null?Yt.get(gt).__webglFramebuffer:null;st.bindFramebuffer(W.FRAMEBUFFER,yt);let zt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await rd(W,zt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,O),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(St),W.deleteSync(zt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,v=null,T=0){let b=Math.pow(2,-T),P=Math.floor(d.image.width*b),O=Math.floor(d.image.height*b),Z=v!==null?v.x:0,H=v!==null?v.y:0;Jt.setTexture2D(d,0),W.copyTexSubImage2D(W.TEXTURE_2D,T,0,0,Z,H,P,O),st.unbindTexture()},this.copyTextureToTexture=function(d,v,T=null,b=null,P=0,O=0){let Z,H,X,$,ct,vt,mt,St,yt,zt=d.isCompressedTexture?d.mipmaps[O]:d.image;if(T!==null)Z=T.max.x-T.min.x,H=T.max.y-T.min.y,X=T.isBox3?T.max.z-T.min.z:1,$=T.min.x,ct=T.min.y,vt=T.isBox3?T.min.z:0;else{let _e=Math.pow(2,-P);Z=Math.floor(zt.width*_e),H=Math.floor(zt.height*_e),d.isDataArrayTexture?X=zt.depth:d.isData3DTexture?X=Math.floor(zt.depth*_e):X=1,$=0,ct=0,vt=0}b!==null?(mt=b.x,St=b.y,yt=b.z):(mt=0,St=0,yt=0);let Ot=Pt.convert(v.format),jt=Pt.convert(v.type),Dt;v.isData3DTexture?(Jt.setTexture3D(v,0),Dt=W.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Jt.setTexture2DArray(v,0),Dt=W.TEXTURE_2D_ARRAY):(Jt.setTexture2D(v,0),Dt=W.TEXTURE_2D),st.activeTexture(W.TEXTURE0),st.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,v.flipY),st.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),st.pixelStorei(W.UNPACK_ALIGNMENT,v.unpackAlignment);let Pe=st.getParameter(W.UNPACK_ROW_LENGTH),le=st.getParameter(W.UNPACK_IMAGE_HEIGHT),ln=st.getParameter(W.UNPACK_SKIP_PIXELS),ze=st.getParameter(W.UNPACK_SKIP_ROWS),Un=st.getParameter(W.UNPACK_SKIP_IMAGES);st.pixelStorei(W.UNPACK_ROW_LENGTH,zt.width),st.pixelStorei(W.UNPACK_IMAGE_HEIGHT,zt.height),st.pixelStorei(W.UNPACK_SKIP_PIXELS,$),st.pixelStorei(W.UNPACK_SKIP_ROWS,ct),st.pixelStorei(W.UNPACK_SKIP_IMAGES,vt);let Xn=d.isDataArrayTexture||d.isData3DTexture,ni=v.isDataArrayTexture||v.isData3DTexture;if(d.isDepthTexture){let _e=Yt.get(d),pn=Yt.get(v),qn=Yt.get(_e.__renderTarget),$e=Yt.get(pn.__renderTarget);st.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),st.bindFramebuffer(W.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let cn=0;cn<X;cn++)Xn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Yt.get(d).__webglTexture,P,vt+cn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Yt.get(v).__webglTexture,O,yt+cn)),W.blitFramebuffer($,ct,$+Z,ct+H,mt,St,mt+Z,St+H,W.DEPTH_BUFFER_BIT,W.NEAREST);st.bindFramebuffer(W.READ_FRAMEBUFFER,null),st.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(P!==0||d.isRenderTargetTexture||Yt.has(d)){let _e=Yt.get(d),pn=Yt.get(v);st.bindFramebuffer(W.READ_FRAMEBUFFER,U),st.bindFramebuffer(W.DRAW_FRAMEBUFFER,J);for(let qn=0;qn<X;qn++)Xn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_e.__webglTexture,P,vt+qn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,P),ni?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,O,yt+qn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,O),P!==0?W.blitFramebuffer($,ct,$+Z,ct+H,mt,St,mt+Z,St+H,W.COLOR_BUFFER_BIT,W.NEAREST):ni?W.copyTexSubImage3D(Dt,O,mt,St,yt+qn,$,ct,Z,H):W.copyTexSubImage2D(Dt,O,mt,St,$,ct,Z,H);st.bindFramebuffer(W.READ_FRAMEBUFFER,null),st.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ni?d.isDataTexture||d.isData3DTexture?W.texSubImage3D(Dt,O,mt,St,yt,Z,H,X,Ot,jt,zt.data):v.isCompressedArrayTexture?W.compressedTexSubImage3D(Dt,O,mt,St,yt,Z,H,X,Ot,zt.data):W.texSubImage3D(Dt,O,mt,St,yt,Z,H,X,Ot,jt,zt):d.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,mt,St,Z,H,Ot,jt,zt.data):d.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,mt,St,zt.width,zt.height,Ot,zt.data):W.texSubImage2D(W.TEXTURE_2D,O,mt,St,Z,H,Ot,jt,zt);st.pixelStorei(W.UNPACK_ROW_LENGTH,Pe),st.pixelStorei(W.UNPACK_IMAGE_HEIGHT,le),st.pixelStorei(W.UNPACK_SKIP_PIXELS,ln),st.pixelStorei(W.UNPACK_SKIP_ROWS,ze),st.pixelStorei(W.UNPACK_SKIP_IMAGES,Un),O===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&W.generateMipmap(Dt),st.unbindTexture()},this.initRenderTarget=function(d){Yt.get(d).__webglFramebuffer===void 0&&Jt.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?Jt.setTextureCube(d,0):d.isData3DTexture?Jt.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?Jt.setTexture2DArray(d,0):Jt.setTexture2D(d,0),st.unbindTexture()},this.resetState=function(){nt=0,tt=0,gt=null,st.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a_=new Es(-1,1,1,-1,0,1),Ah=class extends Ge{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}},o_=new Ah,us=class{constructor(t){this._mesh=new ie(o_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,a_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hl=class extends ti{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ra=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new $t);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hl(yr),this.copyPass.material.blending=Vi,this.timer=new la}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new $t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends ti{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class s extends ti{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new $t(t.x,t.y):new $t(256,256),this.clearColor=new Xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new hn(r,a,{type:gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new hn(r,a,{type:gn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=qd;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new $t(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(yr.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xt,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new $t(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new $t(.5,.5)},direction:{value:new $t(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Mr.BlurDirectionX=new $t(1,0);Mr.BlurDirectionY=new $t(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xl=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(Ca.uniforms),this.material=new ur({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ie.getTransfer(this._outputColorSpace)===Be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ca?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ae=(s,t,e)=>s<t?t:s>e?e:s,De=(s,t,e)=>s+(t-s)*e,nn=(s,t,e)=>{let n=ae((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ce=Math.PI*2,br=(s,t)=>{let e=(t-s)%Ce;return e>Math.PI&&(e-=Ce),e<-Math.PI&&(e+=Ce),e},ds=Math.hypot;function ei(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yl(s){let t=ei(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,m=h&255,g=n[e[e[u]+m]],x=n[e[e[u+1]+m]],_=n[e[e[u]+m+1]],S=n[e[e[u+1]+m+1]],I=i(f),E=i(p);return De(De(g,x,I),De(_,S,I),E)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,m=1,g=0;for(let x=0;x<c;x++)p+=r(o*m+x*17.3,l*m-x*9.1)*u,g+=u,u*=f,m*=h;return p/g}return{n2:r,fbm:a}}var ql=new Xt;function en(s){return ql.set(s),[ql.r,ql.g,ql.b]}var Ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?en(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,m=r/2,g=a/2,x=(I,E,D)=>[t+I*f+D*p,e+E,n-I*p+D*f],_=(I,E,D)=>[I*f+D*p,E,-I*p+D*f],S=[[[u,-m,-g],[u,-m,g],[u,m,g],[u,m,-g],[1,0,0],a,r],[[-u,-m,g],[-u,-m,-g],[-u,m,-g],[-u,m,g],[-1,0,0],a,r],[[-u,m,-g],[u,m,-g],[u,m,g],[-u,m,g],[0,1,0],i,a],[[-u,-m,g],[u,-m,g],[u,-m,-g],[-u,-m,-g],[0,-1,0],i,a],[[u,-m,g],[-u,-m,g],[-u,m,g],[u,m,g],[0,0,1],i,r],[[-u,-m,-g],[u,-m,-g],[u,m,-g],[-u,m,-g],[0,0,-1],i,r]];for(let[I,E,D,R,y,A,B]of S){let C=_(...y),z=c?1/c:0,k=[I,E,D,R].map((Y,U)=>{let J=x(...Y);return this.vert(J[0],J[1],J[2],C[0],C[1],C[2],h,[0,A*z,A*z,0][U],[0,0,B*z,B*z][U])});this.quad(k[0],k[3],k[2],k[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?en(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let m=0;m<=o;m++){let g=m/o*Ce,x=Math.cos(g),_=Math.sin(g);this.vert(t+x*i,e,n+_*i,x*u,p*u,_*u,h,m/o,0),this.vert(t+x*r,e+a,n+_*r,x*u,p*u,_*u,h,m/o,1)}for(let m=0;m<o;m++){let g=f+m*2;this.quad(g,g+2,g+3,g+1)}if(c&&r>.001){let m=this.vert(t,e+a,n,0,1,0,h);for(let g=0;g<o;g++){let x=g/o*Ce,_=(g+1)/o*Ce,S=this.vert(t+Math.cos(x)*r,e+a,n+Math.sin(x)*r,0,1,0,h),I=this.vert(t+Math.cos(_)*r,e+a,n+Math.sin(_)*r,0,1,0,h);this.tri(m,I,S)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?en(o):o,p=ei(l*977+13),u=Math.max(3,c-2),m=this.vc,g=[];for(let x=0;x<=u;x++)for(let _=0;_<c;_++){let S=x/u*Math.PI,I=_/c*Ce,E=1+(p()-.5)*h*(x===0||x===u?0:1);g.push([t+Math.sin(S)*Math.cos(I)*i*E,e+Math.cos(S)*r*E,n+Math.sin(S)*Math.sin(I)*a*E])}for(let x=0;x<u;x++)for(let _=0;_<c;_++){let S=x*c+_,I=x*c+(_+1)%c,E=(x+1)*c+(_+1)%c,D=(x+1)*c+_,R=[g[S],g[I],g[E],g[D]],y=[R[1][0]-R[0][0],R[1][1]-R[0][1],R[1][2]-R[0][2]],A=[R[3][0]-R[0][0],R[3][1]-R[0][1],R[3][2]-R[0][2]],B=y[1]*A[2]-y[2]*A[1],C=y[2]*A[0]-y[0]*A[2],z=y[0]*A[1]-y[1]*A[0],k=Math.hypot(B,C,z)||1;B/=k,C/=k,z/=k;let Y=(g[S][0]-t)*B+(g[S][1]-e)*C+(g[S][2]-n)*z;Y<0&&(B=-B,C=-C,z=-z);let U=R.map(J=>this.vert(J[0],J[1],J[2],B,C,z,f));Y<0?this.quad(U[3],U[2],U[1],U[0]):this.quad(U[0],U[1],U[2],U[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?en(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,m=r/2+c,g=i>=r,x=(B,C,z)=>[t+B*f+z*p,e+C,n-B*p+z*f],_=g?[-u,a,0]:[0,a,-m],S=g?[u,a,0]:[0,a,m],I=[-u,0,-m],E=[u,0,-m],D=[u,0,m],R=[-u,0,m],y=[t,e+a/3,n],A=(B,C,z)=>{let k=x(...B),Y=x(...C),U=x(...z),J=(Y[1]-k[1])*(U[2]-k[2])-(Y[2]-k[2])*(U[1]-k[1]),nt=(Y[2]-k[2])*(U[0]-k[0])-(Y[0]-k[0])*(U[2]-k[2]),tt=(Y[0]-k[0])*(U[1]-k[1])-(Y[1]-k[1])*(U[0]-k[0]);if(J*(k[0]-y[0])+nt*(k[1]-y[1])+tt*(k[2]-y[2])<0){let it=Y;Y=U,U=it,J=-J,nt=-nt,tt=-tt}let gt=Math.hypot(J,nt,tt)||1;J/=gt,nt/=gt,tt/=gt,this.tri(this.vert(k[0],k[1],k[2],J,nt,tt,h),this.vert(Y[0],Y[1],Y[2],J,nt,tt,h),this.vert(U[0],U[1],U[2],J,nt,tt,h))};g?(A(I,E,S),A(I,S,_),A(R,_,S),A(R,S,D),A(I,_,R),A(E,D,S)):(A(I,_,S),A(I,S,R),A(E,S,_),A(E,D,S),A(I,E,_),A(R,S,D))}build(t={}){let e=new Ge;return e.setAttribute("position",new ye(this.p,3)),e.setAttribute("normal",new ye(this.n,3)),e.setAttribute("color",new ye(this.c,3)),e.setAttribute("uv",new ye(this.uv,2)),e.setIndex(this.vc>65535?new bs(this.i,1):new Ms(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Hn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Ss(i);return a.colorSpace=n.linear?_i:On,n.repeat!==!1&&(a.wrapS=a.wrapT=es),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var $l=0,l_=1500,Sr=()=>new Promise(s=>setTimeout(s,0));async function Yd(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=Yl(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new wn,mats:{},items:{},loops:{}};function r(d,v){let T=ds(d,v)/l_,b=Math.atan2(v,d),P=1+.16*n.n2(Math.cos(b)*1.7+3,Math.sin(b)*1.7)+.07*n.n2(Math.cos(b)*5,Math.sin(b)*5+9),O=T*P,Z=nn(1.02,.72,O),H=Math.pow(nn(.62,.04,O),1.25),X=n.fbm(d*.0016+10,v*.0016+4,4)*.5+.5,$=n.fbm(d*.008,v*.008,3)*.5+.5,ct=1-Math.abs(n.fbm(d*.0021+3,v*.0021,4)),vt=Z*(13+X*40+$*9)+H*(110+230*ct*ct);return vt-=(1-Z)*46,vt}i.baseH=r;let a=(d,v,T,b)=>{let P=Math.max(6,r(d,v)*.7+4);return i.plateaus.push({x:d,z:v,r:T,fade:b,y:P}),P},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,330,190);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(d,v)=>{let T=r(d,v);for(let b of i.plateaus){let P=ds(d-b.x,v-b.z);P<b.r+b.fade&&(T=De(T,b.y,1-nn(b.r,b.r+b.fade,P)))}return T};function h(d,v,T={}){let b=!!T.closed,P=new Qr(v.map(St=>new V(St[0],0,St[1])),b,"centripetal"),O=P.getLength(),Z=Math.max(12,Math.round(O/4)),H=P.getSpacedPoints(Z);b&&H.pop();let X=H.length,$=new Float32Array(X),ct=T.flat!=null?X:Math.max(2,Math.round((T.smoothLen||90)/4));for(let St=0;St<X;St++){if(T.flat!=null){$[St]=T.flat;continue}let yt=0,zt=0;for(let Ot=-ct;Ot<=ct;Ot++){let jt=St+Ot;b?jt=(jt%X+X)%X:jt=ae(jt,0,X-1),yt+=c(H[jt].x,H[jt].z),zt++}$[St]=Math.max(T.minY!=null?T.minY:3,yt/zt)}let vt=(T.grade||.16)*4;for(let St=0;St<3;St++){for(let yt=1;yt<X;yt++)$[yt]=ae($[yt],$[yt-1]-vt,$[yt-1]+vt);for(let yt=X-2;yt>=0;yt--)$[yt]=ae($[yt],$[yt+1]-vt,$[yt+1]+vt);b&&($[0]=($[0]+$[X-1])/2,$[X-1]=$[0])}if(T.flat==null){let yt=Float32Array.from($),zt=!b;for(let Ot=0;Ot<8;Ot++){let jt=Float32Array.from($);for(let Dt=0;Dt<X;Dt++){if(zt&&(Dt<2||Dt>X-3))continue;let Pe=0;for(let le=-5;le<=5;le++){let ln=Dt+le;ln=b?(ln%X+X)%X:ae(ln,0,X-1),Pe+=jt[ln]}$[Dt]=Pe/11}}}if(T.pin){let St=Math.min(40,X>>1);for(let yt=0;yt<St;yt++){let zt=1-yt/St,Ot=zt*zt;T.pin[0]!=null&&($[yt]=De($[yt],T.pin[0],Ot)),T.pin[1]!=null&&($[X-1-yt]=De($[X-1-yt],T.pin[1],Ot))}}let mt={id:d,name:T.name||d,closed:b,width:T.width||12,shoulder:T.shoulder||26,surface:T.surface||"asphalt",pts:H,ys:$,m:X,len:O,kerbs:!!T.kerbs,lines:T.lines!==!1,idx:i.roads.length,s:new Float32Array(X)};for(let St=1;St<X;St++)mt.s[St]=mt.s[St-1]+Math.hypot(H[St].x-H[St-1].x,H[St].z-H[St-1].z);return i.roads.push(mt),mt}function f(d){for(let v=1700;v>300;v-=5)if(r(Math.cos(d)*v,Math.sin(d)*v)>=18)return v;return 900}let p=84,u=Array.from({length:p},(d,v)=>f(v/p*Ce)-55);for(let d=0;d<4;d++)u=u.map((v,T)=>(u[(T+p-1)%p]+v*2+u[(T+1)%p])/4);let m=h("hwy",u.map((d,v)=>{let T=v/p*Ce,b=28*n.n2(v*.33,7.7);return[Math.cos(T)*(d+b),Math.sin(T)*(d+b)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),g=[];for(let d=0;d<=46;d++){let v=d/46,T=230+(u[0]-200)*Math.pow(Math.abs(2*v-1),1.15),b=(214+161*v+13*Math.sin(v*Math.PI*9)*(.4+.6*Math.sin(v*Math.PI)))*Math.PI/180;g.push([Math.cos(b)*T,Math.sin(b)*T])}let x=(d,v)=>{let T=1e9,b=0;for(let P=0;P<m.m;P++){let O=(m.pts[P].x-d)**2+(m.pts[P].z-v)**2;O<T&&(T=O,b=P)}return b};{let d=x(g[0][0],g[0][1]),v=x(g[g.length-1][0],g[g.length-1][1]);g.unshift([m.pts[d].x,m.pts[d].z]),g.push([m.pts[v].x,m.pts[v].z])}let _=h("pass",g,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[m.ys[x(g[0][0],g[0][1])],m.ys[x(g[g.length-1][0],g[g.length-1][1])]]}),S=(d,v,T,b)=>b.map(([P,O])=>[d+P*Math.cos(T)-O*Math.sin(T),v+P*Math.sin(T)+O*Math.cos(T)]),I=[];for(let d=0;d<40;d++){let v=d/40*Ce,T=1+.3*Math.sin(2*v+.6)+.17*Math.sin(3*v+2.1)+.09*Math.sin(5*v+.3)+.05*Math.sin(7*v);I.push([Math.cos(v)*250*T*1.55,Math.sin(v)*250*T*.95])}let E=h("auto",S(o.x,o.z,o.rot,I),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,R=210,y=55,A=[[-D+y,-R],[D-y,-R],[D,-R+y],[D,R-y],[D-y,R],[-D+y,R],[-D,R-y],[-D,-R+y]],B=h("town",S(l.x,l.z,l.rot,A),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),C=[h("townH",S(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",S(l.x,l.z,l.rot,[[-60,-R],[-60,0],[-60,R]]),{width:12,flat:l.y,shoulder:20}),h("townV2",S(l.x,l.z,l.rot,[[170,-R],[170,0],[170,R]]),{width:11,flat:l.y,shoulder:20})],z={x:-560,z:-150},k=[];for(let d=0;d<28;d++){let v=d/28*Ce,T=1+.32*Math.sin(2*v+1)+.2*Math.sin(3*v+.4)+.12*Math.sin(6*v);k.push([z.x+Math.cos(v)*185*T*1.2,z.z+Math.sin(v)*185*T])}let Y=h("rally",k,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),U=(d,v,T)=>{let b=1e18,P=0,O=0;for(let Z=0;Z<d.m;Z+=3)for(let H=0;H<v.m;H+=3){if(T&&Math.hypot(v.pts[H].x-T[0],v.pts[H].z-T[1])<500)continue;let X=(d.pts[Z].x-v.pts[H].x)**2+(d.pts[Z].z-v.pts[H].z)**2;X<b&&(b=X,P=Z,O=H)}return[P,O]};function J(d,v,T,b={}){let[P,O]=U(v,T,b.avoid),Z=v.pts[P],H=T.pts[O],X=H.x-Z.x,$=H.z-Z.z,ct=Math.hypot(X,$)||1,vt=-$/ct,mt=X/ct,St=[[Z.x,Z.z],[Z.x+X*.33+vt*ct*.06,Z.z+$*.33+mt*ct*.06],[Z.x+X*.66-vt*ct*.05,Z.z+$*.66-mt*ct*.05],[H.x,H.z]];return h(d,St,{width:11,name:b.name||d,smoothLen:60,pin:[v.ys[P],T.ys[O]],shoulder:22})}J("spurAuto",E,m,{name:"Via dell'Autodromo"}),J("spurTown",B,m,{name:"Via del Centro"}),J("spurRally",Y,m,{name:"Via del Bosco"}),J("spurTown2",B,m,{name:"Via del Porto",avoid:[m.pts[U(B,m)[1]].x,m.pts[U(B,m)[1]].z]}),i.loops={hwy:m,pass:_,auto:E,town:B,rally:Y};let nt=i.roads.reduce((d,v)=>d+v.m,0),tt=new Float32Array(nt),gt=new Float32Array(nt),it=new Float32Array(nt),ft=new Float32Array(nt),Mt=new Float32Array(nt),Ct=new Uint8Array(nt),lt=new Int32Array(nt),et=new Float32Array(nt);{let d=0;for(let v of i.roads){v.base=d;for(let T=0;T<v.m;T++,d++)tt[d]=v.pts[T].x,gt[d]=v.pts[T].z,it[d]=v.ys[T],ft[d]=v.width/2,Mt[d]=v.shoulder,Ct[d]=v.idx,et[d]=v.s[T],lt[d]=T<v.m-1?d+1:v.closed?v.base:-1}}let pt=48,wt=new Map,xt=(d,v)=>d*4096+v;for(let d=0;d<nt;d++){let v=Math.floor(tt[d]/pt),T=Math.floor(gt[d]/pt);for(let b=-1;b<=1;b++)for(let P=-1;P<=1;P++){let O=xt(v+b,T+P),Z=wt.get(O);Z||wt.set(O,Z=[]),Z.push(d)}}let _t={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function kt(d,v){let T=wt.get(xt(Math.floor(d/pt),Math.floor(v/pt)));if(!T)return _t.d=1e9,_t.road=-1,_t;let b=1e18,P=-1,O=0;for(let X=0;X<T.length;X++){let $=T[X],ct=lt[$],vt=tt[$],mt=gt[$],St=0,yt=vt,zt=mt;if(ct>=0){let jt=tt[ct]-vt,Dt=gt[ct]-mt,Pe=jt*jt+Dt*Dt||1;St=ae(((d-vt)*jt+(v-mt)*Dt)/Pe,0,1),yt=vt+jt*St,zt=mt+Dt*St}let Ot=(yt-d)**2+(zt-v)**2;Ot<b&&(b=Ot,P=$,O=St)}let Z=lt[P],H=Z>=0?De(it[P],it[Z],O):it[P];if(_t.d=Math.sqrt(b),_t.y=H,_t.hw=ft[P],_t.sh=Mt[P],_t.road=Ct[P],_t.s=et[P]+(Z>=0?(et[Z]>et[P]?et[Z]-et[P]:4)*O:0),Z>=0){let X=tt[Z]-tt[P],$=gt[Z]-gt[P],ct=Math.hypot(X,$)||1;_t.tx=X/ct,_t.tz=$/ct}else _t.tx=0,_t.tz=1;return _t}i.near=kt;function ue(d,v){let T=0;for(let b of i.ramps){let P=d-b.x,O=v-b.z,Z=P*b.fx+O*b.fz,H=-P*b.fz+O*b.fx;Z<0||Z>b.len||Math.abs(H)>b.w||(T=Math.max(T,b.h*Math.pow(Z/b.len,1.25)*nn(b.w,b.w*.78,Math.abs(H))))}return T}i.ramps.length=0,i.rampH=ue;function Bt(d,v){let T=r(d,v);for(let P of i.plateaus){let O=ds(d-P.x,v-P.z);O<P.r+P.fade&&(T=De(T,P.y,1-nn(P.r,P.r+P.fade,O)))}let b=kt(d,v);return b.road>=0&&b.d<b.hw+b.sh&&(T=De(T,b.y,1-nn(b.hw+.6,b.hw+b.sh,b.d))),i.ramps.length&&!i.skipRamps&&(T+=ue(d,v)),T}i.H=Bt,i.roadAt=kt;function Gt(d,v,T=2.6,b=16,P=5.5){let O=Math.floor(v*d.m)%d.m,Z=d.pts[O],H=d.pts[(O+2)%d.m],X=H.x-Z.x,$=H.z-Z.z,ct=Math.hypot(X,$),vt={x:Z.x,z:Z.z,fx:X/ct,fz:$/ct,len:b,h:T,w:P,y:d.ys[O],road:d.id,i:O};return i.ramps.push(vt),vt}Gt(m,.08),Gt(m,.52,3,18),Gt(E,.02,2.4,14),Gt(_,.5,2.4,14),i.items.jumps=i.ramps.map((d,v)=>({id:"j"+v,x:d.x,z:d.z,fx:d.fx,fz:d.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][v]})),t(.08,"Shaping the island"),await Sr(),i.skipRamps=!0;let Qt=e==="low"?300:e==="med"?360:420,Zt=3300,Se=Zt/Qt,pe=new kn(Zt,Zt,Qt,Qt);pe.rotateX(-Math.PI/2);let ge=pe.attributes.position,xe=new Float32Array(ge.count*3),Te=new Float32Array(ge.count),Me=Yl(99),Nt={sand:en("#dccb97"),wet:en("#b8a374"),g1:en("#6a9a3a"),g2:en("#527f30"),g3:en("#7aa044"),dry:en("#a3a352"),rock:en("#837c72"),rock2:en("#6a645c"),snow:en("#eef3f6"),grav:en("#8b8374"),shallow:en("#2fa7a8"),deep:en("#0a3d5e"),dirt:en("#7d6446"),plaza:en("#a39b8e")},be=(d,v,T,b)=>(b[0]=De(d[0],v[0],T),b[1]=De(d[1],v[1],T),b[2]=De(d[2],v[2],T),b),de=[0,0,0],W=[0,0,0];for(let d=0;d<ge.count;d++){let v=ge.getX(d),T=ge.getZ(d),b=Bt(v,T),P=_t.road>=0?_t:null,O=0;P&&P.d<P.hw+9&&(O=1-nn(P.hw+1,P.hw+9,P.d)),Te[d]=b,ge.setY(d,b-.5*O*(b>$l+1?1:0))}pe.computeVertexNormals();let fn=pe.attributes.normal;for(let d=0;d<ge.count;d++){let v=ge.getX(d),T=ge.getZ(d),b=Te[d],P=1-fn.getY(d),O=Me.fbm(v*.012,T*.012,3)*.5+.5,Z=Me.n2(v*.05,T*.05)*.5+.5,H;b<$l-14?H=Nt.deep:b<$l?H=be(Nt.shallow,Nt.deep,nn(0,-14,b)*1,de):b<4.5?H=be(Nt.wet,Nt.sand,nn(0,2.2,b),de):(H=be(Nt.g1,Nt.g2,O,de),be(H,Nt.g3,Z*.5,de),H=de,b>30&&be(de,Nt.dry,nn(30,120,b)*.8,de),be(de,Nt.sand,(1-nn(4.5,11,b))*.7,de),(P>.12||b>150)&&be(de,O>.5?Nt.rock:Nt.rock2,Math.max(nn(.1,.32,P),nn(140,220,b)),de),b>250&&be(de,Nt.snow,nn(250,290,b)*(1-nn(.2,.5,P)*.6),de));let X=i.near(v,T);if(X.road>=0){let vt=1-nn(X.hw+.5,X.hw+5,X.d);vt>0&&(be(H,X.road===i.loops.rally.idx?Nt.dirt:Nt.grav,vt*.85,W),H=W)}let $=i.plateaus[1];if($&&ds(v-$.x,T-$.z)<300){let vt=1-nn(230,320,ds(v-$.x,T-$.z));be(H,Nt.plaza,vt*.5,W),H=W}let ct=.93+Z*.14;xe[d*3]=H[0]*ct,xe[d*3+1]=H[1]*ct,xe[d*3+2]=H[2]*ct}pe.setAttribute("color",new Xe(xe,3));let Fe=pe.attributes.uv;for(let d=0;d<Fe.count;d++)Fe.setXY(d,ge.getX(d)/14,ge.getZ(d)/14);let Ne=Hn(256,256,(d,v,T)=>{d.fillStyle="#fff",d.fillRect(0,0,v,T);let b=ei(5);for(let P=0;P<4200;P++){let O=200+b()*55|0,Z=b()*v,H=b()*T;d.fillStyle=`rgba(${O-40},${O-20},${O-60},.35)`,d.fillRect(Z,H,1+b()*2,2+b()*4)}for(let P=0;P<1500;P++)d.fillStyle=`rgba(255,255,255,${b()*.4})`,d.fillRect(b()*v,b()*T,1+b()*3,1+b()*3)}),st=new Ve({vertexColors:!0,map:Ne,roughness:.96,metalness:0}),oe=new ie(pe,st);oe.receiveShadow=!0,oe.name="terrain",i.group.add(oe),i.mats.terrain=st,i.skipRamps=!1,t(.3,"Paving the roads"),await Sr();let Yt=Hn(256,512,(d,v,T)=>{d.fillStyle="#3b3b40",d.fillRect(0,0,v,T);let b=ei(11);for(let P=0;P<9e3;P++){let O=40+b()*40|0;d.fillStyle=`rgb(${O},${O},${O+3})`,d.fillRect(b()*v,b()*T,1+b()*2,1+b()*2)}d.fillStyle="rgba(0,0,0,.18)",d.fillRect(v*.28,0,v*.12,T),d.fillRect(v*.6,0,v*.12,T),d.fillStyle="#e8e8e2",d.fillRect(v*.03,0,v*.022,T),d.fillRect(v*.948,0,v*.022,T),d.fillStyle="#e8e8e2";for(let P=0;P<2;P++)d.fillRect(v*.494,P*T/2,v*.014,T*.24)}),Jt=Hn(256,512,(d,v,T)=>{d.fillStyle="#3b3b40",d.fillRect(0,0,v,T);let b=ei(12);for(let P=0;P<9e3;P++){let O=40+b()*40|0;d.fillStyle=`rgb(${O},${O},${O+3})`,d.fillRect(b()*v,b()*T,1+b()*2,1+b()*2)}d.fillStyle="rgba(0,0,0,.16)",d.fillRect(v*.28,0,v*.12,T),d.fillRect(v*.6,0,v*.12,T)}),L=Hn(256,512,(d,v,T)=>{d.fillStyle="#7a5f42",d.fillRect(0,0,v,T);let b=ei(13);for(let P=0;P<9e3;P++){let O=90+b()*60|0;d.fillStyle=`rgba(${O+20},${O},${O-30},.55)`,d.fillRect(b()*v,b()*T,1+b()*3,1+b()*3)}d.fillStyle="rgba(40,25,10,.35)",d.fillRect(v*.26,0,v*.13,T),d.fillRect(v*.61,0,v*.13,T),d.fillStyle="rgba(110,130,60,.25)",d.fillRect(v*.46,0,v*.08,T)}),w=Hn(16,64,(d,v,T)=>{d.fillStyle="#d8232a",d.fillRect(0,0,v,T/2),d.fillStyle="#f4f4f0",d.fillRect(0,T/2,v,T/2)});for(let d of[Yt,Jt,L])d.anisotropy=8;let Q={asphalt:new Ve({map:Yt,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new Ve({map:Jt,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new Ve({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Ve({map:w,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=Q;function Et(d,v,T,b,P,O){let Z=d.m,H=d.closed?Z+1:Z,X=new Float32Array(H*6),$=new Float32Array(H*4),ct=[];for(let yt=0;yt<H;yt++){let zt=yt%Z,Ot=d.pts[zt],jt=d.pts[(zt+1)%Z],Dt=d.pts[(zt-1+Z)%Z],Pe=jt.x-Dt.x,le=jt.z-Dt.z;!d.closed&&zt===0&&(Pe=jt.x-Ot.x,le=jt.z-Ot.z),!d.closed&&zt===Z-1&&(Pe=Ot.x-Dt.x,le=Ot.z-Dt.z);let ln=Math.hypot(Pe,le)||1;Pe/=ln,le/=ln;let ze=-le,Un=Pe,Xn=d.ys[zt]+b;X.set([Ot.x+ze*v,Xn,Ot.z+Un*v,Ot.x+ze*T,Xn,Ot.z+Un*T],yt*6);let ni=yt<Z?d.s[yt]:d.s[Z-1]+Math.hypot(d.pts[0].x-d.pts[Z-1].x,d.pts[0].z-d.pts[Z-1].z);if($.set([0,ni/O,1,ni/O],yt*4),yt<H-1){let _e=yt*2;ct.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}}let vt=new Ge;vt.setAttribute("position",new Xe(X,3)),vt.setAttribute("uv",new Xe($,2)),vt.setIndex(ct),vt.computeVertexNormals();let mt=vt.attributes.normal;for(let yt=0;yt<mt.count;yt++)mt.getY(yt)<0&&mt.setXYZ(yt,-mt.getX(yt),-mt.getY(yt),-mt.getZ(yt));let St=new ie(vt,P);return St.receiveShadow=!0,St}i.roadMeshes=[];for(let d of i.roads){let v=d.width/2,T=d.surface==="dirt"?Q.dirt:d.lines?Q.asphalt:Q.plain,b=Et(d,-v,v,.06+d.idx*.004,T,12);i.group.add(b),i.roadMeshes.push(b),d.kerbs&&(i.group.add(Et(d,-v-1.5,-v,.07,Q.kerb,3)),i.group.add(Et(d,v,v+1.5,.07,Q.kerb,3)))}{let d=new Ye;for(let v of i.ramps){let T=Math.atan2(v.fx,v.fz),b=v.fx,P=v.fz,O=-v.fz,Z=v.fx,H=v.w*.78,X=v.y+.06,$=8,ct=(St,yt,zt)=>[v.x+b*St+O*yt,X+zt,v.z+P*St+Z*yt],vt=St=>v.h*Math.pow(St/v.len,1.25),mt=(St,yt,zt,Ot,jt)=>{let Dt=[yt[0]-St[0],yt[1]-St[1],yt[2]-St[2]],Pe=[Ot[0]-St[0],Ot[1]-St[1],Ot[2]-St[2]],le=[Dt[1]*Pe[2]-Dt[2]*Pe[1],Dt[2]*Pe[0]-Dt[0]*Pe[2],Dt[0]*Pe[1]-Dt[1]*Pe[0]],ln=Math.hypot(...le)||1;le=le.map(Un=>Un/ln);let ze=[St,yt,zt,Ot].map(Un=>d.vert(Un[0],Un[1],Un[2],le[0],le[1],le[2],jt));d.quad(ze[0],ze[1],ze[2],ze[3])};for(let St=0;St<$;St++){let yt=v.len*St/$,zt=v.len*(St+1)/$,Ot=St%2?en("#1c1c20"):en("#ffc21a");mt(ct(yt,-H,vt(yt)),ct(yt,H,vt(yt)),ct(zt,H,vt(zt)),ct(zt,-H,vt(zt)),Ot),mt(ct(yt,H,0),ct(zt,H,0),ct(zt,H,vt(zt)),ct(yt,H,vt(yt)),en("#2a2a30")),mt(ct(zt,-H,0),ct(yt,-H,0),ct(yt,-H,vt(yt)),ct(zt,-H,vt(zt)),en("#2a2a30"))}mt(ct(v.len,H,0),ct(v.len,-H,0),ct(v.len,-H,v.h),ct(v.len,H,v.h),en("#c9252b"))}if(d.vc){let v=new ie(d.build(),new Ve({vertexColors:!0,roughness:.6}));v.castShadow=!0,v.receiveShadow=!0,i.group.add(v)}}{let d=new Ye;d.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),d.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let v=new Ye;v.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),v.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),v.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let T=[],b=[];for(let Z of i.roads){if(Z.surface==="dirt")continue;let H=Z.width/2+1.2;for(let X=0;X<Z.m;X+=6){let $=Z.pts[X],ct=Z.pts[(X+1)%Z.m],vt=ct.x-$.x,mt=ct.z-$.z,St=Math.hypot(vt,mt)||1,yt=-mt/St,zt=vt/St;for(let Ot of[-1,1])T.push([$.x+yt*H*Ot,Z.ys[X],$.z+zt*H*Ot,Math.atan2(-zt*Ot,yt*Ot)]);X%24===0&&(Z.id.startsWith("town")||Z.id==="auto"||Z.id==="hwy"&&X%48===0)&&b.push([$.x+yt*(H+.8),Z.ys[X],$.z+zt*(H+.8),Math.atan2(zt,-yt)])}}let P=(Z,H,X,$)=>{let ct=new mi(Z.build(),X,H.length),vt=new qe;return H.forEach((mt,St)=>{vt.position.set(mt[0],mt[1],mt[2]),vt.rotation.set(0,mt[3],0),vt.updateMatrix(),ct.setMatrixAt(St,vt.matrix)}),ct.castShadow=$,ct.frustumCulled=!1,i.group.add(ct),ct},O=new Ve({vertexColors:!0,roughness:.7,metalness:.2});P(d,T,O,!1),i.lampMesh=P(v,b,O,!1),i.lamps=b}t(.45,"Planting trees"),await Sr();let dt=24,Lt=(d,v)=>Math.floor(d/dt)*8192+Math.floor(v/dt);function At(d,v,T,b){let P=Lt(d,v),O=i.colliders.get(P);O||i.colliders.set(P,O=[]),O.push([d,v,T,b?1:0])}i.collide=function(d,v,T,b){b.n=0;for(let P=-1;P<=1;P++)for(let O=-1;O<=1;O++){let Z=i.colliders.get(Lt(d+P*dt,v+O*dt));if(Z)for(let H of Z){let X=d-H[0],$=v-H[1],ct=Math.hypot(X,$),vt=H[2]+T;if(ct<vt&&ct>.001)return b.n++,b.x=X/ct,b.z=$/ct,b.pen=vt-ct,b.tree=H[3],!0}}return!1};let K=ei(777),ot=new Ye,Tt=new Ye,F=new Ye,ut=new Ye,ht=new Ye,Ft=new Ye;ot.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let d=0;d<4;d++)ot.cyl(0,1.6+d*1.9,0,2.5-d*.5,.15,3.6,7,d%2?"#2e5a34":"#386840");Tt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Tt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Tt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Tt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),F.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let d=0;d<7;d++){let v=d/7*Ce;for(let T=0;T<3;T++){let b=.8+T*.9,P=7.4-T*.45;F.box(Math.cos(v)*b,P,Math.sin(v)*b,1.8,.07,.5,-v,"#3f8a3f")}}Ft.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),Ft.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),ut.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),ut.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),ht.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),ht.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Pt=new Ve({vertexColors:!0,roughness:.92,metalness:0}),Ht={value:0};i.treeTime=Ht,Pt.onBeforeCompile=d=>{d.uniforms.uTime=Ht,d.vertexShader=`uniform float uTime;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Pt;let G={pine:[ot,1],broad:[Tt,.9],palm:[F,1],cyp:[Ft,1],bush:[ut,1],rock:[ht,1]},se=400,bt=new Map,Kt=e==="low"?.45:e==="med"?.75:1;function ne(d,v,T,b,P,O){let Z=Math.floor((v+1650)/se),H=Math.floor((T+1650)/se),X=Z*100+H,$=bt.get(X);$||bt.set(X,$={}),($[d]=$[d]||[]).push([v,T,b,P,O])}let Ut=(d,v,T)=>{let b=kt(d,v);return b.road>=0&&b.d<b.hw+T},Le=Math.round(14e3*Kt),on=0;for(let d=0;d<Le;d++){let v=(K()*2-1)*1550,T=(K()*2-1)*1550,b=Bt(v,T);if(b<1.6||Ut(v,T,8))continue;let P=!0;for(let vt of i.plateaus)if(ds(v-vt.x,T-vt.z)<vt.r*.8&&K()<.96){P=!1;break}if(!P)continue;let O=Bt(v+3,T);if(Math.abs(O-b)/3>.7){K()<.5&&b>20&&ne("rock",v,T,.8+K()*1.6,K()*Ce,.8+K()*.4);continue}let H=n.fbm(v*.004+40,T*.004,3)*.5+.5,X=K(),$=null;if(b<11)X<.08*(1.2-b/11)?$="palm":X<.2&&($="bush");else if(b<120){let vt=nn(.42,.62,H);X<.62*vt+.03?$=H>.55&&X<.18?"cyp":K()<.45?"pine":"broad":X<.62*vt+.12?$="bush":X>.995&&($="rock")}else b<230&&(X<.22*nn(230,120,b)+.02?$="pine":X>.97&&($="rock"));if(!$)continue;let ct=$==="bush"?.7+K()*.9:$==="rock"?.7+K()*1.8:.85+K()*.65;ne($,v,T,ct,K()*Ce,.82+K()*.3),on++,$==="pine"||$==="broad"||$==="palm"||$==="cyp"?At(v,T,.55*ct,!0):$==="rock"&&At(v,T,1.2*ct,!1)}function Sn(){let d=new qe,v=new Xt,T={};for(let[b,P]of bt)for(let O in P){let Z=P[O],[H]=G[O],X=new mi(T[O]||(T[O]=H.build()),Pt,Z.length);Z.forEach(($,ct)=>{let[vt,mt,St,yt,zt]=$;d.position.set(vt,Bt(vt,mt)-.15,mt),d.rotation.set(0,yt,0),d.scale.set(St,St*(.9+(zt-.8)*.5),St),d.updateMatrix(),X.setMatrixAt(ct,d.matrix),v.setRGB(zt,zt*(.95+yt%1*.1),zt*.95),X.setColorAt(ct,v)}),X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),X.computeBoundingSphere(),X.castShadow=O!=="bush",X.receiveShadow=!1,i.group.add(X)}}i.treeCount=on,t(.62,"Building the town"),await Sr();let li=Hn(128,128,(d,v,T)=>{d.fillStyle="#fff",d.fillRect(0,0,v,T);for(let b=0;b<2;b++)for(let P=0;P<2;P++)d.fillStyle="#34445a",d.fillRect(14+b*56,22+P*56,34,34),d.fillStyle="#4a6080",d.fillRect(16+b*56,24+P*56,30,14),d.fillStyle="#e8e4da",d.fillRect(12+b*56,56+P*56-1,38,4)}),vn=Hn(128,128,(d,v,T)=>{d.fillStyle="#000",d.fillRect(0,0,v,T);let b=ei(3);for(let P=0;P<2;P++)for(let O=0;O<2;O++)b()<.55&&(d.fillStyle="#ffd68a",d.fillRect(16+P*56,24+O*56,30,30))}),Dn=new Ve({vertexColors:!0,map:li,emissiveMap:vn,emissive:new Xt("#ffcf88"),emissiveIntensity:0,roughness:.85}),fs=new Ve({vertexColors:!0,roughness:.8});i.mats.windows=Dn;let vi=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],Nn=["#b4533a","#a64a34","#c0603f","#8c4030"],Pi=new Ye,Vn=new Ye,$n=[];function We(d,v,T,b,P,O){{let vt=Math.cos(O),mt=Math.sin(O),St=4;for(let yt=-1;yt<=1;yt+=.5)for(let zt=-1;zt<=1;zt+=.5){let Ot=yt*(T/2+St),jt=zt*(b/2+St),Dt=i.near(d+Ot*vt+jt*mt,v-Ot*mt+jt*vt);if(Dt.road>=0&&Dt.d<Dt.hw+2.5)return!1}}let Z=Bt(d,v),H=P*3.3+.6,X=vi[K()*vi.length|0],$=Nn[K()*Nn.length|0];Pi.box(d,Z+H/2-.3,v,T,H,b,O,X,6.6),Vn.roof(d,Z+H-.35,v,T,b,2+K()*1.4,O,$,.45),$n.push([d,v,T,b,O]);let ct=Math.max(1,Math.round(Math.max(T,b)/8));for(let vt=0;vt<ct;vt++){let mt=(vt+.5)/ct-.5,St=Math.cos(O)*(T>=b?mt*T:0)+Math.sin(O)*(T>=b?0:mt*b),yt=-Math.sin(O)*(T>=b?mt*T:0)+Math.cos(O)*(T>=b?0:mt*b);At(d+St,v+yt,Math.min(T,b)*.5+1.5,!1)}}{let d=Math.cos(l.rot),v=Math.sin(l.rot),T=(X,$)=>[l.x+X*d-$*v,l.z+X*v+$*d],b=[-D,-60,170,D],P=[-R,0,R];for(let X=0;X<b.length-1;X++)for(let $=0;$<P.length-1;$++){let ct=b[X]+15,vt=b[X+1]-15,mt=P[$]+15,St=P[$+1]-15;for(let yt=ct;yt<vt-14;yt+=24+K()*8)for(let zt of[mt+8,St-8]){if(K()<.12)continue;let[Ot,jt]=T(yt+11,zt);We(Ot,jt,16+K()*6,12+K()*5,1+(K()*4|0),-l.rot)}for(let yt=mt+28;yt<St-30;yt+=24+K()*8)for(let zt of[ct+8,vt-8]){if(K()<.15)continue;let[Ot,jt]=T(zt,yt+11);We(Ot,jt,12+K()*4,16+K()*6,1+(K()*4|0),-l.rot)}if(K()<.7){let[yt,zt]=T((ct+vt)/2,(mt+St)/2);for(let Ot=0;Ot<5;Ot++){let jt=yt+(K()-.5)*30,Dt=zt+(K()-.5)*20;ne("broad",jt,Dt,.8+K()*.4,K()*Ce,.9),At(jt,Dt,.6,!0)}}}let[O,Z]=T(55,108),H=Bt(O,Z);Pi.box(O,H+17,Z,8,34,8,0,"#e4d4b2",8),Vn.roof(O,H+34,Z,8,8,7,0,"#9a3f2c",.6),Vn.box(O,H+30.5,Z,5,3,5,0,"#b8a888"),At(O,Z,6,!1),i.items.tower=[O,Z]}for(let d=0;d<26;d++)for(let v=0;v<30;v++){let T=K()*Ce,b=300+K()*950,P=Math.cos(T)*b,O=Math.sin(T)*b,Z=Bt(P,O);if(!(Z<9||Z>90||Ut(P,O,20))&&!i.plateaus.some(H=>ds(P-H.x,O-H.z)<H.r+40)&&!(Math.abs(Bt(P+6,O)-Z)>2||Math.abs(Bt(P,O+6)-Z)>2)){We(P,O,11+K()*4,8+K()*3,1+(K()<.3?1:0),K()*Ce);for(let H=0;H<4;H++)ne("cyp",P+12+H*4,O+12,1,0,1);break}}let ci=new ie(Pi.build(),Dn);ci.castShadow=!0,ci.receiveShadow=!0,i.group.add(ci),fs.side=bn;let Ii=new ie(Vn.build(),fs);Ii.castShadow=!0,i.group.add(Ii),Sn(),t(.75,"Raising landmarks"),await Sr(),i.items.land=[];let Oe=new Ye,Zn=[];{let v=1700;for(;v>300&&!(r(Math.cos(.25)*v,Math.sin(.25)*v)>=5);v-=3);let T=Math.cos(.25)*(v-6),b=Math.sin(.25)*(v-6),P=Math.max(Bt(T,b),3);for(let O=0;O<6;O++)Oe.cyl(T,P+O*6.5,b,5.2-O*.42,4.8-O*.42,6.5,12,O%2?"#f4f4f0":"#c9252b");Oe.cyl(T,P+39,b,4.2,4.2,1,12,"#2a2a30"),Oe.cyl(T,P+40,b,2.6,2.6,4,12,"#ffe9a0"),Oe.cyl(T,P+44,b,4,.2,2.4,12,"#c9252b"),At(T,b,5.5,!1),i.items.lighthouse=[T,P+42,b],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:T,z:b})}{let d=0,v=0,T=-1;for(let P=0;P<4e3;P++){let O=(K()-.5)*700,Z=(K()-.5)*700,H=r(O,Z);H>T&&(T=H,d=O,v=Z)}let b=T;for(let P=0;P<10;P++){let O=6-P*.45;Oe.box(d,b+P*5+2.5,v,O,5,O,0,P%2?"#dcdcdc":"#c9252b")}Oe.cyl(d,b+50,v,.4,.1,14,6,"#aaaaaa"),Oe.box(d+6,b+1.5,v,7,3,7,.3,"#8a8478"),At(d,v,4,!1),i.items.tower2=[d,b+62,v],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:d,z:v}),i.items.summit=[d,b,v]}for(let d=0;d<400;d++){let v=K()*Ce,T=500+K()*600,b=Math.cos(v)*T,P=Math.sin(v)*T,O=Bt(b,P);if(!(O<25||O>80||Ut(b,P,25)||Math.abs(Bt(b+8,P)-O)>3)){Oe.cyl(b,O,P,4.2,2.6,11,10,"#efe6d2"),Oe.cyl(b,O+11,P,3.2,.1,3.2,10,"#8c4030"),At(b,P,4.5,!1),i.items.windmill=[b,O+9,P],i.items.land.push({id:"windmill",name:"Il Mulino",x:b,z:P});break}}{for(let O=0;O<600;O++){let Z=K()*Ce,H=700+K()*400,X=Math.cos(Z)*H,$=Math.sin(Z)*H,ct=Bt(X,$);if(!(ct<30||ct>70||Ut(X,$,30)||Math.abs(Bt(X+14,$)-ct)>2||Math.abs(Bt(X,$+14)-ct)>2)){We(X,$,26,14,3,.4),Oe.box(X+17,ct+1,$+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:X,z:$});break}}let d=Math.PI*.55,v=1700;for(;v>300&&!(r(Math.cos(d)*v,Math.sin(d)*v)>=1);v-=3);let T=Math.cos(d)*v,b=Math.sin(d)*v,P=Math.atan2(Math.sin(d),Math.cos(d));for(let O=0;O<14;O++)Oe.box(T+Math.cos(d)*O*3,1,b+Math.sin(d)*O*3,3,.4,5,-P+Math.PI/2,"#8a6a46"),O%3===0&&Oe.cyl(T+Math.cos(d)*O*3+2,-1,b+Math.sin(d)*O*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:T,z:b})}let Yi=new ie(Oe.build(),new Ve({vertexColors:!0,roughness:.75}));if(Yi.castShadow=!0,Yi.receiveShadow=!0,i.group.add(Yi),i.items.windmill){let d=new Ye;for(let O=0;O<4;O++){let Z=O*Math.PI/2;d.box(Math.cos(Z)*5,Math.sin(Z)*5,0,1.2,9,.15,0,"#f3ecd8")}let v=new ie(d.build(),new Ve({vertexColors:!0})),[T,b,P]=i.items.windmill;v.position.set(T,b,P+3.4),i.group.add(v),i.windmillBlades=v}{let d=new Ye,v=E.pts[0],T=E.pts[3],b=T.x-v.x,P=T.z-v.z,O=Math.atan2(b,P),Z=E.ys[0],H=Math.cos(O),X=-Math.sin(O),$=E.width/2+3;for(let Ot of[-1,1])d.box(v.x+H*$*Ot,Z+4.5,v.z+X*$*Ot,1.2,9,1.2,O,"#2a2d34");d.box(v.x,Z+9.2,v.z,$*2+1.2,1.8,1.4,O,"#c9252b"),d.box(v.x,Z+8.2,v.z,$*2+1,.4,1.2,O,"#f4f4f0");for(let Ot=0;Ot<3;Ot++){let jt=E.pts[12+Ot*9].x,Dt=E.pts[12+Ot*9].z}let ct=E.pts[10],vt=E.pts[11],mt=Math.atan2(vt.x-ct.x,vt.z-ct.z),St=Math.cos(mt),yt=-Math.sin(mt);for(let Ot=0;Ot<6;Ot++)d.box(ct.x+St*(-$-12-Ot*2.2),Z+1+Ot*1.3,ct.z+yt*(-$-12-Ot*2.2),2.2,2+Ot*1.3,46,mt,Ot%2?"#2f5fa8":"#c9252b");let zt=new ie(d.build(),new Ve({vertexColors:!0,roughness:.6}));zt.castShadow=!0,i.group.add(zt),i.startGantry=[v.x,Z,v.z];for(let Ot=0;Ot<6;Ot++)for(let jt=0;jt<46;jt+=2);At(ct.x+St*(-$-16),ct.z+yt*(-$-16),6,!1)}let Li=(()=>{let v=new Float32Array(65536),T=Yl(31);for(let H=0;H<256;H++)for(let X=0;X<256;X++){let $=X/256*Ce,ct=H/256*Ce;v[H*256+X]=T.fbm(Math.cos($)*2.2+5,Math.sin($)*2.2+Math.cos(ct)*2.2,4)+T.fbm(Math.sin(ct)*2.6,Math.cos(ct)*2.6+Math.sin($)*1.7,3)*.6}let b=document.createElement("canvas");b.width=b.height=256;let P=b.getContext("2d"),O=P.createImageData(256,256);for(let H=0;H<256;H++)for(let X=0;X<256;X++){let $=v[H*256+(X+1)%256]-v[H*256+(X+256-1)%256],ct=v[(H+1)%256*256+X]-v[(H+256-1)%256*256+X],vt=Math.hypot($*6,ct*6,1),mt=(H*256+X)*4;O.data[mt]=($*6/vt*.5+.5)*255,O.data[mt+1]=(ct*6/vt*.5+.5)*255,O.data[mt+2]=(1/vt*.5+.5)*255,O.data[mt+3]=255}P.putImageData(O,0,0);let Z=new Ss(b);return Z.wrapS=Z.wrapT=es,Z.repeat.set(220,220),Z.anisotropy=8,Z})(),ps=Li.clone();ps.repeat.set(70,70),ps.needsUpdate=!0;let $i=new is({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:Li,normalScale:new $t(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Wn=new ie(new kn(14e3,14e3),$i);Wn.rotation.x=-Math.PI/2,Wn.position.y=$l,Wn.receiveShadow=!0,i.group.add(Wn),i.sea=Wn,i.mats.sea=$i,i.seaTex=[Li,ps];let hi=new ie(new kn(14e3,14e3),new Je({color:535360}));hi.rotation.x=-Math.PI/2,hi.position.y=-60,i.group.add(hi),t(.9,"Placing the events"),await Sr();{let d=Math.floor(m.m*.285),v=m.pts[d],T=m.pts[d+3];i.spawn={x:v.x,z:v.z,yaw:Math.atan2(T.x-v.x,T.z-v.z)}}i.size=Zt,i.near=kt;{let d={};for(let[v,T]of i.colliders){let b=T.filter(P=>{let O=i.near(P[0],P[1]);return!(O.road>=0&&O.d<O.hw+P[2]+2.2)});b.length?d[v]=b:i.colliders.delete(v),b.length&&i.colliders.set(v,b)}}return i.addCollider=At,i}var sn=s=>new Xt(s),c_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",h_=`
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
}`;function $d(s,t){let e={uSun:{value:new V(0,1,0)},uMoon:{value:new V(0,-1,0)},uZen:{value:sn("#2f6fc4")},uHor:{value:sn("#9cc7ee")},uCloudLit:{value:sn("#ffffff")},uCloudDark:{value:sn("#8a94a8")},uSunCol:{value:sn("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new tn({uniforms:e,vertexShader:c_,fragmentShader:h_,side:mn,depthWrite:!1,depthTest:!1,fog:!1}),i=new ie(new hr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new ys,a=new ie(new hr(100,32,16),n);r.add(a);let o=new _r(t),l=null,c="",h={night:[sn("#03050d"),sn("#080d1c")],dusk:[sn("#27386a"),sn("#ff8a52")],day:[sn("#2a68c0"),sn("#a6cdf0")]};function f(p,u,m,g,x,_){e.uTime.value+=g;let S=(p-6)/24*Ce,I=Math.cos(S),E=Math.sin(S),D=new V(I*.82,E,I*.57).normalize(),R=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let y=nn(-.06,.32,R),A=ae(1-Math.abs(R-.02)/.2,0,1),B=1-nn(-.22,.02,R),C=new Xt().copy(h.night[0]).lerp(h.dusk[0],1-B).lerp(h.day[0],y),z=new Xt().copy(h.night[1]).lerp(h.dusk[1],ae(1-B,0,1)*(1-y*.55)).lerp(h.day[1],y);z.lerp(sn("#ff7f45"),A*.45*(1-m*.7));let k=sn("#7d8794").multiplyScalar(.25+.75*y);C.lerp(k,m*.75),z.lerp(k.clone().multiplyScalar(1.15),m*.8),e.uZen.value.copy(C),e.uHor.value.copy(z),e.uNight.value=B,e.uCloud.value=u,e.uRain.value=m,e.uSunCol.value.copy(sn("#ffe6b8")).lerp(sn("#ff9a55"),ae(1-R*3.2,0,1)),e.uCloudLit.value.copy(sn("#ffffff")).lerp(sn("#ffb27a"),A*.8).multiplyScalar(.15+.85*y+.12*B),e.uCloudDark.value.copy(sn("#7e889c")).lerp(sn("#6a4a5a"),A*.5).multiplyScalar(.12+.88*y+.05*B),i.position.copy(x);let Y=Math.round(p*3)+"|"+Math.round(m*4)+"|"+Math.round(u*3);if(_||Y!==c){c=Y;let U=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,U&&U.dispose()}return{sun:D,e:R,day:y,dusk:A,night:B,zen:C,hor:z}}return{update:f,uniforms:e,dome:i}}function Zd(s,t,e){let n=new oa(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new ia(11192575,4866096,.35);s.add(a),s.fog=new Vr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=As;let o=150/i,l=new V;function c(h,f,p){let u=h.e>-.1,m=u?h.sun:h.sun.clone().multiplyScalar(-1),g=3.4*nn(-.04,.3,h.e)*(1-f*.65),x=.95*h.night*(1-f*.4);n.intensity=Math.max(g,x)+1e-4,n.color.copy(sn("#fff0d6")).lerp(sn("#ff9d5c"),ae(1-h.e*3.4,0,1)*(u?1:0)).lerp(sn("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(m,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(sn("#ffffff"),.45),a.groundColor.copy(sn("#4a4030")).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=De(150,40,f),s.fog.far=De(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var u_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,d_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",Pa=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new Ge;i.setAttribute("position",new Xe(this.pos,3).setUsage(hs)),i.setAttribute("aSize",new Xe(this.size,1).setUsage(hs)),i.setAttribute("aAlpha",new Xe(this.alpha,1).setUsage(hs)),i.setAttribute("aColor",new Xe(this.color,3).setUsage(hs)),this.uniforms={uScale:{value:600}},this.mat=new tn({uniforms:this.uniforms,vertexShader:u_,fragmentShader:d_,transparent:!0,depthWrite:!1,blending:n?Cn:ls}),this.pts=new $r(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let m=this.head;this.head=(this.head+1)%this.max,this.pos[m*3]=t,this.pos[m*3+1]=e,this.pos[m*3+2]=n,this.vel[m*3]=i,this.vel[m*3+1]=r,this.vel[m*3+2]=a,this.life[m]=o,this.max_[m]=o,this.s0[m]=l,this.s1[m]=c,this.a0[m]=f,this.grav[m]=p,this.drag[m]=u,this.color[m*3]=h[0],this.color[m*3+1]=h[1],this.color[m*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=De(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},Zl=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new Ge;i.setAttribute("position",new Xe(this.p,3).setUsage(hs)),i.setAttribute("color",new Xe(this.c,4).setUsage(hs)),i.setIndex(n),this.geo=i,this.mesh=new ie(i,new Je({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,m=c.hx*o,g=-a*o,x=r*o;this.p.set([c.x-u,c.y+.04,c.z-m,c.x+u,c.y+.04,c.z+m,e-g,n+.04,i-x,e+g,n+.04,i+x],f);for(let _=0;_<4;_++)this.c[p+_*4]=.02,this.c[p+_*4+1]=.02,this.c[p+_*4+2]=.03,this.c[p+_*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function Jd(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=ei(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new Ge;r.setAttribute("position",new Xe(e,3)),r.setAttribute("aEnd",new Xe(n,1));let a={uTime:{value:0},uCam:{value:new V},uRain:{value:0},uVel:{value:new V}},o=new tn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new Yr(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function Qd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Kd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let g=0;g<a[h].length;++g)u.push(a[h][g][p]);let m=Kd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Kd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let m=0;m<e;m++){let g=h.getComponent(p,m);o.setComponent(p+f,m,g)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var In=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],tf=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],ef=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],Ia=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),Ch=(s,t)=>s.speed*Ia(t||[]).eng;var rn={};function f_(){if(rn.ok)return rn;let s=(e,n)=>{let i=new Qn(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};rn.tireM=new Ve({color:1381655,roughness:.92,metalness:0}),rn.rimM=new Ve({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),rn.discM=new Ve({color:526346,roughness:.5,metalness:.4}),rn.glassM=new is({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),rn.trimM=new ea({vertexColors:!0}),rn.headM=new Je({color:new Xt(1.6,1.55,1.3),toneMapped:!1}),rn.arch=new Je({color:328966}),rn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new $t(o,l*n));n<0&&r.reverse();let a=new jr(r,i);return a.rotateZ(-Math.PI/2),a};return rn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(rn.wg[a])return rn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let x=0;x<p;x++){let _=new Gi(l*.34,o*.82,o*(r?.2:.14));_.translate(i*l*.72,o*.5,0),_.rotateX(x/p*Ce),f.push(_)}let u=new Qn(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let m=Qd(f.map(x=>{let _=x.index?x.toNonIndexed():x;return _.deleteAttribute("uv"),_})),g=new Qn(o*.82,o*.82,.035,26);return g.rotateZ(Math.PI/2),g.translate(-i*l*.1,0,0),rn.wg[a]={tire:c,rim:m,disc:g},rn.wg[a]},rn.rubber=new Ve({color:1710620,roughness:.9,metalness:0}),rn.alloy=new Ve({color:12173514,roughness:.22,metalness:.95,side:bn}),rn.caliper=new Ve({color:14163996,roughness:.5,metalness:.2}),rn.discM=new Ve({color:5593182,roughness:.45,metalness:.8}),rn.archIn=new Je({color:328966,side:mn}),rn.glow=Hn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),rn.beam=Hn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),rn.ok=!0,rn}function Kl(s,t,e={}){let n=f_(),i=new wn,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new Je({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new is({color:new Xt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,m=l*.56,g=s.spoiler>=3,x=(Gt,Qt,Zt)=>{let Se=(pe,ge,xe,Te)=>{let Me=Qt[pe],Nt=Qt[ge],be=Qt[xe],de=Qt[Te],W=Nt[0]-Me[0],fn=Nt[1]-Me[1],Fe=Nt[2]-Me[2],Ne=de[0]-Me[0],st=de[1]-Me[1],oe=de[2]-Me[2],Yt=fn*oe-Fe*st,Jt=Fe*Ne-W*oe,L=W*st-fn*Ne,w=Math.hypot(Yt,Jt,L)||1;Yt/=w,Jt/=w,L/=w;let Q=(Me[0]+be[0])/2,Et=(Me[1]+be[1])/2,dt=(Me[2]+be[2])/2,Lt=Qt.reduce((Tt,F)=>Tt+F[0],0)/8,At=Qt.reduce((Tt,F)=>Tt+F[1],0)/8,K=Qt.reduce((Tt,F)=>Tt+F[2],0)/8;(Q-Lt)*Yt+(Et-At)*Jt+(dt-K)*L<0&&(Yt=-Yt,Jt=-Jt,L=-L,[ge,Te]=[Te,ge]);let ot=[pe,ge,xe,Te].map(Tt=>Gt.vert(Qt[Tt][0],Qt[Tt][1],Qt[Tt][2],Yt,Jt,L,Zt));Gt.quad(ot[0],ot[1],ot[2],ot[3])};Se(0,1,2,3),Se(4,5,6,7),Se(0,1,5,4),Se(1,2,6,5),Se(2,3,7,6),Se(3,0,4,7)},_=(Gt,Qt,Zt,Se,pe,ge,xe,Te,Me=0)=>[[-Zt,xe,Gt],[Zt,xe,Gt],[Zt,xe,Qt],[-Zt,xe,Qt],[-ge,Te,Se],[ge,Te,Se],[ge,Te,pe],[-ge,Te,pe]],S=new Ye,I="#ffffff";x(S,_(-a,a,o*.98,-a,a-.07,o*.94,u,m),I),x(S,_(a*.35,a,o*.97,a*.35,a-.05,o*.9,m-.02,m+.05-(g?.12:.03)),I);let E=-a*.08-(g?.1:0),D=s.cabLen/2,R=l,y=m+.04,A=new Ye;x(A,_(E-D-.18,E+D+.42,o*.9,E-D+.12,E+D-.28-(g?.25:0),o*.74,y,R),"#0d1118");let C=new Ye;C.box(0,R+.025,E-.05-(g?.05:0),o*1.42,.06,E+D-.28-(g?.25:0)-(E-D+.12)+.28,0,I);let z=new ie(S.build(),p);z.geometry.deleteAttribute("color"),z.castShadow=!f,i.add(z);let k=new ie(A.build(),f?p:n.glassM);k.geometry.deleteAttribute("color"),k.castShadow=!f,i.add(k);let Y=new ie(C.build(),p);Y.geometry.deleteAttribute("color"),Y.castShadow=!f,i.add(Y);let U=f?p:n.trimM,J=new Ye,nt="#0e0f12",tt="#2a2d33",gt="#b8bec8",it=m;J.box(0,u+.05,a-.06,o*1.96,.13,.16,0,nt),J.box(0,u+.08,-a+.06,o*1.96,.16,.16,0,nt),J.box(0,u-.02,a+.02,o*1.9,.05,.3,0,tt),J.box(0,u+.04,0,o*2,.1,r*.78,0,nt),J.box(0,m-.17,a+.005,o*.8,.16,.04,0,tt);for(let Gt=0;Gt<3;Gt++)J.box(0,m-.2+Gt*.05,a+.025,o*.7,.012,.01,0,gt);for(let Gt of[-1,1])J.box(Gt*o*.7,u+.05,-a-.05,.12,.12,.2,0,gt),J.box(Gt*(o*.88+.06),y+.02,E+D*.82,.13,.1,.17,0,nt);if(s.spoiler>=1){let Gt=s.spoiler===1?.12:.34+.04*s.spoiler,Qt=o*(s.spoiler===1?1.5:1.9);for(let Zt of[-1,1])J.box(Zt*o*.62,m+Gt*.45,-a+.3,.07,Gt,.18,0,nt);J.box(0,m+Gt*.9,-a+.3,Qt,.05,.3,0,nt)}let ft=new ie(J.build(),U);i.add(ft);let Mt=new Ye;for(let Gt of[-1,1])Mt.box(Gt*o*.66,m-.07,a+.012,o*.5,.075,.05,0,I),Mt.box(Gt*o*.66,m-.17,a+.01,o*.34,.03,.05,0,I);g&&Mt.box(0,m-.07,a+.015,o*.5,.025,.04,0,I);let Ct=new ie(Mt.build(),f?p:n.headM);i.add(Ct);let lt=f?p:new Je({color:new Xt(.7,.02,.02),toneMapped:!1}),et=new Ye;et.box(0,m-.05,-a-.012,o*1.7,.06,.04,0,I);for(let Gt of[-1,1])et.box(Gt*o*.72,m-.12,-a-.012,o*.46,.1,.04,0,I);let pt=new ie(et.build(),lt);i.add(pt);let wt=new Ye;wt.box(0,u+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new ie(wt.build(),U));let xt=[];if(!f){let Gt=(Zt,Se,pe,ge,xe,Te,Me,Nt)=>{let be=new ie(new kn(pe,ge),new Je({map:Zt,color:Se,transparent:!0,opacity:0,depthWrite:!1,blending:Cn,toneMapped:!1,side:bn,fog:!1}));return be.position.set(xe,Te,Me),be.rotation.set(Nt,0,0),be.renderOrder=3,i.add(be),be},Qt=new Xt(t).multiplyScalar(1.6);xt.push([Gt(n.glow,Qt,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let Zt of[-1,1])xt.push([Gt(n.beam,new Xt(1,.96,.82),2.6,15,Zt*o*.58,.55,a+7.2,-Math.PI/2),.5]),xt.push([Gt(n.glow,new Xt(1,.95,.8),1.2,1.2,Zt*o*.62,it-.36,a+.2,0),.8]),xt.push([Gt(n.glow,new Xt(1,.08,.05),1.4,.9,Zt*o*.7,it-.15,-a-.15,0),.9,1])}let _t=[],kt=r*.34,ue=o*.99-h*.5+.09;for(let Gt of[1,-1])for(let Qt of[1,-1]){let Zt=Qt*kt*(Qt>0?1.04:1),Se=new wn,pe=new wn;Se.position.set(Gt*ue,c,Zt),Se.add(pe);let ge=n.getWheel(c,h,Gt,s.spoiler>=2),xe=new ie(ge.tire,f?p:n.rubber),Te=new ie(ge.rim,f?p:n.alloy);if(xe.castShadow=!f,pe.add(xe,Te),!f){pe.add(new ie(ge.disc,n.discM));let Me=new ie(new Gi(.07,c*.55,c*.5),n.caliper);Me.position.set(-Gt*h*.1,0,c*.42),Se.add(Me);let Nt=new ie(new ws(c*1.2,28),n.arch);Nt.rotation.y=Gt*Math.PI/2,Nt.position.set(Gt*(o*.99+.012),c,Zt),i.add(Nt)}i.add(Se),_t.push({pivot:Se,spin:pe,front:Qt>0,x:Gt*ue,z:Zt,r:c})}return{group:i,wheels:_t,wr:c,body:p,tail:lt,def:s,setBrake(Gt){f||lt.color.setRGB(.55+Gt*2.4,.02+Gt*.05,.02+Gt*.05)},setLights(Gt){f||n.headM.color.setScalar(Gt?2.6:.9)},setNight(Gt,Qt){for(let[Zt,Se,pe]of xt)Zt.material.opacity=Gt*Se*(pe?.5+Qt:1)},setColor(Gt){f||p.color.set(Gt).multiplyScalar(.92)},dispose(){}}}var jd={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},Rh=26,Jl=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=Ia(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),m=n.near(this.x,this.z),g=m.road>=0&&m.d<m.hw+1.3;this.onRoad=g;let x="grass";g?x=n.roads[m.road].surface:this.y<2.3&&this.grounded&&(x="sand"),this.surf=x;let _=jd[x]||jd.grass,S=_[0]*r.grip*a.tyr;(x==="asphalt"||x==="dirt")&&i.rain&&(S*=1-.3*i.rain),this.grounded||(S=.04);let I=!!e.hand,E=e.thr||0,D=e.brk||0,R=E-D,y=r.gk*a.tyr*_[0]*(this.grounded?1:.05)*((x==="asphalt"||x==="dirt")&&i.rain?1-.28*i.rain:1),A=o*(this.boost?1.18:1)*(x==="grass"?.9:x==="sand"?.8:1);this.boost=!1;let B=Math.sin(this.yaw),C=Math.cos(this.yaw),z=r.L*.36,k=r.W*.45,Y=n.H(this.x+B*z,this.z+C*z),U=n.H(this.x-B*z,this.z-C*z),J=n.H(this.x+C*k,this.z-B*k),nt=n.H(this.x-C*k,this.z+B*k),tt=(Y-U)/(2*z),gt=(J-nt)/(2*k),it=Math.hypot(f,p),ft=0;if(e.nitro&&this.nitro>.01&&R>.1&&this.grounded&&!i.noNitro?(this.boost=!0,ft=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(x==="asphalt"||x==="dirt")&&(I||E>0&&Math.abs(e.steer)>.9&&it>A*.6)){this.drift=!0,this.dT=0;let xt=Math.atan2(this.vx,this.vz);this.slipA=br(xt,this.yaw)-e.steer*.18}let Mt=ae(y/r.gk*1.1+.1,.3,1);if(this.drift){let xt=it,_t=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let kt=-this.steer*1.25*ae(xt/10,0,1);_t+=kt*t;let ue=-this.steer*.7;this.slipA+=(ue-this.slipA)*Math.min(1,t*(Math.abs(ue)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=_t+this.slipA,this.yr=kt,R>0?xt+=(r.acc*.6+ft*8)*R*Math.max(0,1-xt/A)*t:R<0&&(xt-=14*-R*t),xt-=(1+Math.abs(this.slipA)*2)*t,I&&(xt-=2.5*t),xt=Math.max(0,xt),this.vx=Math.sin(_t)*xt,this.vz=Math.cos(_t)*xt,(xt<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),B=Math.sin(this.yaw),C=Math.cos(this.yaw),f=this.vx*B+this.vz*C,p=this.vx*C-this.vz*B,this.driftAng=Math.abs(this.slipA)}else{R>0?f<-.5?f+=22*R*t:f+=r.acc*(this.boost?1.5:1)*Mt*R*t*Math.max(0,1-f/A)*(1.3-.3*ae(f/A,0,1))+ft*10*t*ae(1-f/A,0,1):R<0?f>.5?f+=r.brake*.8*R*t*ae(Mt+.3,.5,1):f=Math.max(-10,f+6*R*t):f*=Math.max(0,1-.5*t),I&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+_[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?tt*Rh*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=tt*Rh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let xt=Math.abs(f),_t=-this.steer*ae(f/6,-1,1)*2.1*(1-.5*ae(xt/A,0,1))*(I?1.35:1);this.grounded?(this.yr=_t,this.yaw+=_t*t):this.yaw+=this.yr*t*.6,B=Math.sin(this.yaw),C=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(I?1.1:r.gk*a.tyr*_[0]*(i.rain&&x!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*B+p*C,this.vz=f*C-p*B}let Ct=B*tt+C*gt,lt=C*tt-B*gt,et=Math.hypot(Ct,lt);if(et>.85&&this.grounded){let xt=(et-.85)*40*t/et;this.vx-=Ct*xt,this.vz-=lt*xt}this.accel=R>0?r.acc*R*Math.max(0,1-f/A):R<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let pt=this.rq;this.impact=0;for(let xt=0;xt<2;xt++)if(n.collide(this.x,this.z,r.W*.5+.05,pt)){this.x+=pt.x*pt.pen,this.z+=pt.z*pt.pen;let _t=this.vx*pt.x+this.vz*pt.z;if(_t<0){let kt=pt.tree?.12:.28;this.vx-=(1+kt)*_t*pt.x,this.vz-=(1+kt)*_t*pt.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-_t),this.yr+=(Math.random()-.5)*Math.min(2,-_t*.08)}}let wt=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=Rh*t,this.y+=this.vy*t,this.y<=wt){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let xt=(wt-this.gPrev)/t||0;isFinite(xt)||(xt=0),this.y=wt,this.vy=xt>4&&this.rampT>0?Math.min(xt*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>wt+.5||this.y>wt+.2&&this.vy>4:this.y>wt+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=wt,this.vy=0):this.grounded=!0;if(this.gPrev=wt,this.wh[0]=Y,this.wh[1]=U,this.wh[2]=J,this.wh[3]=nt,this.sl=tt,this.sw=gt,wt<-.35&&this.y<.2&&(this.water=!0),g&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let xt=Math.atan2(m.tx,m.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-xt)<0?xt+Math.PI:xt,y:wt}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(x==="asphalt"||x==="dirt"),this.rpm=ae(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=ae(-this.yr*this.fwd*.004,-.05,.05),c=ae(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%Ce;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var nf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],nc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Ph(s,t){let e=s.roads.find(g=>g.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let g=Math.floor(t.f0*n);for(let x=0;x<n;x++)r.push((g+x)%n);r.push(r[0])}else{let g=Math.floor(t.f0*n),x=Math.min(n-1,Math.floor(t.f1*n));for(let _=g;_<=x;_++)r.push(_)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let g=0;g<a;g++){let x=e.pts[r[g]];o[g]=x.x,l[g]=x.z,c[g]=e.ys[r[g]],g&&(h[g]=h[g-1]+Math.hypot(o[g]-o[g-1],l[g]-l[g-1]))}for(let g=0;g<a;g++){let x=Math.max(0,g-1),_=Math.min(a-1,g+1),S=o[_]-o[x],I=l[_]-l[x];i&&(g===0||g===a-1)&&(S=o[1]-o[a-2],I=l[1]-l[a-2]);let E=Math.hypot(S,I)||1;f[g]=S/E,p[g]=I/E}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},m=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=m,u.cps=[];for(let g=0;g<m;g++){let x=(g+1)/m*u.len,_=Gn(u,x,0);u.cps.push({x:_.x,z:_.z,y:_.y,yaw:_.yaw,tx:Math.sin(_.yaw),tz:Math.cos(_.yaw)})}if(u.total=m*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let g=(u.len-u.s0)/m;u.cps=[];for(let x=0;x<m;x++){let _=Gn(u,u.s0+(x+1)*g,0);u.cps.push({x:_.x,z:_.z,y:_.y,yaw:_.yaw,tx:Math.sin(_.yaw),tz:Math.cos(_.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function Gn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=ae(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,m=s.n-1;for(;m-u>1;){let g=u+m>>1;s.S[g]<=t?u=g:m=g}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=ae((t-s.S[i])/a,0,1),l=De(s.TX[i],s.TX[r],o),c=De(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:De(s.X[i],s.X[r],o)+f*e,z:De(s.Z[i],s.Z[r],o)+p*e,y:De(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Ih(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),m=Math.atan2(s.TX[p],s.TZ[p]),g=Math.abs(m-u);g>Math.PI&&(g=Ce-g);let x=s.S[p]-s.S[f];x<0&&(x+=s.len),x=x||1,o[h]=g/x}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function p_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function sf(s,t){let e=Ph(s,t),n=e.road.surface==="dirt",i=Ih(e,n?42:66,n?22:38,17,30),r=p_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var Ql=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=Gn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%Ce-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=Gn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=Gn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=ae(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%Ce;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},jl=8,tc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/jl;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:jl,ms:t,car:e,color:n,p:this.a.slice()}}},ec=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||jl,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=De(n[c],n[h],l)/10,e.z=De(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%Ce-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%Ce;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function rf(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||jl,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function af(s){let t=ei(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(g,x,_)=>{let S=s.near(g,x);return!(S.d<S.hw+_)},i=s.roads.find(g=>g.id==="hwy"),r=s.roads.find(g=>g.id==="pass"),a=s.roads.find(g=>g.id==="auto"),o=s.roads.find(g=>g.id==="town"),l=s.roads.find(g=>g.id==="rally"),c=(g,x,_=0)=>{let S=Math.floor(x*g.m)%g.m,I=g.pts[S],E=g.pts[(S+1)%g.m],D=E.x-I.x,R=E.z-I.z,y=Math.hypot(D,R)||1;return[I.x-R/y*_,I.z+D/y*_]},h=(g,x,_)=>e.coins.push({x:g,z:x,y:s.H(g,x)+1.3,tag:_});for(let g=0;g<8;g++){let[x,_]=c(i,.03+g*.12,g%2?2:-2);h(x,_,"coast")}for(let g=0;g<5;g++){let[x,_]=c(r,.1+g*.19,0);h(x,_,"pass")}for(let g=0;g<3;g++){let[x,_]=c(l,.1+g*.3,0);h(x,_,"rally")}for(let g=0;g<3;g++){let[x,_]=c(a,.15+g*.3,0);h(x,_,"auto")}for(let g=0;g<3;g++){let[x,_]=c(o,.12+g*.3,0);h(x,_,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let g=t()*Ce,x=250+t()*1300,_=Math.cos(g)*x,S=Math.sin(g)*x,I=s.H(_,S);I<3||I>120||!n(_,S,14)||h(_,S,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[g,x,_]of p){let S=Math.floor(x*g.m),I=g.pts[S],E=g.pts[S+1],D=E.x-I.x,R=E.z-I.z,y=Math.hypot(D,R);e.traps.push({id:"t"+e.traps.length,name:_,x:I.x,z:I.z,y:g.ys[S],tx:D/y,tz:R/y,hw:g.width/2})}let u=(g,x,_,S)=>{let I=null,E=-1;for(let D=0;D<400;D++){let R=t()*Ce,y=Math.sqrt(t())*_,A=g+Math.cos(R)*y,B=x+Math.sin(R)*y,C=s.H(A,B),z=!0,k=1e9;for(let U=0;U<8;U++){let J=s.H(A+Math.cos(U*.785)*S,B+Math.sin(U*.785)*S);Math.abs(J-C)>1.3&&(z=!1);let nt=s.near(A+Math.cos(U*.785)*S,B+Math.sin(U*.785)*S);k=Math.min(k,nt.d-nt.hw)}if(!z)continue;let Y=k;Y>E&&C>3&&(E=Y,I=[A,B])}return I},m=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[g,x,_,S,I]of m){let E=u(g,x,_,S);E&&e.zones.push({id:"z"+e.zones.length,name:I,x:E[0],z:E[1],r:S,y:s.H(E[0],E[1])})}for(let g of s.items.land||[])e.marks.push({id:g.id,name:g.name,x:g.x,z:g.z});return e}function of(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let lt=0;lt<o.length;lt++)o[lt]=Math.random()*2-1;let l=()=>{let lt=t.createBufferSource();return lt.buffer=a,lt.loop=!0,lt.start(),lt},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let m=t.createGain(),g=t.createGain(),x=t.createGain();m.gain.value=.5,g.gain.value=.22,x.gain.value=.5,c.connect(m).connect(p),h.connect(g).connect(p),f.connect(x).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let _=l(),S=t.createBiquadFilter(),I=t.createGain();S.type="bandpass",S.frequency.value=1500,S.Q.value=3,I.gain.value=0,_.connect(S).connect(I).connect(n);let E=l(),D=t.createBiquadFilter(),R=t.createGain();D.type="lowpass",D.frequency.value=400,R.gain.value=0,E.connect(D).connect(R).connect(n);let y=l(),A=t.createBiquadFilter(),B=t.createGain();A.type="highpass",A.frequency.value=1800,B.gain.value=0,y.connect(A).connect(B).connect(n);let C=l(),z=t.createBiquadFilter(),k=t.createGain();z.type="lowpass",z.frequency.value=220,k.gain.value=0,C.connect(z).connect(k).connect(n);let Y={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(lt){Y.muted=lt,e.gain.setTargetAtTime(lt?0:.8,t.currentTime,.05)},setMusic(lt){i.gain.setTargetAtTime(lt*.6,t.currentTime,.1)},setSfx(lt){n.gain.setTargetAtTime(lt,t.currentTime,.1)},update(lt,et,pt,wt,xt,_t,kt,ue){let Bt=t.currentTime,Gt=(46+lt*150)*(ue||1);c.frequency.setTargetAtTime(Gt,Bt,.03),h.frequency.setTargetAtTime(Gt*.5,Bt,.03),f.frequency.setTargetAtTime(Gt*1.5,Bt,.03),p.frequency.setTargetAtTime(380+lt*1300+et*900,Bt,.05),u.gain.setTargetAtTime(kt?.13+et*.1:0,Bt,.06),I.gain.setTargetAtTime(kt?Math.min(.22,wt*.25):0,Bt,.04),S.frequency.setTargetAtTime(1100+wt*900,Bt,.1),R.gain.setTargetAtTime(kt?Math.min(.2,pt*pt*45e-6):0,Bt,.1),D.frequency.setTargetAtTime(300+pt*18,Bt,.1),B.gain.setTargetAtTime(xt?.12:0,Bt,.05),k.gain.setTargetAtTime(kt&&_t!=="asphalt"?Math.min(.25,pt*.005):kt?Math.min(.06,pt*.0012):0,Bt,.1),z.frequency.setTargetAtTime(_t==="asphalt"?160:420,Bt,.2)},tone(lt,et=.15,pt="sine",wt=.25,xt=0,_t=0){let kt=t.currentTime+_t,ue=t.createOscillator(),Bt=t.createGain();ue.type=pt,ue.frequency.setValueAtTime(lt,kt),xt&&ue.frequency.exponentialRampToValueAtTime(Math.max(30,lt+xt),kt+et),Bt.gain.setValueAtTime(wt,kt),Bt.gain.exponentialRampToValueAtTime(.001,kt+et),ue.connect(Bt).connect(n),ue.start(kt),ue.stop(kt+et+.05)},hit(lt){let et=t.currentTime,pt=t.createBufferSource(),wt=t.createBiquadFilter(),xt=t.createGain();pt.buffer=a,wt.type="lowpass",wt.frequency.value=600+lt*60,xt.gain.setValueAtTime(Math.min(.7,.1+lt*.04),et),xt.gain.exponentialRampToValueAtTime(.001,et+.35),pt.connect(wt).connect(xt).connect(n),pt.start(et,Math.random()),pt.stop(et+.4),Y.tone(90,.25,"sine",Math.min(.5,.1+lt*.03),-50)},coin(){Y.tone(1318,.09,"square",.12),Y.tone(1760,.22,"square",.12,0,.08)},cp(){Y.tone(880,.12,"triangle",.22),Y.tone(1320,.18,"triangle",.18,0,.07)},beep(lt){Y.tone(lt?1100:600,lt?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((lt,et)=>Y.tone(lt,.25,"triangle",.2,0,et*.11))},splash(){let lt=t.currentTime,et=t.createBufferSource(),pt=t.createBiquadFilter(),wt=t.createGain();et.buffer=a,pt.type="bandpass",pt.frequency.value=900,wt.gain.setValueAtTime(.4,lt),wt.gain.exponentialRampToValueAtTime(.001,lt+.8),et.connect(pt).connect(wt).connect(n),et.start(lt,Math.random()),et.stop(lt+.9)},land(lt){Y.tone(70,.3,"sine",Math.min(.5,lt*.03),-30)}},U=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],J=-1,nt=0,tt=0,gt=0,it=lt=>440*Math.pow(2,(lt-69)/12);function ft(lt,et,pt,wt,xt,_t){let kt=t.createOscillator(),ue=t.createGain(),Bt=t.createBiquadFilter();kt.type=wt,kt.frequency.value=lt,Bt.type="lowpass",Bt.frequency.value=2200,ue.gain.setValueAtTime(1e-4,et),ue.gain.linearRampToValueAtTime(xt,et+.01),ue.gain.exponentialRampToValueAtTime(1e-4,et+pt),kt.connect(Bt).connect(ue).connect(_t),kt.start(et),kt.stop(et+pt+.05)}function Mt(lt,et){let pt=t.createBufferSource(),wt=t.createBiquadFilter(),xt=t.createGain();pt.buffer=a,et==="k"?(wt.type="lowpass",wt.frequency.value=140,xt.gain.setValueAtTime(.8,lt),xt.gain.exponentialRampToValueAtTime(.001,lt+.18),ft(60,lt,.16,"sine",.6,i)):(wt.type="highpass",wt.frequency.value=7e3,xt.gain.setValueAtTime(.15,lt),xt.gain.exponentialRampToValueAtTime(.001,lt+.05)),pt.connect(wt).connect(xt).connect(i),pt.start(lt,Math.random()),pt.stop(lt+.25)}function Ct(){if(J<0)return;let lt=U[J],et=60/lt.bpm/4;for(;tt<t.currentTime+.2;){let pt=Math.floor(nt/16)%4,wt=lt.prog[pt],xt=nt%16,_t=lt.root+wt;lt.kick&&xt%4===0&&Mt(tt,"k"),(xt%2===1||lt.bpm>100&&xt%2===0)&&Mt(tt,"h"),(xt%4===0||xt%8===6)&&ft(it(_t-12),tt,et*3,"sawtooth",.22,i);let kt=[0,2,1,3,2,4,3,1][xt%8]%lt.scale.length;if(xt%2===0&&ft(it(_t+12+lt.scale[kt]),tt,et*1.8,lt.wave,.07,i),xt===0)for(let ue of[0,7,12])ft(it(_t+ue),tt,et*15,"triangle",.05,i);tt+=et,nt++}}return Y.station=()=>J,Y.stations=U.map(lt=>lt.name),Y.tune=lt=>{J=lt,nt=0,tt=t.currentTime+.1,clearInterval(gt),lt>=0&&(gt=setInterval(Ct,40))},Y.dispose=()=>{clearInterval(gt);try{t.close().catch(()=>{})}catch{}},Y}var m_=`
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
`;function lf(){if(document.getElementById("drvcss"))return;let s=document.createElement("style");s.id="drvcss",s.textContent=m_,document.head.appendChild(s)}function cf(s){s.innerHTML=`<canvas class="main"></canvas><div class="vig"></div><div class="nitrofx"></div>
  <div class="hud off"><div class="topl"></div><div class="top"></div><div class="mini"><canvas width="392" height="392"></canvas></div><canvas class="speedo" width="600" height="400"></canvas>
  <div class="center"></div><div class="toasts"></div><div class="botl"></div></div>
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var Ln=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},hf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),an=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),g_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function uf(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let f=e.createLinearGradient(r-o,a,r+o,a);f.addColorStop(0,"#ffcc33"),f.addColorStop(.7,"#ff8a1f"),f.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":f,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let p=0;p<=20;p++){let u=l+(c-l)*p/20;e.beginPath(),e.moveTo(r+Math.cos(u)*(o-20),a+Math.sin(u)*(o-20)),e.lineTo(r+Math.cos(u)*(o-(p%5?27:34)),a+Math.sin(u)*(o-(p%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function df(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${an(s.line)}</div></div>`}function ff(s,t){let e=s.map(n=>`<div class="card"><div class="t">${an(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${g_(n.medal)}</span><span>Best ${Ln(n.best)}</span></div><p>${an(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${an(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function pf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${an(i.name)}</td><td>${an(i.car)}</td><td>${Ln(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${an(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${Ln(s.par.gold)} &nbsp; <span class="medal m2"></span>${Ln(s.par.silver)} &nbsp; <span class="medal m1"></span>${Ln(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${Ln(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+Ln(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function mf(s){let t=In.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(f,p)=>`<div class="bar"><i style="width:${Math.round(100*f/p)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${an(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${an(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=In.find(a=>a.id===s.car),n=s.lv,i=ef.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=tf.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${an(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function gf(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function wr(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function xf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${an(e.name)}</td><td>${e.ms==null?"DNF":Ln(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${an(s.title)}</h2><div class="tag">${an(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(an).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function _f(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${an(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+an(t.note):""}</div></div>`).join("")}</div></div>`}var x_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},__=[.3,.6,1.2],v_=[1,.55,.32,.18,.1,.05],vf="dueckDriveGhosts1",yf=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Db(s,t){lf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=cf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:In[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},x_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(N,M)=>{n.lb.style.width=Math.round(N*100)+"%",M&&(n.lt.textContent=M)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new Bl({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=Cs,p.setClearColor(10274798);let u=new ys,m=new Rn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(N=>setTimeout(N,30));let g=await Yd({quality:h,progress:(N,M)=>o(.05+N*.6,M)});u.add(g.group),o(.7,"Painting the sky\u2026"),await new Promise(N=>setTimeout(N,10));let x=$d(u,p),_=Zd(u,p,h),S=new Vl(p,new hn(4,4,{type:gn,samples:h==="high"?4:h==="med"?2:0})),I=new Wl(u,m),E=new Mr(new $t(256,256),.5,.55,.88),D=new Xl;S.addPass(I),S.addPass(E),S.addPass(D);let R=h!=="low",y=0,A=()=>{let N=e.clientWidth||innerWidth,M=e.clientHeight||innerHeight,q=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(q),p.setSize(N,M,!1),S.setPixelRatio(q),S.setSize(N,M),m.aspect=N/M,m.updateProjectionMatrix()};A(),addEventListener("resize",A),o(.78,"Wheeling out the cars\u2026");let B=N=>In.find(M=>M.id===N)||In[0],C=null,z=null,k=()=>{z&&u.remove(z.group);let N=B(i.car),M=i.cars[N.id]||i.cars.pico;z=Kl(N,M.color||N.color),u.add(z.group);let q=C;return C=new Jl(N,z,M.lv),q&&C.reset(g,q.x,q.z,q.yaw),C};k(),C.reset(g,g.spawn.x,g.spawn.z,g.spawn.yaw);let Y=new aa(16773328,0,120,.5,.65,1.4);Y.position.set(0,.8,1.5),u.add(Y),u.add(Y.target);let U=Hn(128,128,(N,M,q)=>{let rt=N.createRadialGradient(M/2,q/2,0,M/2,q/2,M/2);rt.addColorStop(0,"rgba(255,230,170,0.9)"),rt.addColorStop(.35,"rgba(255,200,120,0.28)"),rt.addColorStop(1,"rgba(255,190,100,0)"),N.fillStyle=rt,N.fillRect(0,0,M,q)},{repeat:!1}),J=(g.lamps||[]).length,nt=null,tt=null;if(J){let N=new mi(new kn(1.2,.7).rotateX(Math.PI/2),new Je({color:new Xt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),J),M=new mi(new kn(1,1).rotateX(-Math.PI/2),new Je({map:U,transparent:!0,depthWrite:!1,blending:Cn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),J),q=new qe;g.lamps.forEach((rt,qt)=>{let It=rt[0]+Math.cos(rt[3])*1.7,j=rt[2]-Math.sin(rt[3])*1.7;q.position.set(It,rt[1]+6.9,j),q.rotation.set(0,rt[3],0),q.scale.set(1,1,1),q.updateMatrix(),N.setMatrixAt(qt,q.matrix),q.position.set(It,rt[1]+.1,j),q.scale.set(26,1,26),q.rotation.set(0,0,0),q.updateMatrix(),M.setMatrixAt(qt,q.matrix)}),N.frustumCulled=!1,M.frustumCulled=!1,N.visible=!1,M.visible=!1,u.add(N,M),nt=N,tt=M}let gt=new Pa(u,700,!1),it=new Pa(u,500,!0),ft=new Zl(u,2200),Mt=Jd(u,h==="low"?1200:2600),Ct={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let lt=af(g),et=new Qn(.62,.62,.13,20).rotateX(Math.PI/2),pt=new mi(et,new Ve({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),lt.coins.length);pt.frustumCulled=!1,u.add(pt);let wt=new mi(new Qn(.1,.1,40,6,1,!0),new Je({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:Cn}),lt.coins.length);wt.frustumCulled=!1,u.add(wt);let xt=(N,M=.5)=>new tn({transparent:!0,depthWrite:!1,blending:Cn,side:bn,uniforms:{uC:{value:new Xt(N)},uO:{value:M},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let N=new Ye;for(let q of lt.traps){let rt=-q.tz,qt=q.tx,It=Math.atan2(q.tx,q.tz);for(let j of[-1,1])N.box(q.x+rt*j*(q.hw+1.6),q.y+3.6,q.z+qt*j*(q.hw+1.6),.5,7.2,.5,It,"#3b4252");N.box(q.x,q.y+7.1,q.z,(q.hw+1.6)*2+.6,.9,.7,It,"#2b303c"),N.box(q.x,q.y+7.1,q.z,(q.hw+1.6)*2-1,.5,.78,It,"#ffb020")}let M=new ie(N.build(),new Ve({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));M.castShadow=!0,u.add(M)}let _t=new Je({color:16742938,transparent:!0,opacity:.8,blending:Cn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let N of lt.zones){let M=new ie(new ta(N.r-.7,N.r,72).rotateX(-Math.PI/2),_t);M.position.set(N.x,N.y+.1,N.z),u.add(M);let q=new ie(new ws(N.r-.7,48).rotateX(-Math.PI/2),new Je({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:Cn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));q.position.set(N.x,N.y+.08,N.z),u.add(q);let rt=xt(16742938,.35);for(let qt=0;qt<4;qt++){let It=qt*Math.PI/2,j=new ie(new Qn(.5,.5,60,8,1,!0).translate(0,30,0),rt);j.position.set(N.x+Math.cos(It)*N.r,N.y,N.z+Math.sin(It)*N.r),u.add(j)}}o(.9,"Laying out the events\u2026");let kt=nf.map(N=>{let M=Ph(g,N),q=sf(g,N),rt=Gn(M,M.closed?0:M.s0,0);return{def:N,P:M,par:q,start:rt,km:(M.closed?M.len*M.laps:M.len-M.s0)/1e3,laps:M.closed?N.laps:1,type:N.type}}),ue=(N,M)=>{let q=Hn(512,128,(qt,It,j)=>{qt.clearRect(0,0,It,j),qt.fillStyle="rgba(8,12,22,.78)",qt.fillRect(0,20,It,88),qt.fillStyle=M,qt.fillRect(0,20,10,88),qt.font="italic 900 40px Segoe UI,system-ui,sans-serif",qt.fillStyle="#fff",qt.textAlign="center",qt.fillText(N,It/2+6,76)},{repeat:!1}),rt=new Xr(new or({map:q,depthTest:!1,transparent:!0,fog:!1}));return rt.scale.set(26,6.5,1),rt.renderOrder=20,rt},Bt=kt.map(N=>{let M=new wn,q=N.def.tier===3?16734778:N.def.tier===2?16753194:3790591,rt=xt(q,.6),qt=new ie(new Qn(1.3,1.3,220,18,1,!0).translate(0,110,0),rt);M.add(qt);let It=new ie(new Ts(N.P.hw+1.5,.45,8,48),new Je({color:q,toneMapped:!1}));It.rotation.y=N.start.yaw,It.position.y=0,M.add(It);let j=ue(N.def.name,"#"+new Xt(q).getHexString());return j.position.y=24,M.add(j),M.position.set(N.start.x,N.start.y,N.start.z),u.add(M),{g:M,bm:rt,ring:It,lb:j,e:N}}),Gt=N=>{let M=new wn,q=xt(N,.7);M.add(new ie(new Qn(1.2,1.2,150,12,1,!0).translate(0,75,0),q));let rt=new ie(new Ts(8,.5,8,48),new Je({color:N,toneMapped:!1}));return M.add(rt),M.visible=!1,u.add(M),{g:M,ring:rt,bm:q,c:N}},Qt=Hn(128,128,(N,M,q)=>{N.clearRect(0,0,M,q),N.lineJoin="miter";for(let[rt,qt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])N.strokeStyle=qt,N.lineWidth=rt,N.beginPath(),N.moveTo(34,18),N.lineTo(88,64),N.lineTo(34,110),N.stroke()}),Zt=Array.from({length:8},()=>new Je({map:Qt,transparent:!0,depthWrite:!1,blending:Cn,toneMapped:!1,side:bn,opacity:0})),Se=new kn(6.4,6.4),pe=[0,1].map(()=>{let N=new wn;N.visible=!1;let M=[];for(let q=0;q<8;q++){let rt=new ie(Se,Zt[q]);rt.frustumCulled=!1,N.add(rt),M.push(rt)}return u.add(N),{g:N,arr:M}});function ge(N){let M=[],qt=Math.floor(N.len/6),It=null,j=at=>Gn(N,at,0).yaw;for(let at=0;at<=qt;at++){let Rt=at*6,Vt=br(j(Rt-28),j(Rt+28)),te=Math.abs(Vt);te>.34?((!It||Math.sign(Vt)!==It.sg)&&(It&&M.push(It),It={sg:Math.sign(Vt),best:0,s:Rt}),te>It.best&&(It.best=te,It.s=Rt)):It&&(M.push(It),It=null)}return It&&M.push(It),M.map(at=>{let Rt=Gn(N,at.s,0),Vt=Gn(N,at.s-24,0),te=[Math.sin(Vt.yaw),Math.cos(Vt.yaw)];return{s:at.s,x:Rt.x,z:Rt.z,din:te,left:at.sg>0,mag:at.best}})}function xe(){if(!G||G.state==="done"||!G.P){for(let It of pe)It.g.visible=!1;return}let N=G.P;N.corners||(N.corners=ge(N));let M=N.s0+G.prog,q=N.closed?(M%N.len+N.len)%N.len:M,rt=[];for(let It of N.corners){let j=It.s-q;N.closed&&j<-20&&(j+=N.len),j>-12&&j<230&&rt.push([j,It])}rt.sort((It,j)=>It[0]-j[0]);let qt=At*1.3;for(let It=0;It<2;It++){let j=pe[It],at=rt[It];if(!at){j.g.visible=!1;continue}let Rt=at[1],Vt=at[0],te=N.hw,ee=Rt.left,ve=Rt.din[0],Ee=Rt.din[1],Ae=ee?Ee:-Ee,me=ee?-ve:ve,ce=Math.min(8,Math.ceil((te*2+8)/6.4)),ke=(It===0?1:.6)*ae((230-Vt)/80,0,1)*ae((Vt+12)/14,0,1);j.g.visible=!0;for(let Ze=0;Ze<8;Ze++){let Ke=j.arr[Ze];if(Ze>=ce){Ke.visible=!1;continue}Ke.visible=!0;let Ue=-te+1.6+Ze*6.4,un=Rt.x+ve*(te+3)+Ae*Ue,ii=Rt.z+Ee*(te+3)+me*Ue,Fa=g.H(un,ii)+4.2;Ke.position.set(un,Fa,ii),Ke.rotation.set(0,Math.atan2(-ve,-Ee),0),Ke.scale.set(ee?-1:1,1,1);let Oa=((qt-Ze*.15)%1+1)%1;Zt[Ze].opacity=ke*(.55+.7*Math.pow(1-Oa,2.5))}}}let Te=[Gt(16765754),Gt(3790591),Gt(3790591),Gt(16777215)],Me=(N,M,q,rt)=>{if(!M){N.g.visible=!1;return}N.g.visible=!0,N.g.position.set(M.x,M.y,M.z),N.ring.rotation.y=M.yaw+Math.PI/2*0,N.ring.geometry.dispose(),N.ring.geometry=new Ts(q+1.5,.45,8,48),rt!=null&&(N.ring.material.color.set(rt),N.bm.uniforms.uC.value.set(rt))},Nt=null,be=()=>{Nt?Nt.resume():(Nt=of(),Nt&&(Nt.setMusic(a().music),Nt.setSfx(a().sfx),Nt.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(N=>setTimeout(N,10));let de=512,W=document.createElement("canvas");W.width=W.height=de;{let N=W.getContext("2d"),M=N.createImageData(de,de),q=g.size,rt=M.data;for(let It=0;It<de;It++)for(let j=0;j<de;j++){let at=(j/de-.5)*q,Rt=(It/de-.5)*q,Vt=g.H(at,Rt),te=g.H(at+14,Rt)-g.H(at-14,Rt),ee=ae(1+te*.05,.6,1.4),ve,Ee,Ae;if(Vt<0){let ce=ae(-Vt/40,0,1);ve=De(40,10,ce),Ee=De(110,40,ce),Ae=De(150,80,ce)}else if(Vt<3)ve=206,Ee=190,Ae=140;else if(Vt<140){let ce=Vt/140;ve=De(80,60,ce)*ee,Ee=De(130,96,ce)*ee,Ae=De(70,62,ce)*ee}else{let ce=ae((Vt-140)/200,0,1);ve=De(110,235,ce)*ee,Ee=De(105,235,ce)*ee,Ae=De(98,240,ce)*ee}let me=(It*de+j)*4;rt[me]=ve,rt[me+1]=Ee,rt[me+2]=Ae,rt[me+3]=255}N.putImageData(M,0,0);let qt=(It,j)=>[(It/q+.5)*de,(j/q+.5)*de];for(let It of g.roads)N.beginPath(),It.pts.forEach((j,at)=>{let[Rt,Vt]=qt(j.x,j.z);at?N.lineTo(Rt,Vt):N.moveTo(Rt,Vt)}),It.closed&&N.closePath(),N.lineWidth=It.id==="hwy"?3.2:2.2,N.strokeStyle=It.surface==="dirt"?"#b58a50":It.id==="hwy"?"#ffffff":"#e8e8e8",N.lineJoin="round",N.stroke()}let fn=n.mini.getContext("2d"),Fe=n.mini.width,Ne=(N,M)=>[(N/g.size+.5)*de,(M/g.size+.5)*de],st="menu",oe="home",Yt="roam",Jt=!1,L=null,w=a().tod==="auto"?17.2:+a().tod,Q=0,Et=a().weather==="auto"?0:+a().weather,dt=120,Lt=0,At=0,K=0,ot=C.yaw,Tt=62,F=new V,ut=new V,ht=.8,Ft={thr:0,brk:0,steer:0,hand:0,nitro:0},Pt={},Ht={on:!1},G=null,se={rows:[],state:"load"},bt={diff:"norm",ghost:"none",ttEvent:null},Kt=null,ne=null,Ut=0,Le=0,on=0,Sn=0,li=null,vn=0,Dn=null,fs=0,vi=0,Nn=14,Pi=0,Vn=new Set(i.found),$n=new Set(i.coins),We=(N,M="")=>{let q=document.createElement("div");for(q.className="tt "+M,q.innerHTML=N,n.toasts.appendChild(q),setTimeout(()=>q.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},ci=(N,M,q,rt=1400)=>{n.center.innerHTML=`<div class="big ${q?"sm":""}">${N}</div>${M?`<div class="sub">${M}</div>`:""}`,vi=rt/1e3},Ii=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],Oe=N=>s.fmt(N),Zn=()=>{i.coins=[...$n],i.found=[...Vn],s.save()},Yi=(N,M)=>{M>(i[N]||0)&&(i[N]=M)},Li=()=>{try{return JSON.parse(localStorage.getItem(vf)||"{}")}catch{return{}}},ps=(N,M)=>{try{let q=Li();q[N]=M,localStorage.setItem(vf,JSON.stringify(q))}catch{}},$i=N=>Li()[N]||null,Wn=s.net,hi=()=>!!(Wn&&Wn.ready&&Wn.ready());async function d(N){if(se={rows:[],state:hi()?"load":"off"},!hi())return se;try{se={rows:((await Wn.call("GET","/api/drive/board?track="+encodeURIComponent(N))).rows||[]).map(q=>({pid:q.pid,name:q.name,car:q.car,ms:q.ms,me:!!q.me})),state:"ok"}}catch{se={rows:[],state:"err"}}return se}let v=n.menu;function T(N,M,q){st=st==="menu"||st==="paused"?st:"menu",oe=N,v.className="menu on"+(q?" clear":""),v.innerHTML=M}function b(){v.className="menu",v.innerHTML="",oe=""}let P=()=>`Cash ${Oe(s.money())} \xB7 ${i.coins.length}/${lt.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,O=()=>{st="menu",zt(!1),T("home",df({line:P()}),!0)},Z=()=>{let N=kt.map(M=>({id:M.def.id,name:M.def.name,blurb:M.def.blurb,km:M.km,laps:M.laps,type:M.type,medal:i.medals[M.def.id]||0,best:i.best[M.def.id+":tt"]}));T("events",ff(N,{diff:bt.diff,diffs:nc,diffName:nc.find(M=>M.id===bt.diff).name,carName:B(i.car).name}))},H=async N=>{let M=kt.find(rt=>rt.def.id===N);bt.ttEvent=N;let q=()=>T("tt",pf({id:N,name:M.def.name,par:M.par,best:i.best[N+":tt"],hasLocal:!!$i(N)},se,bt));se={rows:[],state:hi()?"load":"off"},q(),await d(N),oe==="tt"&&q()},X=()=>{let N=B(i.car),M=i.cars[N.id];return{owned:Object.fromEntries(In.map(q=>[q.id,!!i.cars[q.id]])),car:i.car,money:s.money(),prices:In.map(q=>s.price(q.price)),fmt:Oe,lv:M.lv,upPrice:[0,1,2].map(q=>s.price([3e3*(1+N.price[1]/400),60+180*(M.lv[q]+1)**1.6*(1+N.price[1]/800)])),color:M.color}},$=()=>T("garage",mf(X()),!1),ct=()=>T("settings",gf(a())),vt=()=>{let N=Object.values(i.medals).reduce((q,rt)=>q+rt,0),M=[{name:"Event medals",n:N,of:kt.length*3},{name:"Coins",n:i.coins.length,of:lt.coins.length},{name:"Landmarks found",n:Vn.size,of:lt.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:lt.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:lt.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:g.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:In.length},{name:"Races won",n:Object.values(i.wins).reduce((q,rt)=>q+rt,0),of:Math.max(kt.length,1),note:i.races+" started"}];M.forEach(q=>{q.of=Math.max(q.of,q.n,1)}),T("progress",_f({items:M,total:M.reduce((q,rt)=>q+rt.n,0),max:M.reduce((q,rt)=>q+rt.of,0)}))},mt=()=>{st="paused",T("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let N=v.querySelector("canvas"),M=N.getContext("2d"),q=720/de;M.drawImage(W,0,0,720,720);let rt=(j,at)=>{let[Rt,Vt]=Ne(j,at);return[Rt*q,Vt*q]};M.font="700 13px Segoe UI",M.textAlign="center";for(let j of kt){let[at,Rt]=rt(j.start.x,j.start.z);M.fillStyle=j.def.tier===3?"#ff5a3a":j.def.tier===2?"#ffa22a":"#39d6ff",M.beginPath(),M.arc(at,Rt,7,0,Ce),M.fill(),M.strokeStyle="#fff",M.lineWidth=2,M.stroke(),M.fillStyle="#fff",M.strokeStyle="#000",M.lineWidth=3,M.strokeText(j.def.name,at,Rt-12),M.fillText(j.def.name,at,Rt-12)}for(let j of lt.marks){let[at,Rt]=rt(j.x,j.z);M.fillStyle=Vn.has(j.id)?"#9cff9c":"#ffffff55",M.fillRect(at-4,Rt-4,8,8),Vn.has(j.id)&&(M.fillStyle="#fff",M.strokeStyle="#000",M.strokeText(j.name,at,Rt-8),M.fillText(j.name,at,Rt-8))}for(let j of lt.zones){let[at,Rt]=rt(j.x,j.z);M.fillStyle="#ff7a1a",M.beginPath(),M.arc(at,Rt,5,0,Ce),M.fill()}lt.coins.forEach((j,at)=>{if($n.has(at))return;let[Rt,Vt]=rt(j.x,j.z);M.fillStyle="#ffd24a",M.fillRect(Rt-2,Vt-2,4,4)});let[qt,It]=rt(C.x,C.z);M.save(),M.translate(qt,It),M.rotate(-C.yaw+Math.PI),M.fillStyle="#ff2d55",M.strokeStyle="#fff",M.lineWidth=2,M.beginPath(),M.moveTo(0,-11),M.lineTo(8,9),M.lineTo(0,5),M.lineTo(-8,9),M.closePath(),M.fill(),M.stroke(),M.restore()},St=()=>{st==="menu"||st==="paused"||(Yt=st,st="paused",T("pause",wr(st==="paused"&&!!G),!0),v.classList.remove("clear"),v.innerHTML=wr(!!G))},yt=()=>{b(),st=Yt||"roam",zt(!0)},zt=N=>{n.hud.classList.toggle("off",!N||Jt)};function Ot(N){n.fade.style.opacity=1,setTimeout(()=>{N(),n.fade.style.opacity=0},380)}function jt(){be(),b(),Ot(()=>{Pe(),st="roam",zt(!0),Nn=14})}function Dt(N){be();let M=kt.find(q=>q.def.id===N);b(),Ot(()=>{Pe();let q=Gn(M.P,M.P.closed?-14:M.P.s0-14,0);C.reset(g,q.x,q.z,q.yaw),ln(),st="roam",zt(!0)})}function Pe(){if(G){for(let N of G.bots)u.remove(N.model.group);G.gh&&u.remove(G.gh.model.group),G=null}for(let N of Te)N.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function le(){}let ln=()=>{ot=C.yaw,F.set(C.x-Math.sin(ot)*7,C.y+3,C.z-Math.cos(ot)*7)};async function ze(N,M){be();let q=kt.find(Ue=>Ue.def.id===N),rt=q.P,qt=nc.find(Ue=>Ue.id===bt.diff),It=q.def;b();let j=null;if(M==="tt"&&bt.ghost!=="none"){if(bt.ghost==="mine")j=$i(N);else if(bt.ghost==="world"||/^pid:/.test(bt.ghost))try{let Ue=bt.ghost==="world"?(se.rows[0]||{}).pid:bt.ghost.slice(4);Ue!=null&&(j=(await Wn.call("GET","/api/drive/ghost?track="+encodeURIComponent(N)+"&pid="+encodeURIComponent(Ue))).data||null)}catch{We("Couldn't fetch that ghost","red")}j&&!(j.p&&j.p.length>12)&&(j=null)}n.fade.style.opacity=1,await new Promise(Ue=>setTimeout(Ue,380)),Pe(),i.races++,It.tod!=null&&a().tod==="auto"&&(w=It.tod),a().weather==="auto"&&(Et=0);let at=Ch(B(i.car),C.lv),Rt=rt.road.surface==="dirt",Vt=M==="race"?5:0,te=[];G={def:It,e:q,P:rt,kind:M,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:te,gh:null,rec:new tc,lapT:0,laps:[],splits:[],diff:qt,prog:0,rank:1,over:0,ghT:null,ghData:j};let ee=Rt?22:38,ve=Ih(rt,at*.97*(Rt?.8:1),ee,B(i.car).acc*.9,30),Ee=In.filter(Ue=>Ue.speed<=Ch(B(i.car),C.lv)*1.2),Ae=6,me=3,ce=0,ke=Ue=>{let un=Ue>>1,ii=Ue&1?2.7:-2.7;return{s:rt.s0-8-un*9.5,off:ii}};for(let Ue=0;Ue<Ae;Ue++){if(Ue===me)continue;if(te.length>=Vt)break;let un=ke(Ue),ii=Ee[Math.floor(Math.random()*Ee.length)]||In[0],Fa=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Oa=Fa[(ce*3+1)%Fa.length],Gh=Kl(ii,Oa);u.add(Gh.group);let Lf=new Ql(rt,Gh,{name:yf[ce%yf.length],skill:qt.pace*(1-ce*.012)*(.985+Math.random()*.02),lane:un.off,s0:un.s,color:Oa,def:ii});te.push(Lf),ce++}G.bots=te;let Ze=ke(me),Ke=Gn(rt,Ze.s,Ze.off);if(C.reset(g,Ke.x,Ke.z,Ke.yaw),C.nitro=1,ln(),j){let Ue=Kl(B(In[j.car]?In[j.car].id:i.car),"#66f0ff",{ghost:!0});u.add(Ue.group),G.gh=new ec(j,Ue),G.ghT=Un(j,rt),Ue.group.visible=!0}Me(Te[3],Gn(rt,rt.closed?0:rt.s0,0),rt.hw,16777215),st="event",zt(!0),n.fade.style.opacity=0,ne={id:N,kind:M},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',Xn(),Nt&&Nt.beep(!1)}function Un(N,M){let q=[],rt=N.p.length/3,qt=N.hz||8,It=0;for(let j=0;j<M.total;j++){let at=M.cps[j%M.K],Rt=M.hw+9,Vt=-1;for(let te=It;te<rt;te++)if(Math.hypot(N.p[te*3]/10-at.x,N.p[te*3+1]/10-at.z)<Rt){Vt=te;break}Vt<0?q.push(null):(q.push(Vt/qt),It=Vt+1)}return q}function Xn(){if(!G)return;let N=G.P,M=N.hw,q=G.cp<N.total?N.cps[G.cp%N.K]:null,rt=G.cp+1<N.total?N.cps[(G.cp+1)%N.K]:null;Me(Te[0],q,M,G.cp===N.total-1?16777215:16765754),Me(Te[1],rt,M,G.cp+1===N.total-1?16777215:3790591),Te[2].g.visible=!1,G.state!=="count"&&(Te[3].g.visible=!1),q&&Te[0].ring.scale.setScalar(1)}function ni(N){let M=G.P;if(G.state==="count"){let q=Math.ceil(G.cd);G.cd-=N;let rt=Math.ceil(G.cd);G.cd<=0?(G.state="go",G.t=0,G.rec.start(),Te[3].g.visible=!1,ci("GO!",""),Nt&&Nt.beep(!0)):rt!==q&&rt<=3&&rt>0&&(ci(String(rt),G.def.name,!1,900),Nt&&Nt.beep(!1));for(let qt of G.bots)qt.step(N,g,1,!1);return G.gh&&G.gh.update(0,N,g),!1}if(G.state==="go"||G.state==="done"){G.state==="go"&&(G.t+=N);let q=G.prog;for(let rt of G.bots){let qt=rt.s-M.s0,It=qt-q,j=G.diff.id==="hard"?1:ae(1-It/700,.94,1.07);rt.step(N,g,G.kind==="race"?j:1,G.state==="go"||!0)}if(G.state==="go"){G.rec.tick(N,C.x,C.z,C.yaw),G.gh&&G.gh.update(G.t,N,g);for(let ee of G.bots){let ve=C.x-ee.x,Ee=C.z-ee.z,Ae=Math.hypot(ve,Ee);if(Ae<3.1&&Ae>.01&&Math.abs(C.y-ee.y)<2){let me=ve/Ae,ce=Ee/Ae,ke=3.1-Ae;C.x+=me*ke*.75,C.z+=ce*ke*.75;let Ze=(C.vx-Math.sin(ee.yaw)*ee.v)*me+(C.vz-Math.cos(ee.yaw)*ee.v)*ce;if(Ze<0){C.vx-=1.25*Ze*me*.55,C.vz-=1.25*Ze*ce*.55,ee.hit=.7,Ze<-3&&Nt&&Nt.hit(-Ze),K=Math.max(K,Math.min(.6,-Ze*.05));for(let Ke=0;Ke<6;Ke++)it.emit(ee.x+me*1.5,ee.y+.6,ee.z+ce*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let rt=M.cps[G.cp%M.K],qt=M.hw+9;if(Math.hypot(C.x-rt.x,C.z-rt.z)<qt){G.cp++;let ee=G.t;Nt&&Nt.cp();let ve=null;if(G.ghT&&G.ghT[G.cp-1]!=null&&(ve=(ee-G.ghT[G.cp-1])*1e3),G.splits.push(ee),G.cp%M.K===0&&M.closed&&G.cp<M.total){let Ee=ee-G.lapT;G.lapT=ee,G.laps.push(Ee),We(`Lap ${G.cp/M.K} \xB7 ${Ln(Ee*1e3)}`,"cyan")}else G.cp<M.total&&ci(ve!=null?`<span class="${ve<=0?"good":"bad"}">${hf(ve)}</span>`:"Checkpoint","",!0,1e3);if(G.cp>=M.total)return _e(),!0;Xn()}let j=M.cps[G.cp%M.K],at=G.cp?M.cps[(G.cp-1)%M.K]:{x:Gn(M,M.closed?0:M.s0,0).x,z:Gn(M,M.closed?0:M.s0,0).z},Rt=Math.hypot(j.x-at.x,j.z-at.z)||1,Vt=Math.hypot(C.x-j.x,C.z-j.z);G.prog=G.cp*M.seg+ae(1-Vt/Rt,0,1)*M.seg;let te=1;for(let ee of G.bots)(!ee.done&&ee.s-M.s0>G.prog||ee.done)&&te++;G.rank=te}}return!1}function _e(){let N=G.P,M=G.def,q=Math.round(G.t*1e3);G.state="done",G.finalMs=q,Te[0].g.visible=Te[1].g.visible=!1;let rt=[],qt,It=M.name,j=G.kind==="race"?"Race \xB7 "+G.diff.name:"Time trial",at=M.id+":"+G.kind,Rt=i.best[at],Vt=Rt==null||q<Rt;Vt&&(i.best[at]=q);let te=null,ee=0;if(G.kind==="race"){let ve=G.bots.map(me=>({name:me.name,ms:me.done?Math.round(me.finish*1e3):null,est:Math.round((G.t+Math.max(0,N.endS-me.s)/Math.max(12,me.v||20))*1e3)})),Ee=[{name:"You",ms:q,me:!0},...ve.map(me=>({name:me.name,ms:me.ms!=null&&me.ms<q?me.ms:me.est>q?me.est:me.est+q}))].sort((me,ce)=>me.ms-ce.ms),Ae=Ee.findIndex(me=>me.me)+1;te=Ee.map(me=>({name:me.name,ms:me.ms,me:me.me})),qt=["1st","2nd","3rd","4th","5th","6th"][Ae-1]+(Ae===1?" \u{1F3C6}":""),ee=s.pay(M.pay*(v_[Ae-1]||.03)*G.diff.mult),rt.push(`Time ${Ln(q)}${Vt&&Rt!=null?" \xB7 personal best!":""}`,`Prize ${Oe(ee)}`),Ae===1&&(i.wins[M.id]=(i.wins[M.id]||0)+1)}else{let ve=G.e.par,Ee=q<=ve.gold?3:q<=ve.silver?2:q<=ve.bronze?1:0,Ae=i.medals[M.id]||0;qt=Ln(q),rt.push(Ee?["Bronze","Silver","Gold"][Ee-1]+" medal"+(Vt&&Rt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+Ln(ve.bronze));let me=0;for(let ce=Ae+1;ce<=Ee;ce++)me+=__[ce-1]*M.pay;if(Ee>Ae&&(i.medals[M.id]=Ee),ee=s.pay(M.pay*.12+me),rt.push(`Reward ${Oe(ee)}${Ee>Ae?" (medal bonus!)":""}`),Ee>Ae&&Nt&&Nt.medal(),Vt){let ce=G.rec.data(q,Math.max(0,In.findIndex(ke=>ke.id===i.car)),i.cars[i.car].color);rf(ce,q)&&(ps(M.id,ce),pn(M.id,q,ce))}if(G.ghT&&G.gh){let ce=G.gh.d.ms;rt.push(q<ce?`Beat the ghost by ${((ce-q)/1e3).toFixed(2)}s`:`Ghost won by ${((q-ce)/1e3).toFixed(2)}s`)}}s.save(),Zn(),Kt={title:It,sub:j,big:qt,lines:rt,rows:te},setTimeout(()=>{st==="event"&&G&&G.state==="done"&&(st="paused",Yt="roam",T("results",xf(Object.assign({next:null},Kt)),!1))},1800),ci(G.kind==="race"?"FINISH!":Ln(q),"")}async function pn(N,M,q){if(hi())try{let rt=await Wn.call("POST","/api/drive/ghost",{track:N,ms:M,car:B(i.car).name,data:q});rt&&rt.improved&&We(`\u{1F30D} World rank #${rt.rank} on ${an(kt.find(qt=>qt.def.id===N).def.name)}`,"gold")}catch{}}let qn=N=>{if(["INPUT","SELECT","TEXTAREA"].includes(N.target.tagName))return;let M=N.key.toLowerCase();Pt[M]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(M)&&N.preventDefault(),!N.repeat&&Tn(M)},$e=N=>{Pt[N.key.toLowerCase()]=!1};addEventListener("keydown",qn,!0),addEventListener("keyup",$e,!0);let cn=()=>{for(let N in Pt)Pt[N]=!1;(st==="roam"||st==="event")&&St()};addEventListener("blur",cn);function Tn(N){if(be(),N==="escape"){st==="menu"?oe!=="home"&&O():st==="paused"?oe==="pause"||oe==="results"?oe==="pause"&&yt():(oe==="map"||oe==="settings"||oe==="events"||oe==="garage"||oe==="progress"||oe==="tt")&&(G||st==="paused")&&(T("pause",wr(!!G),!0),v.classList.remove("clear")):st==="roam"||st==="event"?St():st==="photo"&&Lh();return}if(st==="roam"||st==="event")if(N==="c")Lt=(Lt+1)%3,We(["Chase camera","Close camera","Hood camera"][Lt]);else if(N==="m")Yt=st,st="paused",mt();else if(N==="h")Jt=!Jt,zt(!0);else if(N==="p")La();else if(N==="n"){if(Nt){let M=(Nt.station()+2)%4-1;Nt.tune(M),a().station=M,We(M<0?"Radio off":"\u{1F4FB} "+Nt.stations[M],"cyan")}}else if(N==="r"){if(st==="event"&&G&&G.state==="count")return;C.respawn(g),C.vx=C.vz=0,ln()}else N==="enter"&&st==="roam"&&Nh()&&(Yt="roam",st="paused",Z());else st==="photo"?N==="p"&&Lh():st==="paused"&&N==="m"&&oe==="map"&&T("pause",wr(!!G),!0)}function La(){L={a:ot+Math.PI,e:.18,d:7},Yt=st,st="photo",zt(!1),We("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function Lh(){L=null,st=Yt==="event"&&G?"event":"roam",zt(!0)}let Ns=null;n.canvas.addEventListener("mousedown",N=>{Ns=[N.clientX,N.clientY]}),addEventListener("mouseup",()=>{Ns=null}),addEventListener("mousemove",N=>{Ns&&L&&(L.a-=(N.clientX-Ns[0])*.005,L.e=ae(L.e+(N.clientY-Ns[1])*.004,-.05,1.3),Ns=[N.clientX,N.clientY])}),n.canvas.addEventListener("wheel",N=>{L&&(L.d=ae(L.d+N.deltaY*.01,3,24),N.preventDefault())},{passive:!1});let Dh={};function Mf(N){let M=Pt,q=M.w||M.arrowup?1:0,rt=M.s||M.arrowdown?1:0,qt=(M.a||M.arrowleft?-1:0)+(M.d||M.arrowright?1:0),It=M[" "]?1:0,j=M.shift?1:0,at=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Rt=>Rt&&Rt.connected);if(at){let Rt=at.axes[0]||0;Math.abs(Rt)>.12&&(qt=ae(Rt*1.15,-1,1));let Vt=at.buttons[7]?at.buttons[7].value:0,te=at.buttons[6]?at.buttons[6].value:0;Vt>.05&&(q=Vt),te>.05&&(rt=te),at.buttons[0]&&at.buttons[0].pressed&&(It=1),(at.buttons[2]&&at.buttons[2].pressed||at.buttons[5]&&at.buttons[5].pressed)&&(j=1);let ee=(ve,Ee)=>{let Ae=at.buttons[ve]&&at.buttons[ve].pressed;Ae&&!Dh[ve]&&Ee(),Dh[ve]=Ae};ee(9,()=>Tn("escape")),ee(3,()=>Tn("r")),ee(4,()=>Tn("c")),ee(8,()=>Tn("m"))}if(a().assist==="1"&&!at){let Rt=C.speed;qt*=1/(1+Rt*.006)}Ft.thr=q,Ft.brk=rt,Ft.steer=qt,Ft.hand=It,Ft.nitro=j}let Nh=()=>{for(let N of Bt)if(Math.hypot(C.x-N.e.start.x,C.z-N.e.start.z)<16)return N;return null},Uh=(N,M,q)=>{switch(N){case"roam":jt();break;case"events":be(),Z();break;case"garage":be(),$();break;case"settings":ct();break;case"progress":vt();break;case"quit":Hh(),s.close();break;case"back":st==="paused"&&(Yt==="roam"||Yt==="event")&&oe!=="home"?(T("pause",wr(!!G),!0),v.classList.remove("clear")):O();break;case"diff":bt.diff=M.id,Z();break;case"race":ze(M.id,"race");break;case"tt":bt.ghost=$i(M.id)?"mine":"none",H(M.id);break;case"ghostsel":bt.ghost=M.id,H(bt.ttEvent);break;case"ghost":bt.ghost="pid:"+M.pid,We("Ghost selected","cyan"),ze(bt.ttEvent,"tt");break;case"ttgo":ze(M.id,"tt");break;case"travel":Dt(M.id);break;case"resume":yt();break;case"restart":ne&&ze(ne.id,ne.kind);break;case"retry":ne&&ze(ne.id,ne.kind);break;case"abandon":b(),Pe(),st="roam",zt(!0);break;case"map":mt();break;case"drive":{i.car=M.id;let rt=i.cars[M.id];k(),C.setUpgrades(rt.lv),Zn(),$();break}case"buy":{let rt=In.find(It=>It.id===M.id),qt=s.price(rt.price);s.spend(qt)&&(i.cars[rt.id]={lv:[0,0,0],color:rt.color},i.car=rt.id,k(),Zn(),Nt&&Nt.medal(),We("\u{1F697} "+rt.name+" is yours!","gold")),$();break}case"upgrade":{let rt=+M.id,qt=X(),It=i.cars[i.car];It.lv[rt]<3&&s.spend(qt.upPrice[rt])&&(It.lv[rt]++,C.setUpgrades(It.lv),Zn(),Nt&&Nt.cp()),$();break}case"paint":{i.cars[i.car].color=M.id,z.setColor(M.id),Zn(),$();break}}};v.addEventListener("click",N=>{let M=N.target.closest("[data-act]");M&&(be(),Uh(M.dataset.act,M.dataset,M))}),v.addEventListener("input",Fh),v.addEventListener("change",Fh);function Fh(N){let M=N.target.dataset&&N.target.dataset.set;if(!M)return;let q=N.target.value;(M==="music"||M==="sfx")&&(q=+q),a()[M]=q,M==="music"&&Nt&&Nt.setMusic(q),M==="sfx"&&Nt&&Nt.setSfx(q),M==="station"&&(a().station=+q,Nt&&Nt.tune(+q)),M==="tod"&&(w=q==="auto"?w:+q),M==="weather"&&(Et=q==="auto"?0:+q),M==="q"&&bf(q),s.save()}function bf(N){h=N==="auto"?c<=4?"med":"high":N,R=h!=="low"&&ic,f=1,A(),p.shadowMap.enabled=h!=="low",_.sun.castShadow=h!=="low",u.traverse(M=>{M.material&&(Array.isArray(M.material)?M.material:[M.material]).forEach(rt=>rt.needsUpdate=!0)})}let ic=!0,sc=new V,y_=new V(0,1,0),Da=0,rc=0,Na=0,Ua=0;function Sf(N){if(C.boost)for(let M of[-1,1]){C.pt(M*C.def.W*.36,.3,-C.def.L/2-.1,Ct);let q=-1,rt=Math.sin(C.yaw),qt=Math.cos(C.yaw);it.emit(Ct.x,Ct.y,Ct.z,rt*q*14+(Math.random()-.5)*2+C.vx*.7,(Math.random()-.3)*1.5,qt*q*14+(Math.random()-.5)*2+C.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function wf(N){let M=C,q=Math.sin(M.yaw),rt=Math.cos(M.yaw),qt=M.speed,It=M.def.W*.46,j=-M.def.L*.3,at=Math.abs(M.slip),Rt=M.grounded&&M.surf!=="asphalt"&&qt>6;for(let Vt=0;Vt<2;Vt++){let te=Vt?1:-1;M.pt(te*It,.05,j,Ct);let ee="r"+Vt;if(M.grounded&&at>2.6&&qt>8&&(M.surf==="asphalt"||M.surf==="dirt")?ft.mark(ee,Ct.x,Ct.y,Ct.z,q,rt,.17,M.surf==="dirt"?.35:ae(at*.1,.25,.7)):ft.release(ee),M.grounded&&(at>3&&qt>8&&M.surf==="asphalt"||ac&&qt>10)&&Math.random()<N*60*ae(at*.12,.2,.8)&&gt.emit(Ct.x,Ct.y+.2,Ct.z,(Math.random()-.5)*2-M.vx*.05,.8+Math.random(),(Math.random()-.5)*2-M.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Rt&&Math.random()<N*60*ae(qt/40,.2,1)){let ve=M.surf==="sand"?[.85,.75,.55]:M.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];gt.emit(Ct.x,Ct.y+.2,Ct.z,(Math.random()-.5)*3-M.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-M.vz*.08,1.1,.7,2.8,ve,.4,-.2,.96)}Q>.3&&M.grounded&&qt>12&&M.surf==="asphalt"&&Math.random()<N*40&&gt.emit(Ct.x,Ct.y+.1,Ct.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(M.impact>5){for(let Vt=0;Vt<10;Vt++)it.emit(M.x,M.y+.7,M.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);Nt&&Nt.hit(M.impact),K=Math.max(K,Math.min(.9,M.impact*.07))}if(M.landed>6){Nt&&Nt.land(M.landed),K=Math.max(K,Math.min(.7,M.landed*.03));for(let Vt=0;Vt<8;Vt++)gt.emit(M.x+(Math.random()-.5)*3,M.y+.2,M.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);M.landed=0}Sf(N)}let ac=!1;function Tf(N){let M=C,q=At,rt=Ef,qt=0;for(let j=0;j<lt.coins.length;j++){let at=lt.coins[j];if($n.has(j))rt.position.set(0,-999,0),rt.scale.setScalar(1e-4);else{rt.position.set(at.x,at.y+Math.sin(q*2+j)*.15,at.z),rt.rotation.set(0,q*2.4+j,0),rt.scale.setScalar(1);let Vt=M.x-at.x,te=M.z-at.z;if(Vt*Vt+te*te<16&&Math.abs(M.y+1-at.y)<4){$n.add(j);let ee=s.pay(1.5);if(Pi=1,Nt&&Nt.coin(),We(`\u{1FA99} Coin ${$n.size}/${lt.coins.length} \xB7 +${Oe(ee)}`,"gold"),$n.size===lt.coins.length){let ve=s.pay(120);We(`\u{1F3C6} All coins found! +${Oe(ve)}`,"gold"),Nt&&Nt.medal()}Zn()}}rt.updateMatrix(),pt.setMatrixAt(j,rt.matrix);let Rt=rt.scale.x;rt.rotation.set(0,0,0),rt.position.y+=20,rt.scale.set(Rt,Rt,Rt),rt.updateMatrix(),wt.setMatrixAt(j,rt.matrix),qt++}pt.instanceMatrix.needsUpdate=!0,wt.instanceMatrix.needsUpdate=!0;for(let j of lt.marks)if(!Vn.has(j.id)&&Math.hypot(M.x-j.x,M.z-j.z)<75){Vn.add(j.id);let at=s.pay(14);Nt&&Nt.medal(),We(`\u{1F4CD} Discovered ${an(j.name)} \xB7 +${Oe(at)}`,"gold"),Zn()}fs-=N;for(let j of lt.traps){let at=M.x-j.x,Rt=M.z-j.z,Vt=at*j.tx+Rt*j.tz;if(Math.abs(-at*j.tz+Rt*j.tx)<j.hw+1&&Math.abs(Vt)<2.2&&M.grounded&&!j.hit){j.hit=!0;let ee=M.speed,ve=i.traps[j.id]||0,Ee=ee*3.6,Ae=Ee>=230?3:Ee>=190?2:Ee>=150?1:0,me=ve*3.6>=230?3:ve*3.6>=190?2:ve*3.6>=150?1:0;n.nfx.style.opacity=0,Af();let ce=0;Ae>me&&(ce=s.pay(10*(Ae-me))),ee>ve&&(i.traps[j.id]=ee),We(`\u{1F4F8} ${an(j.name)}: ${Math.round(ee*Ii()[1])} ${Ii()[0]} ${"\u2605".repeat(Ae)}${"\u2606".repeat(3-Ae)}${ce?" \xB7 +"+Oe(ce):""}`,"cyan"),Nt&&Nt.cp(),Zn()}Math.abs(Vt)>12&&(j.hit=!1)}if(M.drifting)Le+=N,Ut+=N*Math.abs(M.slip)*Math.min(M.speed,40)*(1+Le*.3)*.9,Sn=0,M.nitro=Math.min(1,M.nitro+N*.06);else if(Ut>0){if(Sn+=N,M.impact>4||!M.grounded&&Sn>.4)Ut=0,Le=0,Sn=0;else if(Sn>1.1){if(Ut>250){if(on+=Ut,li)vn+=Ut;else{let j=s.pay(Ut/500);We(`\u{1F300} Drift ${Math.round(Ut)} pts \xB7 +${Oe(j)}`,"cyan")}Yi("driftBest",Math.round(Ut))}Ut=0,Le=0,Sn=0}}let It=null;for(let j of lt.zones)Math.hypot(M.x-j.x,M.z-j.z)<j.r&&(It=j);if(It&&!li)li=It,vn=0,We(`\u{1F300} ${an(It.name)} \u2014 drift for points! Best ${Math.round(i.zones[It.id]||0)}`,"cyan");else if(!It&&li){let j=li;li=null,Ut>250&&(vn+=Ut,Ut=0);let at=i.zones[j.id]||0;if(vn>300){let Rt=vn>=16e3?3:vn>=8e3?2:vn>=3e3?1:0,Vt=at>=16e3?3:at>=8e3?2:at>=3e3?1:0,te=s.pay(vn/600+20*Math.max(0,Rt-Vt));vn>at&&(i.zones[j.id]=Math.round(vn)),We(`\u{1F300} ${an(j.name)}: ${Math.round(vn)} pts ${"\u2605".repeat(Rt)}${"\u2606".repeat(3-Rt)} \xB7 +${Oe(te)}`,"gold"),Zn()}vn=0}if(!M.grounded&&!Dn&&M.airT>.12&&(Dn={x:M.x,z:M.z,t:0}),Dn&&(Dn.t+=N,M.grounded)){let j=Math.hypot(M.x-Dn.x,M.z-Dn.z);if(Dn.t>.7&&j>22){let at=null,Rt=60;for(let Vt of g.items.jumps){let te=Math.hypot(Dn.x-Vt.x,Dn.z-Vt.z);te<Rt&&(Rt=te,at=Vt)}if(at){let Vt=i.jumps[at.id]||0,te=0;j>Vt+3&&(i.jumps[at.id]=j,te=s.pay(6+j/8)),We(`\u{1F680} ${an(at.name)}: ${Math.round(j)} m air${te?" \xB7 +"+Oe(te):""}`,"gold"),Zn()}else We(`\u{1F680} ${Math.round(j)} m air`,"cyan")}Dn=null}}let Ef=new qe,Us=document.createElement("div");Us.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(Us);let Af=()=>{Us.style.transition="none",Us.style.opacity=.7,requestAnimationFrame(()=>{Us.style.transition="opacity .45s",Us.style.opacity=0})},Zi=new V;function Rf(N){let M=C,q=M.speed;if(st==="menu"||st==="paused"&&(oe==="garage"||oe==="home"||oe==="events"||oe==="tt"||oe==="results"&&!1)){ht+=N*.28;let Rt=7.2+(oe==="garage"?.6:.8),Vt=ht+(oe==="garage"?.9:0);Zi.set(M.x+Math.sin(Vt)*Rt,M.y+1.9+Math.sin(ht*.5)*.35,M.z+Math.cos(Vt)*Rt),F.lerp(Zi,Math.min(1,N*3)),ut.set(M.x,M.y+.7,M.z),m.position.copy(F),m.lookAt(ut),Tt+=(48-Tt)*Math.min(1,N*4),m.fov=Tt,m.updateProjectionMatrix();return}if(st==="photo"&&L){Zi.set(M.x+Math.sin(L.a)*Math.cos(L.e)*L.d,M.y+1+Math.sin(L.e)*L.d,M.z+Math.cos(L.a)*Math.cos(L.e)*L.d),F.lerp(Zi,Math.min(1,N*8)),m.position.copy(F),m.lookAt(M.x,M.y+.8,M.z),Tt+=(45-Tt)*Math.min(1,N*5),m.fov=Tt,m.updateProjectionMatrix();return}let rt=q>4?Math.atan2(M.vx,M.vz):M.yaw,qt=M.yaw+br(M.yaw,rt)*(M.fwd>0?.5:0);ot+=br(ot,qt)*Math.min(1,N*(q>5?4.2:2));let It=M.boost?1:0,j=(Lt===2?74:60)+ae(q,0,90)*.26+It*11;Tt+=(j-Tt)*Math.min(1,N*3);let at=0;if(a().shake==="1"&&(at=K*.35+(M.grounded?ae(q/80,0,1)*(M.surf==="asphalt"?.008:.05):0)+It*.02),K=Math.max(0,K-N*2.2),Lt===2){M.pt(0,M.def.H*.95,M.def.L*.12,Ct),m.position.set(Ct.x,Ct.y,Ct.z);let Rt=sc.set(Math.sin(M.yaw)*30,0,Math.cos(M.yaw)*30).add(m.position);Rt.y+=-M.pitch*14,m.lookAt(Rt),m.rotateZ(-M.roll*.6),z.group.visible=!1}else{z.group.visible=!0;let Rt=(Lt===1?5:6.6)+ae(q*.018,0,1.6)+It*.6,Vt=(Lt===1?1.7:2.3)+ae(q*.004,0,.5);Zi.set(M.x-Math.sin(ot)*Rt,M.y+Vt,M.z-Math.cos(ot)*Rt),F.x+=(Zi.x-F.x)*Math.min(1,N*14),F.z+=(Zi.z-F.z)*Math.min(1,N*14),F.y+=(Zi.y-F.y)*Math.min(1,N*6);let te=g.H(F.x,F.z)+.9;F.y<te&&(F.y=te),m.position.copy(F),ut.set(M.x+Math.sin(ot)*3.5,M.y+1.1+(Lt===1?.2:.5),M.z+Math.cos(ot)*3.5),m.lookAt(ut)}at>.001&&(m.position.x+=(Math.random()-.5)*at,m.position.y+=(Math.random()-.5)*at,m.position.z+=(Math.random()-.5)*at),m.fov=Tt,m.updateProjectionMatrix()}function Cf(N){let M=C,[q,rt]=Ii(),qt=ae(M.speed/(M.def.speed*Ia(M.lv).eng),0,1.1)*5.4,It=Math.min(6,1+Math.floor(qt));uf(n.speedo,{speed:M.speed*rt,unit:q,rpm:qt%1*.8+.2+(M.boost?.1:0),nitro:M.nitro,boost:M.boost,gear:M.fwd<-.6?"R":M.speed<.6?"N":String(It),drift:Ut>60?Math.round(Ut):0}),n.nfx.style.opacity=M.boost?1:0,n.vig.style.opacity=.3+ae(M.speed/90,0,.5);let j=fn,at=Fe,Rt=at/2/330*(de/g.size)*(g.size/1)/1;j.setTransform(1,0,0,1,0,0),j.clearRect(0,0,at,at),j.save(),j.translate(at/2,at/2),j.rotate(M.yaw+Math.PI);let Vt=at/2/330,te=de/g.size;j.scale(Vt/te,Vt/te);let[ee,ve]=Ne(M.x,M.z);j.translate(-ee,-ve),j.drawImage(W,0,0);let Ee=1/(Vt/te),Ae=(ke,Ze,Ke,Ue)=>{let[un,ii]=Ne(ke,Ze);j.fillStyle=Ue,j.beginPath(),j.arc(un,ii,Ke*Ee*1,0,Ce),j.fill()};if(G&&G.state!=="done"){let ke=G.P;j.beginPath();for(let Ke=0;Ke<ke.n;Ke+=2){let[Ue,un]=Ne(ke.X[Ke],ke.Z[Ke]);Ke?j.lineTo(Ue,un):j.moveTo(Ue,un)}j.lineWidth=6*Ee,j.strokeStyle="rgba(255,214,58,.9)",j.stroke();let Ze=ke.cps[G.cp%ke.K];G.cp<ke.total&&Ae(Ze.x,Ze.z,8,"#fff");for(let Ke of G.bots)Ae(Ke.x,Ke.z,6,"#ff4d4d");G.gh&&G.gh._o&&Ae(G.gh._o.x,G.gh._o.z,6,"#66f0ff")}else{for(let ke of Bt)Ae(ke.e.start.x,ke.e.start.z,9,ke.e.def.tier===3?"#ff5a3a":ke.e.def.tier===2?"#ffa22a":"#39d6ff");lt.coins.forEach((ke,Ze)=>{!$n.has(Ze)&&Math.hypot(ke.x-M.x,ke.z-M.z)<330&&Ae(ke.x,ke.z,4,"#ffd24a")})}if(j.restore(),j.fillStyle="#ff2d55",j.strokeStyle="#fff",j.lineWidth=2,j.beginPath(),j.moveTo(at/2,at/2-14),j.lineTo(at/2+10,at/2+11),j.lineTo(at/2,at/2+6),j.lineTo(at/2-10,at/2+11),j.closePath(),j.fill(),j.stroke(),G&&G.state!=="count"||G&&G.state==="count"){let ke=n.topl.querySelector(".pos b"),Ze=n.topl.querySelector(".lap b"),Ke=n.topl.querySelector(".tim b"),Ue=n.topl.querySelector(".tim .d");if(ke){let un=G.P;ke.textContent=G.kind==="race"?G.rank+" / "+(G.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=G.kind==="race"?"Position":"Time trial",Ze.textContent=un.closed?Math.min(un.laps,Math.floor(G.cp/un.K)+1)+" / "+un.laps:"CP "+Math.min(G.cp+1,un.total)+"/"+un.total,Ke.textContent=Ln(G.state==="done"?G.finalMs:G.t*1e3);let ii=i.best[G.def.id+":"+G.kind];Ue.innerHTML=ii!=null?"Best "+Ln(ii):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${Oe(s.money())}</div><div class="chip">\u{1FA99} ${$n.size}/${lt.coins.length}</div>`+(Nt&&Nt.station()>=0?`<div class="chip">\u{1F4FB} ${Nt.stations[Nt.station()]}</div>`:"");let me=st==="roam"?Nh():null,ce="";me?ce=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${an(me.e.def.name)}\u201D</div>`:Nn>0&&st==="roam"&&(ce="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==ce&&(n.botl.dataset.h=ce,n.botl.innerHTML=ce),n.botl.style.opacity=ce?1:0}function Oh(N){a().tod==="auto"?w=(w+N*(24/900))%24:w=+a().tod,a().weather==="auto"?(dt-=N,dt<=0&&(dt=80+Math.random()*160,Et=Math.random()<.3?.4+Math.random()*.6:0)):Et=+a().weather,Q+=(Et-Q)*Math.min(1,N*.25)}let Bh=performance.now(),zh=!0,oc=0,Pf=0;function kh(N){if(!zh)return;oc=requestAnimationFrame(kh);let M=Math.min(.05,(N-Bh)/1e3);if(Bh=N,At+=M,Pf++,Da+=M,rc++,Da>4){let at=rc/Da;Da=0,rc=0,a().q==="auto"&&st!=="menu"&&(at<30?(Na++,Na>=2&&(Na=0,f>.65?(f=Math.max(.6,f-.15),A()):R?R=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,_.sun.castShadow=!1,u.traverse(Rt=>{Rt.material&&(Array.isArray(Rt.material)?Rt.material:[Rt.material]).forEach(te=>te.needsUpdate=!0)})))):Na=0)}let q=st==="roam"||st==="event";Mf(M);let rt=st==="event"&&G&&(G.state==="count"||G.state==="done");if(Oh(M),q||st==="menu"||st==="paused"||st==="photo"){if(q){let at=rt?G.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:Ft;if(C.brakeOn=at.brk>0&&C.fwd>1||at.hand?1:0,ac=at.brk>.8&&C.fwd>20&&C.grounded,st==="event"&&G&&G.state==="count")C.sync(M);else{let Rt=C.x,Vt=C.z;C.step(M,at,g,{rain:Q,noNitro:!1}),i.odo+=Math.hypot(C.x-Rt,C.z-Vt)}if(C.water){Nt&&Nt.splash();for(let Vt=0;Vt<24;Vt++)it.emit(C.x,.2,C.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);We("\u{1F30A} Splash! Back on the road","cyan");let Rt=C.lastSafe;C.reset(g,Rt.x,Rt.z,Rt.yaw),ln()}if(st==="event"&&G&&ni(M),Tf(M),wf(M),Nn>0&&(Nn-=M*(C.speed>5?1:.2)),vi>0&&(vi-=M,vi<=0&&(n.center.innerHTML="")),Ua+=M,Ua>.033&&(Ua=0,Jt||Cf(M)),Nt){let Rt=ae(C.speed/(C.def.speed*Ia(C.lv).eng),0,1.1)*5.4;Nt.update(Rt%1*.8+.2+(C.boost?.12:0),Ft.thr,C.speed,C.grounded?ae((Math.abs(C.slip)-2)/8,0,1)+(ac?.4:0):0,C.boost,C.surf,!rt||!0,1)}}else if(st==="paused"||st==="menu"){if(C.sync(M),Nt&&Nt.update(.2,0,0,0,!1,"asphalt",!1),st==="paused"&&G&&G.state==="done")for(let at of G.bots)at.step(M,g,1,!0);st==="menu"&&Ua++}st==="photo"&&C.sync(M)}let qt=.28+Q*.55,It=x.update(w,qt,Q,M,m.position,!1);_.update(It,Q,sc.set(C.x,C.y,C.z));let j=It.night;g.mats.windows&&"emissiveIntensity"in g.mats.windows&&(g.mats.windows.emissiveIntensity=j*1.4),nt&&(nt.visible=tt.visible=j>.25,tt.material.opacity=ae((j-.2)*.9,0,.7));{let at=ae((j-.15)*1.5+(Q>.5?.4:0),0,1);if(z.setLights(at>.3),z.setNight(at,C.brakeOn),G)for(let Rt of G.bots)Rt.model.setLights(at>.3),Rt.model.setNight(at,0)}Y.intensity=ae((j-.2)*1.4,0,1)*1800,Y.intensity>0&&(C.pt(0,.7,2,Ct),Y.position.set(Ct.x,Ct.y,Ct.z),C.pt(0,.2,40,Ct),Y.target.position.set(Ct.x,Ct.y,Ct.z),Y.target.updateMatrixWorld()),g.seaTex&&g.seaTex.forEach((at,Rt)=>{at.offset.x=At*(Rt?-.004:.003),at.offset.y=At*(Rt?.002:.004)}),g.treeTime.value=At,g.windmillBlades&&(g.windmillBlades.rotation.z=At*.6);for(let at of Bt)at.bm.uniforms.uT.value=At,at.ring.rotation.z=At*.5,at.g.visible=(st!=="event"||!G)&&st!=="menu",at.lb.visible=Math.hypot(C.x-at.e.start.x,C.z-at.e.start.z)<1400,at.lb.scale.setScalar(Math.max(1,Math.hypot(m.position.x-at.e.start.x,m.position.z-at.e.start.z)/160));for(let at of Te)at.bm.uniforms.uT.value=At;if(xe(),Rf(M),gt.update(M,m.fov,p.domElement.height),it.update(M,m.fov,p.domElement.height),Mt.update(At,m.position,Q,sc.set(C.vx,C.vy,C.vz)),R&&ic){if(S.render(),y<4&&(y++,y===4)){let at=p.getContext(),Rt=new Uint8Array(8);at.readPixels(Math.floor(at.drawingBufferWidth/2),Math.floor(at.drawingBufferHeight/2),1,1,at.RGBA,at.UNSIGNED_BYTE,Rt),Rt[3]===0&&(ic=!1,R=!1)}}else p.render(u,m)}let If=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),O(),st="menu"};Oh(0),x.update(w,.3,0,0,m.position,!0),ln(),m.position.copy(F);try{p.compile(u,m)}catch{}oc=requestAnimationFrame(kh),If();function Hh(){zh=!1,cancelAnimationFrame(oc),removeEventListener("keydown",qn,!0),removeEventListener("keyup",$e,!0),removeEventListener("resize",A),removeEventListener("blur",cn),Nt&&Nt.dispose();try{p.dispose(),S.dispose()}catch{}e.remove(),s.save()}return{destroy:Hh,debug:{W:g,scene:u,camera:m,player:C,renderer:p,comp:S,get ev(){return G},startEvent:ze,startRoam:jt,act:Uh,EV:kt,COL:lt,setTod:N=>{w=N,a().tod=String(N)},get mode(){return st},keys:Pt,openGarage:$,openEvents:Z,sky:x,lights:_,onKey:Tn,get photo(){return L}}}}export{Db as boot};
