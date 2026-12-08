var yu=0,Hc=1,Mu=2;var Ts=1,bu=2,fr=3,as=0,gn=1,An=2,Vi=0,os=1,Gn=2,Gc=3,Vc=4,Su=5;var Es=100,wu=101,Tu=102,Eu=103,Au=104,Ru=200,Cu=201,Pu=202,Iu=203,Wc=204,Xc=205,Lu=206,Du=207,Nu=208,Uu=209,Fu=210,Ou=211,Bu=212,zu=213,ku=214,uo=0,fo=1,po=2,tr=3,mo=4,go=5,xo=6,_o=7,Xo=0,Hu=1,Gu=2,Ri=0,la=1,ca=2,ha=3,As=4,ua=5,da=6,fa=7;var qc=300,Rs=301,pr=302,qo=303,Yo=304,ts=1e3,bi=1001,vo=1002,Sn=1003,Vu=1004;var pa=1005;var kn=1006,$o=1007;var Wi=1008;var Xn=1009,Yc=1010,$c=1011,mr=1012,Zo=1013,mi=1014,oi=1015,xn=1016,Jo=1017,Ko=1018,Cs=1020,Zc=35902,Jc=35899,Kc=1021,Qc=1022,gi=1023,ki=1026,Xi=1027,Qo=1028,jo=1029,ls=1030,tl=1031;var el=1033,ma=33776,ga=33777,xa=33778,_a=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,va=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,_l=37814,vl=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,ya=36285,Il=36286;var Nr=2300,yo=2301,co=2302,Lc=2303,Dc=2400,Nc=2401,Uc=2402;var Wu=3200;var Ma=0,Xu=1,xi="",zn="srgb",Ur="srgb-linear",Fr="linear",Ne="srgb";var ho=7680;var qu=519,Yu=512,$u=513,Zu=514,jc=515,Ju=516,Ku=517,th=518,eh=519,nh=35044,cs=35048;var ih="300 es",ri=2e3,er=2001;function Af(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qu(){let s=Or("canvas");return s.style.display="block",s}var Bh={},nr=null;function Br(...s){let t="THREE."+s.shift();nr?nr("log",t,...s):console.log(t,...s)}function ju(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function re(...s){s=ju(s);let t="THREE."+s.shift();if(nr)nr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ue(...s){s=ju(s);let t="THREE."+s.shift();if(nr)nr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function xs(...s){let t=s.join(" ");t in Bh||(Bh[t]=!0,re(...s))}function td(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ed={[uo]:uo,[po]:xo,[mo]:mo,[tr]:go,[fo]:fo,[xo]:po,[_o]:_o,[go]:tr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,zr=180/Math.PI;function Ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Se(s,t,e){return Math.max(t,Math.min(e,s))}function Cf(s,t){return(s%t+t)%t}function ac(s,t,e){return(1-e)*s+e*t}function nd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ll(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(s,t){if(t.constructor===Float32Array)return s;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function sd(s,t){if(t.constructor===Float32Array)return s;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var qt=ch,wi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==p||c!==u||h!==m){let g=l*p+c*u+h*m+f*_;g<0&&(p=-p,u=-u,m=-m,_=-_,g=-g);let x=1-o;if(g<.9995){let M=Math.acos(g),L=Math.sin(M);x=Math.sin(x*M)/L,o=Math.sin(o*M)/L,l=l*x+p*o,c=c*x+u*o,h=h*x+m*o,f=f*x+_*o}else{l=l*x+p*o,c=c*x+u*o,h=h*x+m*o,f=f*x+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*p,t[e+1]=l*m+h*p+c*f-o*u,t[e+2]=c*m+h*u+o*p-l*f,t[e+3]=h*m-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"YXZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"ZXY":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"ZYX":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"YZX":this._x=p*h*f+c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f-p*u*m;break;case"XZY":this._x=p*h*f-c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f+p*u*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var G=hh,oc=new G,zh=new wi,uh=class uh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],m=n[8],_=i[0],g=i[3],x=i[6],M=i[1],L=i[4],E=i[7],N=i[2],C=i[5],v=i[8];return r[0]=a*_+o*M+l*N,r[3]=a*g+o*L+l*C,r[6]=a*x+o*E+l*v,r[1]=c*_+h*M+f*N,r[4]=c*g+h*L+f*C,r[7]=c*x+h*E+f*v,r[2]=p*_+u*M+m*N,r[5]=p*g+u*L+m*C,r[8]=p*x+u*E+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,m=e*f+n*p+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=p*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var pe=uh,lc=new pe,kh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let s={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?Fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ur]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),s}var Ae=Pf();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Or("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(cc(i[a].image)):r.push(cc(i[a]))}else r=cc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Lf=0,hc=new G,Hn=class s extends Si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=kn,a=Wi,o=gi,l=Xn,c=s.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ps(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=qc;Hn.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],m=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,E=(u+1)/2,N=(x+1)/2,C=(h+p)/4,v=(f+_)/4,A=(m+g)/4;return L>E&&L>N?L<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(L),i=C/n,r=v/n):E>N?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=C/i,r=A/i):N<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(N),n=v/r,i=A/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-_)/M,this.z=(p-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var Qe=dh,bo=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wo=class Wo{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,m,_,g)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,m,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,m=c*h,_=c*f;e[0]=p+_*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,m=c*h,_=c*f;e[0]=p-_*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=p*c+_,e[1]=l*f,e[5]=_*c+p,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-p*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=p-_*f}else if(t.order==="XZY"){let p=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+_,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Nf)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Zi.crossVectors(n,Kn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Zi.crossVectors(n,Kn)),Zi.normalize(),Ua.crossVectors(Kn,Zi),i[0]=Zi.x,i[4]=Ua.x,i[8]=Kn.x,i[1]=Zi.y,i[5]=Ua.y,i[9]=Kn.y,i[2]=Zi.z,i[6]=Ua.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],m=n[2],_=n[6],g=n[10],x=n[14],M=n[3],L=n[7],E=n[11],N=n[15],C=i[0],v=i[4],A=i[8],z=i[12],P=i[1],B=i[5],k=i[9],q=i[13],F=i[2],Y=i[6],tt=i[10],K=i[14],_t=i[3],it=i[7],mt=i[11],vt=i[15];return r[0]=a*C+o*P+l*F+c*_t,r[4]=a*v+o*B+l*Y+c*it,r[8]=a*A+o*k+l*tt+c*mt,r[12]=a*z+o*q+l*K+c*vt,r[1]=h*C+f*P+p*F+u*_t,r[5]=h*v+f*B+p*Y+u*it,r[9]=h*A+f*k+p*tt+u*mt,r[13]=h*z+f*q+p*K+u*vt,r[2]=m*C+_*P+g*F+x*_t,r[6]=m*v+_*B+g*Y+x*it,r[10]=m*A+_*k+g*tt+x*mt,r[14]=m*z+_*q+g*K+x*vt,r[3]=M*C+L*P+E*F+N*_t,r[7]=M*v+L*B+E*Y+N*it,r[11]=M*A+L*k+E*tt+N*mt,r[15]=M*z+L*q+E*K+N*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],m=t[3],_=t[7],g=t[11],x=t[15],M=l*u-c*p,L=o*u-c*f,E=o*p-l*f,N=a*u-c*h,C=a*p-l*h,v=a*f-o*h;return e*(_*M-g*L+x*E)-n*(m*M-g*N+x*C)+i*(m*L-_*N+x*v)-r*(m*E-_*C+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],m=t[12],_=t[13],g=t[14],x=t[15],M=e*o-n*a,L=e*l-i*a,E=e*c-r*a,N=n*l-i*o,C=n*c-r*o,v=i*c-r*l,A=h*_-f*m,z=h*g-p*m,P=h*x-u*m,B=f*g-p*_,k=f*x-u*_,q=p*x-u*g,F=M*q-L*k+E*B+N*P-C*z+v*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/F;return t[0]=(o*q-l*k+c*B)*Y,t[1]=(i*k-n*q-r*B)*Y,t[2]=(_*v-g*C+x*N)*Y,t[3]=(p*C-f*v-u*N)*Y,t[4]=(l*P-a*q-c*z)*Y,t[5]=(e*q-i*P+r*z)*Y,t[6]=(g*E-m*v-x*L)*Y,t[7]=(h*v-p*E+u*L)*Y,t[8]=(a*k-o*P+c*A)*Y,t[9]=(n*P-e*k-r*A)*Y,t[10]=(m*C-_*E+x*M)*Y,t[11]=(f*E-h*C-u*M)*Y,t[12]=(o*z-a*B-l*A)*Y,t[13]=(e*B-n*z+i*A)*Y,t[14]=(_*L-m*N-g*M)*Y,t[15]=(h*N-f*L+p*M)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,m=r*f,_=a*h,g=a*f,x=o*f,M=l*c,L=l*h,E=l*f,N=n.x,C=n.y,v=n.z;return i[0]=(1-(_+x))*N,i[1]=(u+E)*N,i[2]=(m-L)*N,i[3]=0,i[4]=(u-E)*C,i[5]=(1-(p+x))*C,i[6]=(g+M)*C,i[7]=0,i[8]=(m+L)*v,i[9]=(g-M)*v,i[10]=(1-(p+_))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(i[0],i[1],i[2]).length(),o=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===ri)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===er)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===ri)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===er)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wo.prototype.isMatrix4=!0;var Fe=Wo,Fs=new G,hi=new Fe,Df=new G(0,0,0),Nf=new G(1,1,1),Zi=new G,Ua=new G,Kn=new G,Gh=new Fe,Vh=new wi,Ti=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,Wh=new G,Os=new wi,Di=new Fe,Fa=new G,wr=new G,Ff=new G,Of=new wi,Xh=new G(1,0,0),qh=new G(0,1,0),Yh=new G(0,0,1),$h={type:"added"},Bf={type:"removed"},Bs={type:"childadded",child:null},uc={type:"childremoved",child:null},Xe=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ti,n=new wi,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new pe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(wr,Fa,this.up):Di.lookAt(Fa,wr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(Di),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new G(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&p>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function dc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=Cf(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,i),this}setStyle(t,e=zn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let n=rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return Ae.workingToColorSpace(Cn.copy(this),t),Math.round(Se(Cn.r*255,0,255))*65536+Math.round(Se(Cn.g*255,0,255))*256+Math.round(Se(Cn.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,r=Cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=zn){Ae.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,i=Cn.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Oa);let n=ac(Ji.h,Oa.h,e),i=ac(Ji.s,Oa.s,e),r=ac(Ji.l,Oa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Gt;Gt.NAMES=rd;var Gr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new G,Ni=new G,fc=new G,Ui=new G,zs=new G,ks=new G,Zh=new G,pc=new G,mc=new G,gc=new G,xc=new Qe,_c=new Qe,vc=new Qe,Bi=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ui.subVectors(i,e),Ni.subVectors(n,e),fc.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Ni),l=ui.dot(fc),c=Ni.dot(Ni),h=Ni.dot(fc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return xc.setScalar(0),_c.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),Ni.subVectors(t,e),ui.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ui.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;zs.subVectors(i,n),ks.subVectors(r,n),pc.subVectors(t,n);let l=zs.dot(pc),c=ks.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,i);let h=zs.dot(mc),f=ks.dot(mc);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(zs,a);gc.subVectors(t,r);let u=zs.dot(gc),m=ks.dot(gc);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ks,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Zh.subVectors(r,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Zh,o);let x=1/(g+_+p);return a=_*x,o=p*x,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),za.subVectors(this.max,Tr),Hs.subVectors(t.a,Tr),Gs.subVectors(t.b,Tr),Vs.subVectors(t.c,Tr),Ki.subVectors(Gs,Hs),Qi.subVectors(Vs,Gs),fs.subVectors(Hs,Vs);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-fs.z,fs.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,fs.z,0,-fs.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-fs.y,fs.x,0];return!yc(e,Hs,Gs,Vs,za)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,Hs,Gs,Vs,za))?!1:(ka.crossVectors(Ki,Qi),e=[ka.x,ka.y,ka.z],yc(e,Hs,Gs,Vs,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],di=new G,Ba=new Ei,Hs=new G,Gs=new G,Vs=new G,Ki=new G,Qi=new G,fs=new G,Tr=new G,za=new G,ka=new G,ps=new G;function yc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ps.fromArray(s,r);let o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new G,Ha=new qt,kf=0,We=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sd(t,this.array)}};var vs=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=new Ei,Er=new G,Mc=new G,Ai=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Er,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Mc)),this.expandByPoint(Er.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gf=0,si=new Fe,bc=new Xe,Ws=new G,Qn=new Ei,Ar=new Ei,bn=new G,ze=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?ys:vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Qn.min,Ar.min),Qn.expandByPoint(bn),bn.addVectors(Qn.max,Ar.max),Qn.expandByPoint(bn)):(Qn.expandByPoint(Ar.min),Qn.expandByPoint(Ar.max))}Qn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),bn.add(Ws)),i=Math.max(i,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new G,l[z]=new G;let h=new G,f=new G,p=new G,u=new qt,m=new qt,_=new qt,g=new G,x=new G;function M(z,P,B){c[z]=c[P]=c[B]=1,h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,B),u.fromBufferAttribute(r,z),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,B),f.sub(h),p.sub(h),m.sub(u),_.sub(u);let k=1/(m.x*_.y-_.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(k),x.copy(p).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(k),o[z].add(g),o[P].add(g),o[B].add(g),l[z].add(x),l[P].add(x),l[B].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let z=0,P=L.length;z<P;++z){let B=L[z],k=B.start,q=B.count;for(let F=k,Y=k+q;F<Y;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let E=new G,N=new G,C=new G,v=new G;function A(z){C.fromBufferAttribute(i,z),v.copy(C);let P=o[z];E.copy(P),E.sub(C.multiplyScalar(C.dot(P))).normalize(),N.crossVectors(v,P);let k=N.dot(l[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,k)}for(let z=0,P=n.count;z<P;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let p=0,u=t.count;p<u;p+=3){let m=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let x=0;x<h;x++)p[m++]=c[u++]}return new We(p,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ps()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Bn=new G,rr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):id(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sd(t,this.data.array)}},Sc=new G,Vf=new G,Wf=new pe,fi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Sc.subVectors(n,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wf.getNormalMatrix(t),i=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xf=0,ai=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=os,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ar=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Rr=new G,qs=new G,Ys=new G,$s=new qt,Cr=new qt,ad=new Fe,Ga=new G,Pr=new G,Va=new G,Kh=new qt,wc=new qt,Qh=new qt,Wr=class extends Xe{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new rr(n,3,0,!1)),Xs.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Wa(Ga.set(-.5,-.5,0),Ys,a,qs,i,r),Wa(Pr.set(.5,-.5,0),Ys,a,qs,i,r),Wa(Va.set(.5,.5,0),Ys,a,qs,i,r),Kh.set(0,0),wc.set(1,0),Qh.set(1,1);let o=t.ray.intersectTriangle(Ga,Pr,Va,!1,Rr);if(o===null&&(Wa(Pr.set(-.5,.5,0),Ys,a,qs,i,r),wc.set(0,1),o=t.ray.intersectTriangle(Ga,Va,Pr,!1,Rr),o===null))return;let l=t.ray.origin.distanceTo(Rr);l<t.near||l>t.far||e.push({distance:l,point:Rr.clone(),uv:Bi.getInterpolation(Rr,Ga,Pr,Va,Kh,wc,Qh,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wa(s,t,e,n,i,r){$s.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Cr.x=r*$s.x-i*$s.y,Cr.y=i*$s.x+r*$s.y):Cr.copy($s),s.copy(t),s.x+=Cr.x,s.y+=Cr.y,s.applyMatrix4(ad)}var Oi=new G,Tc=new G,Xa=new G,qa=new G,or=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-a*a),f,p,u,m;if(h>0)if(f=a*l-o,p=a*o-l,m=r*h,f>=0)if(p>=-m)if(p<=m){let _=1/h;f*=_,p*=_,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Tc).addScaledVector(Xa,p),u}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,x=n.x-a.x,M=n.y-a.y,L=n.z-a.z,E=Math.abs(l),N=Math.abs(c),C=Math.abs(h),v,A,z,P,B,k,q,F,Y,tt,K,_t;if(E>=N&&E>=C?(z=l,k=f,Y=m,_t=x,l>=0?(v=c,A=h,P=p,B=u,q=_,F=g,tt=M,K=L):(v=h,A=c,P=u,B=p,q=g,F=_,tt=L,K=M)):N>=C?(z=c,k=p,Y=_,_t=M,c>=0?(v=h,A=l,P=u,B=f,q=g,F=m,tt=L,K=x):(v=l,A=h,P=f,B=u,q=m,F=g,tt=x,K=L)):(z=h,k=u,Y=g,_t=L,h>=0?(v=l,A=c,P=f,B=p,q=m,F=_,tt=x,K=M):(v=c,A=l,P=p,B=f,q=_,F=m,tt=M,K=x)),z===0)return null;let it=v/z,mt=A/z,vt=1/z,Et=P-it*k,st=B-mt*k,Q=q-it*Y,gt=F-mt*Y,bt=tt-it*_t,ct=K-mt*_t,Mt=bt*gt-ct*Q,Bt=Et*ct-st*bt,ee=Q*st-gt*Et;if(i){if(Mt<0||Bt<0||ee<0)return null}else if((Mt<0||Bt<0||ee<0)&&(Mt>0||Bt>0||ee>0))return null;let kt=Mt+Bt+ee;if(kt===0)return null;let Ot=vt*(Mt*k+Bt*Y+ee*_t);return(kt>0?Ot<0:Ot>0)?null:this.at(Ot/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new Fe,ms=new or,Ya=new Ai,tu=new G,$a=new G,Za=new G,Ja=new G,Ec=new G,Ka=new G,eu=new G,Qa=new G,ae=class extends Xe{constructor(t=new ze,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,t),a?Ka.addScaledVector(Ec,h):Ka.addScaledVector(Ec.sub(e),h))}e.add(Ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Ya.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ya,tu)===null||ms.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(jh.copy(r).invert(),ms.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){let g=p[m],x=a[g.materialIndex],M=Math.max(g.start,u.start),L=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let E=M,N=L;E<N;E+=3){let C=o.getX(E),v=o.getX(E+1),A=o.getX(E+2);i=ja(this,x,t,n,c,h,f,C,v,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let M=o.getX(g),L=o.getX(g+1),E=o.getX(g+2);i=ja(this,a,t,n,c,h,f,M,L,E),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){let g=p[m],x=a[g.materialIndex],M=Math.max(g.start,u.start),L=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let E=M,N=L;E<N;E+=3){let C=E,v=E+1,A=E+2;i=ja(this,x,t,n,c,h,f,C,v,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let M=g,L=g+1,E=g+2;i=ja(this,a,t,n,c,h,f,M,L,E),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function qf(s,t,e,n,i,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===as,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:s}}function ja(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,$a),s.getVertexPosition(l,Za),s.getVertexPosition(c,Ja);let h=qf(s,t,e,n,$a,Za,Ja,eu);if(h){let f=new G;Bi.getBarycoord(eu,$a,Za,Ja,f),i&&(h.uv=Bi.getInterpolatedAttribute(i,o,l,c,f,new qt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,f,new qt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};Bi.getNormal($a,Za,Ja,p.normal),h.face=p,h.barycoord=f}return h}var Xr=class extends Hn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Sn,h=Sn,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends We{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Fe,nu=new Fe,to=[],iu=new Ei,Yf=new Fe,Ir=new ae,Lr=new Ai,pi=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),iu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Lr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),nu.multiplyMatrices(n,Zs),Ir.matrixWorld=nu,Ir.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(i*this.count),i,this.count,Qo,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Ai,$f=new qt(.5,.5),eo=new G,es=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],m=r[8],_=r[9],g=r[10],x=r[11],M=r[12],L=r[13],E=r[14],N=r[15];if(i[0].setComponents(c-a,u-h,x-m,N-M).normalize(),i[1].setComponents(c+a,u+h,x+m,N+M).normalize(),i[2].setComponents(c+o,u+f,x+_,N+L).normalize(),i[3].setComponents(c-o,u-f,x-_,N-L).normalize(),n)i[4].setComponents(l,p,g,E).normalize(),i[5].setComponents(c-l,u-p,x-g,N-E).normalize();else if(i[4].setComponents(c-l,u-p,x-g,N-E).normalize(),e===ri)i[5].setComponents(c+l,u+p,x+g,N+E).normalize();else if(e===er)i[5].setComponents(l,p,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=$f.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(eo.x=i.normal.x>0?t.max.x:t.min.x,eo.y=i.normal.y>0?t.max.y:t.min.y,eo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new Fe,wo=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var To=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Eo=new G,Ao=new G,ru=new Fe,Dr=new or,no=new Ai,Ac=new G,au=new G,Ro=class extends Xe{constructor(t=new ze,e=new To){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Eo.fromBufferAttribute(e,i-1),Ao.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(Ao);t.setAttribute("lineDistance",new ve(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;ru.copy(i).invert(),Dr.copy(t.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=c){let x=h.getX(_),M=h.getX(_+1),L=io(this,t,Dr,l,x,M,_);L&&e.push(L)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(u),x=io(this,t,Dr,l,_,g,m-1);x&&e.push(x)}}else{let u=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=c){let x=io(this,t,Dr,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=io(this,t,Dr,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function io(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Eo.fromBufferAttribute(o,i),Ao.fromBufferAttribute(o,r),e.distanceSqToSegment(Eo,Ao,Ac,au)>n)return;Ac.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ac);if(!(c<t.near||c>t.far))return{distance:c,point:au.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ou=new G,lu=new G,qr=class extends Ro{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ou.fromBufferAttribute(e,i),lu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ou.distanceTo(lu);t.setAttribute("lineDistance",new ve(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Co=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cu=new Fe,Fc=new or,so=new Ai,ro=new G,Yr=class extends Xe{constructor(t=new ze,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;cu.copy(i).invert(),Fc.copy(t.ray).applyMatrix4(cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=p,_=u;m<_;m++){let g=c.getX(m);ro.fromBufferAttribute(f,g),hu(ro,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=p,_=u;m<_;m++)ro.fromBufferAttribute(f,m),hu(ro,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hu(s,t,e,n,i,r,a){let o=Fc.distanceSqToPoint(s);if(o<e){let l=new G;Fc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $r=class extends Hn{constructor(t=[],e=Rs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Hn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Hn{constructor(t,e,n=mi,i,r,a,o=Sn,l=Sn,c,h=ki,f=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Hi{constructor(t,e=mi,n=Rs,i,r,a=Sn,o=Sn,l,c=ki){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends ze{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2));function m(_,g,x,M,L,E,N,C,v,A,z){let P=E/v,B=N/A,k=E/2,q=N/2,F=C/2,Y=v+1,tt=A+1,K=0,_t=0,it=new G;for(let mt=0;mt<tt;mt++){let vt=mt*B-q;for(let Et=0;Et<Y;Et++){let st=Et*P-k;it[_]=st*M,it[g]=vt*L,it[x]=F,c.push(it.x,it.y,it.z),it[_]=0,it[g]=0,it[x]=C>0?1:-1,h.push(it.x,it.y,it.z),f.push(Et/v),f.push(1-mt/A),K+=1}}for(let mt=0;mt<A;mt++)for(let vt=0;vt<v;vt++){let Et=p+vt+Y*mt,st=p+vt+Y*(mt+1),Q=p+(vt+1)+Y*(mt+1),gt=p+(vt+1)+Y*mt;l.push(Et,st,gt),l.push(st,Q,gt),_t+=6}o.addGroup(u,_t,z),u+=_t,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class s extends ze{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class s extends ze{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],m=0,_=[],g=n/2,x=0;M(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(p,3)),this.setAttribute("uv",new ve(u,2));function M(){let E=new G,N=new G,C=0,v=(e-t)/n;for(let A=0;A<=r;A++){let z=[],P=A/r,B=P*(e-t)+t;for(let k=0;k<=i;k++){let q=k/i,F=q*l+o,Y=Math.sin(F),tt=Math.cos(F);N.x=B*Y,N.y=-P*n+g,N.z=B*tt,f.push(N.x,N.y,N.z),E.set(Y,v,tt).normalize(),p.push(E.x,E.y,E.z),u.push(q,1-P),z.push(m++)}_.push(z)}for(let A=0;A<i;A++)for(let z=0;z<r;z++){let P=_[z][A],B=_[z+1][A],k=_[z+1][A+1],q=_[z][A+1];(t>0||z!==0)&&(h.push(P,B,q),C+=3),(e>0||z!==r-1)&&(h.push(B,k,q),C+=3)}c.addGroup(x,C,0),x+=C}function L(E){let N=m,C=new qt,v=new G,A=0,z=E===!0?t:e,P=E===!0?1:-1;for(let k=1;k<=i;k++)f.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),m++;let B=m;for(let k=0;k<=i;k++){let F=k/i*l+o,Y=Math.cos(F),tt=Math.sin(F);v.x=z*tt,v.y=g*P,v.z=z*Y,f.push(v.x,v.y,v.z),p.push(0,P,0),C.x=Y*.5+.5,C.y=tt*.5*P+.5,u.push(C.x,C.y),m++}for(let k=0;k<i;k++){let q=N+k,F=B+k;E===!0?h.push(F,F+1,q):h.push(F+1,F,q),A+=3}c.addGroup(x,A,E===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Po=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new qt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],a=[],o=new G,l=new Fe;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Se(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function sh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var uu=new G,du=new G,Rc=new sh,Cc=new sh,Pc=new sh,Kr=class extends Po{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(du.subVectors(i[0],i[1]).add(i[0]),c=du);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(uu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=uu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Rc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,m,_,g),Cc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,m,_,g),Pc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Cc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Pc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Rc.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Qr=class s extends ze{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Se(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new G,p=new qt,u=new G,m=new G,_=new G,g=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-g,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let M=0;M<=e;M++){let L=n+M*h*i,E=Math.sin(L),N=Math.cos(L);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*E,f.y=t[C].y,f.z=t[C].x*N,a.push(f.x,f.y,f.z),p.x=M/e,p.y=C/(t.length-1),o.push(p.x,p.y);let v=l[3*C+0]*E,A=l[3*C+1],z=l[3*C+0]*N;c.push(v,A,z)}}for(let M=0;M<e;M++)for(let L=0;L<t.length-1;L++){let E=L+M*t.length,N=E,C=E+t.length,v=E+t.length+1,A=E+1;r.push(N,C,A),r.push(v,A,C)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class s extends ze{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],m=[],_=[],g=[];for(let x=0;x<h;x++){let M=x*p-a;for(let L=0;L<c;L++){let E=L*f-r;m.push(E,-M,0),_.push(0,0,1),g.push(L/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let L=M+c*x,E=M+c*(x+1),N=M+1+c*(x+1),C=M+1+c*x;u.push(L,E,C),u.push(E,N,C)}this.setIndex(u),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},jr=class s extends ze{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new G,m=new qt;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let x=r+g/n*a;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=p}for(let _=0;_<i;_++){let g=_*(n+1);for(let x=0;x<n;x++){let M=x+g,L=M,E=M+n+1,N=M+n+2,C=M+1;o.push(L,E,C),o.push(E,N,C)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cr=class s extends ze{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new G,p=new G,u=[],m=[],_=[],g=[];for(let x=0;x<=n;x++){let M=[],L=x/n,E=a+L*o,N=t*Math.cos(E),C=Math.sqrt(t*t-N*N),v=0;x===0&&a===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let z=A/e,P=i+z*r;f.x=-C*Math.cos(P),f.y=N,f.z=C*Math.sin(P),m.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(z+v,1-L),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<e;M++){let L=h[x][M+1],E=h[x][M],N=h[x+1][M],C=h[x+1][M+1];(x!==0||a>0)&&u.push(L,E,C),(x!==n-1||l<Math.PI)&&u.push(E,N,C)}this.setIndex(u),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ss=class s extends ze{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new G,u=new G,m=new G;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let x=0;x<=i;x++){let M=x/i*r;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),m.subVectors(u,p).normalize(),h.push(m.x,m.y,m.z),f.push(x/i),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){let x=(i+1)*_+g-1,M=(i+1)*(_-1)+g-1,L=(i+1)*(_-1)+g,E=(i+1)*_+g;l.push(x,M,E),l.push(M,L,E)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(fu(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ln(s){let t={};for(let e=0;e<s.length;e++){let n=Is(s[e]);for(let i in n)t[i]=n[i]}return t}function fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var qi={clone:Is,merge:Ln},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hr=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ns=class extends Ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ta=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ao(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var is=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends is{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-n;break;case Uc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*n-e;break;case Uc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,x=-p*g+2*p*_-p*m,M=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*m+1,L=(-1-u)*g+(1.5+u)*_+.5*m,E=u*g-u*_;for(let N=0;N!==o;++N)r[N]=x*a[h+N]+M*a[c+N]+L*a[l+N]+E*a[f+N];return r}},No=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Uo=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends is{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let p=o*2,u=t-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],x=u*p+m*2,M=f[x],L=f[x+1],E=t*p+m*2,N=h[E],C=h[E+1],v=jf(n,e,M,N,i);r[m]=od(v,_,L,C,g)}return r}};function od(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Qf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function jf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=od(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Qf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ao(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break;case Lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ao(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ao(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Rf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[p+m]||_!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ao(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function mu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=yo;var ss=class extends ti{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Nr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Oo.prototype.ValueTypeName="color";var Bo=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Bo.prototype.ValueTypeName="number";var zo=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends ti{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Nr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},na=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new Fe,gu=new G,xu=new G,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new G,lo=new wi,Mi=new G,sa=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oo,lo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new G,_u=new qt,vu=new qt,Pn=class extends sa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oc=class extends ia{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=zr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ra=class extends ur{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Oc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ws=class extends sa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bc=class extends ia{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,Qs=1,dr=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pn(Ks,Qs,t,e);i.layers=this.layers,this.add(i);let r=new Pn(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let a=new Pn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let o=new Pn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let l=new Pn(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Pn(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vo=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=tp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tp(){this._document.hidden===!1&&this.reset()}var ah="\\[\\]\\.:\\/",ep=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",np="[^"+ah.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",oh),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),op=new RegExp("^"+ip+sp+rp+ap+"$"),lp=["material","materials","bones","map"],zc=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=zc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var fh=class fh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};fh.prototype.isMatrix2=!0;var kc=fh;function lh(s,t,e,n){let i=cp(n);switch(e){case Kc:return s*t;case Qo:return s*t/i.components*i.byteLength;case jo:return s*t/i.components*i.byteLength;case ls:return s*t*2/i.components*i.byteLength;case tl:return s*t*2/i.components*i.byteLength;case Qc:return s*t*3/i.components*i.byteLength;case gi:return s*t*4/i.components*i.byteLength;case el:return s*t*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(s,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(s,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ll:case va:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case El:case Al:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ya:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(s){switch(s){case Xn:case Yc:return{byteLength:1,components:1};case mr:case $c:case xn:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case mi:case Zo:case oi:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<f.length;u++){let m=f[p],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,f[p]=_)}f.length=p+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ep,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:jp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:$m,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:jm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:y0,depth_vert:M0,depth_frag:b0,distance_vert:S0,distance_frag:w0,equirect_vert:T0,equirect_frag:E0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:V0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:$0},Ht={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Pi={basic:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Ln([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Ln([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Ln([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Ln([Ht.points,Ht.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Ln([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Ln([Ht.common,Ht.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Ln([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Ln([Ht.sprite,Ht.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Ln([Ht.common,Ht.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Ln([Ht.lights,Ht.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Pi.physical={uniforms:Ln([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Dl={r:0,b:0,g:0},Z0=new Fe,Id=new pe;Id.set(-1,0,0,0,1,0,0,0,1);function J0(s,t,e,n,i,r){let a=new Gt(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture){let E=M.backgroundBlurriness>0;L=t.get(L,E)}return L}function m(M){let L=!1,E=u(M);E===null?g(a,o):E&&E.isColor&&(g(E,1),L=!0);let N=s.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,L){let E=u(L);E&&E.isCubeTexture?(c===void 0&&(c=new ae(new Gi(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Is(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(L.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Id),c.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ne,(h!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ae(new Wn(2,2),new je({name:"BackgroundMaterial",uniforms:Is(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,L){M.getRGB(Dl,rh(s)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,L,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,L=1){a.set(M),o=L,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:_,dispose:x}}function K0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(B,k,q,F,Y){let tt=!1,K=f(B,F,q,k);r!==K&&(r=K,c(r.object)),tt=u(B,F,q,Y),tt&&m(B,F,q,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,E(B,k,q,F),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function f(B,k,q,F){let Y=F.wireframe===!0,tt=n[k.id];tt===void 0&&(tt={},n[k.id]=tt);let K=B.isInstancedMesh===!0?B.id:0,_t=tt[K];_t===void 0&&(_t={},tt[K]=_t);let it=_t[q.id];it===void 0&&(it={},_t[q.id]=it);let mt=it[Y];return mt===void 0&&(mt=p(l()),it[Y]=mt),mt}function p(B){let k=[],q=[],F=[];for(let Y=0;Y<e;Y++)k[Y]=0,q[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:F,object:B,attributes:{},index:null}}function u(B,k,q,F){let Y=r.attributes,tt=k.attributes,K=0,_t=q.getAttributes();for(let it in _t)if(_t[it].location>=0){let vt=Y[it],Et=tt[it];if(Et===void 0&&(it==="instanceMatrix"&&B.instanceMatrix&&(Et=B.instanceMatrix),it==="instanceColor"&&B.instanceColor&&(Et=B.instanceColor)),vt===void 0||vt.attribute!==Et||Et&&vt.data!==Et.data)return!0;K++}return r.attributesNum!==K||r.index!==F}function m(B,k,q,F){let Y={},tt=k.attributes,K=0,_t=q.getAttributes();for(let it in _t)if(_t[it].location>=0){let vt=tt[it];vt===void 0&&(it==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),it==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor));let Et={};Et.attribute=vt,vt&&vt.data&&(Et.data=vt.data),Y[it]=Et,K++}r.attributes=Y,r.attributesNum=K,r.index=F}function _(){let B=r.newAttributes;for(let k=0,q=B.length;k<q;k++)B[k]=0}function g(B){x(B,0)}function x(B,k){let q=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;q[B]=1,F[B]===0&&(s.enableVertexAttribArray(B),F[B]=1),Y[B]!==k&&(s.vertexAttribDivisor(B,k),Y[B]=k)}function M(){let B=r.newAttributes,k=r.enabledAttributes;for(let q=0,F=k.length;q<F;q++)k[q]!==B[q]&&(s.disableVertexAttribArray(q),k[q]=0)}function L(B,k,q,F,Y,tt,K){K===!0?s.vertexAttribIPointer(B,k,q,Y,tt):s.vertexAttribPointer(B,k,q,F,Y,tt)}function E(B,k,q,F){_();let Y=F.attributes,tt=q.getAttributes(),K=k.defaultAttributeValues;for(let _t in tt){let it=tt[_t];if(it.location>=0){let mt=Y[_t];if(mt===void 0&&(_t==="instanceMatrix"&&B.instanceMatrix&&(mt=B.instanceMatrix),_t==="instanceColor"&&B.instanceColor&&(mt=B.instanceColor)),mt!==void 0){let vt=mt.normalized,Et=mt.itemSize,st=t.get(mt);if(st===void 0)continue;let Q=st.buffer,gt=st.type,bt=st.bytesPerElement,ct=gt===s.INT||gt===s.UNSIGNED_INT||mt.gpuType===Zo;if(mt.isInterleavedBufferAttribute){let Mt=mt.data,Bt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ee=mt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let kt=0;kt<it.locationSize;kt++)x(it.location+kt,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let kt=0;kt<it.locationSize;kt++)g(it.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let kt=0;kt<it.locationSize;kt++)L(it.location+kt,Et/it.locationSize,gt,vt,Bt*bt,(ee+Et/it.locationSize*kt)*bt,ct)}else{if(mt.isInstancedBufferAttribute){for(let Mt=0;Mt<it.locationSize;Mt++)x(it.location+Mt,mt.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Mt=0;Mt<it.locationSize;Mt++)g(it.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Mt=0;Mt<it.locationSize;Mt++)L(it.location+Mt,Et/it.locationSize,gt,vt,Et*bt,Et/it.locationSize*Mt*bt,ct)}}else if(K!==void 0){let vt=K[_t];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(it.location,vt);break;case 3:s.vertexAttrib3fv(it.location,vt);break;case 4:s.vertexAttrib4fv(it.location,vt);break;default:s.vertexAttrib1fv(it.location,vt)}}}}M()}function N(){z();for(let B in n){let k=n[B];for(let q in k){let F=k[q];for(let Y in F){let tt=F[Y];for(let K in tt)h(tt[K].object),delete tt[K];delete F[Y]}}delete n[B]}}function C(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let q in k){let F=k[q];for(let Y in F){let tt=F[Y];for(let K in tt)h(tt[K].object),delete tt[K];delete F[Y]}}delete n[B.id]}function v(B){for(let k in n){let q=n[k];for(let F in q){let Y=q[F];if(Y[B.id]===void 0)continue;let tt=Y[B.id];for(let K in tt)h(tt[K].object),delete tt[K];delete Y[B.id]}}}function A(B){for(let k in n){let q=n[k],F=B.isInstancedMesh===!0?B.id:0,Y=q[F];if(Y!==void 0){for(let tt in Y){let K=Y[tt];for(let _t in K)h(K[_t].object),delete K[_t];delete Y[tt]}delete q[F],Object.keys(q).length===0&&delete n[k]}}}function z(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:P,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Q0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==gi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xn&&v!==oi&&!A&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:E,maxSamples:N,samples:C}}function tg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new fi,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,L=M*4,E=x.clippingState||null;l.value=E,E=h(m,p,L,u);for(let N=0;N!==L;++N)E[N]=e[N];x.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let x=u+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let L=0,E=u;L!==_;++L,E+=4)a.copy(f[L]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var wa=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new ae(i,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=kn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},cd=256,eg=3,ng=20,Ld=256,Dd=16,ig=3,sg=new G,rg=new Gt,xr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new ae(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(rg));let g=new dr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cd,nd(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===pr?this._setSize(t.image.length===0?cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hd(t,!1,!1),n=Math.log2(t)-eg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rs||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ld*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function hd(s,t,e){return new wa(s,{minFilter:Wi,generateMipmaps:t,type:xn,colorSpace:Ur,depthBuffer:e})}function Ta(s,t,e){return new je({name:s,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:gn,blending:Vi,depthTest:!1,depthWrite:!1})}function ag(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function og(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function lg(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function ud(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dd(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===qo||u===Yo)if(t.has(p)){let m=t.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let _=new wa(m.height);return _.fromEquirectangularTexture(s,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,m=u===qo||u===Yo,_=u===Rs||u===pr;if(m||_){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new xr(s)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return m&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new xr(s)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===qo?p.mapping=Rs:u===Yo&&(p.mapping=pr),p}function l(p){let u=0,m=6;for(let _=0;_<m;_++)p[_]!==void 0&&u++;return u===m}function c(p){let u=p.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function hg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&xs("WebGLRenderer: "+n+" extension not supported."),i}}}function ug(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],s.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=_!==null?_.array.length:g.array.length/3-1,L=g.count>=65535?ys:vs,E=new L(Math.ceil(M/3)*6,1),N=E.array;if(_!==null){let v=_.array;x=_.version;for(let A=0,z=0;A<M;A+=3){let P=v[A+0],B=v[A+1],k=v[A+2];N[z++]=P,N[z++]=B,N[z++]=B,N[z++]=k,N[z++]=k,N[z++]=P}}else{x=g.version;for(let v=0,A=0;v<M;v+=3){let z=v+0,P=v+1,B=v+2;N[A++]=z,N[A++]=P,N[A++]=P,N[A++]=B,N[A++]=B,N[A++]=z}}E.version=x;let C=r.get(m);C&&t.remove(C),r.set(m,E)}function p(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in i){let _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function dg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=p[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pg(s,t,e){let n=new WeakMap,i=new Qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],L=0;u===!0&&(L=1),m===!0&&(L=2),_===!0&&(L=3);let E=o.attributes.position.count*L,N=1;E>t.maxTextureSize&&(N=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let C=new Float32Array(E*N*4*f),v=new kr(C,E,N,f);v.type=oi,v.needsUpdate=!0;let A=L*4;for(let P=0;P<f;P++){let B=g[P],k=x[P],q=M[P],F=E*N*4*P;for(let Y=0;Y<B.count;Y++){let tt=Y*A;u===!0&&(i.fromBufferAttribute(B,Y),C[F+tt+0]=i.x,C[F+tt+1]=i.y,C[F+tt+2]=i.z,C[F+tt+3]=0),m===!0&&(i.fromBufferAttribute(k,Y),C[F+tt+4]=i.x,C[F+tt+5]=i.y,C[F+tt+6]=i.z,C[F+tt+7]=0),_===!0&&(i.fromBufferAttribute(q,Y),C[F+tt+8]=i.x,C[F+tt+9]=i.y,C[F+tt+10]=i.z,C[F+tt+11]=q.itemSize===4?i.w:1)}}p={count:f,texture:v,size:new qt(E,N)},n.set(o,p),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function mg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gg={[la]:"LINEAR_TONE_MAPPING",[ca]:"REINHARD_TONE_MAPPING",[ha]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[da]:"AGX_TONE_MAPPING",[fa]:"NEUTRAL_TONE_MAPPING",[ua]:"CUSTOM_TONE_MAPPING"};function xg(s,t,e,n,i,r){let a=new cn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let f=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ae(h,f),u=new ws(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,M=null,L=[],E=!1;this.setSize=function(N,C){a.setSize(N,C),o!==null&&o.setSize(N,C),l!==null&&l.setSize(N,C);for(let v=0;v<L.length;v++){let A=L[v];A.setSize&&A.setSize(N,C)}},this.setEffects=function(N){L=N,E=L.length>0&&L[0].isRenderPass===!0;let C=a.width,v=a.height;L.length>0&&o===null&&(o=new cn(C,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(C,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&L.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Hi(C,v),r===!0&&(c.format=Xi,c.type=Cs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<L.length;z++){let P=L[z];P.setSize&&P.setSize(C,v),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(N,C){if(g||N.toneMapping===Ri&&L.length===0)return!1;if(M=C,C!==null){let v=C.width,A=C.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return E===!1&&N.setRenderTarget(a),x=N.toneMapping,N.toneMapping=Ri,!0},this.hasRenderPass=function(){return E},this.end=function(N,C){N.toneMapping=x,g=!0;let v=a,A=o;for(let z=0;z<L.length;z++){let P=L[z];P.enabled!==!1&&(P.render(N,A,v,C),P.needsSwap!==!1&&(v=A,A=A===o?l:o))}if(m!==N.outputColorSpace||_!==N.toneMapping){m=N.outputColorSpace,_=N.toneMapping,f.defines={},Ae.getTransfer(m)===Ne&&(f.defines.SRGB_TRANSFER="");let z=gg[_];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,N.setRenderTarget(M),N.render(p,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Nd=new Hn,Ud=new Hi(1,1),Fd=new Zr(1),Od=new kr,Bd=new So,zd=new $r,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function _r(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=fd[i];if(r===void 0&&(r=new Float32Array(i),fd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _n(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function vn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fl(s,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _g(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2fv(this.addr,t),vn(e,t)}}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;s.uniform3fv(this.addr,t),vn(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4fv(this.addr,t),vn(e,t)}}function bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;xd.set(n),s.uniformMatrix2fv(this.addr,!1,xd),vn(e,n)}}function Sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;gd.set(n),s.uniformMatrix3fv(this.addr,!1,gd),vn(e,n)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;md.set(n),s.uniformMatrix4fv(this.addr,!1,md),vn(e,n)}}function Tg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2iv(this.addr,t),vn(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3iv(this.addr,t),vn(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4iv(this.addr,t),vn(e,t)}}function Cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2uiv(this.addr,t),vn(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3uiv(this.addr,t),vn(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4uiv(this.addr,t),vn(e,t)}}function Ol(s){return s.version===0&&(s.compareFunction=eh,s.needsUpdate=!0),s}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ol(Ud):r=Nd,e.setTexture2D(t||r,i)}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bd,i)}function Ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ol(Fd):r=zd,e.setTextureCube(t||r,i)}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Od,i)}function Og(s){switch(s){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function Bg(s,t){s.uniform1fv(this.addr,t)}function zg(s,t){let e=_r(t,this.size,2);s.uniform2fv(this.addr,e)}function kg(s,t){let e=_r(t,this.size,3);s.uniform3fv(this.addr,e)}function Hg(s,t){let e=_r(t,this.size,4);s.uniform4fv(this.addr,e)}function Gg(s,t){let e=_r(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vg(s,t){let e=_r(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wg(s,t){let e=_r(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xg(s,t){s.uniform1iv(this.addr,t)}function qg(s,t){s.uniform2iv(this.addr,t)}function Yg(s,t){s.uniform3iv(this.addr,t)}function $g(s,t){s.uniform4iv(this.addr,t)}function Zg(s,t){s.uniform1uiv(this.addr,t)}function Jg(s,t){s.uniform2uiv(this.addr,t)}function Kg(s,t){s.uniform3uiv(this.addr,t)}function Qg(s,t){s.uniform4uiv(this.addr,t)}function jg(s,t,e){let n=this.cache,i=t.length,r=Fl(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ol(Ud):a=Nd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function tx(s,t,e){let n=this.cache,i=t.length,r=Fl(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Bd,r[a])}function ex(s,t,e){let n=this.cache,i=t.length,r=Fl(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ol(Fd):a=zd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function nx(s,t,e){let n=this.cache,i=t.length,r=Fl(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Od,r[a])}function ix(s){switch(s){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return $g;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function _d(s,t){s.seq.push(t),s.map[t.id]=t}function sx(s,t,e){let n=s.name,i=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){_d(e,c===void 0?new gh(o,s,t):new xh(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new _h(o),_d(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function vd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rx=37297,ax=0;function ox(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yd=new pe;function lx(s){Ae._getMatrix(yd,Ae.workingColorSpace,s);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(s)){case Fr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Md(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ox(s.getShaderSource(t),o)}else return r}function cx(s,t){let e=lx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[la]:"Linear",[ca]:"Reinhard",[ha]:"Cineon",[As]:"ACESFilmic",[da]:"AgX",[fa]:"Neutral",[ua]:"Custom"};function ux(s,t){let e=hx[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new G;function dx(){Ae.getLuminanceCoefficients(Nl);let s=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function px(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Sa(s){return s!==""}function bd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(s){return s.replace(gx,xx)}function xx(s,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(s){return s.replace(_x,vx)}function vx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var yx={[Ts]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Mx(s){return yx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[pr]:"ENVMAP_MODE_REFRACTION"};function Sx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function Tx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wx[s.combine]||"ENVMAP_BLENDING_NONE"}function Ex(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(e),f=Tx(e),p=fx(e),u=px(r),m=i.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Sa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Sa).join(`
`),g.length>0&&(g+=`
`)):(_=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),g=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?be.tonemapping_pars_fragment:"",e.toneMapping!==Ri?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=vh(a),a=bd(a,e),a=Sd(a,e),o=vh(o),o=bd(o,e),o=Sd(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+_+a,L=x+g+o,E=vd(i,i.VERTEX_SHADER,M),N=vd(i,i.FRAGMENT_SHADER,L);i.attachShader(m,E),i.attachShader(m,N),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(m)||"",k=i.getShaderInfoLog(E)||"",q=i.getShaderInfoLog(N)||"",F=B.trim(),Y=k.trim(),tt=q.trim(),K=!0,_t=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,N);else{let it=Md(i,E,"vertex"),mt=Md(i,N,"fragment");ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+it+`
`+mt)}else F!==""?re("WebGLProgram: Program Info Log:",F):(Y===""||tt==="")&&(_t=!1);_t&&(P.diagnostics={runnable:K,programLog:F,vertexShader:{log:Y,prefix:_},fragmentShader:{log:tt,prefix:g}})}i.deleteShader(E),i.deleteShader(N),v=new gr(i,m),A=mx(i,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,rx)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=N,this}var Ax=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}};function Rx(s){return s===ls||s===va||s===ya}function Cx(s,t,e,n,i,r){let a=new Hr,o=new yh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,A,z,P,B,k){let q=P.fog,F=B.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||Y,tt),_t=p[v.type],it=n.precision;v.precision!==null&&(it=n.getMaxPrecision(v.precision),it!==v.precision&&re("WebGLProgram.getParameters:",v.precision,"not supported, using",it,"instead."));let mt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,vt=mt!==void 0?mt.length:0,Et=0;F.morphAttributes.position!==void 0&&(Et=1),F.morphAttributes.normal!==void 0&&(Et=2),F.morphAttributes.color!==void 0&&(Et=3);let st,Q,gt,bt;if(_t){let Ut=Pi[_t];st=Ut.vertexShader,Q=Ut.fragmentShader}else{st=v.vertexShader,Q=v.fragmentShader;let Ut=o.getVertexShaderStage(v),Ie=o.getFragmentShaderStage(v);o.update(v,Ut,Ie),gt=Ut.id,bt=Ie.id}let ct=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,ee=B.isBatchedMesh===!0,kt=!!v.map,Ot=!!v.matcap,Yt=!!K,te=Yt&&K.isPMREMTexture===!0,St=!!v.aoMap,ie=!!v.lightMap,oe=!!v.bumpMap&&v.wireframe===!1,me=!!v.normalMap,ke=!!v.displacementMap,se=!!v.emissiveMap,Te=!!v.metalnessMap,Rt=!!v.roughnessMap,xe=v.anisotropy>0,V=v.clearcoat>0,rn=v.diffuseRoughness>0,ce=v.dispersion>0,ye=v.retroreflectivity>0,It=v.iridescence>0,Ue=v.sheen>0,Kt=v.transmission>0,jt=xe&&!!v.anisotropyMap,U=V&&!!v.clearcoatMap,S=V&&!!v.clearcoatNormalMap,J=V&&!!v.clearcoatRoughnessMap,yt=rn&&!!v.diffuseRoughnessMap,ot=It&&!!v.iridescenceMap,wt=It&&!!v.iridescenceThicknessMap,dt=Ue&&!!v.sheenColorMap,at=Ue&&!!v.sheenRoughnessMap,rt=!!v.specularMap,Pt=!!v.specularColorMap,w=!!v.specularIntensityMap,ht=Kt&&!!v.transmissionMap,nt=Kt&&!!v.thicknessMap,Dt=!!v.gradientMap,Ct=!!v.alphaMap,Tt=v.alphaTest>0,Qt=!!v.alphaHash,de=!!v.extensions,At=Ri;v.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(At=s.toneMapping);let Zt=te?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ne={shaderID:_t,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:Q,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:it,batching:ee,batchingColor:ee&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:Ot,envMap:Yt,envMapMode:Yt&&K.mapping,envMapPMREM:te,envMapMaxLod:te?Zt.length-1:null,envMapSize:te?Zt[0].width:null,aoMap:St,lightMap:ie,bumpMap:oe,normalMap:me,displacementMap:ke,emissiveMap:se,normalMapObjectSpace:me&&v.normalMapType===Xu,normalMapTangentSpace:me&&v.normalMapType===Ma,packedNormalMap:me&&v.normalMapType===Ma&&Rx(v.normalMap.format),metalnessMap:Te,roughnessMap:Rt,anisotropy:xe,anisotropyMap:jt,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:rn,diffuseRoughnessMap:yt,dispersion:ce,retroreflection:ye,iridescence:It,iridescenceMap:ot,iridescenceThicknessMap:wt,sheen:Ue,sheenColorMap:dt,sheenRoughnessMap:at,specularMap:rt,specularColorMap:Pt,specularIntensityMap:w,transmission:Kt,transmissionMap:ht,thicknessMap:nt,gradientMap:Dt,opaque:v.transparent===!1&&v.blending===os&&v.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Tt,alphaHash:Qt,combine:v.combine,mapUv:kt&&u(v.map.channel),aoMapUv:St&&u(v.aoMap.channel),lightMapUv:ie&&u(v.lightMap.channel),bumpMapUv:oe&&u(v.bumpMap.channel),normalMapUv:me&&u(v.normalMap.channel),displacementMapUv:ke&&u(v.displacementMap.channel),emissiveMapUv:se&&u(v.emissiveMap.channel),metalnessMapUv:Te&&u(v.metalnessMap.channel),roughnessMapUv:Rt&&u(v.roughnessMap.channel),anisotropyMapUv:jt&&u(v.anisotropyMap.channel),clearcoatMapUv:U&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(v.sheenRoughnessMap.channel),specularMapUv:rt&&u(v.specularMap.channel),specularColorMapUv:Pt&&u(v.specularColorMap.channel),specularIntensityMapUv:w&&u(v.specularIntensityMap.channel),transmissionMapUv:ht&&u(v.transmissionMap.channel),thicknessMapUv:nt&&u(v.thicknessMap.channel),alphaMapUv:Ct&&u(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||xe),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(kt||Ct),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Et,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:k.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&Ae.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function _(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)A.push(z),A.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(g(A,v),x(A,v),A.push(s.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function g(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let A=p[v.type],z;if(A){let P=Pi[A];z=qi.clone(P.uniforms)}else z=v.uniforms;return z}function L(v,A){let z=h.get(A);return z!==void 0?++z.usedTimes:(z=new Ex(s,A,v,i),c.push(z),h.set(A,z)),z}function E(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function N(v){o.remove(v)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:L,releaseProgram:E,releaseShaderCache:N,programs:c,dispose:C}}function Px(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ix(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ed(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,m,_,g,x){let M=s[t];return M===void 0?(M={id:p.id,object:p,geometry:u,material:m,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:x},s[t]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=m,M.materialVariant=a(p),M.groupOrder=_,M.renderOrder=p.renderOrder,M.z=g,M.group=x),t++,M}function l(p,u,m,_,g,x,M){M.reversedDepth===!0&&(g=-g);let L=o(p,u,m,_,g,x);m.transmission>0?n.push(L):m.transparent===!0?i.push(L):e.push(L)}function c(p,u,m,_,g,x){let M=o(p,u,m,_,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):e.unshift(M)}function h(p,u){e.length>1&&e.sort(p||Ix),n.length>1&&n.sort(u||Ed),i.length>1&&i.sort(u||Ed)}function f(){for(let p=t,u=s.length;p<u;p++){let m=s[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Lx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ad,s.set(n,[a])):i>=r.length?(a=new Ad,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Gt};break;case"SpotLight":e={position:new G,direction:new G,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Nx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ux=0;function Fx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ox(s){let t=new Dx,e=Nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let i=new G,r=new Fe,a=new Fe;function o(c){let h=0,f=0,p=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,m=0,_=0,g=0,x=0,M=0,L=0,E=0,N=0,C=0,v=0,A=0,z=0,P=0;c.sort(Fx);for(let k=0,q=c.length;k<q;k++){let F=c[k],Y=F.color,tt=F.intensity,K=F.distance,_t=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ls?_t=F.shadow.map.texture:_t=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Y.r*tt,f+=Y.g*tt,p+=Y.b*tt;else if(F.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(F.sh.coefficients[it],tt);P++}else if(F.isSunLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let mt=F.shadow,vt=e.get(F);vt.shadowIntensity=mt.intensity,vt.shadowBias=mt.bias,vt.shadowNormalBias=mt.normalBias,vt.shadowRadius=mt.radius,vt.shadowMapSize.copy(mt.mapSize).multiply(mt.getFrameExtents()),n.sunShadow[m]=vt,n.sunShadowMap[m]=_t;let Et=mt.getViewportCount();for(let st=0;st<Et;st++)n.sunShadowMatrix[_+st]=mt.getMatrix(st),n.sunShadowCascade[_+st]=mt._cascadeData[st];_+=Et,m++}n.sun[u]=it,u++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let mt=F.shadow,vt=e.get(F);vt.shadowIntensity=mt.intensity,vt.shadowBias=mt.bias,vt.shadowNormalBias=mt.normalBias,vt.shadowRadius=mt.radius,vt.shadowMapSize=mt.mapSize,n.directionalShadow[g]=vt,n.directionalShadowMap[g]=_t,n.directionalShadowMatrix[g]=F.shadow.matrix,N++}n.directional[g]=it,g++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(Y).multiplyScalar(tt),it.distance=K,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,n.spot[M]=it;let mt=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,mt.updateMatrices(F),F.castShadow&&z++),n.spotLightMatrix[M]=mt.matrix,F.castShadow){let vt=e.get(F);vt.shadowIntensity=mt.intensity,vt.shadowBias=mt.bias,vt.shadowNormalBias=mt.normalBias,vt.shadowRadius=mt.radius,vt.shadowMapSize=mt.mapSize,n.spotShadow[M]=vt,n.spotShadowMap[M]=_t,v++}M++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(Y).multiplyScalar(tt),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),n.rectArea[L]=it,L++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let mt=F.shadow,vt=e.get(F);vt.shadowIntensity=mt.intensity,vt.shadowBias=mt.bias,vt.shadowNormalBias=mt.normalBias,vt.shadowRadius=mt.radius,vt.shadowMapSize=mt.mapSize,vt.shadowCameraNear=mt.camera.near,vt.shadowCameraFar=mt.camera.far,n.pointShadow[x]=vt,n.pointShadowMap[x]=_t,n.pointShadowMatrix[x]=F.shadow.matrix,C++}n.point[x]=it,x++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(tt),it.groundColor.copy(F.groundColor).multiplyScalar(tt),n.hemi[E]=it,E++}}L>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let B=n.hash;(B.sunLength!==u||B.directionalLength!==g||B.pointLength!==x||B.spotLength!==M||B.rectAreaLength!==L||B.hemiLength!==E||B.numSunShadows!==m||B.numDirectionalShadows!==N||B.numPointShadows!==C||B.numSpotShadows!==v||B.numSpotMaps!==A||B.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=L,n.point.length=x,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=P,B.sunLength=u,B.directionalLength=g,B.pointLength=x,B.spotLength=M,B.rectAreaLength=L,B.hemiLength=E,B.numSunShadows=m,B.numDirectionalShadows=N,B.numPointShadows=C,B.numSpotShadows=v,B.numSpotMaps=A,B.numLightProbes=P,n.version=Ux++)}function l(c,h){let f=0,p=0,u=0,m=0,_=0,g=0,x=h.matrixWorldInverse;for(let M=0,L=c.length;M<L;M++){let E=c[M];if(E.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(x),f++}else if(E.isDirectionalLight){let N=n.directional[p];N.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(i),N.direction.transformDirection(x),p++}else if(E.isSpotLight){let N=n.spot[m];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(x),N.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(i),N.direction.transformDirection(x),m++}else if(E.isRectAreaLight){let N=n.rectArea[_];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let N=n.point[u];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(x),u++}else if(E.isHemisphereLight){let N=n.hemi[g];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Rd(s){let t=new Ox(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Rd(s),t.set(i,[o])):r>=a.length?(o=new Rd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Gx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Cd=new Fe,ba=new G,mh=new G;function Vx(s,t,e){let n=new es,i=new qt,r=new qt,a=new Qe,o=new Io,l=new Lo,c={},h=e.maxTextureSize,f={[as]:gn,[gn]:as,[An]:An},p=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:zx,fragmentShader:kx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let x=this.type;this.render=function(C,v,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===bu&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let z=s.getRenderTarget(),P=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Vi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=x!==this.type;q&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=C.length;F<Y;F++){let tt=C[F],K=tt.shadow;if(K===void 0){re("WebGLShadowMap:",tt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let _t=K.getFrameExtents();i.multiply(_t),r.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,K.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,K.mapSize.y=r.y));let it=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=it,K.map===null||q===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===fr){if(tt.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new cn(i.x,i.y,{format:ls,type:xn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),K.map.texture.name=tt.name+".shadowMap",K.map.depthTexture=new Hi(i.x,i.y,oi),K.map.depthTexture.name=tt.name+".shadowMapDepth",K.map.depthTexture.format=ki,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Sn,K.map.depthTexture.magFilter=Sn}else tt.isPointLight?(K.map=new wa(i.x),K.map.depthTexture=new Zr(i.x,mi)):(K.map=new cn(i.x,i.y),K.map.depthTexture=new Hi(i.x,i.y,mi)),K.map.depthTexture.name=tt.name+".shadowMap",K.map.depthTexture.format=ki,this.type===Ts?(K.map.depthTexture.compareFunction=it?th:jc,K.map.depthTexture.minFilter=kn,K.map.depthTexture.magFilter=kn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Sn,K.map.depthTexture.magFilter=Sn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let mt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();tt.isPointLight!==!0&&K.updateMatrices(tt,A);let vt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Et=0;Et<mt;Et++){let st=K.getCamera(Et);if(tt.isPointLight){let Q=K.camera,gt=K.matrix,bt=tt.distance||Q.far;bt!==Q.far&&(Q.far=bt,Q.updateProjectionMatrix()),ba.setFromMatrixPosition(tt.matrixWorld),Q.position.copy(ba),mh.copy(Q.position),mh.add(Hx[Et]),Q.up.copy(Gx[Et]),Q.lookAt(mh),Q.updateMatrixWorld(),gt.makeTranslation(-ba.x,-ba.y,-ba.z),Cd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Cd,Q.coordinateSystem,Q.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(K.map),s.clear());let Q=K.getViewport(Et);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(a)}n=K.getFrustum(Et),E(v,A,st,tt,vt,this.type)}K.isPointLightShadow!==!0&&this.type===fr&&M(K,A),K.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(z,P,B)};function M(C,v){let A=t.update(_);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new cn(i.x,i.y,{format:ls,type:xn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(v,null,A,p,_,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(v,null,A,u,_,null)}function L(C,v,A,z){let P=null,B=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)P=B;else if(P=A.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=P.uuid,q=v.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let Y=F[q];Y===void 0&&(Y=P.clone(),F[q]=Y,v.addEventListener("dispose",N)),P=Y}if(P.visible=v.visible,P.wireframe=v.wireframe,z===fr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=s.properties.get(P);k.light=A}return P}function E(C,v,A,z,P,B){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===fr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let F=t.update(C),Y=C.material;if(Array.isArray(Y)){let tt=F.groups;for(let K=0,_t=tt.length;K<_t;K++){let it=tt[K],mt=Y[it.materialIndex];if(mt&&mt.visible){let vt=L(C,mt,z,B);C.onBeforeShadow(s,C,v,A,F,vt,it),s.renderBufferDirect(A,null,F,vt,C,it),C.onAfterShadow(s,C,v,A,F,vt,it)}}}else if(Y.visible){let tt=L(C,Y,z,B);C.onBeforeShadow(s,C,v,A,F,tt,null),s.renderBufferDirect(A,null,F,tt,C,null),C.onAfterShadow(s,C,v,A,F,tt,null)}}let q=C.children;for(let F=0,Y=q.length;F<Y;F++)E(q[F],v,A,z,P,B)}function N(C){C.target.removeEventListener("dispose",N);for(let A in c){let z=c[A],P=C.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function Wx(s,t){function e(){let w=!1,ht=new Qe,nt=null,Dt=new Qe(0,0,0,0);return{setMask:function(Ct){nt!==Ct&&!w&&(s.colorMask(Ct,Ct,Ct,Ct),nt=Ct)},setLocked:function(Ct){w=Ct},setClear:function(Ct,Tt,Qt,de,At){At===!0&&(Ct*=de,Tt*=de,Qt*=de),ht.set(Ct,Tt,Qt,de),Dt.equals(ht)===!1&&(s.clearColor(Ct,Tt,Qt,de),Dt.copy(ht))},reset:function(){w=!1,nt=null,Dt.set(-1,0,0,0)}}}function n(){let w=!1,ht=!1,nt=null,Dt=null,Ct=null;return{setReversed:function(Tt){if(ht!==Tt){let Qt=t.get("EXT_clip_control");Tt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ht=Tt;let de=Ct;Ct=null,this.setClear(de)}},getReversed:function(){return ht},setTest:function(Tt){Tt?Mt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(Tt){nt!==Tt&&!w&&(s.depthMask(Tt),nt=Tt)},setFunc:function(Tt){if(ht&&(Tt=ed[Tt]),Dt!==Tt){switch(Tt){case uo:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case tr:s.depthFunc(s.LEQUAL);break;case mo:s.depthFunc(s.EQUAL);break;case go:s.depthFunc(s.GEQUAL);break;case xo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Dt=Tt}},setLocked:function(Tt){w=Tt},setClear:function(Tt){Ct!==Tt&&(Ct=Tt,ht&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){w=!1,nt=null,Dt=null,Ct=null,ht=!1}}}function i(){let w=!1,ht=null,nt=null,Dt=null,Ct=null,Tt=null,Qt=null,de=null,At=null;return{setTest:function(Zt){w||(Zt?Mt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Zt){ht!==Zt&&!w&&(s.stencilMask(Zt),ht=Zt)},setFunc:function(Zt,ne,Ut){(nt!==Zt||Dt!==ne||Ct!==Ut)&&(s.stencilFunc(Zt,ne,Ut),nt=Zt,Dt=ne,Ct=Ut)},setOp:function(Zt,ne,Ut){(Tt!==Zt||Qt!==ne||de!==Ut)&&(s.stencilOp(Zt,ne,Ut),Tt=Zt,Qt=ne,de=Ut)},setLocked:function(Zt){w=Zt},setClear:function(Zt){At!==Zt&&(s.clearStencil(Zt),At=Zt)},reset:function(){w=!1,ht=null,nt=null,Dt=null,Ct=null,Tt=null,Qt=null,de=null,At=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,m=[],_=null,g=!1,x=null,M=null,L=null,E=null,N=null,C=null,v=null,A=new Gt(0,0,0),z=0,P=!1,B=null,k=null,q=null,F=null,Y=null,tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,_t=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(it)[1]),K=_t>=1):it.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),K=_t>=2);let mt=null,vt={},Et=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),Q=new Qe().fromArray(Et),gt=new Qe().fromArray(st);function bt(w,ht,nt,Dt){let Ct=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(w,Tt),s.texParameteri(w,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(w,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<nt;Qt++)w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(ht+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Tt}let ct={};ct[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(s.DEPTH_TEST),a.setFunc(tr),oe(!1),me(Hc),Mt(s.CULL_FACE),St(Vi);function Mt(w){h[w]!==!0&&(s.enable(w),h[w]=!0)}function Bt(w){h[w]!==!1&&(s.disable(w),h[w]=!1)}function ee(w,ht){return p[w]!==ht?(s.bindFramebuffer(w,ht),p[w]=ht,w===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ht),w===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function kt(w,ht){let nt=m,Dt=!1;if(w){nt=u.get(ht),nt===void 0&&(nt=[],u.set(ht,nt));let Ct=w.textures;if(nt.length!==Ct.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Qt=Ct.length;Tt<Qt;Tt++)nt[Tt]=s.COLOR_ATTACHMENT0+Tt;nt.length=Ct.length,Dt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,Dt=!0);Dt&&s.drawBuffers(nt)}function Ot(w){return _!==w?(s.useProgram(w),_=w,!0):!1}let Yt={[Es]:s.FUNC_ADD,[wu]:s.FUNC_SUBTRACT,[Tu]:s.FUNC_REVERSE_SUBTRACT};Yt[Eu]=s.MIN,Yt[Au]=s.MAX;let te={[Ru]:s.ZERO,[Cu]:s.ONE,[Pu]:s.SRC_COLOR,[Wc]:s.SRC_ALPHA,[Fu]:s.SRC_ALPHA_SATURATE,[Nu]:s.DST_COLOR,[Lu]:s.DST_ALPHA,[Iu]:s.ONE_MINUS_SRC_COLOR,[Xc]:s.ONE_MINUS_SRC_ALPHA,[Uu]:s.ONE_MINUS_DST_COLOR,[Du]:s.ONE_MINUS_DST_ALPHA,[Ou]:s.CONSTANT_COLOR,[Bu]:s.ONE_MINUS_CONSTANT_COLOR,[zu]:s.CONSTANT_ALPHA,[ku]:s.ONE_MINUS_CONSTANT_ALPHA};function St(w,ht,nt,Dt,Ct,Tt,Qt,de,At,Zt){if(w===Vi){g===!0&&(Bt(s.BLEND),g=!1);return}if(g===!1&&(Mt(s.BLEND),g=!0),w!==Su){if(w!==x||Zt!==P){if((M!==Es||N!==Es)&&(s.blendEquation(s.FUNC_ADD),M=Es,N=Es),Zt)switch(w){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFunc(s.ONE,s.ONE);break;case Gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ue("WebGLState: Invalid blending: ",w);break}else switch(w){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gc:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",w);break}L=null,E=null,C=null,v=null,A.set(0,0,0),z=0,x=w,P=Zt}return}Ct=Ct||ht,Tt=Tt||nt,Qt=Qt||Dt,(ht!==M||Ct!==N)&&(s.blendEquationSeparate(Yt[ht],Yt[Ct]),M=ht,N=Ct),(nt!==L||Dt!==E||Tt!==C||Qt!==v)&&(s.blendFuncSeparate(te[nt],te[Dt],te[Tt],te[Qt]),L=nt,E=Dt,C=Tt,v=Qt),(de.equals(A)===!1||At!==z)&&(s.blendColor(de.r,de.g,de.b,At),A.copy(de),z=At),x=w,P=!1}function ie(w,ht){w.side===An?Bt(s.CULL_FACE):Mt(s.CULL_FACE);let nt=w.side===gn;ht&&(nt=!nt),oe(nt),w.blending===os&&w.transparent===!1?St(Vi):St(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let Dt=w.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),se(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function oe(w){B!==w&&(w?s.frontFace(s.CW):s.frontFace(s.CCW),B=w)}function me(w){w!==yu?(Mt(s.CULL_FACE),w!==k&&(w===Hc?s.cullFace(s.BACK):w===Mu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),k=w}function ke(w){w!==q&&(K&&s.lineWidth(w),q=w)}function se(w,ht,nt){w?(Mt(s.POLYGON_OFFSET_FILL),(F!==ht||Y!==nt)&&(F=ht,Y=nt,a.getReversed()&&(ht=-ht,nt=-nt),s.polygonOffset(ht,nt))):Bt(s.POLYGON_OFFSET_FILL)}function Te(w){w?Mt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function Rt(w){w===void 0&&(w=s.TEXTURE0+tt-1),mt!==w&&(s.activeTexture(w),mt=w)}function xe(w,ht,nt){nt===void 0&&(mt===null?nt=s.TEXTURE0+tt-1:nt=mt);let Dt=vt[nt];Dt===void 0&&(Dt={type:void 0,texture:void 0},vt[nt]=Dt),(Dt.type!==w||Dt.texture!==ht)&&(mt!==nt&&(s.activeTexture(nt),mt=nt),s.bindTexture(w,ht||ct[w]),Dt.type=w,Dt.texture=ht)}function V(){let w=vt[mt];w!==void 0&&w.type!==void 0&&(s.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function rn(){try{s.compressedTexImage2D(...arguments)}catch(w){ue("WebGLState:",w)}}function ce(){try{s.compressedTexImage3D(...arguments)}catch(w){ue("WebGLState:",w)}}function ye(){try{s.texSubImage2D(...arguments)}catch(w){ue("WebGLState:",w)}}function It(){try{s.texSubImage3D(...arguments)}catch(w){ue("WebGLState:",w)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(w){ue("WebGLState:",w)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(w){ue("WebGLState:",w)}}function jt(){try{s.texStorage2D(...arguments)}catch(w){ue("WebGLState:",w)}}function U(){try{s.texStorage3D(...arguments)}catch(w){ue("WebGLState:",w)}}function S(){try{s.texImage2D(...arguments)}catch(w){ue("WebGLState:",w)}}function J(){try{s.texImage3D(...arguments)}catch(w){ue("WebGLState:",w)}}function yt(w){return f[w]!==void 0?f[w]:s.getParameter(w)}function ot(w,ht){f[w]!==ht&&(s.pixelStorei(w,ht),f[w]=ht)}function wt(w){Q.equals(w)===!1&&(s.scissor(w.x,w.y,w.z,w.w),Q.copy(w))}function dt(w){gt.equals(w)===!1&&(s.viewport(w.x,w.y,w.z,w.w),gt.copy(w))}function at(w,ht){let nt=c.get(ht);nt===void 0&&(nt=new WeakMap,c.set(ht,nt));let Dt=nt.get(w);Dt===void 0&&(Dt=s.getUniformBlockIndex(ht,w.name),s.uniformBlockBinding(ht,Dt,Dt),nt.set(w,Dt))}function rt(w,ht,nt){let Ct=c.get(ht).get(w);l[Ct]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ct,nt),l[Ct]=nt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},mt=null,vt={},p={},l={},u=new WeakMap,m=[],_=null,g=!1,x=null,M=null,L=null,E=null,N=null,C=null,v=null,A=new Gt(0,0,0),z=0,P=!1,B=null,k=null,q=null,F=null,Y=null,Q.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Bt,bindFramebuffer:ee,drawBuffers:kt,useProgram:Ot,setBlending:St,setMaterial:ie,setFlipSided:oe,setCullFace:me,setLineWidth:ke,setPolygonOffset:se,setScissorTest:Te,activeTexture:Rt,bindTexture:xe,unbindTexture:V,compressedTexImage2D:rn,compressedTexImage3D:ce,texImage2D:S,texImage3D:J,pixelStorei:ot,getParameter:yt,updateUBOMapping:at,uniformBlockBinding:rt,texStorage2D:jt,texStorage3D:U,texSubImage2D:ye,texSubImage3D:It,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Kt,scissor:wt,viewport:dt,reset:Pt}}function Xx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f=new Set,p,u=new WeakMap,m=new Set,_=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,S){return g?new OffscreenCanvas(U,S):Or("canvas")}function M(U,S,J){let yt=1,ot=jt(U);if((ot.width>J||ot.height>J)&&(yt=J/Math.max(ot.width,ot.height)),yt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let wt=Math.floor(yt*ot.width),dt=Math.floor(yt*ot.height);p===void 0&&(p=x(wt,dt));let at=S?x(wt,dt):p;return at.width=wt,at.height=dt,at.getContext("2d").drawImage(U,0,0,wt,dt),re("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+wt+"x"+dt+")."),at}else return"data"in U&&re("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function L(U){return U.generateMipmaps}function E(U){s.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(U,S,J,yt,ot,wt=!1){if(U!==null){if(s[U]!==void 0)return s[U];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt;yt&&(dt=t.get("EXT_texture_norm16"),dt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===s.RED&&(J===s.FLOAT&&(at=s.R32F),J===s.HALF_FLOAT&&(at=s.R16F),J===s.UNSIGNED_BYTE&&(at=s.R8),J===s.UNSIGNED_SHORT&&dt&&(at=dt.R16_EXT),J===s.SHORT&&dt&&(at=dt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.R8UI),J===s.UNSIGNED_SHORT&&(at=s.R16UI),J===s.UNSIGNED_INT&&(at=s.R32UI),J===s.BYTE&&(at=s.R8I),J===s.SHORT&&(at=s.R16I),J===s.INT&&(at=s.R32I)),S===s.RG&&(J===s.FLOAT&&(at=s.RG32F),J===s.HALF_FLOAT&&(at=s.RG16F),J===s.UNSIGNED_BYTE&&(at=s.RG8),J===s.UNSIGNED_SHORT&&dt&&(at=dt.RG16_EXT),J===s.SHORT&&dt&&(at=dt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.RG8UI),J===s.UNSIGNED_SHORT&&(at=s.RG16UI),J===s.UNSIGNED_INT&&(at=s.RG32UI),J===s.BYTE&&(at=s.RG8I),J===s.SHORT&&(at=s.RG16I),J===s.INT&&(at=s.RG32I)),S===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.RGB8UI),J===s.UNSIGNED_SHORT&&(at=s.RGB16UI),J===s.UNSIGNED_INT&&(at=s.RGB32UI),J===s.BYTE&&(at=s.RGB8I),J===s.SHORT&&(at=s.RGB16I),J===s.INT&&(at=s.RGB32I)),S===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),J===s.UNSIGNED_INT&&(at=s.RGBA32UI),J===s.BYTE&&(at=s.RGBA8I),J===s.SHORT&&(at=s.RGBA16I),J===s.INT&&(at=s.RGBA32I)),S===s.RGB&&(J===s.UNSIGNED_SHORT&&dt&&(at=dt.RGB16_EXT),J===s.SHORT&&dt&&(at=dt.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),S===s.RGBA){let rt=wt?Fr:Ae.getTransfer(ot);J===s.FLOAT&&(at=s.RGBA32F),J===s.HALF_FLOAT&&(at=s.RGBA16F),J===s.UNSIGNED_BYTE&&(at=rt===Ne?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&dt&&(at=dt.RGBA16_EXT),J===s.SHORT&&dt&&(at=dt.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(U,S){let J;return U?S===null||S===mi||S===Cs?J=s.DEPTH24_STENCIL8:S===oi?J=s.DEPTH32F_STENCIL8:S===mr&&(J=s.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Cs?J=s.DEPTH_COMPONENT24:S===oi?J=s.DEPTH_COMPONENT32F:S===mr&&(J=s.DEPTH_COMPONENT16),J}function A(U,S){return L(U)===!0||U.isFramebufferTexture&&U.minFilter!==Sn&&U.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?S.mipmaps.length:1}function z(U){let S=new WeakRef(U);n.get(U).__ref=S,m.add(S),_.register(U,S,S)}function P(U){let S=n.get(U).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function B(U){q(U.target)}function k(U){F(U.target)}function q(U){U.removeEventListener("dispose",B),P(U),tt(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function F(U){U.removeEventListener("dispose",k),P(U),_t(U)}function Y(){for(let U of m){let S=U.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):q(S))}m.clear(),f.clear()}function tt(U){let S=n.get(U);if(S.__webglInit===void 0)return;let J=U.source,yt=u.get(J);if(yt){let ot=yt[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&K(U),Object.keys(yt).length===0&&u.delete(J)}n.remove(U)}function K(U){let S=n.get(U);s.deleteTexture(S.__webglTexture);let J=U.source,yt=u.get(J);delete yt[S.__cacheKey],a.memory.textures--}function _t(U){let S=n.get(U);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&q(J),U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let wt=0;wt<S.__webglFramebuffer[ot].length;wt++)s.deleteFramebuffer(S.__webglFramebuffer[ot][wt]);else s.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)s.deleteFramebuffer(S.__webglFramebuffer[ot]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let yt=U.textures;for(let ot=0,wt=yt.length;ot<wt;ot++){let dt=n.get(yt[ot]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(yt[ot])}n.remove(U)}let it=0;function mt(){it=0}function vt(){return it}function Et(U){it=U}function st(){let U=it;return U>=i.maxTextures&&re("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+i.maxTextures),it+=1,U}function Q(U){let S=[];return S.push(U.wrapS),S.push(U.wrapT),S.push(U.wrapR||0),S.push(U.magFilter),S.push(U.minFilter),S.push(U.anisotropy),S.push(U.internalFormat),S.push(U.format),S.push(U.type),S.push(U.generateMipmaps),S.push(U.mipmapsAutoUpdate),S.push(U.premultiplyAlpha),S.push(U.flipY),S.push(U.unpackAlignment),S.push(U.colorSpace),S.join()}function gt(U,S){let J=n.get(U);if(U.isVideoTexture&&Ue(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let yt=U.image;if(yt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(J,U,S);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+S)}function bt(U,S){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ie(J,U,S);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+S)}function ct(U,S){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ie(J,U,S);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+S)}function Mt(U,S){let J=n.get(U);if(U.version>0&&J.__version!==U.version){oe(J,U,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+S)}let Bt={[ts]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[vo]:s.MIRRORED_REPEAT},ee={[Sn]:s.NEAREST,[Vu]:s.NEAREST_MIPMAP_NEAREST,[pa]:s.NEAREST_MIPMAP_LINEAR,[kn]:s.LINEAR,[$o]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},kt={[Yu]:s.NEVER,[eh]:s.ALWAYS,[$u]:s.LESS,[jc]:s.LEQUAL,[Zu]:s.EQUAL,[th]:s.GEQUAL,[Ju]:s.GREATER,[Ku]:s.NOTEQUAL};function Ot(U,S){if(S.type===oi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===$o||S.magFilter===pa||S.magFilter===Wi||S.minFilter===kn||S.minFilter===$o||S.minFilter===pa||S.minFilter===Wi)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,Bt[S.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,Bt[S.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,Bt[S.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ee[S.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==pa&&S.minFilter!==Wi||S.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Yt(U,S){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,S.addEventListener("dispose",B),z(S));let yt=S.source,ot=u.get(yt);ot===void 0&&(ot={},u.set(yt,ot));let wt=Q(S);if(wt!==U.__cacheKey){ot[wt]===void 0&&(ot[wt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ot[wt].usedTimes++;let dt=ot[U.__cacheKey];dt!==void 0&&(ot[U.__cacheKey].usedTimes--,dt.usedTimes===0&&K(S)),U.__cacheKey=wt,U.__webglTexture=ot[wt].texture}return J}function te(U,S,J){return Math.floor(Math.floor(U/J)/S)}function St(U,S,J,yt){let wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,J,yt,S.data);else{wt.sort((w,ht)=>w.start-ht.start);let dt=0;for(let w=1;w<wt.length;w++){let ht=wt[dt],nt=wt[w],Dt=ht.start+ht.count,Ct=te(nt.start,S.width,4),Tt=te(ht.start,S.width,4);nt.start<=Dt+1&&Ct===Tt&&te(nt.start+nt.count-1,S.width,4)===Ct?ht.count=Math.max(ht.count,nt.start+nt.count-ht.start):(++dt,wt[dt]=nt)}wt.length=dt+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let w=0,ht=wt.length;w<ht;w++){let nt=wt[w],Dt=Math.floor(nt.start/4),Ct=Math.ceil(nt.count/4),Tt=Dt%S.width,Qt=Math.floor(Dt/S.width),de=Ct,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(s.TEXTURE_2D,0,Tt,Qt,de,At,J,yt,S.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function ie(U,S,J){let yt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(yt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(yt=s.TEXTURE_3D);let ot=Yt(U,S),wt=S.source;e.bindTexture(yt,U.__webglTexture,s.TEXTURE0+J);let dt=n.get(wt);if(wt.version!==dt.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let At=Ae.getPrimaries(Ae.workingColorSpace),Zt=S.colorSpace===xi?null:Ae.getPrimaries(S.colorSpace),ne=S.colorSpace===xi||At===Zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=M(S.image,!1,i.maxTextureSize);rt=Kt(S,rt);let Pt=r.convert(S.format,S.colorSpace),w=r.convert(S.type),ht=C(S.internalFormat,Pt,w,S.normalized,S.colorSpace,S.isVideoTexture);Ot(yt,S);let nt,Dt=S.mipmaps,Ct=S.isVideoTexture!==!0,Tt=dt.__version===void 0||ot===!0,Qt=wt.dataReady,de=A(S,rt);if(S.isDepthTexture)ht=v(S.format===Xi,S.type),Tt&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,ht,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,ht,rt.width,rt.height,0,Pt,w,null));else if(S.isDataTexture)if(Dt.length>0){Ct&&Tt&&e.texStorage2D(s.TEXTURE_2D,de,ht,Dt[0].width,Dt[0].height);for(let At=0,Zt=Dt.length;At<Zt;At++)nt=Dt[At],Ct?Qt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,nt.width,nt.height,Pt,w,nt.data):e.texImage2D(s.TEXTURE_2D,At,ht,nt.width,nt.height,0,Pt,w,nt.data);S.generateMipmaps=!1}else Ct?(Tt&&e.texStorage2D(s.TEXTURE_2D,de,ht,rt.width,rt.height),Qt&&St(S,rt,Pt,w)):e.texImage2D(s.TEXTURE_2D,0,ht,rt.width,rt.height,0,Pt,w,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ct&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,de,ht,Dt[0].width,Dt[0].height,rt.depth);for(let At=0,Zt=Dt.length;At<Zt;At++)if(nt=Dt[At],S.format!==gi)if(Pt!==null)if(Ct){if(Qt)if(S.layerUpdates.size>0){let ne=lh(nt.width,nt.height,S.format,S.type);for(let Ut of S.layerUpdates){let Ie=nt.data.subarray(Ut*ne/nt.data.BYTES_PER_ELEMENT,(Ut+1)*ne/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Ut,nt.width,nt.height,1,Pt,Ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,nt.width,nt.height,rt.depth,Pt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,ht,nt.width,nt.height,rt.depth,0,nt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Qt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,nt.width,nt.height,rt.depth,Pt,w,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,ht,nt.width,nt.height,rt.depth,0,Pt,w,nt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ct&&Tt&&e.texStorage2D(s.TEXTURE_2D,de,ht,Dt[0].width,Dt[0].height);for(let At=0,Zt=Dt.length;At<Zt;At++)nt=Dt[At],S.format!==gi?Pt!==null?Ct?Qt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,nt.width,nt.height,Pt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,At,ht,nt.width,nt.height,0,nt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Qt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,nt.width,nt.height,Pt,w,nt.data):e.texImage2D(s.TEXTURE_2D,At,ht,nt.width,nt.height,0,Pt,w,nt.data)}else if(S.isDataArrayTexture)if(Ct){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,de,ht,rt.width,rt.height,rt.depth),Qt)if(S.layerUpdates.size>0){let At=lh(rt.width,rt.height,S.format,S.type);for(let Zt of S.layerUpdates){let ne=rt.data.subarray(Zt*At/rt.data.BYTES_PER_ELEMENT,(Zt+1)*At/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Zt,rt.width,rt.height,1,Pt,w,ne)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Pt,w,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,rt.width,rt.height,rt.depth,0,Pt,w,rt.data);else if(S.isData3DTexture)Ct?(Tt&&e.texStorage3D(s.TEXTURE_3D,de,ht,rt.width,rt.height,rt.depth),Qt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Pt,w,rt.data)):e.texImage3D(s.TEXTURE_3D,0,ht,rt.width,rt.height,rt.depth,0,Pt,w,rt.data);else if(S.isFramebufferTexture){if(Tt)if(Ct)e.texStorage2D(s.TEXTURE_2D,de,ht,rt.width,rt.height);else{let At=rt.width,Zt=rt.height;for(let ne=0;ne<de;ne++)e.texImage2D(s.TEXTURE_2D,ne,ht,At,Zt,0,Pt,w,null),At>>=1,Zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let At=s.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),rt.parentNode!==At){At.appendChild(rt),f.add(S),At.onpaint=Zt=>{let ne=Zt.changedElements;for(let Ut of f)ne.includes(Ut.image)&&(Ut.needsUpdate=!0)},At.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,rt);else{let ne=s.RGBA,Ut=s.RGBA,Ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ne,Ut,Ie,rt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Ct&&Tt){let At=jt(Dt[0]);e.texStorage2D(s.TEXTURE_2D,de,ht,At.width,At.height)}for(let At=0,Zt=Dt.length;At<Zt;At++)nt=Dt[At],Ct?Qt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,Pt,w,nt):e.texImage2D(s.TEXTURE_2D,At,ht,Pt,w,nt);S.generateMipmaps=!1}else if(Ct){if(Tt){let At=jt(rt);e.texStorage2D(s.TEXTURE_2D,de,ht,At.width,At.height)}Qt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,w,rt)}else e.texImage2D(s.TEXTURE_2D,0,ht,Pt,w,rt);L(S)&&S.mipmapsAutoUpdate===!0&&E(yt),dt.__version=wt.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function oe(U,S,J){if(S.image.length!==6)return;let yt=Yt(U,S),ot=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+J);let wt=n.get(ot);if(ot.version!==wt.__version||yt===!0){e.activeTexture(s.TEXTURE0+J);let dt=Ae.getPrimaries(Ae.workingColorSpace),at=S.colorSpace===xi?null:Ae.getPrimaries(S.colorSpace),rt=S.colorSpace===xi||dt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,w=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let Ut=0;Ut<6;Ut++)!Pt&&!w?ht[Ut]=M(S.image[Ut],!0,i.maxCubemapSize):ht[Ut]=w?S.image[Ut].image:S.image[Ut],ht[Ut]=Kt(S,ht[Ut]);let nt=ht[0],Dt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Tt=C(S.internalFormat,Dt,Ct,S.normalized,S.colorSpace),Qt=S.isVideoTexture!==!0,de=wt.__version===void 0||yt===!0,At=ot.dataReady,Zt=A(S,nt);Ot(s.TEXTURE_CUBE_MAP,S);let ne;if(S.isDepthTexture){if(Tt=v(S.format===Xi,S.type),de)if(Qt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Tt,nt.width,nt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Tt,nt.width,nt.height,0,Dt,Ct,null)}else if(Pt){Qt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,Tt,nt.width,nt.height);for(let Ut=0;Ut<6;Ut++){ne=ht[Ut].mipmaps;for(let Ie=0;Ie<ne.length;Ie++){let $e=ne[Ie];S.format!==gi?Dt!==null?Qt?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie,0,0,$e.width,$e.height,Dt,$e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie,Tt,$e.width,$e.height,0,$e.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie,0,0,$e.width,$e.height,Dt,Ct,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie,Tt,$e.width,$e.height,0,Dt,Ct,$e.data)}}}else{if(ne=S.mipmaps,Qt&&de){ne.length>0&&Zt++;let Ut=jt(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,Tt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(w){Qt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,ht[Ut].width,ht[Ut].height,Dt,Ct,ht[Ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Tt,ht[Ut].width,ht[Ut].height,0,Dt,Ct,ht[Ut].data);for(let Ie=0;Ie<ne.length;Ie++){let Un=ne[Ie].image[Ut].image;Qt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie+1,0,0,Un.width,Un.height,Dt,Ct,Un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie+1,Tt,Un.width,Un.height,0,Dt,Ct,Un.data)}}else{Qt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Dt,Ct,ht[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Tt,Dt,Ct,ht[Ut]);for(let Ie=0;Ie<ne.length;Ie++){let $e=ne[Ie];Qt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie+1,0,0,Dt,Ct,$e.image[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ie+1,Tt,Dt,Ct,$e.image[Ut])}}}L(S)&&S.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),wt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function me(U,S,J,yt,ot,wt){let dt=r.convert(J.format,J.colorSpace),at=r.convert(J.type),rt=C(J.internalFormat,dt,at,J.normalized,J.colorSpace),Pt=n.get(S),w=n.get(J);if(w.__renderTarget=S,!Pt.__hasExternalTextures){let ht=Math.max(1,S.width>>wt),nt=Math.max(1,S.height>>wt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,wt,rt,ht,nt,S.depth,0,dt,at,null):e.texImage2D(ot,wt,rt,ht,nt,0,dt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),It(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,ot,w.__webglTexture,0,ye(S)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,yt,ot,w.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(U,S,J){if(s.bindRenderbuffer(s.RENDERBUFFER,U),S.depthBuffer){let yt=S.depthTexture,ot=yt&&yt.isDepthTexture?yt.type:null,wt=v(S.stencilBuffer,ot),dt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;It(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(S),wt,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(S),wt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,wt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,U)}else{let yt=S.textures;for(let ot=0;ot<yt.length;ot++){let wt=yt[ot],dt=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),rt=C(wt.internalFormat,dt,at,wt.normalized,wt.colorSpace);It(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(S),rt,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(S),rt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(U,S,J){let yt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(S.depthTexture);ot.__renderTarget=S;let wt=yt?S.depthTexture.image[0]:S.depthTexture.image;(!ot.__webglTexture||wt.width!==S.width||wt.height!==S.height)&&(wt.width=S.width,wt.height=S.height,S.depthTexture.needsUpdate=!0),yt?Mt(S.depthTexture,0):gt(S.depthTexture,0);let dt=ot.__webglTexture,at=ye(S),rt=yt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Pt=S.depthTexture.format===Xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)It(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,rt,dt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,rt,dt,0);else if(S.depthTexture.format===Xi)It(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,rt,dt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,rt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(U){let S=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==U.depthTexture){let yt=U.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),yt){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,yt.removeEventListener("dispose",ot)};yt.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=yt}if(U.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let yt=0;yt<6;yt++)se(S.__webglFramebuffer[yt],U,yt);else U.texture.mipmaps.length>0?se(S.__webglFramebuffer[0],U,0):se(S.__webglFramebuffer,U,0);else if(J){S.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[yt]),S.__webglDepthbuffer[yt]===void 0)S.__webglDepthbuffer[yt]=s.createRenderbuffer(),ke(S.__webglDepthbuffer[yt],U,!1);else{let ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer[yt];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ke(S.__webglDepthbuffer,U,!1);else{let ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,wt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(U,S,J){let yt=n.get(U);S!==void 0&&me(yt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Te(U)}function xe(U){let S=U.texture,J=n.get(U),yt=n.get(S);U.addEventListener("dispose",k),z(U);let ot=U.textures,wt=U.isWebGLCubeRenderTarget===!0,dt=ot.length>1;if(dt||(yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture()),yt.__version=S.version,a.memory.textures++),wt){J.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){J.__webglFramebuffer[at]=[];for(let rt=0;rt<S.mipmaps.length;rt++)J.__webglFramebuffer[at][rt]=s.createFramebuffer()}else J.__webglFramebuffer[at]=s.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)J.__webglFramebuffer[at]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(dt)for(let at=0,rt=ot.length;at<rt;at++){let Pt=n.get(ot[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(U.samples>0&&It(U)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let at=0;at<ot.length;at++){let rt=ot[at];J.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[at]);let Pt=r.convert(rt.format,rt.colorSpace),w=r.convert(rt.type),ht=C(rt.internalFormat,Pt,w,rt.normalized,rt.colorSpace,U.isXRRenderTarget===!0),nt=ye(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,ht,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,J.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(J.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,yt.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)me(J.__webglFramebuffer[at][rt],U,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,rt);else me(J.__webglFramebuffer[at],U,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);L(S)?E(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let at=0,rt=ot.length;at<rt;at++){let Pt=ot[at],w=n.get(Pt),ht=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ht=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,w.__webglTexture),Ot(ht,Pt),me(J.__webglFramebuffer,U,Pt,s.COLOR_ATTACHMENT0+at,ht,0),L(Pt)&&E(ht)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,yt.__webglTexture),Ot(at,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)me(J.__webglFramebuffer[rt],U,S,s.COLOR_ATTACHMENT0,at,rt);else me(J.__webglFramebuffer,U,S,s.COLOR_ATTACHMENT0,at,0);L(S)?E(at):S.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Te(U)}function V(U){let S=U.textures;for(let J=0,yt=S.length;J<yt;J++){let ot=S[J];if(L(ot)&&ot.mipmapsAutoUpdate===!0){let wt=N(U),dt=n.get(ot).__webglTexture;e.bindTexture(wt,dt),E(wt),e.unbindTexture()}}}let rn=[];function ce(U){if(U.samples>0){if(It(U)===!1){let S=U.textures,J=U.width,yt=U.height,ot=s.COLOR_BUFFER_BIT,wt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(U),at=S.length>1;if(at)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]);let w=n.get(S[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,w,0)}s.blitFramebuffer(0,0,J,yt,0,0,J,yt,ot,s.NEAREST),l===!0&&(rn.length=0,rn.push(s.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&rn.push(wt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]);let w=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,w,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let S=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ye(U){return Math.min(i.maxSamples,U.samples)}function It(U){let S=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(U){let S=a.render.frame;h.get(U)!==S&&(h.set(U,S),U.update())}function Kt(U,S){let J=U.colorSpace,yt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Ur&&J!==xi&&(Ae.getTransfer(J)===Ne?(yt!==gi||ot!==Xn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",J)),S}function jt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=mt,this.getTextureUnits=vt,this.setTextureUnits=Et,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=ct,this.setTextureCube=Mt,this.rebindTextures=Rt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=me,this.useMultisampledRTT=It,this.dispose=Y}function qx(s,t){function e(n,i=xi){let r,a=Ae.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return s.BYTE;if(n===$c)return s.SHORT;if(n===mr)return s.UNSIGNED_SHORT;if(n===Zo)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===oi)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===Kc)return s.ALPHA;if(n===Qc)return s.RGB;if(n===gi)return s.RGBA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===Qo)return s.RED;if(n===jo)return s.RED_INTEGER;if(n===ls)return s.RG;if(n===tl)return s.RG_INTEGER;if(n===el)return s.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===va||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===ya||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Yx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Si{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new bh,x={},M=e.getContextAttributes(),L=null,E=null,N=[],C=[],v=new qt,A=null,z=null,P=new Pn;P.viewport=new Qe;let B=new Pn;B.viewport=new Qe;let k=[P,B],q=new Vo,F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=N[Q];return gt===void 0&&(gt=new sr,N[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=N[Q];return gt===void 0&&(gt=new sr,N[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=N[Q];return gt===void 0&&(gt=new sr,N[Q]=gt),gt.getHandSpace()};function tt(Q){let gt=C.indexOf(Q.inputSource);if(gt===-1)return;let bt=N[gt];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,c||a),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){i.removeEventListener("select",tt),i.removeEventListener("selectstart",tt),i.removeEventListener("selectend",tt),i.removeEventListener("squeeze",tt),i.removeEventListener("squeezestart",tt),i.removeEventListener("squeezeend",tt),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",_t);for(let Q=0;Q<N.length;Q++){let gt=C[Q];gt!==null&&(C[Q]=null,N[Q].disconnect(gt))}F=null,Y=null,g.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(L),u=null,p=null,f=null,i=null,E=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),z!==null){let Q=z.camera;Q.fov=z.fov,Q.zoom=z.zoom,Q.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(L=t.getRenderTarget(),i.addEventListener("select",tt),i.addEventListener("selectstart",tt),i.addEventListener("selectend",tt),i.addEventListener("squeeze",tt),i.addEventListener("squeezestart",tt),i.addEventListener("squeezeend",tt),i.addEventListener("end",K),i.addEventListener("inputsourceschange",_t),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,ct=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?Xi:ki,ct=M.stencil?Cs:mi);let Bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Bt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new cn(p.textureWidth,p.textureHeight,{format:gi,type:Xn,depthTexture:new Hi(p.textureWidth,p.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new cn(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _t(Q){for(let gt=0;gt<Q.removed.length;gt++){let bt=Q.removed[gt],ct=C.indexOf(bt);ct>=0&&(C[ct]=null,N[ct].disconnect(bt))}for(let gt=0;gt<Q.added.length;gt++){let bt=Q.added[gt],ct=C.indexOf(bt);if(ct===-1){for(let Bt=0;Bt<N.length;Bt++)if(Bt>=C.length){C.push(bt),ct=Bt;break}else if(C[Bt]===null){C[Bt]=bt,ct=Bt;break}if(ct===-1)break}let Mt=N[ct];Mt&&Mt.connect(bt)}}function it(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let gt=Q.near,bt=Q.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),q.near=B.near=P.near=gt,q.far=B.far=P.far=bt,(F!==q.near||Y!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,Y=q.far),q.layers.mask=Q.layers.mask|6,P.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;let ct=Q.parent,Mt=q.cameras;it(q,ct);for(let Bt=0;Bt<Mt.length;Bt++)it(Mt[Bt],ct);q.projectionMatrix.copy(P.projectionMatrix),q.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&Q.isPerspectiveCamera&&(z={camera:Q,fov:Q.fov,zoom:Q.zoom}),mt(Q,q,ct)};function mt(Q,gt,bt){bt===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=zr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(Q){return x[Q]};let vt=null;function Et(Q,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let ct=!1;bt.length!==q.cameras.length&&(q.cameras.length=0,ct=!0);for(let kt=0;kt<bt.length;kt++){let Ot=bt[kt],Yt=null;if(u!==null)Yt=u.getViewport(Ot);else{let St=f.getViewSubImage(p,Ot);Yt=St.viewport,kt===0&&(t.setRenderTargetTextures(E,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(E))}let te=k[kt];te===void 0&&(te=new Pn,te.layers.enable(kt),te.viewport=new Qe,k[kt]=te),te.matrix.fromArray(Ot.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ot.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),kt===0&&(q.matrix.copy(te.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ct===!0&&q.cameras.push(te)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let kt=f.getDepthInformation(bt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,i.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<bt.length;kt++){let Ot=bt[kt].camera;if(Ot){let Yt=x[Ot];Yt||(Yt=new Jr,x[Ot]=Yt);let te=f.getCameraImage(Ot);Yt.sourceTexture=te}}}}for(let bt=0;bt<N.length;bt++){let ct=C[bt],Mt=N[bt];ct!==null&&Mt!==void 0&&Mt.update(ct,gt,c||a)}vt&&vt(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let st=new Pd;st.setAnimationLoop(Et),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}},Zx=new Fe,kd=new pe;kd.set(-1,0,0,0,1,0,0,0,1);function Jx(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,rh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,M,L,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,M,L):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===gn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===gn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),L=M.envMap,E=M.envMapRotation;L&&(g.envMap.value=L,g.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(E)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,L){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=L*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===gn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kx(s,t,e,n){let i={},r={};function a(M,L){let E=L.program;n.uniformBlockBinding(M,E,i[M.id])}function o(M,L){let E=i[M.id];E===void 0&&(m(M),E=l(M),i[M.id]=E,M.addEventListener("dispose",g));let N=L.program;n.updateUBOMapping(M,N);let C=t.render.frame;r[M.id]!==C&&(c(M),r[M.id]=C)}function l(M){let L=s.createBuffer(),E=M.__size,N=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,E,N),s.bindBuffer(s.UNIFORM_BUFFER,null),L}function c(M){let L=i[M.id],E=M.uniforms,N=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let C=0,v=E.length;C<v;C++){let A=E[C];if(Array.isArray(A))for(let z=0,P=A.length;z<P;z++)h(A[z],C,z,N);else h(A,C,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,L,E,N){if(p(M,L,E,N)===!0){let C=M.__offset,v=M.value;if(Array.isArray(v)){let A=0;for(let z=0;z<v.length;z++){let P=v[z],B=_(P,!0);f(P,M.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,M.__data)}}function f(M,L,E){typeof M=="number"||typeof M=="boolean"?L[E]=M:M.isMatrix3?(L[E]=M.elements[0],L[E+1]=M.elements[1],L[E+2]=M.elements[2],L[E+3]=0,L[E+4]=M.elements[3],L[E+5]=M.elements[4],L[E+6]=M.elements[5],L[E+7]=0,L[E+8]=M.elements[6],L[E+9]=M.elements[7],L[E+10]=M.elements[8],L[E+11]=0):ArrayBuffer.isView(M)?L.set(M.subarray(0,L.length-E),E):M.toArray(L,E)}function p(M,L,E,N){let C=M.value,v=L+"_"+E;if(Array.isArray(C)){N[v]===void 0&&(N[v]=[]);let A=N[v],z=!1;for(let P=0;P<C.length;P++)u(C[P],A,P)===!0&&(z=!0);return z}return u(C,N,v)}function u(M,L,E){if(L[E]===void 0)return typeof M=="number"||typeof M=="boolean"?L[E]=M:ArrayBuffer.isView(M)?L[E]=M.slice():L[E]=M.clone(),!0;{let N=L[E];if(typeof M=="number"||typeof M=="boolean"){if(N!==M)return L[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(N.equals(M)===!1)return N.copy(M),!0}}return!1}function m(M){let L=M.uniforms,E=0,N=16;for(let v=0,A=L.length;v<A;v++){let z=Array.isArray(L[v])?L[v]:[L[v]];for(let P=0,B=z.length;P<B;P++){let k=z[P],q=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(L[v])||Array.isArray(k.value),Y=E;for(let K=0,_t=q.length;K<_t;K++){let it=q[K],mt=_(it,F),vt=E%N,Et=vt%mt.boundary,st=vt+Et;E+=Et,st!==0&&N-st<mt.storage&&(E+=N-st),K===0&&(Y=E),E+=mt.storage}let tt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new tt((E-Y)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Y}}let C=E%N;return C>0&&(E+=N-C),M.__size=E,M.__cache={},this}function _(M,L){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):re("WebGLRenderer: Unsupported uniform value type.",M),L===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let L=M.target;L.removeEventListener("dispose",g),s.deleteBuffer(i[L.id]),delete i[L.id],delete r[L.id]}function x(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:x}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function jx(){return Ci===null&&(Ci=new Xr(Qx,16,16,ls,xn),Ci.name="DFG_LUT",Ci.minFilter=kn,Ci.magFilter=kn,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Ul=class{constructor(t={}){let{canvas:e=Qu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Xn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=u,g=new Set([el,tl,jo]),x=new Set([Xn,mi,mr,Cs,Jo,Ko]),M=new Uint32Array(4),L=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},N=null,C=null,v=[],A=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,k=null,q=null,F=null,Y=null;this._outputColorSpace=zn;let tt=0,K=0,_t=null,it=-1,mt=null,vt=new Qe,Et=new Qe,st=null,Q=new Gt(0),gt=0,bt=e.width,ct=e.height,Mt=1,Bt=null,ee=null,kt=new Qe(0,0,bt,ct),Ot=new Qe(0,0,bt,ct),Yt=!1,te=new es,St=new wo,ie=!1,oe=!1,me=new Fe,ke=new G,se=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function xe(){return _t===null?Mt:1}let V=n;function rn(d,y){return e.getContext(d,y)}let ce,ye,It,Ue,Kt,jt,U,S,J,yt,ot,wt,dt,at,rt,Pt,w,ht,nt,Dt,Ct,Tt,Qt;try{let d={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),V===null){let y="webgl2";if(V=rn(y,d),V===null)throw rn(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(d){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ue("WebGLRenderer: "+d.message),d}function de(){ce=new hg(V),ce.init(),Ct=new qx(V,ce),ye=new j0(V,ce,t,Ct),It=new Wx(V,ce),ye.reversedDepthBuffer&&p&&It.buffers.depth.setReversed(!0),q=V.createFramebuffer(),F=V.createFramebuffer(),Y=V.createFramebuffer(),Ue=new fg(V),Kt=new Px,jt=new Xx(V,ce,It,Kt,ye,Ct,Ue),U=new cg(P),S=new mp(V),Tt=new K0(V,S),J=new ug(V,S,Ue,Tt),yt=new mg(V,J,S,Tt,Ue),ht=new pg(V,ye,jt),rt=new tg(Kt),ot=new Cx(P,U,ce,ye,Tt,rt),wt=new Jx(P,Kt),dt=new Lx,at=new Bx(ce),w=new J0(P,U,It,yt,m,l),Pt=new Vx(P,yt,ye),Qt=new Kx(V,Ue,ye,It),nt=new Q0(V,ce,Ue),Dt=new dg(V,ce,Ue),Ue.programs=ot.programs,P.capabilities=ye,P.extensions=ce,P.properties=Kt,P.renderLists=dt,P.shadowMap=Pt,P.state=It,P.info=Ue}_!==Xn&&(z=new xg(_,e.width,e.height,o,i,r));let At=new Sh(P,V);this.xr=At,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let d=ce.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=ce.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(d){d!==void 0&&(Mt=d,this.setSize(bt,ct,!1))},this.getSize=function(d){return d.set(bt,ct)},this.setSize=function(d,y,T=!0){if(At.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=d,ct=y,e.width=Math.floor(d*Mt),e.height=Math.floor(y*Mt),T===!0&&(e.style.width=d+"px",e.style.height=y+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,d,y)},this.getDrawingBufferSize=function(d){return d.set(bt*Mt,ct*Mt).floor()},this.setDrawingBufferSize=function(d,y,T){bt=d,ct=y,Mt=T,e.width=Math.floor(d*T),e.height=Math.floor(y*T),this.setViewport(0,0,d,y)},this.setEffects=function(d){if(_===Xn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let y=0;y<d.length;y++)if(d[y].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(vt)},this.getViewport=function(d){return d.copy(kt)},this.setViewport=function(d,y,T,R){d.isVector4?kt.set(d.x,d.y,d.z,d.w):kt.set(d,y,T,R),It.viewport(vt.copy(kt).multiplyScalar(xe()).round())},this.getScissor=function(d){return d.copy(Ot)},this.setScissor=function(d,y,T,R){d.isVector4?Ot.set(d.x,d.y,d.z,d.w):Ot.set(d,y,T,R),It.scissor(Et.copy(Ot).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(d){It.setScissorTest(Yt=d)},this.setOpaqueSort=function(d){Bt=d},this.setTransparentSort=function(d){ee=d},this.getClearColor=function(d){return d.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(d=!0,y=!0,T=!0){let R=0;if(d){let I=!1;if(_t!==null){let H=_t.texture.format;I=g.has(H)}if(I){let H=_t.texture.type,$=x.has(H),W=w.getClearColor(),X=w.getClearAlpha(),j=W.r,xt=W.g,Lt=W.b;$?(M[0]=j,M[1]=xt,M[2]=Lt,M[3]=X,V.clearBufferuiv(V.COLOR,0,M)):(L[0]=j,L[1]=xt,L[2]=Lt,L[3]=X,V.clearBufferiv(V.COLOR,0,L))}else R|=V.COLOR_BUFFER_BIT}y&&(R|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),T&&(R|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&V.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),k=d},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),w.dispose(),dt.dispose(),at.dispose(),jt.dispose(),Kt.dispose(),U.dispose(),yt.dispose(),J.dispose(),Tt.dispose(),Qt.dispose(),ot.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ke),At.removeEventListener("sessionend",_i),Fn.stop()};function Zt(d){d.preventDefault(),Br("WebGLRenderer: Context Lost."),B=!0}function ne(){Br("WebGLRenderer: Context Restored."),B=!1;let d=Ue.autoReset,y=Pt.enabled,T=Pt.autoUpdate,R=Pt.needsUpdate,I=Pt.type;de(),Ue.autoReset=d,Pt.enabled=y,Pt.autoUpdate=T,Pt.needsUpdate=R,Pt.type=I}function Ut(d){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function Ie(d){let y=d.target;y.removeEventListener("dispose",Ie),$e(y)}function $e(d){Un(d),Kt.remove(d)}function Un(d){let y=Kt.get(d).programs;y!==void 0&&(y.forEach(function(T){ot.releaseProgram(T)}),d.isShaderMaterial&&ot.releaseShaderCache(d))}this.renderBufferDirect=function(d,y,T,R,I,H){y===null&&(y=Te);let $=I.isMesh&&I.matrixWorld.determinantAffine()<0,W=wn(d,y,T,R,I);It.setMaterial(R,$);let X=T.index,j=1;if(R.wireframe===!0){if(X=J.getWireframeAttribute(T),X===void 0)return;j=2}let xt=T.drawRange,Lt=T.attributes.position,lt=xt.start*j,pt=(xt.start+xt.count)*j;H!==null&&(lt=Math.max(lt,H.start*j),pt=Math.min(pt,(H.start+H.count)*j)),X!==null?(lt=Math.max(lt,0),pt=Math.min(pt,X.count)):Lt!=null&&(lt=Math.max(lt,0),pt=Math.min(pt,Lt.count));let Wt=pt-lt;if(Wt<0||Wt===1/0)return;Tt.setup(I,R,W,T,X);let Nt,Jt=nt;if(X!==null&&(Nt=S.get(X),Jt=Dt,Jt.setIndex(Nt)),I.isMesh)R.wireframe===!0?(It.setLineWidth(R.wireframeLinewidth*xe()),Jt.setMode(V.LINES)):Jt.setMode(V.TRIANGLES);else if(I.isLine){let Me=R.linewidth;Me===void 0&&(Me=1),It.setLineWidth(Me*xe()),I.isLineSegments?Jt.setMode(V.LINES):I.isLineLoop?Jt.setMode(V.LINE_LOOP):Jt.setMode(V.LINE_STRIP)}else I.isPoints?Jt.setMode(V.POINTS):I.isSprite&&Jt.setMode(V.TRIANGLES);if(I.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Jt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Me=I._multiDrawStarts,zt=I._multiDrawCounts,Oe=I._multiDrawCount,Ee=X?S.get(X).bytesPerElement:1,Tn=Kt.get(R).currentProgram.getUniforms();for(let Ve=0;Ve<Oe;Ve++)Tn.setValue(V,"_gl_DrawID",Ve),Jt.render(Me[Ve]/Ee,zt[Ve])}else if(I.isInstancedMesh)Jt.renderInstances(lt,Wt,I.count);else if(T.isInstancedBufferGeometry){let Me=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,zt=Math.min(T.instanceCount,Me);Jt.renderInstances(lt,Wt,zt)}else Jt.render(lt,Wt)};function Ds(d,y,T,R){k!==null&&d.isNodeMaterial&&k.setObject(R,d),ie===!0&&rt.setState(d,T,!1),d.transparent===!0&&d.side===An&&d.forceSinglePass===!1?(d.side=gn,d.needsUpdate=!0,Zn(d,y,R),d.side=as,d.needsUpdate=!0,Zn(d,y,R),d.side=An):Zn(d,y,R)}this.compile=function(d,y,T=null){T===null&&(T=d),k!==null&&k.renderStart(d,y,T),C=at.get(T),C.init(y),A.push(C),T.traverseVisible(function(I){I.isLight&&I.layers.test(y.layers)&&(C.pushLight(I),I.castShadow&&C.pushShadow(I))}),d!==T&&d.traverseVisible(function(I){I.isLight&&I.layers.test(y.layers)&&(C.pushLight(I),I.castShadow&&C.pushShadow(I))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),oe=this.localClippingEnabled,ie=rt.init(this.clippingPlanes,oe),ie===!0&&rt.setGlobalState(this.clippingPlanes,y),k!==null&&Pt.render(C.state.shadowsArray,T,y);let R=new Set;return d.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let H=I.material;if(H)if(Array.isArray(H))for(let $=0;$<H.length;$++){let W=H[$];Ds(W,T,y,I),R.add(W)}else Ds(H,T,y,I),R.add(H)}),C=A.pop(),k!==null&&k.renderEnd(),R},this.compileAsync=function(d,y,T=null){let R=this.compile(d,y,T);return new Promise(I=>{function H(){if(R.forEach(function($){let X=Kt.get($).currentProgram;(X===void 0||X.isReady())&&R.delete($)}),R.size===0){I(d);return}setTimeout(H,10)}ce.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let Yn=null;function $n(d){Yn&&Yn(d)}function Ke(){Fn.stop()}function _i(){Fn.start()}let Fn=new Pd;Fn.setAnimationLoop($n),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(d){Yn=d,At.setAnimationLoop(d),d===null?Fn.stop():Fn.start()},At.addEventListener("sessionstart",Ke),At.addEventListener("sessionend",_i),this.render=function(d,y){if(y!==void 0&&y.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(d,y);let T=At.enabled===!0&&At.isPresenting===!0,R=z!==null&&(_t===null||T)&&z.begin(P,_t);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(y),y=At.getCamera()),d.isScene===!0&&d.onBeforeRender(P,d,y,_t),C=at.get(d,A.length),C.init(y),C.state.textureUnits=jt.getTextureUnits(),A.push(C),me.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?St.setFromArrayCamera(y):te.setFromProjectionMatrix(me,ri,y.reversedDepth),oe=this.localClippingEnabled,ie=rt.init(this.clippingPlanes,oe),N=dt.get(d,v.length),N.init(),v.push(N),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let $=P.xr.getDepthSensingMesh();$!==null&&on($,y,-1/0,P.sortObjects)}on(d,y,0,P.sortObjects),N.finish(),k!==null&&k.updateLights(C.state.lightsArray),P.sortObjects===!0&&N.sort(Bt,ee),Rt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Rt&&w.addToRenderList(N,d),this.info.autoReset===!0&&this.info.reset(),ie===!0&&rt.beginShadows();let I=C.state.shadowsArray;if(Pt.render(I,d,y),ie===!0&&rt.endShadows(),(R&&z.hasRenderPass())===!1){let $=N.opaque,W=N.transmissive;if(C.setupLights(),y.isArrayCamera){let X=y.cameras;if(W.length>0)for(let j=0,xt=X.length;j<xt;j++){let Lt=X[j];Ii($,W,d,Lt)}Rt&&w.render(d);for(let j=0,xt=X.length;j<xt;j++){let Lt=X[j];On(N,d,Lt,Lt.viewport)}}else W.length>0&&Ii($,W,d,y),Rt&&w.render(d),On(N,d,y)}_t!==null&&K===0&&(jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t)),R&&z.end(P),d.isScene===!0&&d.onAfterRender(P,d,y),Tt.resetDefaultState(),it=-1,mt=null,A.pop(),A.length>0?(C=A[A.length-1],jt.setTextureUnits(C.state.textureUnits),ie===!0&&rt.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?N=v[v.length-1]:N=null,k!==null&&k.renderEnd()};function on(d,y,T,R){if(d.visible===!1)return;if(d.layers.test(y.layers)){if(d.isGroup)T=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(y);else if(d.isLight)C.pushLight(d),d.castShadow&&C.pushShadow(d);else if(d.isSprite){let $=y.isArrayCamera?St:te;if(!d.frustumCulled||d.intersectsFrustum($)){R&&se.setFromMatrixPosition(d.matrixWorld).applyMatrix4(me);let W=yt.update(d),X=d.material;X.visible&&N.push(d,W,X,T,se.z,null,y)}}else if(d.isMesh||d.isLine||d.isPoints){let $=y.isArrayCamera?St:te;if(!d.frustumCulled||d.intersectsFrustum($)){let W=yt.update(d),X=d.material;if(R&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),se.copy(d.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),se.copy(W.boundingSphere.center)),se.applyMatrix4(d.matrixWorld).applyMatrix4(me)),Array.isArray(X)){let j=W.groups;for(let xt=0,Lt=j.length;xt<Lt;xt++){let lt=j[xt],pt=X[lt.materialIndex];pt&&pt.visible&&N.push(d,W,pt,T,se.z,lt,y)}}else X.visible&&N.push(d,W,X,T,se.z,null,y)}}}let H=d.children;for(let $=0,W=H.length;$<W;$++)on(H[$],y,T,R)}function On(d,y,T,R){let{opaque:I,transmissive:H,transparent:$}=d;C.setupLightsView(T),ie===!0&&rt.setGlobalState(P.clippingPlanes,T),R&&It.viewport(vt.copy(R)),I.length>0&&ci(I,y,T),H.length>0&&ci(H,y,T),$.length>0&&ci($,y,T),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ii(d,y,T,R){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[R.id]===void 0){let lt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[R.id]=new cn(1,1,{generateMipmaps:!0,type:lt?xn:Xn,minFilter:Wi,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let H=C.state.transmissionRenderTarget[R.id],$=R.viewport||vt;H.setSize($.z*P.transmissionResolutionScale,$.w*P.transmissionResolutionScale);let W=P.getRenderTarget(),X=P.getActiveCubeFace(),j=P.getActiveMipmapLevel();P.setRenderTarget(H),P.getClearColor(Q),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),Rt&&w.render(T);let xt=P.toneMapping;P.toneMapping=Ri;let Lt=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),C.setupLightsView(R),ie===!0&&rt.setGlobalState(P.clippingPlanes,R),ci(d,T,R),jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H),ce.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let pt=0,Wt=y.length;pt<Wt;pt++){let Nt=y[pt],{object:Jt,geometry:Me,material:zt,group:Oe}=Nt;if(zt.side===An&&Jt.layers.test(R.layers)){let Ee=zt.side;zt.side=gn,zt.needsUpdate=!0,us(Jt,T,R,Me,zt,Oe),zt.side=Ee,zt.needsUpdate=!0,lt=!0}}lt===!0&&(jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H))}P.setRenderTarget(W,X,j),P.setClearColor(Q,gt),Lt!==void 0&&(R.viewport=Lt),P.toneMapping=xt}function ci(d,y,T){let R=y.isScene===!0?y.overrideMaterial:null;for(let I=0,H=d.length;I<H;I++){let $=d[I],{object:W,geometry:X,group:j}=$,xt=$.material;xt.allowOverride===!0&&R!==null&&(xt=R),W.layers.test(T.layers)&&us(W,y,T,X,xt,j)}}function us(d,y,T,R,I,H){k!==null&&I.isNodeMaterial&&k.setObject(d,I),d.onBeforeRender(P,y,T,R,I,H),d.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),I.onBeforeRender(P,y,T,R,d,H),I.transparent===!0&&I.side===An&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,P.renderBufferDirect(T,y,R,I,d,H),I.side=as,I.needsUpdate=!0,P.renderBufferDirect(T,y,R,I,d,H),I.side=An):P.renderBufferDirect(T,y,R,I,d,H),d.onAfterRender(P,y,T,R,I,H)}function hn(d){let y=0;for(let T of d)T.texture!==null&&y++;return y}function Zn(d,y,T){y.isScene!==!0&&(y=Te);let R=Kt.get(d),I=C.state.lights,H=C.state.shadowsArray,$=I.state.version,W=ot.getParameters(d,I.state,H,y,T,C.state.lightProbeGridArray),X=ot.getProgramCacheKey(W),j=R.programs;R.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?y.environment:null,R.fog=y.fog;let xt=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;R.envMap=U.get(d.envMap||R.environment,xt),R.envMapRotation=R.environment!==null&&d.envMap===null?y.environmentRotation:d.envMapRotation,j===void 0&&(d.addEventListener("dispose",Ie),j=new Map,R.programs=j,R.programVariants=new Map);let Lt=j.get(X);if(Lt!==void 0){if(R.currentProgram===Lt&&R.lightsStateVersion===$)return pn(d,W),Lt}else W.uniforms=ot.getUniforms(d),k!==null&&d.isNodeMaterial&&k.build(d,T,W),d.onBeforeCompile(W,P),Lt=ot.acquireProgram(W,X),j.set(X,Lt),R.uniforms=W.uniforms;let lt=R.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(lt.clippingPlanes=rt.uniform),pn(d,W),R.needsLights=ds(d),R.lightsStateVersion=$,R.needsLights&&(lt.ambientLightColor.value=I.state.ambient,lt.lightProbe.value=I.state.probe,lt.sunLights.value=I.state.sun,lt.sunLightShadows.value=I.state.sunShadow,lt.directionalLights.value=I.state.directional,lt.directionalLightShadows.value=I.state.directionalShadow,lt.spotLights.value=I.state.spot,lt.spotLightShadows.value=I.state.spotShadow,lt.rectAreaLights.value=I.state.rectArea,lt.ltc_1.value=I.state.rectAreaLTC1,lt.ltc_2.value=I.state.rectAreaLTC2,lt.pointLights.value=I.state.point,lt.pointLightShadows.value=I.state.pointShadow,lt.hemisphereLights.value=I.state.hemi,lt.sunShadowMatrix.value=I.state.sunShadowMatrix,lt.sunShadowCascade.value=I.state.sunShadowCascade,lt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,lt.spotLightMatrix.value=I.state.spotLightMatrix,lt.spotLightMap.value=I.state.spotLightMap,lt.pointShadowMatrix.value=I.state.pointShadowMatrix),R.numLightProbeGrids=hn(C.state.lightProbeGridArray),R.currentProgram=Lt,R.uniformsList=null,Lt}function vi(d,y,T,R,I){let H=Kt.get(d),$=H.currentProgram.id+","+R+","+I,W=H.programVariants.get($);return W===void 0?(W=Zn(d,y,T),H.programVariants.set($,W)):(H.currentProgram=W,H.uniformsList=null,H.outputColorSpace=R,H.toneMapping=I),W}function Yi(d){if(d.uniformsList===null){let y=d.currentProgram.getUniforms();d.uniformsList=gr.seqWithValue(y.seq,d.uniforms)}return d.uniformsList}function pn(d,y){let T=Kt.get(d);T.outputColorSpace=y.outputColorSpace,T.batching=y.batching,T.batchingColor=y.batchingColor,T.instancing=y.instancing,T.instancingColor=y.instancingColor,T.instancingMorph=y.instancingMorph,T.skinning=y.skinning,T.morphTargets=y.morphTargets,T.morphNormals=y.morphNormals,T.morphColors=y.morphColors,T.morphTargetsCount=y.morphTargetsCount,T.numClippingPlanes=y.numClippingPlanes,T.numIntersection=y.numClipIntersection,T.vertexAlphas=y.vertexAlphas,T.vertexTangents=y.vertexTangents,T.toneMapping=y.toneMapping}function wn(d,y,T,R,I){y.isScene!==!0&&(y=Te),jt.resetTextureUnits();let H=y.fog,$=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?y.environment:null,W=_t===null?P.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ae.workingColorSpace,X=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,j=U.get(R.envMap||$,X),xt=R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,Lt=!!T.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),lt=!!T.morphAttributes.position,pt=!!T.morphAttributes.normal,Wt=!!T.morphAttributes.color,Nt=Ri;R.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Nt=P.toneMapping);let Jt=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Me=Jt!==void 0?Jt.length:0,zt=Kt.get(R),Oe=C.state.lights;if(ie===!0&&(oe===!0||d!==mt)){let Ye=d===mt&&R.id===it;rt.setState(R,d,Ye)}let Ee=!1,Tn=!1;R.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Oe.state.version||I.isBatchedMesh&&zt.batching===!1||!I.isBatchedMesh&&zt.batching===!0||I.isBatchedMesh&&zt.batchingColor===!0&&I._colorsTexture===null||I.isBatchedMesh&&zt.batchingColor===!1&&I._colorsTexture!==null||I.isInstancedMesh&&zt.instancing===!1||!I.isInstancedMesh&&zt.instancing===!0||I.isSkinnedMesh&&zt.skinning===!1||!I.isSkinnedMesh&&zt.skinning===!0||I.isInstancedMesh&&zt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&zt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&zt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&zt.instancingMorph===!1&&I.morphTexture!==null||zt.envMap!==j||R.fog===!0&&zt.fog!==H||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==rt.numPlanes||zt.numIntersection!==rt.numIntersection)||zt.vertexAlphas!==xt||zt.vertexTangents!==Lt||zt.morphTargets!==lt||zt.morphNormals!==pt||zt.morphColors!==Wt||zt.morphTargetsCount!==Me||zt.numLightProbeGrids!==hn(C.state.lightProbeGridArray)?Ee=!0:(zt.outputColorSpace!==W||zt.toneMapping!==Nt)&&(Tn=!0):(Ee=!0,zt.__version=R.version);let Ve=zt.currentProgram;(Ee===!0||Tn===!0)&&(Ve=Tn===!0?vi(R,y,I,W,Nt):Zn(R,y,I),k&&R.isNodeMaterial&&k.onUpdateProgram(R,Ve,zt));let yi=!1,Vn=!1,ln=!1,Pe=Ve.getUniforms(),un=zt.uniforms;if(It.useProgram(Ve.program)&&(yi=!0,Vn=!0,ln=!0),R.id!==it&&(it=R.id,Vn=!0),yi||mt!==d){It.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),Pe.setValue(V,"projectionMatrix",d.projectionMatrix),Pe.setValue(V,"viewMatrix",d.matrixWorldInverse);let dn=Pe.map.cameraPosition;dn!==void 0&&dn.setValue(V,ke.setFromMatrixPosition(d.matrixWorld)),ye.logarithmicDepthBuffer&&Pe.setValue(V,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Pe.setValue(V,"isOrthographic",d.isOrthographicCamera===!0),mt!==d&&(mt=d,Vn=!0,ln=!0)}if(zt.needsLights&&(Oe.state.sunShadowMap.length>0&&Pe.setValue(V,"sunShadowMap",Oe.state.sunShadowMap,jt),Oe.state.directionalShadowMap.length>0&&Pe.setValue(V,"directionalShadowMap",Oe.state.directionalShadowMap,jt),Oe.state.spotShadowMap.length>0&&Pe.setValue(V,"spotShadowMap",Oe.state.spotShadowMap,jt),Oe.state.pointShadowMap.length>0&&Pe.setValue(V,"pointShadowMap",Oe.state.pointShadowMap,jt)),I.isSkinnedMesh){Pe.setOptional(V,I,"bindMatrix"),Pe.setOptional(V,I,"bindMatrixInverse");let Ye=I.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Pe.setValue(V,"boneTexture",Ye.boneTexture,jt))}I.isBatchedMesh&&(Pe.setOptional(V,I,"batchingTexture"),Pe.setValue(V,"batchingTexture",I._matricesTexture,jt),Pe.setOptional(V,I,"batchingIdTexture"),Pe.setValue(V,"batchingIdTexture",I._indirectTexture,jt),Pe.setOptional(V,I,"batchingColorTexture"),I._colorsTexture!==null&&Pe.setValue(V,"batchingColorTexture",I._colorsTexture,jt));let yn=T.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ht.update(I,T,Ve),(Vn||zt.receiveShadow!==I.receiveShadow)&&(zt.receiveShadow=I.receiveShadow,Pe.setValue(V,"receiveShadow",I.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&y.environment!==null&&(un.envMapIntensity.value=y.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=jx()),Vn){if(Pe.setValue(V,"toneMappingExposure",P.toneMappingExposure),zt.needsLights&&Jn(un,ln),H&&R.fog===!0&&wt.refreshFogUniforms(un,H),wt.refreshMaterialUniforms(un,R,Mt,ct,C.state.transmissionRenderTarget[d.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ye=E,dn=0;for(let ii of C.state.lightProbeGridArray)ii.texture!==null&&(Ye.textures[dn]=ii.texture,Ye.min[dn]=ii.boundingBox.min,Ye.max[dn]=ii.boundingBox.max,Ye.resolution[dn]=ii.resolution,dn++);for(let ii in Ye)Ye[ii].length=dn;un.probesSH.value=Ye.textures,un.probesMin.value=Ye.min,un.probesMax.value=Ye.max,un.probesResolution.value=Ye.resolution}gr.upload(V,Yi(zt),un,jt)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(gr.upload(V,Yi(zt),un,jt),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Pe.setValue(V,"center",I.center),Pe.setValue(V,"modelViewMatrix",I.modelViewMatrix),Pe.setValue(V,"normalMatrix",I.normalMatrix),Pe.setValue(V,"modelMatrix",I.matrixWorld),R.uniformsGroups!==void 0){let Ye=R.uniformsGroups;for(let dn=0,ii=Ye.length;dn<ii;dn++){let Sr=Ye[dn];Qt.update(Sr,Ve),Qt.bind(Sr,Ve)}}return Ve}function Jn(d,y){d.ambientLightColor.needsUpdate=y,d.lightProbe.needsUpdate=y,d.sunLights.needsUpdate=y,d.sunLightShadows.needsUpdate=y,d.directionalLights.needsUpdate=y,d.directionalLightShadows.needsUpdate=y,d.pointLights.needsUpdate=y,d.pointLightShadows.needsUpdate=y,d.spotLights.needsUpdate=y,d.spotLightShadows.needsUpdate=y,d.rectAreaLights.needsUpdate=y,d.hemisphereLights.needsUpdate=y}function ds(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(d,y,T){let R=Kt.get(d);R.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Kt.get(d.texture).__webglTexture=y,Kt.get(d.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:T,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,y){let T=Kt.get(d);T.__webglFramebuffer=y,T.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(d,y=0,T=0){_t=d,tt=y,K=T;let R=null,I=!1,H=!1;if(d){let W=Kt.get(d);if(W.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(V.FRAMEBUFFER,W.__webglFramebuffer),vt.copy(d.viewport),Et.copy(d.scissor),st=d.scissorTest,It.viewport(vt),It.scissor(Et),It.setScissorTest(st),it=-1;return}else if(W.__webglFramebuffer===void 0)jt.setupRenderTarget(d);else if(W.__hasExternalTextures)jt.rebindTextures(d,Kt.get(d.texture).__webglTexture,Kt.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let xt=d.depthTexture;if(W.__boundDepthTexture!==xt){if(xt!==null&&Kt.has(xt)&&(d.width!==xt.image.width||d.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(d)}}let X=d.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(H=!0);let j=Kt.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(j[y])?R=j[y][T]:R=j[y],I=!0):d.samples>0&&jt.useMultisampledRTT(d)===!1?R=Kt.get(d).__webglMultisampledFramebuffer:Array.isArray(j)?R=j[T]:R=j,vt.copy(d.viewport),Et.copy(d.scissor),st=d.scissorTest}else vt.copy(kt).multiplyScalar(Mt).floor(),Et.copy(Ot).multiplyScalar(Mt).floor(),st=Yt;if(T!==0&&(R=q),It.bindFramebuffer(V.FRAMEBUFFER,R)&&It.drawBuffers(d,R),It.viewport(vt),It.scissor(Et),It.setScissorTest(st),I){let W=Kt.get(d.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+y,W.__webglTexture,T)}else if(H){let W=y;for(let X=0;X<d.textures.length;X++){let j=Kt.get(d.textures[X]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+X,j.__webglTexture,T,W)}}else if(d!==null&&T!==0){let W=Kt.get(d.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,W.__webglTexture,T)}it=-1};function D(d){let y=Kt.get(d);return(y.__readFormat!==d.format||y.__readType!==d.type)&&(y.__readFormat=d.format,y.__readType=d.type,y.__formatReadable=ye.textureFormatReadable(d.format),y.__typeReadable=ye.textureTypeReadable(d.type)),y}this.readRenderTargetPixels=function(d,y,T,R,I,H,$,W=0){if(!(d&&d.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=Kt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&$!==void 0&&(X=X[$],Array.isArray(X)&&(X=X[0])),X){It.bindFramebuffer(V.FRAMEBUFFER,X);try{let j=d.textures[W],xt=j.format,Lt=j.type;d.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+W);let lt=D(j);if(lt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=d.width-R&&T>=0&&T<=d.height-I&&V.readPixels(y,T,R,I,Ct.convert(xt),Ct.convert(Lt),H)}finally{let j=_t!==null?Kt.get(_t).__webglFramebuffer:null;It.bindFramebuffer(V.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(d,y,T,R,I,H,$,W=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=Kt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&$!==void 0&&(X=X[$],Array.isArray(X)&&(X=X[0])),X)if(y>=0&&y<=d.width-R&&T>=0&&T<=d.height-I){It.bindFramebuffer(V.FRAMEBUFFER,X);let j=d.textures[W],xt=j.format,Lt=j.type;d.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+W);let lt=D(j);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.bufferData(V.PIXEL_PACK_BUFFER,H.byteLength,V.STREAM_READ),V.readPixels(y,T,R,I,Ct.convert(xt),Ct.convert(Lt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Wt=_t!==null?Kt.get(_t).__webglFramebuffer:null;It.bindFramebuffer(V.FRAMEBUFFER,Wt);let Nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await td(V,Nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,H),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pt),V.deleteSync(Nt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,y=null,T=0){let R=Math.pow(2,-T),I=Math.floor(d.image.width*R),H=Math.floor(d.image.height*R),$=y!==null?y.x:0,W=y!==null?y.y:0;jt.setTexture2D(d,0),V.copyTexSubImage2D(V.TEXTURE_2D,T,0,0,$,W,I,H),It.unbindTexture()},this.copyTextureToTexture=function(d,y,T=null,R=null,I=0,H=0){let $,W,X,j,xt,Lt,lt,pt,Wt,Nt=d.isCompressedTexture?d.mipmaps[H]:d.image;if(T!==null)$=T.max.x-T.min.x,W=T.max.y-T.min.y,X=T.isBox3?T.max.z-T.min.z:1,j=T.min.x,xt=T.min.y,Lt=T.isBox3?T.min.z:0;else{let Pe=Math.pow(2,-I);$=Math.floor(Nt.width*Pe),W=Math.floor(Nt.height*Pe),d.isDataArrayTexture?X=Nt.depth:d.isData3DTexture?X=Math.floor(Nt.depth*Pe):X=1,j=0,xt=0,Lt=0}R!==null?(lt=R.x,pt=R.y,Wt=R.z):(lt=0,pt=0,Wt=0);let Jt=Ct.convert(y.format),Me=Ct.convert(y.type),zt;y.isData3DTexture?(jt.setTexture3D(y,0),zt=V.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(jt.setTexture2DArray(y,0),zt=V.TEXTURE_2D_ARRAY):(jt.setTexture2D(y,0),zt=V.TEXTURE_2D),It.activeTexture(V.TEXTURE0),It.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,y.flipY),It.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),It.pixelStorei(V.UNPACK_ALIGNMENT,y.unpackAlignment);let Oe=It.getParameter(V.UNPACK_ROW_LENGTH),Ee=It.getParameter(V.UNPACK_IMAGE_HEIGHT),Tn=It.getParameter(V.UNPACK_SKIP_PIXELS),Ve=It.getParameter(V.UNPACK_SKIP_ROWS),yi=It.getParameter(V.UNPACK_SKIP_IMAGES);It.pixelStorei(V.UNPACK_ROW_LENGTH,Nt.width),It.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt.height),It.pixelStorei(V.UNPACK_SKIP_PIXELS,j),It.pixelStorei(V.UNPACK_SKIP_ROWS,xt),It.pixelStorei(V.UNPACK_SKIP_IMAGES,Lt);let Vn=d.isDataArrayTexture||d.isData3DTexture,ln=y.isDataArrayTexture||y.isData3DTexture;if(d.isDepthTexture){let Pe=Kt.get(d),un=Kt.get(y),yn=Kt.get(Pe.__renderTarget),Ye=Kt.get(un.__renderTarget);It.bindFramebuffer(V.READ_FRAMEBUFFER,yn.__webglFramebuffer),It.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let dn=0;dn<X;dn++)Vn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Kt.get(d).__webglTexture,I,Lt+dn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Kt.get(y).__webglTexture,H,Wt+dn)),V.blitFramebuffer(j,xt,j+$,xt+W,lt,pt,lt+$,pt+W,V.DEPTH_BUFFER_BIT,V.NEAREST);It.bindFramebuffer(V.READ_FRAMEBUFFER,null),It.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(I!==0||d.isRenderTargetTexture||Kt.has(d)){let Pe=Kt.get(d),un=Kt.get(y);It.bindFramebuffer(V.READ_FRAMEBUFFER,F),It.bindFramebuffer(V.DRAW_FRAMEBUFFER,Y);for(let yn=0;yn<X;yn++)Vn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pe.__webglTexture,I,Lt+yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,I),ln?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,H,Wt+yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,H),I!==0?V.blitFramebuffer(j,xt,j+$,xt+W,lt,pt,lt+$,pt+W,V.COLOR_BUFFER_BIT,V.NEAREST):ln?V.copyTexSubImage3D(zt,H,lt,pt,Wt+yn,j,xt,$,W):V.copyTexSubImage2D(zt,H,lt,pt,j,xt,$,W);It.bindFramebuffer(V.READ_FRAMEBUFFER,null),It.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ln?d.isDataTexture||d.isData3DTexture?V.texSubImage3D(zt,H,lt,pt,Wt,$,W,X,Jt,Me,Nt.data):y.isCompressedArrayTexture?V.compressedTexSubImage3D(zt,H,lt,pt,Wt,$,W,X,Jt,Nt.data):V.texSubImage3D(zt,H,lt,pt,Wt,$,W,X,Jt,Me,Nt):d.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,H,lt,pt,$,W,Jt,Me,Nt.data):d.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,H,lt,pt,Nt.width,Nt.height,Jt,Nt.data):V.texSubImage2D(V.TEXTURE_2D,H,lt,pt,$,W,Jt,Me,Nt);It.pixelStorei(V.UNPACK_ROW_LENGTH,Oe),It.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee),It.pixelStorei(V.UNPACK_SKIP_PIXELS,Tn),It.pixelStorei(V.UNPACK_SKIP_ROWS,Ve),It.pixelStorei(V.UNPACK_SKIP_IMAGES,yi),H===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&V.generateMipmap(zt),It.unbindTexture()},this.initRenderTarget=function(d){Kt.get(d).__webglFramebuffer===void 0&&jt.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?jt.setTextureCube(d,0):d.isData3DTexture?jt.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?jt.setTexture2DArray(d,0):jt.setTexture2D(d,0),It.unbindTexture()},this.resetState=function(){tt=0,K=0,_t=null,It.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},t_=new ws(-1,1,1,-1,0,1),wh=class extends ze{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}},e_=new wh,hs=class{constructor(t){this._mesh=new ae(e_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,t_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Bl=class extends ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var kl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new qt);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bl(vr),this.copyPass.material.blending=Vi,this.timer=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(a instanceof Aa?n=!0:a instanceof zl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends ei{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var Hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class s extends ei{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new qt(t.x,t.y):new qt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new cn(r,a,{type:xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new cn(r,a,{type:xn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Hd;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(vr.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new qt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new qt(.5,.5)},direction:{value:new qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new qt(1,0);yr.BlurDirectionY=new qt(0,1);var Ra={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gl=class extends ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(Ra.uniforms),this.material=new hr({name:Ra.name,uniforms:this.uniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader}),this._fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===la?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===As?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===da?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ua&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var he=(s,t,e)=>s<t?t:s>e?e:s,De=(s,t,e)=>s+(t-s)*e,an=(s,t,e)=>{let n=he((e-s)/(t-s),0,1);return n*n*(3-2*n)},we=Math.PI*2,Ca=(s,t)=>{let e=(t-s)%we;return e>Math.PI&&(e-=we),e<-Math.PI&&(e+=we),e},Ls=Math.hypot;function ni(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wl(s){let t=ni(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,m=h&255,_=n[e[e[u]+m]],g=n[e[e[u+1]+m]],x=n[e[e[u]+m+1]],M=n[e[e[u+1]+m+1]],L=i(f),E=i(p);return De(De(_,g,L),De(x,M,L),E)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,m=1,_=0;for(let g=0;g<c;g++)p+=r(o*m+g*17.3,l*m-g*9.1)*u,_+=u,u*=f,m*=h;return p/_}return{n2:r,fbm:a}}var Vl=new Gt;function tn(s){return Vl.set(s),[Vl.r,Vl.g,Vl.b]}var qe=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?tn(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,m=r/2,_=a/2,g=(L,E,N)=>[t+L*f+N*p,e+E,n-L*p+N*f],x=(L,E,N)=>[L*f+N*p,E,-L*p+N*f],M=[[[u,-m,-_],[u,-m,_],[u,m,_],[u,m,-_],[1,0,0],a,r],[[-u,-m,_],[-u,-m,-_],[-u,m,-_],[-u,m,_],[-1,0,0],a,r],[[-u,m,-_],[u,m,-_],[u,m,_],[-u,m,_],[0,1,0],i,a],[[-u,-m,_],[u,-m,_],[u,-m,-_],[-u,-m,-_],[0,-1,0],i,a],[[u,-m,_],[-u,-m,_],[-u,m,_],[u,m,_],[0,0,1],i,r],[[-u,-m,-_],[u,-m,-_],[u,m,-_],[-u,m,-_],[0,0,-1],i,r]];for(let[L,E,N,C,v,A,z]of M){let P=x(...v),B=c?1/c:0,k=[L,E,N,C].map((q,F)=>{let Y=g(...q);return this.vert(Y[0],Y[1],Y[2],P[0],P[1],P[2],h,[0,A*B,A*B,0][F],[0,0,z*B,z*B][F])});this.quad(k[0],k[1],k[2],k[3])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?tn(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let m=0;m<=o;m++){let _=m/o*we,g=Math.cos(_),x=Math.sin(_);this.vert(t+g*i,e,n+x*i,g*u,p*u,x*u,h,m/o,0),this.vert(t+g*r,e+a,n+x*r,g*u,p*u,x*u,h,m/o,1)}for(let m=0;m<o;m++){let _=f+m*2;this.quad(_,_+2,_+3,_+1)}if(c&&r>.001){let m=this.vert(t,e+a,n,0,1,0,h);for(let _=0;_<o;_++){let g=_/o*we,x=(_+1)/o*we,M=this.vert(t+Math.cos(g)*r,e+a,n+Math.sin(g)*r,0,1,0,h),L=this.vert(t+Math.cos(x)*r,e+a,n+Math.sin(x)*r,0,1,0,h);this.tri(m,L,M)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?tn(o):o,p=ni(l*977+13),u=Math.max(3,c-2),m=this.vc,_=[];for(let g=0;g<=u;g++)for(let x=0;x<c;x++){let M=g/u*Math.PI,L=x/c*we,E=1+(p()-.5)*h*(g===0||g===u?0:1);_.push([t+Math.sin(M)*Math.cos(L)*i*E,e+Math.cos(M)*r*E,n+Math.sin(M)*Math.sin(L)*a*E])}for(let g=0;g<u;g++)for(let x=0;x<c;x++){let M=g*c+x,L=g*c+(x+1)%c,E=(g+1)*c+(x+1)%c,N=(g+1)*c+x,C=[_[M],_[L],_[E],_[N]],v=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],A=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],z=v[1]*A[2]-v[2]*A[1],P=v[2]*A[0]-v[0]*A[2],B=v[0]*A[1]-v[1]*A[0],k=Math.hypot(z,P,B)||1;z/=k,P/=k,B/=k;let q=(_[M][0]-t)*z+(_[M][1]-e)*P+(_[M][2]-n)*B;q<0&&(z=-z,P=-P,B=-B);let F=C.map(Y=>this.vert(Y[0],Y[1],Y[2],z,P,B,f));q<0?this.quad(F[3],F[2],F[1],F[0]):this.quad(F[0],F[1],F[2],F[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?tn(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,m=r/2+c,_=i>=r,g=(z,P,B)=>[t+z*f+B*p,e+P,n-z*p+B*f],x=_?[-u,a,0]:[0,a,-m],M=_?[u,a,0]:[0,a,m],L=[-u,0,-m],E=[u,0,-m],N=[u,0,m],C=[-u,0,m],v=[t,e+a/3,n],A=(z,P,B)=>{let k=g(...z),q=g(...P),F=g(...B),Y=(q[1]-k[1])*(F[2]-k[2])-(q[2]-k[2])*(F[1]-k[1]),tt=(q[2]-k[2])*(F[0]-k[0])-(q[0]-k[0])*(F[2]-k[2]),K=(q[0]-k[0])*(F[1]-k[1])-(q[1]-k[1])*(F[0]-k[0]);if(Y*(k[0]-v[0])+tt*(k[1]-v[1])+K*(k[2]-v[2])<0){let it=q;q=F,F=it,Y=-Y,tt=-tt,K=-K}let _t=Math.hypot(Y,tt,K)||1;Y/=_t,tt/=_t,K/=_t,this.tri(this.vert(k[0],k[1],k[2],Y,tt,K,h),this.vert(q[0],q[1],q[2],Y,tt,K,h),this.vert(F[0],F[1],F[2],Y,tt,K,h))};_?(A(L,E,M),A(L,M,x),A(C,x,M),A(C,M,N),A(L,x,C),A(E,N,M)):(A(L,x,M),A(L,M,C),A(E,M,x),A(E,N,M),A(L,E,x),A(C,M,N))}build(t={}){let e=new ze;return e.setAttribute("position",new ve(this.p,3)),e.setAttribute("normal",new ve(this.n,3)),e.setAttribute("color",new ve(this.c,3)),e.setAttribute("uv",new ve(this.uv,2)),e.setIndex(this.vc>65535?new ys(this.i,1):new vs(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function qn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Ms(i);return a.colorSpace=n.linear?xi:zn,n.repeat!==!1&&(a.wrapS=a.wrapT=ts),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var Xl=0,n_=1500,Mr=()=>new Promise(s=>setTimeout(s,0));async function Gd(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=Wl(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new In,mats:{},items:{},loops:{}};function r(D,d){let y=Ls(D,d)/n_,T=Math.atan2(d,D),R=1+.16*n.n2(Math.cos(T)*1.7+3,Math.sin(T)*1.7)+.07*n.n2(Math.cos(T)*5,Math.sin(T)*5+9),I=y*R,H=an(1.02,.72,I),$=Math.pow(an(.62,.04,I),1.25),W=n.fbm(D*.0016+10,d*.0016+4,4)*.5+.5,X=n.fbm(D*.008,d*.008,3)*.5+.5,j=1-Math.abs(n.fbm(D*.0021+3,d*.0021,4)),xt=H*(13+W*40+X*9)+$*(110+230*j*j);return xt-=(1-H)*46,xt}i.baseH=r;let a=(D,d,y,T)=>{let R=Math.max(6,r(D,d)*.7+4);return i.plateaus.push({x:D,z:d,r:y,fade:T,y:R}),R},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,330,190);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;function c(D,d,y={}){let T=!!y.closed,R=new Kr(d.map(lt=>new G(lt[0],0,lt[1])),T,"centripetal"),I=R.getLength(),H=Math.max(12,Math.round(I/4)),$=R.getSpacedPoints(H);T&&$.pop();let W=$.length,X=new Float32Array(W),j=y.flat!=null?W:Math.max(2,Math.round((y.smoothLen||90)/4));for(let lt=0;lt<W;lt++){if(y.flat!=null){X[lt]=y.flat;continue}let pt=0,Wt=0;for(let Nt=-j;Nt<=j;Nt++){let Jt=lt+Nt;T?Jt=(Jt%W+W)%W:Jt=he(Jt,0,W-1),pt+=r($[Jt].x,$[Jt].z),Wt++}X[lt]=Math.max(y.minY!=null?y.minY:3,pt/Wt)}let xt=(y.grade||.16)*4;for(let lt=0;lt<3;lt++){for(let pt=1;pt<W;pt++)X[pt]=he(X[pt],X[pt-1]-xt,X[pt-1]+xt);for(let pt=W-2;pt>=0;pt--)X[pt]=he(X[pt],X[pt+1]-xt,X[pt+1]+xt);T&&(X[0]=(X[0]+X[W-1])/2,X[W-1]=X[0])}if(y.pin){let lt=Math.min(40,W>>1);for(let pt=0;pt<lt;pt++){let Wt=1-pt/lt,Nt=Wt*Wt;y.pin[0]!=null&&(X[pt]=De(X[pt],y.pin[0],Nt)),y.pin[1]!=null&&(X[W-1-pt]=De(X[W-1-pt],y.pin[1],Nt))}}let Lt={id:D,name:y.name||D,closed:T,width:y.width||12,shoulder:y.shoulder||26,surface:y.surface||"asphalt",pts:$,ys:X,m:W,len:I,kerbs:!!y.kerbs,lines:y.lines!==!1,idx:i.roads.length,s:new Float32Array(W)};for(let lt=1;lt<W;lt++)Lt.s[lt]=Lt.s[lt-1]+Math.hypot($[lt].x-$[lt-1].x,$[lt].z-$[lt-1].z);return i.roads.push(Lt),Lt}function h(D){for(let d=1700;d>300;d-=5)if(r(Math.cos(D)*d,Math.sin(D)*d)>=18)return d;return 900}let f=84,p=Array.from({length:f},(D,d)=>h(d/f*we)-55);for(let D=0;D<4;D++)p=p.map((d,y)=>(p[(y+f-1)%f]+d*2+p[(y+1)%f])/4);let u=c("hwy",p.map((D,d)=>{let y=d/f*we,T=28*n.n2(d*.33,7.7);return[Math.cos(y)*(D+T),Math.sin(y)*(D+T)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),m=[];for(let D=0;D<=46;D++){let d=D/46,y=230+(p[0]-200)*Math.pow(Math.abs(2*d-1),1.15),T=(200+175*d+13*Math.sin(d*Math.PI*9)*(.4+.6*Math.sin(d*Math.PI)))*Math.PI/180;m.push([Math.cos(T)*y,Math.sin(T)*y])}for(let D of[o,l]){let d=330+(D===o?190:160)+60;for(let y of m){let T=y[0]-D.x,R=y[1]-D.z,I=Math.hypot(T,R);I<d&&(y[0]=D.x+T/I*d,y[1]=D.z+R/I*d)}}let _=(D,d)=>{let y=1e9,T=0;for(let R=0;R<u.m;R++){let I=(u.pts[R].x-D)**2+(u.pts[R].z-d)**2;I<y&&(y=I,T=R)}return T};{let D=_(m[0][0],m[0][1]),d=_(m[m.length-1][0],m[m.length-1][1]);m.unshift([u.pts[D].x,u.pts[D].z]),m.push([u.pts[d].x,u.pts[d].z])}let g=c("pass",m,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[u.ys[_(m[0][0],m[0][1])],u.ys[_(m[m.length-1][0],m[m.length-1][1])]]}),x=(D,d,y,T)=>T.map(([R,I])=>[D+R*Math.cos(y)-I*Math.sin(y),d+R*Math.sin(y)+I*Math.cos(y)]),M=[];for(let D=0;D<40;D++){let d=D/40*we,y=1+.3*Math.sin(2*d+.6)+.17*Math.sin(3*d+2.1)+.09*Math.sin(5*d+.3)+.05*Math.sin(7*d);M.push([Math.cos(d)*250*y*1.55,Math.sin(d)*250*y*.95])}let L=c("auto",x(o.x,o.z,o.rot,M),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),E=300,N=210,C=55,v=[[-E+C,-N],[E-C,-N],[E,-N+C],[E,N-C],[E-C,N],[-E+C,N],[-E,N-C],[-E,-N+C]],A=c("town",x(l.x,l.z,l.rot,v),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),z=[c("townH",x(l.x,l.z,l.rot,[[-E,0],[-E/2,0],[E/2,0],[E,0]]),{width:12,flat:l.y,shoulder:20}),c("townV",x(l.x,l.z,l.rot,[[-60,-N],[-60,0],[-60,N]]),{width:12,flat:l.y,shoulder:20}),c("townV2",x(l.x,l.z,l.rot,[[170,-N],[170,0],[170,N]]),{width:11,flat:l.y,shoulder:20})],P={x:-560,z:-150},B=[];for(let D=0;D<28;D++){let d=D/28*we,y=1+.32*Math.sin(2*d+1)+.2*Math.sin(3*d+.4)+.12*Math.sin(6*d);B.push([P.x+Math.cos(d)*185*y*1.2,P.z+Math.sin(d)*185*y])}let k=c("rally",B,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),q=(D,d)=>{let y=1e18,T=0,R=0;for(let I=0;I<D.m;I+=3)for(let H=0;H<d.m;H+=3){let $=(D.pts[I].x-d.pts[H].x)**2+(D.pts[I].z-d.pts[H].z)**2;$<y&&(y=$,T=I,R=H)}return[T,R]};function F(D,d,y,T={}){let[R,I]=q(d,y),H=d.pts[R],$=y.pts[I],W=$.x-H.x,X=$.z-H.z,j=Math.hypot(W,X)||1,xt=-X/j,Lt=W/j,lt=[[H.x,H.z],[H.x+W*.33+xt*j*.06,H.z+X*.33+Lt*j*.06],[H.x+W*.66-xt*j*.05,H.z+X*.66-Lt*j*.05],[$.x,$.z]];return c(D,lt,{width:11,name:T.name||D,smoothLen:60,pin:[d.ys[R],y.ys[I]],shoulder:22})}F("spurAuto",L,u,{name:"Via dell'Autodromo"}),F("spurTown",A,u,{name:"Via del Centro"}),F("spurRally",k,u,{name:"Via del Bosco"}),F("spurTown2",A,u,{name:"Via del Porto"}),i.loops={hwy:u,pass:g,auto:L,town:A,rally:k};let Y=i.roads.reduce((D,d)=>D+d.m,0),tt=new Float32Array(Y),K=new Float32Array(Y),_t=new Float32Array(Y),it=new Float32Array(Y),mt=new Float32Array(Y),vt=new Uint8Array(Y),Et=new Int32Array(Y),st=new Float32Array(Y);{let D=0;for(let d of i.roads){d.base=D;for(let y=0;y<d.m;y++,D++)tt[D]=d.pts[y].x,K[D]=d.pts[y].z,_t[D]=d.ys[y],it[D]=d.width/2,mt[D]=d.shoulder,vt[D]=d.idx,st[D]=d.s[y],Et[D]=y<d.m-1?D+1:d.closed?d.base:-1}}let Q=48,gt=new Map,bt=(D,d)=>D*4096+d;for(let D=0;D<Y;D++){let d=Math.floor(tt[D]/Q),y=Math.floor(K[D]/Q);for(let T=-1;T<=1;T++)for(let R=-1;R<=1;R++){let I=bt(d+T,y+R),H=gt.get(I);H||gt.set(I,H=[]),H.push(D)}}let ct={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function Mt(D,d){let y=gt.get(bt(Math.floor(D/Q),Math.floor(d/Q)));if(!y)return ct.d=1e9,ct.road=-1,ct;let T=1e18,R=-1,I=0;for(let W=0;W<y.length;W++){let X=y[W],j=Et[X],xt=tt[X],Lt=K[X],lt=0,pt=xt,Wt=Lt;if(j>=0){let Jt=tt[j]-xt,Me=K[j]-Lt,zt=Jt*Jt+Me*Me||1;lt=he(((D-xt)*Jt+(d-Lt)*Me)/zt,0,1),pt=xt+Jt*lt,Wt=Lt+Me*lt}let Nt=(pt-D)**2+(Wt-d)**2;Nt<T&&(T=Nt,R=X,I=lt)}let H=Et[R],$=H>=0?De(_t[R],_t[H],I):_t[R];if(ct.d=Math.sqrt(T),ct.y=$,ct.hw=it[R],ct.sh=mt[R],ct.road=vt[R],ct.s=st[R]+(H>=0?(st[H]>st[R]?st[H]-st[R]:4)*I:0),H>=0){let W=tt[H]-tt[R],X=K[H]-K[R],j=Math.hypot(W,X)||1;ct.tx=W/j,ct.tz=X/j}else ct.tx=0,ct.tz=1;return ct}i.near=Mt;function Bt(D,d){let y=0;for(let T of i.ramps){let R=D-T.x,I=d-T.z,H=R*T.fx+I*T.fz,$=-R*T.fz+I*T.fx;H<0||H>T.len||Math.abs($)>T.w||(y=Math.max(y,T.h*Math.pow(H/T.len,1.25)*an(T.w,T.w*.78,Math.abs($))))}return y}i.ramps.length=0;function ee(D,d){let y=r(D,d);for(let R of i.plateaus){let I=Ls(D-R.x,d-R.z);I<R.r+R.fade&&(y=De(y,R.y,1-an(R.r,R.r+R.fade,I)))}let T=Mt(D,d);return T.road>=0&&T.d<T.hw+T.sh&&(y=De(y,T.y,1-an(T.hw+.6,T.hw+T.sh,T.d))),i.ramps.length&&!i.skipRamps&&(y+=Bt(D,d)),y}i.H=ee,i.roadAt=Mt;function kt(D,d,y=2.6,T=16,R=5.5){let I=Math.floor(d*D.m)%D.m,H=D.pts[I],$=D.pts[(I+2)%D.m],W=$.x-H.x,X=$.z-H.z,j=Math.hypot(W,X),xt={x:H.x,z:H.z,fx:W/j,fz:X/j,len:T,h:y,w:R,y:D.ys[I],road:D.id,i:I};return i.ramps.push(xt),xt}kt(u,.08),kt(u,.52,3,18),kt(L,.02,2.4,14),kt(g,.5,2.4,14),i.items.jumps=i.ramps.map((D,d)=>({id:"j"+d,x:D.x,z:D.z,fx:D.fx,fz:D.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][d]})),t(.08,"Shaping the island"),await Mr(),i.skipRamps=!0;let Ot=e==="low"?300:e==="med"?360:420,Yt=3300,te=Yt/Ot,St=new Wn(Yt,Yt,Ot,Ot);St.rotateX(-Math.PI/2);let ie=St.attributes.position,oe=new Float32Array(ie.count*3),me=new Float32Array(ie.count),ke=Wl(99),se={sand:tn("#dccb97"),wet:tn("#b8a374"),g1:tn("#6a9a3a"),g2:tn("#527f30"),g3:tn("#7aa044"),dry:tn("#a3a352"),rock:tn("#837c72"),rock2:tn("#6a645c"),snow:tn("#eef3f6"),grav:tn("#8b8374"),shallow:tn("#2fa7a8"),deep:tn("#0a3d5e"),dirt:tn("#7d6446"),plaza:tn("#a39b8e")},Te=(D,d,y,T)=>(T[0]=De(D[0],d[0],y),T[1]=De(D[1],d[1],y),T[2]=De(D[2],d[2],y),T),Rt=[0,0,0],xe=[0,0,0];for(let D=0;D<ie.count;D++){let d=ie.getX(D),y=ie.getZ(D),T=ee(d,y),R=ct.road>=0?ct:null,I=0;R&&R.d<R.hw+9&&(I=1-an(R.hw+1,R.hw+9,R.d)),me[D]=T,ie.setY(D,T-.5*I*(T>Xl+1?1:0))}St.computeVertexNormals();let V=St.attributes.normal;for(let D=0;D<ie.count;D++){let d=ie.getX(D),y=ie.getZ(D),T=me[D],R=1-V.getY(D),I=ke.fbm(d*.012,y*.012,3)*.5+.5,H=ke.n2(d*.05,y*.05)*.5+.5,$;T<Xl-14?$=se.deep:T<Xl?$=Te(se.shallow,se.deep,an(0,-14,T)*1,Rt):T<4.5?$=Te(se.wet,se.sand,an(0,2.2,T),Rt):($=Te(se.g1,se.g2,I,Rt),Te($,se.g3,H*.5,Rt),$=Rt,T>30&&Te(Rt,se.dry,an(30,120,T)*.8,Rt),Te(Rt,se.sand,(1-an(4.5,11,T))*.7,Rt),(R>.12||T>150)&&Te(Rt,I>.5?se.rock:se.rock2,Math.max(an(.1,.32,R),an(140,220,T)),Rt),T>250&&Te(Rt,se.snow,an(250,290,T)*(1-an(.2,.5,R)*.6),Rt));let W=i.near(d,y);if(W.road>=0){let xt=1-an(W.hw+.5,W.hw+5,W.d);xt>0&&(Te($,W.road===i.loops.rally.idx?se.dirt:se.grav,xt*.85,xe),$=xe)}let X=i.plateaus[1];if(X&&Ls(d-X.x,y-X.z)<300){let xt=1-an(230,320,Ls(d-X.x,y-X.z));Te($,se.plaza,xt*.5,xe),$=xe}let j=.93+H*.14;oe[D*3]=$[0]*j,oe[D*3+1]=$[1]*j,oe[D*3+2]=$[2]*j}St.setAttribute("color",new We(oe,3));let rn=St.attributes.uv;for(let D=0;D<rn.count;D++)rn.setXY(D,ie.getX(D)/14,ie.getZ(D)/14);let ce=qn(256,256,(D,d,y)=>{D.fillStyle="#fff",D.fillRect(0,0,d,y);let T=ni(5);for(let R=0;R<4200;R++){let I=200+T()*55|0,H=T()*d,$=T()*y;D.fillStyle=`rgba(${I-40},${I-20},${I-60},.35)`,D.fillRect(H,$,1+T()*2,2+T()*4)}for(let R=0;R<1500;R++)D.fillStyle=`rgba(255,255,255,${T()*.4})`,D.fillRect(T()*d,T()*y,1+T()*3,1+T()*3)}),ye=new Ge({vertexColors:!0,map:ce,roughness:.96,metalness:0}),It=new ae(St,ye);It.receiveShadow=!0,It.name="terrain",i.group.add(It),i.mats.terrain=ye,i.skipRamps=!1,t(.3,"Paving the roads"),await Mr();let Ue=qn(256,512,(D,d,y)=>{D.fillStyle="#3b3b40",D.fillRect(0,0,d,y);let T=ni(11);for(let R=0;R<9e3;R++){let I=40+T()*40|0;D.fillStyle=`rgb(${I},${I},${I+3})`,D.fillRect(T()*d,T()*y,1+T()*2,1+T()*2)}D.fillStyle="rgba(0,0,0,.18)",D.fillRect(d*.28,0,d*.12,y),D.fillRect(d*.6,0,d*.12,y),D.fillStyle="#e8e8e2",D.fillRect(d*.03,0,d*.022,y),D.fillRect(d*.948,0,d*.022,y),D.fillStyle="#e8e8e2";for(let R=0;R<2;R++)D.fillRect(d*.494,R*y/2,d*.014,y*.24)}),Kt=qn(256,512,(D,d,y)=>{D.fillStyle="#3b3b40",D.fillRect(0,0,d,y);let T=ni(12);for(let R=0;R<9e3;R++){let I=40+T()*40|0;D.fillStyle=`rgb(${I},${I},${I+3})`,D.fillRect(T()*d,T()*y,1+T()*2,1+T()*2)}D.fillStyle="rgba(0,0,0,.16)",D.fillRect(d*.28,0,d*.12,y),D.fillRect(d*.6,0,d*.12,y)}),jt=qn(256,512,(D,d,y)=>{D.fillStyle="#7a5f42",D.fillRect(0,0,d,y);let T=ni(13);for(let R=0;R<9e3;R++){let I=90+T()*60|0;D.fillStyle=`rgba(${I+20},${I},${I-30},.55)`,D.fillRect(T()*d,T()*y,1+T()*3,1+T()*3)}D.fillStyle="rgba(40,25,10,.35)",D.fillRect(d*.26,0,d*.13,y),D.fillRect(d*.61,0,d*.13,y),D.fillStyle="rgba(110,130,60,.25)",D.fillRect(d*.46,0,d*.08,y)}),U=qn(16,64,(D,d,y)=>{D.fillStyle="#d8232a",D.fillRect(0,0,d,y/2),D.fillStyle="#f4f4f0",D.fillRect(0,y/2,d,y/2)});for(let D of[Ue,Kt,jt])D.anisotropy=8;let S={asphalt:new Ge({map:Ue,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new Ge({map:Kt,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new Ge({map:jt,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Ge({map:U,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=S;function J(D,d,y,T,R,I){let H=D.m,$=D.closed?H+1:H,W=new Float32Array($*6),X=new Float32Array($*4),j=[];for(let pt=0;pt<$;pt++){let Wt=pt%H,Nt=D.pts[Wt],Jt=D.pts[(Wt+1)%H],Me=D.pts[(Wt-1+H)%H],zt=Jt.x-Me.x,Oe=Jt.z-Me.z;!D.closed&&Wt===0&&(zt=Jt.x-Nt.x,Oe=Jt.z-Nt.z),!D.closed&&Wt===H-1&&(zt=Nt.x-Me.x,Oe=Nt.z-Me.z);let Ee=Math.hypot(zt,Oe)||1;zt/=Ee,Oe/=Ee;let Tn=-Oe,Ve=zt,yi=D.ys[Wt]+T;W.set([Nt.x+Tn*d,yi,Nt.z+Ve*d,Nt.x+Tn*y,yi,Nt.z+Ve*y],pt*6);let Vn=pt<H?D.s[pt]:D.s[H-1]+Math.hypot(D.pts[0].x-D.pts[H-1].x,D.pts[0].z-D.pts[H-1].z);if(X.set([0,Vn/I,1,Vn/I],pt*4),pt<$-1){let ln=pt*2;j.push(ln,ln+1,ln+2,ln+1,ln+3,ln+2)}}let xt=new ze;xt.setAttribute("position",new We(W,3)),xt.setAttribute("uv",new We(X,2)),xt.setIndex(j),xt.computeVertexNormals();let Lt=xt.attributes.normal;for(let pt=0;pt<Lt.count;pt++)Lt.getY(pt)<0&&Lt.setXYZ(pt,-Lt.getX(pt),-Lt.getY(pt),-Lt.getZ(pt));let lt=new ae(xt,R);return lt.receiveShadow=!0,lt}i.roadMeshes=[];for(let D of i.roads){let d=D.width/2,y=D.surface==="dirt"?S.dirt:D.lines?S.asphalt:S.plain,T=J(D,-d,d,.06+D.idx*.004,y,12);i.group.add(T),i.roadMeshes.push(T),D.kerbs&&(i.group.add(J(D,-d-1.5,-d,.07,S.kerb,3)),i.group.add(J(D,d,d+1.5,.07,S.kerb,3)))}{let D=new qe;for(let d of i.ramps){let y=Math.atan2(d.fx,d.fz),T=d.fx,R=d.fz,I=-d.fz,H=d.fx,$=d.w*.78,W=d.y+.06,X=8,j=(lt,pt,Wt)=>[d.x+T*lt+I*pt,W+Wt,d.z+R*lt+H*pt],xt=lt=>d.h*Math.pow(lt/d.len,1.25),Lt=(lt,pt,Wt,Nt,Jt)=>{let Me=[pt[0]-lt[0],pt[1]-lt[1],pt[2]-lt[2]],zt=[Nt[0]-lt[0],Nt[1]-lt[1],Nt[2]-lt[2]],Oe=[Me[1]*zt[2]-Me[2]*zt[1],Me[2]*zt[0]-Me[0]*zt[2],Me[0]*zt[1]-Me[1]*zt[0]],Ee=Math.hypot(...Oe)||1;Oe=Oe.map(Ve=>Ve/Ee);let Tn=[lt,pt,Wt,Nt].map(Ve=>D.vert(Ve[0],Ve[1],Ve[2],Oe[0],Oe[1],Oe[2],Jt));D.quad(Tn[0],Tn[1],Tn[2],Tn[3])};for(let lt=0;lt<X;lt++){let pt=d.len*lt/X,Wt=d.len*(lt+1)/X,Nt=lt%2?tn("#1c1c20"):tn("#ffc21a");Lt(j(pt,-$,xt(pt)),j(pt,$,xt(pt)),j(Wt,$,xt(Wt)),j(Wt,-$,xt(Wt)),Nt),Lt(j(pt,$,0),j(Wt,$,0),j(Wt,$,xt(Wt)),j(pt,$,xt(pt)),tn("#2a2a30")),Lt(j(Wt,-$,0),j(pt,-$,0),j(pt,-$,xt(pt)),j(Wt,-$,xt(Wt)),tn("#2a2a30"))}Lt(j(d.len,$,0),j(d.len,-$,0),j(d.len,-$,d.h),j(d.len,$,d.h),tn("#c9252b"))}if(D.vc){let d=new ae(D.build(),new Ge({vertexColors:!0,roughness:.6}));d.castShadow=!0,d.receiveShadow=!0,i.group.add(d)}}{let D=new qe;D.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),D.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let d=new qe;d.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),d.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),d.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let y=[],T=[];for(let H of i.roads){if(H.surface==="dirt")continue;let $=H.width/2+1.2;for(let W=0;W<H.m;W+=6){let X=H.pts[W],j=H.pts[(W+1)%H.m],xt=j.x-X.x,Lt=j.z-X.z,lt=Math.hypot(xt,Lt)||1,pt=-Lt/lt,Wt=xt/lt;for(let Nt of[-1,1])y.push([X.x+pt*$*Nt,H.ys[W],X.z+Wt*$*Nt,Math.atan2(-Wt*Nt,pt*Nt)]);W%24===0&&(H.id.startsWith("town")||H.id==="auto"||H.id==="hwy"&&W%48===0)&&T.push([X.x+pt*($+.8),H.ys[W],X.z+Wt*($+.8),Math.atan2(Wt,-pt)])}}let R=(H,$,W,X)=>{let j=new pi(H.build(),W,$.length),xt=new Xe;return $.forEach((Lt,lt)=>{xt.position.set(Lt[0],Lt[1],Lt[2]),xt.rotation.set(0,Lt[3],0),xt.updateMatrix(),j.setMatrixAt(lt,xt.matrix)}),j.castShadow=X,j.frustumCulled=!1,i.group.add(j),j},I=new Ge({vertexColors:!0,roughness:.7,metalness:.2});R(D,y,I,!1),i.lampMesh=R(d,T,I,!1),i.lamps=T}t(.45,"Planting trees"),await Mr();let yt=24,ot=(D,d)=>Math.floor(D/yt)*8192+Math.floor(d/yt);function wt(D,d,y,T){let R=ot(D,d),I=i.colliders.get(R);I||i.colliders.set(R,I=[]),I.push([D,d,y,T?1:0])}i.collide=function(D,d,y,T){T.n=0;for(let R=-1;R<=1;R++)for(let I=-1;I<=1;I++){let H=i.colliders.get(ot(D+R*yt,d+I*yt));if(H)for(let $ of H){let W=D-$[0],X=d-$[1],j=Math.hypot(W,X),xt=$[2]+y;if(j<xt&&j>.001)return T.n++,T.x=W/j,T.z=X/j,T.pen=xt-j,T.tree=$[3],!0}}return!1};let dt=ni(777),at=new qe,rt=new qe,Pt=new qe,w=new qe,ht=new qe,nt=new qe;at.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let D=0;D<4;D++)at.cyl(0,1.6+D*1.9,0,2.5-D*.5,.15,3.6,7,D%2?"#2e5a34":"#386840");rt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),rt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),rt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),rt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),Pt.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let D=0;D<7;D++){let d=D/7*we;for(let y=0;y<3;y++){let T=.8+y*.9,R=7.4-y*.45;Pt.box(Math.cos(d)*T,R,Math.sin(d)*T,1.8,.07,.5,-d,"#3f8a3f")}}nt.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),nt.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),w.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),w.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),ht.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),ht.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Dt=new Ge({vertexColors:!0,roughness:.92,metalness:0}),Ct={value:0};i.treeTime=Ct,Dt.onBeforeCompile=D=>{D.uniforms.uTime=Ct,D.vertexShader=`uniform float uTime;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Dt;let Tt={pine:[at,1],broad:[rt,.9],palm:[Pt,1],cyp:[nt,1],bush:[w,1],rock:[ht,1]},Qt=400,de=new Map,At=e==="low"?.45:e==="med"?.75:1;function Zt(D,d,y,T,R,I){let H=Math.floor((d+1650)/Qt),$=Math.floor((y+1650)/Qt),W=H*100+$,X=de.get(W);X||de.set(W,X={}),(X[D]=X[D]||[]).push([d,y,T,R,I])}let ne=(D,d,y)=>{let T=Mt(D,d);return T.road>=0&&T.d<T.hw+y},Ut=Math.round(14e3*At),Ie=0;for(let D=0;D<Ut;D++){let d=(dt()*2-1)*1550,y=(dt()*2-1)*1550,T=ee(d,y);if(T<1.6||ne(d,y,8))continue;let R=!0;for(let xt of i.plateaus)if(Ls(d-xt.x,y-xt.z)<xt.r*.8&&dt()<.96){R=!1;break}if(!R)continue;let I=ee(d+3,y);if(Math.abs(I-T)/3>.7){dt()<.5&&T>20&&Zt("rock",d,y,.8+dt()*1.6,dt()*we,.8+dt()*.4);continue}let $=n.fbm(d*.004+40,y*.004,3)*.5+.5,W=dt(),X=null;if(T<11)W<.08*(1.2-T/11)?X="palm":W<.2&&(X="bush");else if(T<120){let xt=an(.42,.62,$);W<.62*xt+.03?X=$>.55&&W<.18?"cyp":dt()<.45?"pine":"broad":W<.62*xt+.12?X="bush":W>.995&&(X="rock")}else T<230&&(W<.22*an(230,120,T)+.02?X="pine":W>.97&&(X="rock"));if(!X)continue;let j=X==="bush"?.7+dt()*.9:X==="rock"?.7+dt()*1.8:.85+dt()*.65;Zt(X,d,y,j,dt()*we,.82+dt()*.3),Ie++,X==="pine"||X==="broad"||X==="palm"||X==="cyp"?wt(d,y,.55*j,!0):X==="rock"&&wt(d,y,1.2*j,!1)}function $e(){let D=new Xe,d=new Gt,y={};for(let[T,R]of de)for(let I in R){let H=R[I],[$]=Tt[I],W=new pi(y[I]||(y[I]=$.build()),Dt,H.length);H.forEach((X,j)=>{let[xt,Lt,lt,pt,Wt]=X;D.position.set(xt,ee(xt,Lt)-.15,Lt),D.rotation.set(0,pt,0),D.scale.set(lt,lt*(.9+(Wt-.8)*.5),lt),D.updateMatrix(),W.setMatrixAt(j,D.matrix),d.setRGB(Wt,Wt*(.95+pt%1*.1),Wt*.95),W.setColorAt(j,d)}),W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),W.computeBoundingSphere(),W.castShadow=I!=="bush",W.receiveShadow=!1,i.group.add(W)}}i.treeCount=Ie,t(.62,"Building the town"),await Mr();let Un=qn(128,128,(D,d,y)=>{D.fillStyle="#fff",D.fillRect(0,0,d,y);for(let T=0;T<2;T++)for(let R=0;R<2;R++)D.fillStyle="#34445a",D.fillRect(14+T*56,22+R*56,34,34),D.fillStyle="#4a6080",D.fillRect(16+T*56,24+R*56,30,14),D.fillStyle="#e8e4da",D.fillRect(12+T*56,56+R*56-1,38,4)}),Ds=qn(128,128,(D,d,y)=>{D.fillStyle="#000",D.fillRect(0,0,d,y);let T=ni(3);for(let R=0;R<2;R++)for(let I=0;I<2;I++)T()<.55&&(D.fillStyle="#ffd68a",D.fillRect(16+R*56,24+I*56,30,30))}),Yn=new Ge({vertexColors:!0,map:Un,emissiveMap:Ds,emissive:new Gt("#ffcf88"),emissiveIntensity:0,roughness:.85}),$n=new Ge({vertexColors:!0,roughness:.8});i.mats.windows=Yn;let Ke=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],_i=["#b4533a","#a64a34","#c0603f","#8c4030"],Fn=new qe,on=new qe,On=[];function Ii(D,d,y,T,R,I){let H=ee(D,d),$=R*3.3+.6,W=Ke[dt()*Ke.length|0],X=_i[dt()*_i.length|0];Fn.box(D,H+$/2-.3,d,y,$,T,I,W,6.6),on.roof(D,H+$-.35,d,y,T,2+dt()*1.4,I,X,.45),On.push([D,d,y,T,I]);let j=Math.max(1,Math.round(Math.max(y,T)/8));for(let xt=0;xt<j;xt++){let Lt=(xt+.5)/j-.5,lt=Math.cos(I)*(y>=T?Lt*y:0)+Math.sin(I)*(y>=T?0:Lt*T),pt=-Math.sin(I)*(y>=T?Lt*y:0)+Math.cos(I)*(y>=T?0:Lt*T);wt(D+lt,d+pt,Math.min(y,T)*.5+1.5,!1)}}{let D=Math.cos(l.rot),d=Math.sin(l.rot),y=(W,X)=>[l.x+W*D-X*d,l.z+W*d+X*D],T=[-E,-60,170,E],R=[-N,0,N];for(let W=0;W<T.length-1;W++)for(let X=0;X<R.length-1;X++){let j=T[W]+15,xt=T[W+1]-15,Lt=R[X]+15,lt=R[X+1]-15;for(let pt=j;pt<xt-14;pt+=24+dt()*8)for(let Wt of[Lt+8,lt-8]){if(dt()<.12)continue;let[Nt,Jt]=y(pt+11,Wt);Ii(Nt,Jt,16+dt()*6,12+dt()*5,1+(dt()*4|0),-l.rot)}for(let pt=Lt+28;pt<lt-30;pt+=24+dt()*8)for(let Wt of[j+8,xt-8]){if(dt()<.15)continue;let[Nt,Jt]=y(Wt,pt+11);Ii(Nt,Jt,12+dt()*4,16+dt()*6,1+(dt()*4|0),-l.rot)}if(dt()<.7){let[pt,Wt]=y((j+xt)/2,(Lt+lt)/2);for(let Nt=0;Nt<5;Nt++){let Jt=pt+(dt()-.5)*30,Me=Wt+(dt()-.5)*20;Zt("broad",Jt,Me,.8+dt()*.4,dt()*we,.9),wt(Jt,Me,.6,!0)}}}let[I,H]=y(55,0),$=ee(I,H);Fn.box(I,$+17,H,8,34,8,0,"#e4d4b2",8),on.roof(I,$+34,H,8,8,7,0,"#9a3f2c",.6),on.box(I,$+30.5,H,5,3,5,0,"#b8a888"),wt(I,H,6,!1),i.items.tower=[I,H]}for(let D=0;D<26;D++)for(let d=0;d<30;d++){let y=dt()*we,T=300+dt()*950,R=Math.cos(y)*T,I=Math.sin(y)*T,H=ee(R,I);if(!(H<9||H>90||ne(R,I,20))&&!i.plateaus.some($=>Ls(R-$.x,I-$.z)<$.r+40)&&!(Math.abs(ee(R+6,I)-H)>2||Math.abs(ee(R,I+6)-H)>2)){Ii(R,I,11+dt()*4,8+dt()*3,1+(dt()<.3?1:0),dt()*we);for(let $=0;$<4;$++)Zt("cyp",R+12+$*4,I+12,1,0,1);break}}let ci=new ae(Fn.build(),Yn);ci.castShadow=!0,ci.receiveShadow=!0,i.group.add(ci),$n.side=An;let us=new ae(on.build(),$n);us.castShadow=!0,i.group.add(us),$e(),t(.75,"Raising landmarks"),await Mr(),i.items.land=[];let hn=new qe,Zn=[];{let d=1700;for(;d>300&&!(r(Math.cos(.25)*d,Math.sin(.25)*d)>=5);d-=3);let y=Math.cos(.25)*(d-6),T=Math.sin(.25)*(d-6),R=Math.max(ee(y,T),3);for(let I=0;I<6;I++)hn.cyl(y,R+I*6.5,T,5.2-I*.42,4.8-I*.42,6.5,12,I%2?"#f4f4f0":"#c9252b");hn.cyl(y,R+39,T,4.2,4.2,1,12,"#2a2a30"),hn.cyl(y,R+40,T,2.6,2.6,4,12,"#ffe9a0"),hn.cyl(y,R+44,T,4,.2,2.4,12,"#c9252b"),wt(y,T,5.5,!1),i.items.lighthouse=[y,R+42,T],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:y,z:T})}{let D=0,d=0,y=-1;for(let R=0;R<4e3;R++){let I=(dt()-.5)*700,H=(dt()-.5)*700,$=r(I,H);$>y&&(y=$,D=I,d=H)}let T=y;for(let R=0;R<10;R++){let I=6-R*.45;hn.box(D,T+R*5+2.5,d,I,5,I,0,R%2?"#dcdcdc":"#c9252b")}hn.cyl(D,T+50,d,.4,.1,14,6,"#aaaaaa"),hn.box(D+6,T+1.5,d,7,3,7,.3,"#8a8478"),wt(D,d,4,!1),i.items.tower2=[D,T+62,d],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:D,z:d}),i.items.summit=[D,T,d]}for(let D=0;D<400;D++){let d=dt()*we,y=500+dt()*600,T=Math.cos(d)*y,R=Math.sin(d)*y,I=ee(T,R);if(!(I<25||I>80||ne(T,R,25)||Math.abs(ee(T+8,R)-I)>3)){hn.cyl(T,I,R,4.2,2.6,11,10,"#efe6d2"),hn.cyl(T,I+11,R,3.2,.1,3.2,10,"#8c4030"),wt(T,R,4.5,!1),i.items.windmill=[T,I+9,R],i.items.land.push({id:"windmill",name:"Il Mulino",x:T,z:R});break}}{for(let I=0;I<600;I++){let H=dt()*we,$=700+dt()*400,W=Math.cos(H)*$,X=Math.sin(H)*$,j=ee(W,X);if(!(j<30||j>70||ne(W,X,30)||Math.abs(ee(W+14,X)-j)>2||Math.abs(ee(W,X+14)-j)>2)){Ii(W,X,26,14,3,.4),hn.box(W+17,j+1,X+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:W,z:X});break}}let D=Math.PI*.55,d=1700;for(;d>300&&!(r(Math.cos(D)*d,Math.sin(D)*d)>=1);d-=3);let y=Math.cos(D)*d,T=Math.sin(D)*d,R=Math.atan2(Math.sin(D),Math.cos(D));for(let I=0;I<14;I++)hn.box(y+Math.cos(D)*I*3,1,T+Math.sin(D)*I*3,3,.4,5,-R+Math.PI/2,"#8a6a46"),I%3===0&&hn.cyl(y+Math.cos(D)*I*3+2,-1,T+Math.sin(D)*I*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:y,z:T})}let vi=new ae(hn.build(),new Ge({vertexColors:!0,roughness:.75}));if(vi.castShadow=!0,vi.receiveShadow=!0,i.group.add(vi),i.items.windmill){let D=new qe;for(let I=0;I<4;I++){let H=I*Math.PI/2;D.box(Math.cos(H)*5,Math.sin(H)*5,0,1.2,9,.15,0,"#f3ecd8")}let d=new ae(D.build(),new Ge({vertexColors:!0})),[y,T,R]=i.items.windmill;d.position.set(y,T,R+3.4),i.group.add(d),i.windmillBlades=d}{let D=new qe,d=L.pts[0],y=L.pts[3],T=y.x-d.x,R=y.z-d.z,I=Math.atan2(T,R),H=L.ys[0],$=Math.cos(I),W=-Math.sin(I),X=L.width/2+3;for(let Nt of[-1,1])D.box(d.x+$*X*Nt,H+4.5,d.z+W*X*Nt,1.2,9,1.2,I,"#2a2d34");D.box(d.x,H+9.2,d.z,X*2+1.2,1.8,1.4,I,"#c9252b"),D.box(d.x,H+8.2,d.z,X*2+1,.4,1.2,I,"#f4f4f0");for(let Nt=0;Nt<3;Nt++){let Jt=L.pts[12+Nt*9].x,Me=L.pts[12+Nt*9].z}let j=L.pts[10],xt=L.pts[11],Lt=Math.atan2(xt.x-j.x,xt.z-j.z),lt=Math.cos(Lt),pt=-Math.sin(Lt);for(let Nt=0;Nt<6;Nt++)D.box(j.x+lt*(-X-12-Nt*2.2),H+1+Nt*1.3,j.z+pt*(-X-12-Nt*2.2),2.2,2+Nt*1.3,46,Lt,Nt%2?"#2f5fa8":"#c9252b");let Wt=new ae(D.build(),new Ge({vertexColors:!0,roughness:.6}));Wt.castShadow=!0,i.group.add(Wt),i.startGantry=[d.x,H,d.z];for(let Nt=0;Nt<6;Nt++)for(let Jt=0;Jt<46;Jt+=2);wt(j.x+lt*(-X-16),j.z+pt*(-X-16),6,!1)}let Yi=(()=>{let d=new Float32Array(65536),y=Wl(31);for(let $=0;$<256;$++)for(let W=0;W<256;W++){let X=W/256*we,j=$/256*we;d[$*256+W]=y.fbm(Math.cos(X)*2.2+5,Math.sin(X)*2.2+Math.cos(j)*2.2,4)+y.fbm(Math.sin(j)*2.6,Math.cos(j)*2.6+Math.sin(X)*1.7,3)*.6}let T=document.createElement("canvas");T.width=T.height=256;let R=T.getContext("2d"),I=R.createImageData(256,256);for(let $=0;$<256;$++)for(let W=0;W<256;W++){let X=d[$*256+(W+1)%256]-d[$*256+(W+256-1)%256],j=d[($+1)%256*256+W]-d[($+256-1)%256*256+W],xt=Math.hypot(X*6,j*6,1),Lt=($*256+W)*4;I.data[Lt]=(X*6/xt*.5+.5)*255,I.data[Lt+1]=(j*6/xt*.5+.5)*255,I.data[Lt+2]=(1/xt*.5+.5)*255,I.data[Lt+3]=255}R.putImageData(I,0,0);let H=new Ms(T);return H.wrapS=H.wrapT=ts,H.repeat.set(220,220),H.anisotropy=8,H})(),pn=Yi.clone();pn.repeat.set(70,70),pn.needsUpdate=!0;let wn=new ns({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:Yi,normalScale:new qt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Jn=new ae(new Wn(14e3,14e3),wn);Jn.rotation.x=-Math.PI/2,Jn.position.y=Xl,Jn.receiveShadow=!0,i.group.add(Jn),i.sea=Jn,i.mats.sea=wn,i.seaTex=[Yi,pn];let ds=new ae(new Wn(14e3,14e3),new Je({color:535360}));ds.rotation.x=-Math.PI/2,ds.position.y=-60,i.group.add(ds),t(.9,"Placing the events"),await Mr();{let D=Math.floor(u.m*.285),d=u.pts[D],y=u.pts[D+3];i.spawn={x:d.x,z:d.z,yaw:Math.atan2(y.x-d.x,y.z-d.z)}}i.size=Yt,i.near=Mt;{let D={};for(let[d,y]of i.colliders){let T=y.filter(R=>{let I=i.near(R[0],R[1]);return!(I.road>=0&&I.d<I.hw+R[2]+2.2)});T.length?D[d]=T:i.colliders.delete(d),T.length&&i.colliders.set(d,T)}}return i.addCollider=wt,i}var en=s=>new Gt(s),i_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",s_=`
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
}`;function Vd(s,t){let e={uSun:{value:new G(0,1,0)},uMoon:{value:new G(0,-1,0)},uZen:{value:en("#2f6fc4")},uHor:{value:en("#9cc7ee")},uCloudLit:{value:en("#ffffff")},uCloudDark:{value:en("#8a94a8")},uSunCol:{value:en("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new je({uniforms:e,vertexShader:i_,fragmentShader:s_,side:gn,depthWrite:!1,depthTest:!1,fog:!1}),i=new ae(new cr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new _s,a=new ae(new cr(100,32,16),n);r.add(a);let o=new xr(t),l=null,c="",h={night:[en("#03050d"),en("#080d1c")],dusk:[en("#27386a"),en("#ff8a52")],day:[en("#2a68c0"),en("#a6cdf0")]};function f(p,u,m,_,g,x){e.uTime.value+=_;let M=(p-6)/24*we,L=Math.cos(M),E=Math.sin(M),N=new G(L*.82,E,L*.57).normalize(),C=N.y;e.uSun.value.copy(N),e.uMoon.value.copy(N).multiplyScalar(-1);let v=an(-.06,.32,C),A=he(1-Math.abs(C-.02)/.2,0,1),z=1-an(-.22,.02,C),P=new Gt().copy(h.night[0]).lerp(h.dusk[0],1-z).lerp(h.day[0],v),B=new Gt().copy(h.night[1]).lerp(h.dusk[1],he(1-z,0,1)*(1-v*.55)).lerp(h.day[1],v);B.lerp(en("#ff7f45"),A*.45*(1-m*.7));let k=en("#7d8794").multiplyScalar(.25+.75*v);P.lerp(k,m*.75),B.lerp(k.clone().multiplyScalar(1.15),m*.8),e.uZen.value.copy(P),e.uHor.value.copy(B),e.uNight.value=z,e.uCloud.value=u,e.uRain.value=m,e.uSunCol.value.copy(en("#ffe6b8")).lerp(en("#ff9a55"),he(1-C*3.2,0,1)),e.uCloudLit.value.copy(en("#ffffff")).lerp(en("#ffb27a"),A*.8).multiplyScalar(.15+.85*v+.12*z),e.uCloudDark.value.copy(en("#7e889c")).lerp(en("#6a4a5a"),A*.5).multiplyScalar(.12+.88*v+.05*z),i.position.copy(g);let q=Math.round(p*3)+"|"+Math.round(m*4)+"|"+Math.round(u*3);if(x||q!==c){c=q;let F=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,F&&F.dispose()}return{sun:N,e:C,day:v,dusk:A,night:z,zen:P,hor:B}}return{update:f,uniforms:e,dome:i}}function Wd(s,t,e){let n=new aa(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new na(11192575,4866096,.35);s.add(a),s.fog=new Gr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=Ts;let o=150/i,l=new G;function c(h,f,p){let u=h.e>-.1,m=u?h.sun:h.sun.clone().multiplyScalar(-1),_=3.4*an(-.04,.3,h.e)*(1-f*.65),g=.95*h.night*(1-f*.4);n.intensity=Math.max(_,g)+1e-4,n.color.copy(en("#fff0d6")).lerp(en("#ff9d5c"),he(1-h.e*3.4,0,1)*(u?1:0)).lerp(en("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(m,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(en("#ffffff"),.45),a.groundColor.copy(en("#4a4030")).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=De(150,40,f),s.fog.far=De(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var r_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,a_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",Pa=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new ze;i.setAttribute("position",new We(this.pos,3).setUsage(cs)),i.setAttribute("aSize",new We(this.size,1).setUsage(cs)),i.setAttribute("aAlpha",new We(this.alpha,1).setUsage(cs)),i.setAttribute("aColor",new We(this.color,3).setUsage(cs)),this.uniforms={uScale:{value:600}},this.mat=new je({uniforms:this.uniforms,vertexShader:r_,fragmentShader:a_,transparent:!0,depthWrite:!1,blending:n?Gn:os}),this.pts=new Yr(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let m=this.head;this.head=(this.head+1)%this.max,this.pos[m*3]=t,this.pos[m*3+1]=e,this.pos[m*3+2]=n,this.vel[m*3]=i,this.vel[m*3+1]=r,this.vel[m*3+2]=a,this.life[m]=o,this.max_[m]=o,this.s0[m]=l,this.s1[m]=c,this.a0[m]=f,this.grav[m]=p,this.drag[m]=u,this.color[m*3]=h[0],this.color[m*3+1]=h[1],this.color[m*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=De(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},ql=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new ze;i.setAttribute("position",new We(this.p,3).setUsage(cs)),i.setAttribute("color",new We(this.c,4).setUsage(cs)),i.setIndex(n),this.geo=i,this.mesh=new ae(i,new Je({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,m=c.hx*o,_=-a*o,g=r*o;this.p.set([c.x-u,c.y+.04,c.z-m,c.x+u,c.y+.04,c.z+m,e-_,n+.04,i-g,e+_,n+.04,i+g],f);for(let x=0;x<4;x++)this.c[p+x*4]=.02,this.c[p+x*4+1]=.02,this.c[p+x*4+2]=.03,this.c[p+x*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function Xd(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=ni(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new ze;r.setAttribute("position",new We(e,3)),r.setAttribute("aEnd",new We(n,1));let a={uTime:{value:0},uCam:{value:new G},uRain:{value:0},uVel:{value:new G}},o=new je({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new qr(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function Yd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=qd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][p]);let m=qd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function qd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new We(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let m=0;m<e;m++){let _=h.getComponent(p,m);o.setComponent(p+f,m,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Dn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],Zd=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],Jd=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],Ia=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),Eh=(s,t)=>s.speed*Ia(t||[]).eng;var nn={};function o_(){if(nn.ok)return nn;let s=(e,n)=>{let i=new jn(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};nn.tireM=new Ge({color:1381655,roughness:.92,metalness:0}),nn.rimM=new Ge({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),nn.discM=new Ge({color:526346,roughness:.5,metalness:.4}),nn.glassM=new ns({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),nn.trimM=new ta({vertexColors:!0}),nn.headM=new Je({color:new Gt(1.6,1.55,1.3),toneMapped:!1}),nn.arch=new Je({color:328966}),nn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new qt(o,l*n));n<0&&r.reverse();let a=new Qr(r,i);return a.rotateZ(-Math.PI/2),a};return nn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(nn.wg[a])return nn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let g=0;g<p;g++){let x=new Gi(l*.34,o*.82,o*(r?.2:.14));x.translate(i*l*.72,o*.5,0),x.rotateX(g/p*we),f.push(x)}let u=new jn(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let m=Yd(f.map(g=>{let x=g.index?g.toNonIndexed():g;return x.deleteAttribute("uv"),x})),_=new jn(o*.82,o*.82,.035,26);return _.rotateZ(Math.PI/2),_.translate(-i*l*.1,0,0),nn.wg[a]={tire:c,rim:m,disc:_},nn.wg[a]},nn.rubber=new Ge({color:1710620,roughness:.9,metalness:0}),nn.alloy=new Ge({color:12173514,roughness:.22,metalness:.95,side:An}),nn.caliper=new Ge({color:14163996,roughness:.5,metalness:.2}),nn.discM=new Ge({color:5593182,roughness:.45,metalness:.8}),nn.archIn=new Je({color:328966,side:gn}),nn.glow=qn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),nn.beam=qn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),nn.ok=!0,nn}function $l(s,t,e={}){let n=o_(),i=new In,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new Je({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new ns({color:new Gt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,m=l*.56,_=s.spoiler>=3,g=(Ot,Yt,te)=>{let St=(ie,oe,me,ke)=>{let se=Yt[ie],Te=Yt[oe],Rt=Yt[me],xe=Yt[ke],V=Te[0]-se[0],rn=Te[1]-se[1],ce=Te[2]-se[2],ye=xe[0]-se[0],It=xe[1]-se[1],Ue=xe[2]-se[2],Kt=rn*Ue-ce*It,jt=ce*ye-V*Ue,U=V*It-rn*ye,S=Math.hypot(Kt,jt,U)||1;Kt/=S,jt/=S,U/=S;let J=(se[0]+Rt[0])/2,yt=(se[1]+Rt[1])/2,ot=(se[2]+Rt[2])/2,wt=Yt.reduce((Pt,w)=>Pt+w[0],0)/8,dt=Yt.reduce((Pt,w)=>Pt+w[1],0)/8,at=Yt.reduce((Pt,w)=>Pt+w[2],0)/8;(J-wt)*Kt+(yt-dt)*jt+(ot-at)*U<0&&(Kt=-Kt,jt=-jt,U=-U,[oe,ke]=[ke,oe]);let rt=[ie,oe,me,ke].map(Pt=>Ot.vert(Yt[Pt][0],Yt[Pt][1],Yt[Pt][2],Kt,jt,U,te));Ot.quad(rt[0],rt[1],rt[2],rt[3])};St(0,1,2,3),St(4,5,6,7),St(0,1,5,4),St(1,2,6,5),St(2,3,7,6),St(3,0,4,7)},x=(Ot,Yt,te,St,ie,oe,me,ke,se=0)=>[[-te,me,Ot],[te,me,Ot],[te,me,Yt],[-te,me,Yt],[-oe,ke,St],[oe,ke,St],[oe,ke,ie],[-oe,ke,ie]],M=new qe,L="#ffffff";g(M,x(-a,a,o*.98,-a,a-.07,o*.94,u,m),L),g(M,x(a*.35,a,o*.97,a*.35,a-.05,o*.9,m-.02,m+.05-(_?.12:.03)),L);let E=-a*.08-(_?.1:0),N=s.cabLen/2,C=l,v=m+.04,A=new qe;g(A,x(E-N-.18,E+N+.42,o*.9,E-N+.12,E+N-.28-(_?.25:0),o*.74,v,C),"#0d1118");let P=new qe;P.box(0,C+.025,E-.05-(_?.05:0),o*1.42,.06,E+N-.28-(_?.25:0)-(E-N+.12)+.28,0,L);let B=new ae(M.build(),p);B.geometry.deleteAttribute("color"),B.castShadow=!f,i.add(B);let k=new ae(A.build(),f?p:n.glassM);k.geometry.deleteAttribute("color"),k.castShadow=!f,i.add(k);let q=new ae(P.build(),p);q.geometry.deleteAttribute("color"),q.castShadow=!f,i.add(q);let F=f?p:n.trimM,Y=new qe,tt="#0e0f12",K="#2a2d33",_t="#b8bec8",it=m;Y.box(0,u+.1,a-.04,o*2,.22,.2,0,tt),Y.box(0,u+.1,-a+.04,o*2,.22,.2,0,tt),Y.box(0,u-.02,a+.02,o*1.9,.05,.3,0,K),Y.box(0,u+.04,0,o*2,.1,r*.78,0,tt),Y.box(0,m-.17,a+.005,o*.8,.16,.04,0,K);for(let Ot=0;Ot<3;Ot++)Y.box(0,m-.2+Ot*.05,a+.025,o*.7,.012,.01,0,_t);for(let Ot of[-1,1])Y.box(Ot*o*.7,u+.05,-a-.05,.12,.12,.2,0,_t),Y.box(Ot*(o*.88+.06),v+.02,E+N*.82,.13,.1,.17,0,tt);if(s.spoiler>=1){let Ot=s.spoiler===1?.12:.34+.04*s.spoiler,Yt=o*(s.spoiler===1?1.5:1.9);for(let te of[-1,1])Y.box(te*o*.62,m+Ot*.45,-a+.3,.07,Ot,.18,0,tt);Y.box(0,m+Ot*.9,-a+.3,Yt,.05,.3,0,tt)}let mt=new ae(Y.build(),F);i.add(mt);let vt=new qe;for(let Ot of[-1,1])vt.box(Ot*o*.66,m-.07,a+.012,o*.5,.075,.05,0,L),vt.box(Ot*o*.66,m-.17,a+.01,o*.34,.03,.05,0,L);_&&vt.box(0,m-.07,a+.015,o*.5,.025,.04,0,L);let Et=new ae(vt.build(),f?p:n.headM);i.add(Et);let st=f?p:new Je({color:new Gt(.7,.02,.02),toneMapped:!1}),Q=new qe;Q.box(0,m-.05,-a-.012,o*1.7,.06,.04,0,L);for(let Ot of[-1,1])Q.box(Ot*o*.72,m-.12,-a-.012,o*.46,.1,.04,0,L);let gt=new ae(Q.build(),st);i.add(gt);let bt=new qe;bt.box(0,u+.32,-a-.02,.5,.12,.02,0,"#e8e8e8"),bt.box(0,u+.32,a+.03,.5,.12,.02,0,"#e8e8e8"),i.add(new ae(bt.build(),F));let ct=[];if(!f){let Ot=(te,St,ie,oe,me,ke,se,Te)=>{let Rt=new ae(new Wn(ie,oe),new Je({map:te,color:St,transparent:!0,opacity:0,depthWrite:!1,blending:Gn,toneMapped:!1,side:An,fog:!1}));return Rt.position.set(me,ke,se),Rt.rotation.set(Te,0,0),Rt.renderOrder=3,i.add(Rt),Rt},Yt=new Gt(t).multiplyScalar(1.6);ct.push([Ot(n.glow,Yt,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let te of[-1,1])ct.push([Ot(n.beam,new Gt(1,.96,.82),2.6,15,te*o*.58,.55,a+7.2,-Math.PI/2),.5]),ct.push([Ot(n.glow,new Gt(1,.95,.8),1.2,1.2,te*o*.62,it-.36,a+.2,0),.8]),ct.push([Ot(n.glow,new Gt(1,.08,.05),1.4,.9,te*o*.7,it-.15,-a-.15,0),.9,1])}let Mt=[],Bt=r*.34,ee=o*.99-h*.5+.09;for(let Ot of[1,-1])for(let Yt of[1,-1]){let te=Yt*Bt*(Yt>0?1.04:1),St=new In,ie=new In;St.position.set(Ot*ee,c,te),St.add(ie);let oe=n.getWheel(c,h,Ot,s.spoiler>=2),me=new ae(oe.tire,f?p:n.rubber),ke=new ae(oe.rim,f?p:n.alloy);if(me.castShadow=!f,ie.add(me,ke),!f){ie.add(new ae(oe.disc,n.discM));let se=new ae(new Gi(.07,c*.55,c*.5),n.caliper);se.position.set(-Ot*h*.1,0,c*.42),St.add(se);let Te=new ae(new bs(c*1.2,28),n.arch);Te.rotation.y=Ot*Math.PI/2,Te.position.set(Ot*(o*.99+.012),c,te),i.add(Te)}i.add(St),Mt.push({pivot:St,spin:ie,front:Yt>0,x:Ot*ee,z:te,r:c})}return{group:i,wheels:Mt,wr:c,body:p,tail:st,def:s,setBrake(Ot){f||st.color.setRGB(.55+Ot*2.4,.02+Ot*.05,.02+Ot*.05)},setLights(Ot){f||n.headM.color.setScalar(Ot?2.6:.9)},setNight(Ot,Yt){for(let[te,St,ie]of ct)te.material.opacity=Ot*St*(ie?.5+Yt:1)},setColor(Ot){f||p.color.set(Ot).multiplyScalar(.92)},dispose(){}}}var $d={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},Th=26,Yl=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=Ia(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),m=n.near(this.x,this.z),_=m.road>=0&&m.d<m.hw+1.3;this.onRoad=_;let g="grass";_?g=n.roads[m.road].surface:this.y<2.3&&this.grounded&&(g="sand"),this.surf=g;let x=$d[g]||$d.grass,M=x[0]*r.grip*a.tyr;(g==="asphalt"||g==="dirt")&&i.rain&&(M*=1-.3*i.rain),this.grounded||(M=.04);let L=!!e.hand,E=e.thr||0,N=e.brk||0,C=E-N,v=r.gk*a.tyr*x[0]*(this.grounded?1:.05)*((g==="asphalt"||g==="dirt")&&i.rain?1-.28*i.rain:1),A=o*(this.boost?1.18:1)*(g==="grass"?.9:g==="sand"?.8:1);this.boost=!1;let z=Math.sin(this.yaw),P=Math.cos(this.yaw),B=r.L*.36,k=r.W*.45,q=n.H(this.x+z*B,this.z+P*B),F=n.H(this.x-z*B,this.z-P*B),Y=n.H(this.x+P*k,this.z-z*k),tt=n.H(this.x-P*k,this.z+z*k),K=(q-F)/(2*B),_t=(Y-tt)/(2*k),it=Math.hypot(f,p),mt=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,mt=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(g==="asphalt"||g==="dirt")&&(L||E>0&&Math.abs(e.steer)>.9&&it>A*.6)){this.drift=!0,this.dT=0;let ct=Math.atan2(this.vx,this.vz);this.slipA=Ca(ct,this.yaw)-e.steer*.18}let vt=he(v/r.gk*1.1+.1,.3,1);if(this.drift){let ct=it,Mt=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let Bt=-this.steer*1.25*he(ct/10,0,1);Mt+=Bt*t;let ee=-this.steer*.7;this.slipA+=(ee-this.slipA)*Math.min(1,t*(Math.abs(ee)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=Mt+this.slipA,this.yr=Bt,C>0?ct+=(r.acc*.6+mt*8)*C*Math.max(0,1-ct/A)*t:C<0&&(ct-=14*-C*t),ct-=(1+Math.abs(this.slipA)*2)*t,L&&(ct-=2.5*t),ct=Math.max(0,ct),this.vx=Math.sin(Mt)*ct,this.vz=Math.cos(Mt)*ct,(ct<6||!this.grounded||!L&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),z=Math.sin(this.yaw),P=Math.cos(this.yaw),f=this.vx*z+this.vz*P,p=this.vx*P-this.vz*z,this.driftAng=Math.abs(this.slipA)}else{C>0?f<-.5?f+=22*C*t:f+=r.acc*(this.boost?1.5:1)*vt*C*t*Math.max(0,1-f/A)*(1.3-.3*he(f/A,0,1))+mt*10*t*he(1-f/A,0,1):C<0?f>.5?f+=r.brake*.8*C*t*he(vt+.3,.5,1):f=Math.max(-10,f+6*C*t):f*=Math.max(0,1-.5*t),L&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+x[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?K*Th*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=K*Th*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let ct=Math.abs(f),Mt=-this.steer*he(f/6,-1,1)*2.1*(1-.5*he(ct/A,0,1))*(L?1.35:1);this.grounded?(this.yr=Mt,this.yaw+=Mt*t):this.yaw+=this.yr*t*.6,z=Math.sin(this.yaw),P=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(L?1.1:r.gk*a.tyr*x[0]*(i.rain&&g!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*z+p*P,this.vz=f*P-p*z}let Et=z*K+P*_t,st=P*K-z*_t,Q=Math.hypot(Et,st);if(Q>.85&&this.grounded){let ct=(Q-.85)*40*t/Q;this.vx-=Et*ct,this.vz-=st*ct}this.accel=C>0?r.acc*C*Math.max(0,1-f/A):C<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let gt=this.rq;this.impact=0;for(let ct=0;ct<2;ct++)if(n.collide(this.x,this.z,r.W*.5+.05,gt)){this.x+=gt.x*gt.pen,this.z+=gt.z*gt.pen;let Mt=this.vx*gt.x+this.vz*gt.z;if(Mt<0){let Bt=gt.tree?.12:.28;this.vx-=(1+Bt)*Mt*gt.x,this.vz-=(1+Bt)*Mt*gt.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-Mt),this.yr+=(Math.random()-.5)*Math.min(2,-Mt*.08)}}let bt=n.H(this.x,this.z);if(this.vy-=Th*t,this.y+=this.vy*t,this.y<=bt){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let ct=(bt-this.gPrev)/t||0;isFinite(ct)||(ct=0),this.y=bt,this.vy=ct>5?Math.min(ct*.8,24):0,this.grounded=!0,this.airT=0}else this.y>bt+.5||this.y>bt+.2&&this.vy>4?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&this.vy<5?(this.y=bt,this.vy=0):this.grounded=!0;if(this.gPrev=bt,this.wh[0]=q,this.wh[1]=F,this.wh[2]=Y,this.wh[3]=tt,this.sl=K,this.sw=_t,bt<-.35&&this.y<.2&&(this.water=!0),_&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let ct=Math.atan2(m.tx,m.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-ct)<0?ct+Math.PI:ct,y:bt}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(g==="asphalt"||g==="dirt"),this.rpm=he(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=he(-this.yr*this.fwd*.004,-.05,.05),c=he(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%we;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var Kd=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],jl=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Ah(s,t){let e=s.roads.find(_=>_.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let _=Math.floor(t.f0*n);for(let g=0;g<n;g++)r.push((_+g)%n);r.push(r[0])}else{let _=Math.floor(t.f0*n),g=Math.min(n-1,Math.floor(t.f1*n));for(let x=_;x<=g;x++)r.push(x)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let _=0;_<a;_++){let g=e.pts[r[_]];o[_]=g.x,l[_]=g.z,c[_]=e.ys[r[_]],_&&(h[_]=h[_-1]+Math.hypot(o[_]-o[_-1],l[_]-l[_-1]))}for(let _=0;_<a;_++){let g=Math.max(0,_-1),x=Math.min(a-1,_+1),M=o[x]-o[g],L=l[x]-l[g];i&&(_===0||_===a-1)&&(M=o[1]-o[a-2],L=l[1]-l[a-2]);let E=Math.hypot(M,L)||1;f[_]=M/E,p[_]=L/E}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},m=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=m,u.cps=[];for(let _=0;_<m;_++){let g=(_+1)/m*u.len,x=li(u,g,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}if(u.total=m*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let _=(u.len-u.s0)/m;u.cps=[];for(let g=0;g<m;g++){let x=li(u,u.s0+(g+1)*_,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function li(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=he(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,m=s.n-1;for(;m-u>1;){let _=u+m>>1;s.S[_]<=t?u=_:m=_}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=he((t-s.S[i])/a,0,1),l=De(s.TX[i],s.TX[r],o),c=De(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:De(s.X[i],s.X[r],o)+f*e,z:De(s.Z[i],s.Z[r],o)+p*e,y:De(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Rh(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),m=Math.atan2(s.TX[p],s.TZ[p]),_=Math.abs(m-u);_>Math.PI&&(_=we-_);let g=s.S[p]-s.S[f];g<0&&(g+=s.len),g=g||1,o[h]=_/g}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function l_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function Qd(s,t){let e=Ah(s,t),n=e.road.surface==="dirt",i=Rh(e,n?42:66,n?22:38,17,30),r=l_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var Zl=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=li(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%we-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=li(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=li(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=he(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%we;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},Jl=8,Kl=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/Jl;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:Jl,ms:t,car:e,color:n,p:this.a.slice()}}},Ql=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||Jl,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=De(n[c],n[h],l)/10,e.z=De(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%we-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%we;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function jd(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||Jl,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function tf(s){let t=ni(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(_,g,x)=>{let M=s.near(_,g);return!(M.d<M.hw+x)},i=s.roads.find(_=>_.id==="hwy"),r=s.roads.find(_=>_.id==="pass"),a=s.roads.find(_=>_.id==="auto"),o=s.roads.find(_=>_.id==="town"),l=s.roads.find(_=>_.id==="rally"),c=(_,g,x=0)=>{let M=Math.floor(g*_.m)%_.m,L=_.pts[M],E=_.pts[(M+1)%_.m],N=E.x-L.x,C=E.z-L.z,v=Math.hypot(N,C)||1;return[L.x-C/v*x,L.z+N/v*x]},h=(_,g,x)=>e.coins.push({x:_,z:g,y:s.H(_,g)+1.3,tag:x});for(let _=0;_<8;_++){let[g,x]=c(i,.03+_*.12,_%2?2:-2);h(g,x,"coast")}for(let _=0;_<5;_++){let[g,x]=c(r,.1+_*.19,0);h(g,x,"pass")}for(let _=0;_<3;_++){let[g,x]=c(l,.1+_*.3,0);h(g,x,"rally")}for(let _=0;_<3;_++){let[g,x]=c(a,.15+_*.3,0);h(g,x,"auto")}for(let _=0;_<3;_++){let[g,x]=c(o,.12+_*.3,0);h(g,x,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let _=t()*we,g=250+t()*1300,x=Math.cos(_)*g,M=Math.sin(_)*g,L=s.H(x,M);L<3||L>120||!n(x,M,14)||h(x,M,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[_,g,x]of p){let M=Math.floor(g*_.m),L=_.pts[M],E=_.pts[M+1],N=E.x-L.x,C=E.z-L.z,v=Math.hypot(N,C);e.traps.push({id:"t"+e.traps.length,name:x,x:L.x,z:L.z,y:_.ys[M],tx:N/v,tz:C/v,hw:_.width/2})}let u=(_,g,x,M)=>{let L=null,E=-1;for(let N=0;N<400;N++){let C=t()*we,v=Math.sqrt(t())*x,A=_+Math.cos(C)*v,z=g+Math.sin(C)*v,P=s.H(A,z),B=!0,k=1e9;for(let F=0;F<8;F++){let Y=s.H(A+Math.cos(F*.785)*M,z+Math.sin(F*.785)*M);Math.abs(Y-P)>1.3&&(B=!1);let tt=s.near(A+Math.cos(F*.785)*M,z+Math.sin(F*.785)*M);k=Math.min(k,tt.d-tt.hw)}if(!B)continue;let q=k;q>E&&P>3&&(E=q,L=[A,z])}return L},m=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[_,g,x,M,L]of m){let E=u(_,g,x,M);E&&e.zones.push({id:"z"+e.zones.length,name:L,x:E[0],z:E[1],r:M,y:s.H(E[0],E[1])})}for(let _ of s.items.land||[])e.marks.push({id:_.id,name:_.name,x:_.x,z:_.z});return e}function ef(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let st=0;st<o.length;st++)o[st]=Math.random()*2-1;let l=()=>{let st=t.createBufferSource();return st.buffer=a,st.loop=!0,st.start(),st},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let m=t.createGain(),_=t.createGain(),g=t.createGain();m.gain.value=.5,_.gain.value=.22,g.gain.value=.5,c.connect(m).connect(p),h.connect(_).connect(p),f.connect(g).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let x=l(),M=t.createBiquadFilter(),L=t.createGain();M.type="bandpass",M.frequency.value=1500,M.Q.value=3,L.gain.value=0,x.connect(M).connect(L).connect(n);let E=l(),N=t.createBiquadFilter(),C=t.createGain();N.type="lowpass",N.frequency.value=400,C.gain.value=0,E.connect(N).connect(C).connect(n);let v=l(),A=t.createBiquadFilter(),z=t.createGain();A.type="highpass",A.frequency.value=1800,z.gain.value=0,v.connect(A).connect(z).connect(n);let P=l(),B=t.createBiquadFilter(),k=t.createGain();B.type="lowpass",B.frequency.value=220,k.gain.value=0,P.connect(B).connect(k).connect(n);let q={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(st){q.muted=st,e.gain.setTargetAtTime(st?0:.8,t.currentTime,.05)},setMusic(st){i.gain.setTargetAtTime(st*.6,t.currentTime,.1)},setSfx(st){n.gain.setTargetAtTime(st,t.currentTime,.1)},update(st,Q,gt,bt,ct,Mt,Bt,ee){let kt=t.currentTime,Ot=(46+st*150)*(ee||1);c.frequency.setTargetAtTime(Ot,kt,.03),h.frequency.setTargetAtTime(Ot*.5,kt,.03),f.frequency.setTargetAtTime(Ot*1.5,kt,.03),p.frequency.setTargetAtTime(380+st*1300+Q*900,kt,.05),u.gain.setTargetAtTime(Bt?.13+Q*.1:0,kt,.06),L.gain.setTargetAtTime(Bt?Math.min(.22,bt*.25):0,kt,.04),M.frequency.setTargetAtTime(1100+bt*900,kt,.1),C.gain.setTargetAtTime(Bt?Math.min(.2,gt*gt*45e-6):0,kt,.1),N.frequency.setTargetAtTime(300+gt*18,kt,.1),z.gain.setTargetAtTime(ct?.12:0,kt,.05),k.gain.setTargetAtTime(Bt&&Mt!=="asphalt"?Math.min(.25,gt*.005):Bt?Math.min(.06,gt*.0012):0,kt,.1),B.frequency.setTargetAtTime(Mt==="asphalt"?160:420,kt,.2)},tone(st,Q=.15,gt="sine",bt=.25,ct=0,Mt=0){let Bt=t.currentTime+Mt,ee=t.createOscillator(),kt=t.createGain();ee.type=gt,ee.frequency.setValueAtTime(st,Bt),ct&&ee.frequency.exponentialRampToValueAtTime(Math.max(30,st+ct),Bt+Q),kt.gain.setValueAtTime(bt,Bt),kt.gain.exponentialRampToValueAtTime(.001,Bt+Q),ee.connect(kt).connect(n),ee.start(Bt),ee.stop(Bt+Q+.05)},hit(st){let Q=t.currentTime,gt=t.createBufferSource(),bt=t.createBiquadFilter(),ct=t.createGain();gt.buffer=a,bt.type="lowpass",bt.frequency.value=600+st*60,ct.gain.setValueAtTime(Math.min(.7,.1+st*.04),Q),ct.gain.exponentialRampToValueAtTime(.001,Q+.35),gt.connect(bt).connect(ct).connect(n),gt.start(Q,Math.random()),gt.stop(Q+.4),q.tone(90,.25,"sine",Math.min(.5,.1+st*.03),-50)},coin(){q.tone(1318,.09,"square",.12),q.tone(1760,.22,"square",.12,0,.08)},cp(){q.tone(880,.12,"triangle",.22),q.tone(1320,.18,"triangle",.18,0,.07)},beep(st){q.tone(st?1100:600,st?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((st,Q)=>q.tone(st,.25,"triangle",.2,0,Q*.11))},splash(){let st=t.currentTime,Q=t.createBufferSource(),gt=t.createBiquadFilter(),bt=t.createGain();Q.buffer=a,gt.type="bandpass",gt.frequency.value=900,bt.gain.setValueAtTime(.4,st),bt.gain.exponentialRampToValueAtTime(.001,st+.8),Q.connect(gt).connect(bt).connect(n),Q.start(st,Math.random()),Q.stop(st+.9)},land(st){q.tone(70,.3,"sine",Math.min(.5,st*.03),-30)}},F=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],Y=-1,tt=0,K=0,_t=0,it=st=>440*Math.pow(2,(st-69)/12);function mt(st,Q,gt,bt,ct,Mt){let Bt=t.createOscillator(),ee=t.createGain(),kt=t.createBiquadFilter();Bt.type=bt,Bt.frequency.value=st,kt.type="lowpass",kt.frequency.value=2200,ee.gain.setValueAtTime(1e-4,Q),ee.gain.linearRampToValueAtTime(ct,Q+.01),ee.gain.exponentialRampToValueAtTime(1e-4,Q+gt),Bt.connect(kt).connect(ee).connect(Mt),Bt.start(Q),Bt.stop(Q+gt+.05)}function vt(st,Q){let gt=t.createBufferSource(),bt=t.createBiquadFilter(),ct=t.createGain();gt.buffer=a,Q==="k"?(bt.type="lowpass",bt.frequency.value=140,ct.gain.setValueAtTime(.8,st),ct.gain.exponentialRampToValueAtTime(.001,st+.18),mt(60,st,.16,"sine",.6,i)):(bt.type="highpass",bt.frequency.value=7e3,ct.gain.setValueAtTime(.15,st),ct.gain.exponentialRampToValueAtTime(.001,st+.05)),gt.connect(bt).connect(ct).connect(i),gt.start(st,Math.random()),gt.stop(st+.25)}function Et(){if(Y<0)return;let st=F[Y],Q=60/st.bpm/4;for(;K<t.currentTime+.2;){let gt=Math.floor(tt/16)%4,bt=st.prog[gt],ct=tt%16,Mt=st.root+bt;st.kick&&ct%4===0&&vt(K,"k"),(ct%2===1||st.bpm>100&&ct%2===0)&&vt(K,"h"),(ct%4===0||ct%8===6)&&mt(it(Mt-12),K,Q*3,"sawtooth",.22,i);let Bt=[0,2,1,3,2,4,3,1][ct%8]%st.scale.length;if(ct%2===0&&mt(it(Mt+12+st.scale[Bt]),K,Q*1.8,st.wave,.07,i),ct===0)for(let ee of[0,7,12])mt(it(Mt+ee),K,Q*15,"triangle",.05,i);K+=Q,tt++}}return q.station=()=>Y,q.stations=F.map(st=>st.name),q.tune=st=>{Y=st,tt=0,K=t.currentTime+.1,clearInterval(_t),st>=0&&(_t=setInterval(Et,40))},q.dispose=()=>{clearInterval(_t);try{t.close().catch(()=>{})}catch{}},q}var c_=`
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
`;function nf(){if(document.getElementById("drvcss"))return;let s=document.createElement("style");s.id="drvcss",s.textContent=c_,document.head.appendChild(s)}function sf(s){s.innerHTML=`<canvas class="main"></canvas><div class="vig"></div><div class="nitrofx"></div>
  <div class="hud off"><div class="topl"></div><div class="top"></div><div class="mini"><canvas width="392" height="392"></canvas></div><canvas class="speedo" width="600" height="400"></canvas>
  <div class="center"></div><div class="toasts"></div><div class="botl"></div></div>
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var Nn=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},rf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),sn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),h_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function af(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let f=e.createLinearGradient(r-o,a,r+o,a);f.addColorStop(0,"#ffcc33"),f.addColorStop(.7,"#ff8a1f"),f.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":f,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let p=0;p<=20;p++){let u=l+(c-l)*p/20;e.beginPath(),e.moveTo(r+Math.cos(u)*(o-20),a+Math.sin(u)*(o-20)),e.lineTo(r+Math.cos(u)*(o-(p%5?27:34)),a+Math.sin(u)*(o-(p%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function of(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${sn(s.line)}</div></div>`}function lf(s,t){let e=s.map(n=>`<div class="card"><div class="t">${sn(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${h_(n.medal)}</span><span>Best ${Nn(n.best)}</span></div><p>${sn(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${sn(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function cf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${sn(i.name)}</td><td>${sn(i.car)}</td><td>${Nn(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${sn(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${Nn(s.par.gold)} &nbsp; <span class="medal m2"></span>${Nn(s.par.silver)} &nbsp; <span class="medal m1"></span>${Nn(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${Nn(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+Nn(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function hf(s){let t=Dn.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(f,p)=>`<div class="bar"><i style="width:${Math.round(100*f/p)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${sn(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${sn(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=Dn.find(a=>a.id===s.car),n=s.lv,i=Jd.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=Zd.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${sn(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function uf(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function br(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function df(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${sn(e.name)}</td><td>${e.ms==null?"DNF":Nn(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${sn(s.title)}</h2><div class="tag">${sn(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(sn).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function ff(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${sn(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+sn(t.note):""}</div></div>`).join("")}</div></div>`}var u_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},d_=[.3,.6,1.2],f_=[1,.55,.32,.18,.1,.05],pf="dueckDriveGhosts1",mf=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Ab(s,t){nf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=sf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Dn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},u_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(O,b)=>{n.lb.style.width=Math.round(O*100)+"%",b&&(n.lt.textContent=b)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new Ul({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=As,p.setClearColor(10274798);let u=new _s,m=new Pn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(O=>setTimeout(O,30));let _=await Gd({quality:h,progress:(O,b)=>o(.05+O*.6,b)});u.add(_.group),o(.7,"Painting the sky\u2026"),await new Promise(O=>setTimeout(O,10));let g=Vd(u,p),x=Wd(u,p,h),M=new kl(p,new cn(4,4,{type:xn,samples:h==="high"?4:h==="med"?2:0})),L=new Hl(u,m),E=new yr(new qt(256,256),.5,.55,.88),N=new Gl;M.addPass(L),M.addPass(E),M.addPass(N);let C=h!=="low",v=0,A=()=>{let O=e.clientWidth||innerWidth,b=e.clientHeight||innerHeight,Z=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(Z),p.setSize(O,b,!1),M.setPixelRatio(Z),M.setSize(O,b),m.aspect=O/b,m.updateProjectionMatrix()};A(),addEventListener("resize",A),o(.78,"Wheeling out the cars\u2026");let z=O=>Dn.find(b=>b.id===O)||Dn[0],P=null,B=null,k=()=>{B&&u.remove(B.group);let O=z(i.car),b=i.cars[O.id]||i.cars.pico;B=$l(O,b.color||O.color),u.add(B.group);let Z=P;return P=new Yl(O,B,b.lv),Z&&P.reset(_,Z.x,Z.z,Z.yaw),P};k(),P.reset(_,_.spawn.x,_.spawn.z,_.spawn.yaw);let q=new ra(16773328,0,120,.5,.65,1.4);q.position.set(0,.8,1.5),u.add(q),u.add(q.target);let F=qn(128,128,(O,b,Z)=>{let ut=O.createRadialGradient(b/2,Z/2,0,b/2,Z/2,b/2);ut.addColorStop(0,"rgba(255,230,170,0.9)"),ut.addColorStop(.35,"rgba(255,200,120,0.28)"),ut.addColorStop(1,"rgba(255,190,100,0)"),O.fillStyle=ut,O.fillRect(0,0,b,Z)},{repeat:!1}),Y=(_.lamps||[]).length,tt=null,K=null;if(Y){let O=new pi(new Wn(1.2,.7).rotateX(Math.PI/2),new Je({color:new Gt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),Y),b=new pi(new Wn(1,1).rotateX(-Math.PI/2),new Je({map:F,transparent:!0,depthWrite:!1,blending:Gn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),Y),Z=new Xe;_.lamps.forEach((ut,$t)=>{let Vt=ut[0]+Math.cos(ut[3])*1.7,et=ut[2]-Math.sin(ut[3])*1.7;Z.position.set(Vt,ut[1]+6.9,et),Z.rotation.set(0,ut[3],0),Z.scale.set(1,1,1),Z.updateMatrix(),O.setMatrixAt($t,Z.matrix),Z.position.set(Vt,ut[1]+.1,et),Z.scale.set(26,1,26),Z.rotation.set(0,0,0),Z.updateMatrix(),b.setMatrixAt($t,Z.matrix)}),O.frustumCulled=!1,b.frustumCulled=!1,O.visible=!1,b.visible=!1,u.add(O,b),tt=O,K=b}let _t=new Pa(u,700,!1),it=new Pa(u,500,!0),mt=new ql(u,2200),vt=Xd(u,h==="low"?1200:2600),Et={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let st=tf(_),Q=new jn(.62,.62,.13,20).rotateX(Math.PI/2),gt=new pi(Q,new Ge({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),st.coins.length);gt.frustumCulled=!1,u.add(gt);let bt=new pi(new jn(.1,.1,40,6,1,!0),new Je({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:Gn}),st.coins.length);bt.frustumCulled=!1,u.add(bt);let ct=(O,b=.5)=>new je({transparent:!0,depthWrite:!1,blending:Gn,side:An,uniforms:{uC:{value:new Gt(O)},uO:{value:b},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let O=new qe;for(let Z of st.traps){let ut=-Z.tz,$t=Z.tx,Vt=Math.atan2(Z.tx,Z.tz);for(let et of[-1,1])O.box(Z.x+ut*et*(Z.hw+1.6),Z.y+3.6,Z.z+$t*et*(Z.hw+1.6),.5,7.2,.5,Vt,"#3b4252");O.box(Z.x,Z.y+7.1,Z.z,(Z.hw+1.6)*2+.6,.9,.7,Vt,"#2b303c"),O.box(Z.x,Z.y+7.1,Z.z,(Z.hw+1.6)*2-1,.5,.78,Vt,"#ffb020")}let b=new ae(O.build(),new Ge({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));b.castShadow=!0,u.add(b)}let Mt=new Je({color:16742938,transparent:!0,opacity:.8,blending:Gn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let O of st.zones){let b=new ae(new jr(O.r-.7,O.r,72).rotateX(-Math.PI/2),Mt);b.position.set(O.x,O.y+.1,O.z),u.add(b);let Z=new ae(new bs(O.r-.7,48).rotateX(-Math.PI/2),new Je({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:Gn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Z.position.set(O.x,O.y+.08,O.z),u.add(Z);let ut=ct(16742938,.35);for(let $t=0;$t<4;$t++){let Vt=$t*Math.PI/2,et=new ae(new jn(.5,.5,60,8,1,!0).translate(0,30,0),ut);et.position.set(O.x+Math.cos(Vt)*O.r,O.y,O.z+Math.sin(Vt)*O.r),u.add(et)}}o(.9,"Laying out the events\u2026");let Bt=Kd.map(O=>{let b=Ah(_,O),Z=Qd(_,O),ut=li(b,b.closed?0:b.s0,0);return{def:O,P:b,par:Z,start:ut,km:(b.closed?b.len*b.laps:b.len-b.s0)/1e3,laps:b.closed?O.laps:1,type:O.type}}),ee=(O,b)=>{let Z=qn(512,128,($t,Vt,et)=>{$t.clearRect(0,0,Vt,et),$t.fillStyle="rgba(8,12,22,.78)",$t.fillRect(0,20,Vt,88),$t.fillStyle=b,$t.fillRect(0,20,10,88),$t.font="italic 900 40px Segoe UI,system-ui,sans-serif",$t.fillStyle="#fff",$t.textAlign="center",$t.fillText(O,Vt/2+6,76)},{repeat:!1}),ut=new Wr(new ar({map:Z,depthTest:!1,transparent:!0,fog:!1}));return ut.scale.set(26,6.5,1),ut.renderOrder=20,ut},kt=Bt.map(O=>{let b=new In,Z=O.def.tier===3?16734778:O.def.tier===2?16753194:3790591,ut=ct(Z,.6),$t=new ae(new jn(1.3,1.3,220,18,1,!0).translate(0,110,0),ut);b.add($t);let Vt=new ae(new Ss(O.P.hw+1.5,.45,8,48),new Je({color:Z,toneMapped:!1}));Vt.rotation.y=O.start.yaw,Vt.position.y=0,b.add(Vt);let et=ee(O.def.name,"#"+new Gt(Z).getHexString());return et.position.y=24,b.add(et),b.position.set(O.start.x,O.start.y,O.start.z),u.add(b),{g:b,bm:ut,ring:Vt,lb:et,e:O}}),Ot=O=>{let b=new In,Z=ct(O,.7);b.add(new ae(new jn(1.2,1.2,150,12,1,!0).translate(0,75,0),Z));let ut=new ae(new Ss(8,.5,8,48),new Je({color:O,toneMapped:!1}));return b.add(ut),b.visible=!1,u.add(b),{g:b,ring:ut,bm:Z,c:O}},Yt=[Ot(16765754),Ot(3790591),Ot(3790591),Ot(16777215)],te=(O,b,Z,ut)=>{if(!b){O.g.visible=!1;return}O.g.visible=!0,O.g.position.set(b.x,b.y,b.z),O.ring.rotation.y=b.yaw+Math.PI/2*0,O.ring.geometry.dispose(),O.ring.geometry=new Ss(Z+1.5,.45,8,48),ut!=null&&(O.ring.material.color.set(ut),O.bm.uniforms.uC.value.set(ut))},St=null,ie=()=>{St?St.resume():(St=ef(),St&&(St.setMusic(a().music),St.setSfx(a().sfx),St.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(O=>setTimeout(O,10));let oe=512,me=document.createElement("canvas");me.width=me.height=oe;{let O=me.getContext("2d"),b=O.createImageData(oe,oe),Z=_.size,ut=b.data;for(let Vt=0;Vt<oe;Vt++)for(let et=0;et<oe;et++){let ft=(et/oe-.5)*Z,Ft=(Vt/oe-.5)*Z,Xt=_.H(ft,Ft),ge=_.H(ft+14,Ft)-_.H(ft-14,Ft),le=he(1+ge*.05,.6,1.4),Re,Le,Ce;if(Xt<0){let fe=he(-Xt/40,0,1);Re=De(40,10,fe),Le=De(110,40,fe),Ce=De(150,80,fe)}else if(Xt<3)Re=206,Le=190,Ce=140;else if(Xt<140){let fe=Xt/140;Re=De(80,60,fe)*le,Le=De(130,96,fe)*le,Ce=De(70,62,fe)*le}else{let fe=he((Xt-140)/200,0,1);Re=De(110,235,fe)*le,Le=De(105,235,fe)*le,Ce=De(98,240,fe)*le}let _e=(Vt*oe+et)*4;ut[_e]=Re,ut[_e+1]=Le,ut[_e+2]=Ce,ut[_e+3]=255}O.putImageData(b,0,0);let $t=(Vt,et)=>[(Vt/Z+.5)*oe,(et/Z+.5)*oe];for(let Vt of _.roads)O.beginPath(),Vt.pts.forEach((et,ft)=>{let[Ft,Xt]=$t(et.x,et.z);ft?O.lineTo(Ft,Xt):O.moveTo(Ft,Xt)}),Vt.closed&&O.closePath(),O.lineWidth=Vt.id==="hwy"?3.2:2.2,O.strokeStyle=Vt.surface==="dirt"?"#b58a50":Vt.id==="hwy"?"#ffffff":"#e8e8e8",O.lineJoin="round",O.stroke()}let ke=n.mini.getContext("2d"),se=n.mini.width,Te=(O,b)=>[(O/_.size+.5)*oe,(b/_.size+.5)*oe],Rt="menu",xe="home",V="roam",rn=!1,ce=null,ye=a().tod==="auto"?17.2:+a().tod,It=0,Ue=a().weather==="auto"?0:+a().weather,Kt=120,jt=0,U=0,S=0,J=P.yaw,yt=62,ot=new G,wt=new G,dt=.8,at={thr:0,brk:0,steer:0,hand:0,nitro:0},rt={},Pt={on:!1},w=null,ht={rows:[],state:"load"},nt={diff:"norm",ghost:"none",ttEvent:null},Dt=null,Ct=null,Tt=0,Qt=0,de=0,At=0,Zt=null,ne=0,Ut=null,Ie=0,$e=0,Un=14,Ds=0,Yn=new Set(i.found),$n=new Set(i.coins),Ke=(O,b="")=>{let Z=document.createElement("div");for(Z.className="tt "+b,Z.innerHTML=O,n.toasts.appendChild(Z),setTimeout(()=>Z.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},_i=(O,b,Z,ut=1400)=>{n.center.innerHTML=`<div class="big ${Z?"sm":""}">${O}</div>${b?`<div class="sub">${b}</div>`:""}`,$e=ut/1e3},Fn=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],on=O=>s.fmt(O),On=()=>{i.coins=[...$n],i.found=[...Yn],s.save()},Ii=(O,b)=>{b>(i[O]||0)&&(i[O]=b)},ci=()=>{try{return JSON.parse(localStorage.getItem(pf)||"{}")}catch{return{}}},us=(O,b)=>{try{let Z=ci();Z[O]=b,localStorage.setItem(pf,JSON.stringify(Z))}catch{}},hn=O=>ci()[O]||null,Zn=s.net,vi=()=>!!(Zn&&Zn.ready&&Zn.ready());async function Yi(O){if(ht={rows:[],state:vi()?"load":"off"},!vi())return ht;try{ht={rows:((await Zn.call("GET","/api/drive/board?track="+encodeURIComponent(O))).rows||[]).map(Z=>({pid:Z.pid,name:Z.name,car:Z.car,ms:Z.ms,me:!!Z.me})),state:"ok"}}catch{ht={rows:[],state:"err"}}return ht}let pn=n.menu;function wn(O,b,Z){Rt=Rt==="menu"||Rt==="paused"?Rt:"menu",xe=O,pn.className="menu on"+(Z?" clear":""),pn.innerHTML=b}function Jn(){pn.className="menu",pn.innerHTML="",xe=""}let ds=()=>`Cash ${on(s.money())} \xB7 ${i.coins.length}/${st.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,D=()=>{Rt="menu",j(!1),wn("home",of({line:ds()}),!0)},d=()=>{let O=Bt.map(b=>({id:b.def.id,name:b.def.name,blurb:b.def.blurb,km:b.km,laps:b.laps,type:b.type,medal:i.medals[b.def.id]||0,best:i.best[b.def.id+":tt"]}));wn("events",lf(O,{diff:nt.diff,diffs:jl,diffName:jl.find(b=>b.id===nt.diff).name,carName:z(i.car).name}))},y=async O=>{let b=Bt.find(ut=>ut.def.id===O);nt.ttEvent=O;let Z=()=>wn("tt",cf({id:O,name:b.def.name,par:b.par,best:i.best[O+":tt"],hasLocal:!!hn(O)},ht,nt));ht={rows:[],state:vi()?"load":"off"},Z(),await Yi(O),xe==="tt"&&Z()},T=()=>{let O=z(i.car),b=i.cars[O.id];return{owned:Object.fromEntries(Dn.map(Z=>[Z.id,!!i.cars[Z.id]])),car:i.car,money:s.money(),prices:Dn.map(Z=>s.price(Z.price)),fmt:on,lv:b.lv,upPrice:[0,1,2].map(Z=>s.price([3e3*(1+O.price[1]/400),60+180*(b.lv[Z]+1)**1.6*(1+O.price[1]/800)])),color:b.color}},R=()=>wn("garage",hf(T()),!1),I=()=>wn("settings",uf(a())),H=()=>{let O=Object.values(i.medals).reduce((Z,ut)=>Z+ut,0),b=[{name:"Event medals",n:O,of:Bt.length*3},{name:"Coins",n:i.coins.length,of:st.coins.length},{name:"Landmarks found",n:Yn.size,of:st.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:st.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:st.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:_.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Dn.length},{name:"Races won",n:Object.values(i.wins).reduce((Z,ut)=>Z+ut,0),of:Math.max(Bt.length,1),note:i.races+" started"}];b.forEach(Z=>{Z.of=Math.max(Z.of,Z.n,1)}),wn("progress",ff({items:b,total:b.reduce((Z,ut)=>Z+ut.n,0),max:b.reduce((Z,ut)=>Z+ut.of,0)}))},$=()=>{Rt="paused",wn("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let O=pn.querySelector("canvas"),b=O.getContext("2d"),Z=720/oe;b.drawImage(me,0,0,720,720);let ut=(et,ft)=>{let[Ft,Xt]=Te(et,ft);return[Ft*Z,Xt*Z]};b.font="700 13px Segoe UI",b.textAlign="center";for(let et of Bt){let[ft,Ft]=ut(et.start.x,et.start.z);b.fillStyle=et.def.tier===3?"#ff5a3a":et.def.tier===2?"#ffa22a":"#39d6ff",b.beginPath(),b.arc(ft,Ft,7,0,we),b.fill(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke(),b.fillStyle="#fff",b.strokeStyle="#000",b.lineWidth=3,b.strokeText(et.def.name,ft,Ft-12),b.fillText(et.def.name,ft,Ft-12)}for(let et of st.marks){let[ft,Ft]=ut(et.x,et.z);b.fillStyle=Yn.has(et.id)?"#9cff9c":"#ffffff55",b.fillRect(ft-4,Ft-4,8,8),Yn.has(et.id)&&(b.fillStyle="#fff",b.strokeStyle="#000",b.strokeText(et.name,ft,Ft-8),b.fillText(et.name,ft,Ft-8))}for(let et of st.zones){let[ft,Ft]=ut(et.x,et.z);b.fillStyle="#ff7a1a",b.beginPath(),b.arc(ft,Ft,5,0,we),b.fill()}st.coins.forEach((et,ft)=>{if($n.has(ft))return;let[Ft,Xt]=ut(et.x,et.z);b.fillStyle="#ffd24a",b.fillRect(Ft-2,Xt-2,4,4)});let[$t,Vt]=ut(P.x,P.z);b.save(),b.translate($t,Vt),b.rotate(-P.yaw+Math.PI),b.fillStyle="#ff2d55",b.strokeStyle="#fff",b.lineWidth=2,b.beginPath(),b.moveTo(0,-11),b.lineTo(8,9),b.lineTo(0,5),b.lineTo(-8,9),b.closePath(),b.fill(),b.stroke(),b.restore()},W=()=>{Rt==="menu"||Rt==="paused"||(V=Rt,Rt="paused",wn("pause",br(Rt==="paused"&&!!w),!0),pn.classList.remove("clear"),pn.innerHTML=br(!!w))},X=()=>{Jn(),Rt=V||"roam",j(!0)},j=O=>{n.hud.classList.toggle("off",!O||rn)};function xt(O){n.fade.style.opacity=1,setTimeout(()=>{O(),n.fade.style.opacity=0},380)}function Lt(){ie(),Jn(),xt(()=>{pt(),Rt="roam",j(!0),Un=14})}function lt(O){ie();let b=Bt.find(Z=>Z.def.id===O);Jn(),xt(()=>{pt();let Z=li(b.P,b.P.closed?-14:b.P.s0-14,0);P.reset(_,Z.x,Z.z,Z.yaw),Nt(),Rt="roam",j(!0)})}function pt(){if(w){for(let O of w.bots)u.remove(O.model.group);w.gh&&u.remove(w.gh.model.group),w=null}for(let O of Yt)O.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function Wt(){}let Nt=()=>{J=P.yaw,ot.set(P.x-Math.sin(J)*7,P.y+3,P.z-Math.cos(J)*7)};async function Jt(O,b){ie();let Z=Bt.find(Be=>Be.def.id===O),ut=Z.P,$t=jl.find(Be=>Be.id===nt.diff),Vt=Z.def;Jn();let et=null;if(b==="tt"&&nt.ghost!=="none"){if(nt.ghost==="mine")et=hn(O);else if(nt.ghost==="world"||/^pid:/.test(nt.ghost))try{let Be=nt.ghost==="world"?(ht.rows[0]||{}).pid:nt.ghost.slice(4);Be!=null&&(et=(await Zn.call("GET","/api/drive/ghost?track="+encodeURIComponent(O)+"&pid="+encodeURIComponent(Be))).data||null)}catch{Ke("Couldn't fetch that ghost","red")}et&&!(et.p&&et.p.length>12)&&(et=null)}n.fade.style.opacity=1,await new Promise(Be=>setTimeout(Be,380)),pt(),i.races++,Vt.tod!=null&&a().tod==="auto"&&(ye=Vt.tod),a().weather==="auto"&&(Ue=0);let ft=Eh(z(i.car),P.lv),Ft=ut.road.surface==="dirt",Xt=b==="race"?5:0,ge=[];w={def:Vt,e:Z,P:ut,kind:b,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:ge,gh:null,rec:new Kl,lapT:0,laps:[],splits:[],diff:$t,prog:0,rank:1,over:0,ghT:null,ghData:et};let le=Ft?22:38,Re=Rh(ut,ft*.97*(Ft?.8:1),le,z(i.car).acc*.9,30),Le=Dn.filter(Be=>Be.speed<=Eh(z(i.car),P.lv)*1.2),Ce=6,_e=3,fe=0,He=Be=>{let En=Be>>1,Li=Be&1?2.7:-2.7;return{s:ut.s0-8-En*9.5,off:Li}};for(let Be=0;Be<Ce;Be++){if(Be===_e)continue;if(ge.length>=Xt)break;let En=He(Be),Li=Le[Math.floor(Math.random()*Le.length)]||Dn[0],Uh=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Fh=Uh[(fe*3+1)%Uh.length],Oh=$l(Li,Fh);u.add(Oh.group);let Ef=new Zl(ut,Oh,{name:mf[fe%mf.length],skill:$t.pace*(1-fe*.012)*(.985+Math.random()*.02),lane:En.off,s0:En.s,color:Fh,def:Li});ge.push(Ef),fe++}w.bots=ge;let Mn=He(_e),mn=li(ut,Mn.s,Mn.off);if(P.reset(_,mn.x,mn.z,mn.yaw),P.nitro=1,Nt(),et){let Be=$l(z(Dn[et.car]?Dn[et.car].id:i.car),"#66f0ff",{ghost:!0});u.add(Be.group),w.gh=new Ql(et,Be),w.ghT=Me(et,ut),Be.group.visible=!0}te(Yt[3],li(ut,ut.closed?0:ut.s0,0),ut.hw,16777215),Rt="event",j(!0),n.fade.style.opacity=0,Ct={id:O,kind:b},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',zt(),St&&St.beep(!1)}function Me(O,b){let Z=[],ut=O.p.length/3,$t=O.hz||8,Vt=0;for(let et=0;et<b.total;et++){let ft=b.cps[et%b.K],Ft=b.hw+9,Xt=-1;for(let ge=Vt;ge<ut;ge++)if(Math.hypot(O.p[ge*3]/10-ft.x,O.p[ge*3+1]/10-ft.z)<Ft){Xt=ge;break}Xt<0?Z.push(null):(Z.push(Xt/$t),Vt=Xt+1)}return Z}function zt(){if(!w)return;let O=w.P,b=O.hw,Z=w.cp<O.total?O.cps[w.cp%O.K]:null,ut=w.cp+1<O.total?O.cps[(w.cp+1)%O.K]:null;te(Yt[0],Z,b,w.cp===O.total-1?16777215:16765754),te(Yt[1],ut,b,w.cp+1===O.total-1?16777215:3790591),Yt[2].g.visible=!1,w.state!=="count"&&(Yt[3].g.visible=!1),Z&&Yt[0].ring.scale.setScalar(1)}function Oe(O){let b=w.P;if(w.state==="count"){let Z=Math.ceil(w.cd);w.cd-=O;let ut=Math.ceil(w.cd);w.cd<=0?(w.state="go",w.t=0,w.rec.start(),Yt[3].g.visible=!1,_i("GO!",""),St&&St.beep(!0)):ut!==Z&&ut<=3&&ut>0&&(_i(String(ut),w.def.name,!1,900),St&&St.beep(!1));for(let $t of w.bots)$t.step(O,_,1,!1);return w.gh&&w.gh.update(0,O,_),!1}if(w.state==="go"||w.state==="done"){w.state==="go"&&(w.t+=O);let Z=w.prog;for(let ut of w.bots){let $t=ut.s-b.s0,Vt=$t-Z,et=w.diff.id==="hard"?1:he(1-Vt/700,.94,1.07);ut.step(O,_,w.kind==="race"?et:1,w.state==="go"||!0)}if(w.state==="go"){w.rec.tick(O,P.x,P.z,P.yaw),w.gh&&w.gh.update(w.t,O,_);for(let le of w.bots){let Re=P.x-le.x,Le=P.z-le.z,Ce=Math.hypot(Re,Le);if(Ce<3.1&&Ce>.01&&Math.abs(P.y-le.y)<2){let _e=Re/Ce,fe=Le/Ce,He=3.1-Ce;P.x+=_e*He*.75,P.z+=fe*He*.75;let Mn=(P.vx-Math.sin(le.yaw)*le.v)*_e+(P.vz-Math.cos(le.yaw)*le.v)*fe;if(Mn<0){P.vx-=1.25*Mn*_e*.55,P.vz-=1.25*Mn*fe*.55,le.hit=.7,Mn<-3&&St&&St.hit(-Mn),S=Math.max(S,Math.min(.6,-Mn*.05));for(let mn=0;mn<6;mn++)it.emit(le.x+_e*1.5,le.y+.6,le.z+fe*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ut=b.cps[w.cp%b.K],$t=b.hw+9;if(Math.hypot(P.x-ut.x,P.z-ut.z)<$t){w.cp++;let le=w.t;St&&St.cp();let Re=null;if(w.ghT&&w.ghT[w.cp-1]!=null&&(Re=(le-w.ghT[w.cp-1])*1e3),w.splits.push(le),w.cp%b.K===0&&b.closed&&w.cp<b.total){let Le=le-w.lapT;w.lapT=le,w.laps.push(Le),Ke(`Lap ${w.cp/b.K} \xB7 ${Nn(Le*1e3)}`,"cyan")}else w.cp<b.total&&_i(Re!=null?`<span class="${Re<=0?"good":"bad"}">${rf(Re)}</span>`:"Checkpoint","",!0,1e3);if(w.cp>=b.total)return Ee(),!0;zt()}let et=b.cps[w.cp%b.K],ft=w.cp?b.cps[(w.cp-1)%b.K]:{x:li(b,b.closed?0:b.s0,0).x,z:li(b,b.closed?0:b.s0,0).z},Ft=Math.hypot(et.x-ft.x,et.z-ft.z)||1,Xt=Math.hypot(P.x-et.x,P.z-et.z);w.prog=w.cp*b.seg+he(1-Xt/Ft,0,1)*b.seg;let ge=1;for(let le of w.bots)(!le.done&&le.s-b.s0>w.prog||le.done)&&ge++;w.rank=ge}}return!1}function Ee(){let O=w.P,b=w.def,Z=Math.round(w.t*1e3);w.state="done",w.finalMs=Z,Yt[0].g.visible=Yt[1].g.visible=!1;let ut=[],$t,Vt=b.name,et=w.kind==="race"?"Race \xB7 "+w.diff.name:"Time trial",ft=b.id+":"+w.kind,Ft=i.best[ft],Xt=Ft==null||Z<Ft;Xt&&(i.best[ft]=Z);let ge=null,le=0;if(w.kind==="race"){let Re=w.bots.map(_e=>({name:_e.name,ms:_e.done?Math.round(_e.finish*1e3):null,est:Math.round((w.t+Math.max(0,O.endS-_e.s)/Math.max(12,_e.v||20))*1e3)})),Le=[{name:"You",ms:Z,me:!0},...Re.map(_e=>({name:_e.name,ms:_e.ms!=null&&_e.ms<Z?_e.ms:_e.est>Z?_e.est:_e.est+Z}))].sort((_e,fe)=>_e.ms-fe.ms),Ce=Le.findIndex(_e=>_e.me)+1;ge=Le.map(_e=>({name:_e.name,ms:_e.ms,me:_e.me})),$t=["1st","2nd","3rd","4th","5th","6th"][Ce-1]+(Ce===1?" \u{1F3C6}":""),le=s.pay(b.pay*(f_[Ce-1]||.03)*w.diff.mult),ut.push(`Time ${Nn(Z)}${Xt&&Ft!=null?" \xB7 personal best!":""}`,`Prize ${on(le)}`),Ce===1&&(i.wins[b.id]=(i.wins[b.id]||0)+1)}else{let Re=w.e.par,Le=Z<=Re.gold?3:Z<=Re.silver?2:Z<=Re.bronze?1:0,Ce=i.medals[b.id]||0;$t=Nn(Z),ut.push(Le?["Bronze","Silver","Gold"][Le-1]+" medal"+(Xt&&Ft!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+Nn(Re.bronze));let _e=0;for(let fe=Ce+1;fe<=Le;fe++)_e+=d_[fe-1]*b.pay;if(Le>Ce&&(i.medals[b.id]=Le),le=s.pay(b.pay*.12+_e),ut.push(`Reward ${on(le)}${Le>Ce?" (medal bonus!)":""}`),Le>Ce&&St&&St.medal(),Xt){let fe=w.rec.data(Z,Math.max(0,Dn.findIndex(He=>He.id===i.car)),i.cars[i.car].color);jd(fe,Z)&&(us(b.id,fe),Tn(b.id,Z,fe))}if(w.ghT&&w.gh){let fe=w.gh.d.ms;ut.push(Z<fe?`Beat the ghost by ${((fe-Z)/1e3).toFixed(2)}s`:`Ghost won by ${((Z-fe)/1e3).toFixed(2)}s`)}}s.save(),On(),Dt={title:Vt,sub:et,big:$t,lines:ut,rows:ge},setTimeout(()=>{Rt==="event"&&w&&w.state==="done"&&(Rt="paused",V="roam",wn("results",df(Object.assign({next:null},Dt)),!1))},1800),_i(w.kind==="race"?"FINISH!":Nn(Z),"")}async function Tn(O,b,Z){if(vi())try{let ut=await Zn.call("POST","/api/drive/ghost",{track:O,ms:b,car:z(i.car).name,data:Z});ut&&ut.improved&&Ke(`\u{1F30D} World rank #${ut.rank} on ${sn(Bt.find($t=>$t.def.id===O).def.name)}`,"gold")}catch{}}let Ve=O=>{if(["INPUT","SELECT","TEXTAREA"].includes(O.target.tagName))return;let b=O.key.toLowerCase();rt[b]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(b)&&O.preventDefault(),!O.repeat&&ln(b)},yi=O=>{rt[O.key.toLowerCase()]=!1};addEventListener("keydown",Ve,!0),addEventListener("keyup",yi,!0);let Vn=()=>{for(let O in rt)rt[O]=!1;(Rt==="roam"||Rt==="event")&&W()};addEventListener("blur",Vn);function ln(O){if(ie(),O==="escape"){Rt==="menu"?xe!=="home"&&D():Rt==="paused"?xe==="pause"||xe==="results"?xe==="pause"&&X():(xe==="map"||xe==="settings"||xe==="events"||xe==="garage"||xe==="progress"||xe==="tt")&&(w||Rt==="paused")&&(wn("pause",br(!!w),!0),pn.classList.remove("clear")):Rt==="roam"||Rt==="event"?W():Rt==="photo"&&un();return}if(Rt==="roam"||Rt==="event")if(O==="c")jt=(jt+1)%3,Ke(["Chase camera","Close camera","Hood camera"][jt]);else if(O==="m")V=Rt,Rt="paused",$();else if(O==="h")rn=!rn,j(!0);else if(O==="p")Pe();else if(O==="n"){if(St){let b=(St.station()+2)%4-1;St.tune(b),a().station=b,Ke(b<0?"Radio off":"\u{1F4FB} "+St.stations[b],"cyan")}}else if(O==="r"){if(Rt==="event"&&w&&w.state==="count")return;P.respawn(_),P.vx=P.vz=0,Nt()}else O==="enter"&&Rt==="roam"&&ii()&&(V="roam",Rt="paused",d());else Rt==="photo"?O==="p"&&un():Rt==="paused"&&O==="m"&&xe==="map"&&wn("pause",br(!!w),!0)}function Pe(){ce={a:J+Math.PI,e:.18,d:7},V=Rt,Rt="photo",j(!1),Ke("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function un(){ce=null,Rt=V==="event"&&w?"event":"roam",j(!0)}let yn=null;n.canvas.addEventListener("mousedown",O=>{yn=[O.clientX,O.clientY]}),addEventListener("mouseup",()=>{yn=null}),addEventListener("mousemove",O=>{yn&&ce&&(ce.a-=(O.clientX-yn[0])*.005,ce.e=he(ce.e+(O.clientY-yn[1])*.004,-.05,1.3),yn=[O.clientX,O.clientY])}),n.canvas.addEventListener("wheel",O=>{ce&&(ce.d=he(ce.d+O.deltaY*.01,3,24),O.preventDefault())},{passive:!1});let Ye={};function dn(O){let b=rt,Z=b.w||b.arrowup?1:0,ut=b.s||b.arrowdown?1:0,$t=(b.a||b.arrowleft?-1:0)+(b.d||b.arrowright?1:0),Vt=b[" "]?1:0,et=b.shift?1:0,ft=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Ft=>Ft&&Ft.connected);if(ft){let Ft=ft.axes[0]||0;Math.abs(Ft)>.12&&($t=he(Ft*1.15,-1,1));let Xt=ft.buttons[7]?ft.buttons[7].value:0,ge=ft.buttons[6]?ft.buttons[6].value:0;Xt>.05&&(Z=Xt),ge>.05&&(ut=ge),ft.buttons[0]&&ft.buttons[0].pressed&&(Vt=1),(ft.buttons[2]&&ft.buttons[2].pressed||ft.buttons[5]&&ft.buttons[5].pressed)&&(et=1);let le=(Re,Le)=>{let Ce=ft.buttons[Re]&&ft.buttons[Re].pressed;Ce&&!Ye[Re]&&Le(),Ye[Re]=Ce};le(9,()=>ln("escape")),le(3,()=>ln("r")),le(4,()=>ln("c")),le(8,()=>ln("m"))}if(a().assist==="1"&&!ft){let Ft=P.speed;$t*=1/(1+Ft*.006)}at.thr=Z,at.brk=ut,at.steer=$t,at.hand=Vt,at.nitro=et}let ii=()=>{for(let O of kt)if(Math.hypot(P.x-O.e.start.x,P.z-O.e.start.z)<16)return O;return null},Sr=(O,b,Z)=>{switch(O){case"roam":Lt();break;case"events":ie(),d();break;case"garage":ie(),R();break;case"settings":I();break;case"progress":H();break;case"quit":Nh(),s.close();break;case"back":Rt==="paused"&&(V==="roam"||V==="event")&&xe!=="home"?(wn("pause",br(!!w),!0),pn.classList.remove("clear")):D();break;case"diff":nt.diff=b.id,d();break;case"race":Jt(b.id,"race");break;case"tt":nt.ghost=hn(b.id)?"mine":"none",y(b.id);break;case"ghostsel":nt.ghost=b.id,y(nt.ttEvent);break;case"ghost":nt.ghost="pid:"+b.pid,Ke("Ghost selected","cyan"),Jt(nt.ttEvent,"tt");break;case"ttgo":Jt(b.id,"tt");break;case"travel":lt(b.id);break;case"resume":X();break;case"restart":Ct&&Jt(Ct.id,Ct.kind);break;case"retry":Ct&&Jt(Ct.id,Ct.kind);break;case"abandon":Jn(),pt(),Rt="roam",j(!0);break;case"map":$();break;case"drive":{i.car=b.id;let ut=i.cars[b.id];k(),P.setUpgrades(ut.lv),On(),R();break}case"buy":{let ut=Dn.find(Vt=>Vt.id===b.id),$t=s.price(ut.price);s.spend($t)&&(i.cars[ut.id]={lv:[0,0,0],color:ut.color},i.car=ut.id,k(),On(),St&&St.medal(),Ke("\u{1F697} "+ut.name+" is yours!","gold")),R();break}case"upgrade":{let ut=+b.id,$t=T(),Vt=i.cars[i.car];Vt.lv[ut]<3&&s.spend($t.upPrice[ut])&&(Vt.lv[ut]++,P.setUpgrades(Vt.lv),On(),St&&St.cp()),R();break}case"paint":{i.cars[i.car].color=b.id,B.setColor(b.id),On(),R();break}}};pn.addEventListener("click",O=>{let b=O.target.closest("[data-act]");b&&(ie(),Sr(b.dataset.act,b.dataset,b))}),pn.addEventListener("input",Ch),pn.addEventListener("change",Ch);function Ch(O){let b=O.target.dataset&&O.target.dataset.set;if(!b)return;let Z=O.target.value;(b==="music"||b==="sfx")&&(Z=+Z),a()[b]=Z,b==="music"&&St&&St.setMusic(Z),b==="sfx"&&St&&St.setSfx(Z),b==="station"&&(a().station=+Z,St&&St.tune(+Z)),b==="tod"&&(ye=Z==="auto"?ye:+Z),b==="weather"&&(Ue=Z==="auto"?0:+Z),b==="q"&&gf(Z),s.save()}function gf(O){h=O==="auto"?c<=4?"med":"high":O,C=h!=="low"&&tc,f=1,A(),p.shadowMap.enabled=h!=="low",x.sun.castShadow=h!=="low",u.traverse(b=>{b.material&&(Array.isArray(b.material)?b.material:[b.material]).forEach(ut=>ut.needsUpdate=!0)})}let tc=!0,ec=new G,p_=new G(0,1,0),La=0,nc=0,Da=0,Na=0;function xf(O){if(P.boost)for(let b of[-1,1]){P.pt(b*P.def.W*.36,.3,-P.def.L/2-.1,Et);let Z=-1,ut=Math.sin(P.yaw),$t=Math.cos(P.yaw);it.emit(Et.x,Et.y,Et.z,ut*Z*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,$t*Z*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function _f(O){let b=P,Z=Math.sin(b.yaw),ut=Math.cos(b.yaw),$t=b.speed,Vt=b.def.W*.46,et=-b.def.L*.3,ft=Math.abs(b.slip),Ft=b.grounded&&b.surf!=="asphalt"&&$t>6;for(let Xt=0;Xt<2;Xt++){let ge=Xt?1:-1;b.pt(ge*Vt,.05,et,Et);let le="r"+Xt;if(b.grounded&&ft>2.6&&$t>8&&(b.surf==="asphalt"||b.surf==="dirt")?mt.mark(le,Et.x,Et.y,Et.z,Z,ut,.17,b.surf==="dirt"?.35:he(ft*.1,.25,.7)):mt.release(le),b.grounded&&(ft>3&&$t>8&&b.surf==="asphalt"||ic&&$t>10)&&Math.random()<O*60*he(ft*.12,.2,.8)&&_t.emit(Et.x,Et.y+.2,Et.z,(Math.random()-.5)*2-b.vx*.05,.8+Math.random(),(Math.random()-.5)*2-b.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Ft&&Math.random()<O*60*he($t/40,.2,1)){let Re=b.surf==="sand"?[.85,.75,.55]:b.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];_t.emit(Et.x,Et.y+.2,Et.z,(Math.random()-.5)*3-b.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-b.vz*.08,1.1,.7,2.8,Re,.4,-.2,.96)}It>.3&&b.grounded&&$t>12&&b.surf==="asphalt"&&Math.random()<O*40&&_t.emit(Et.x,Et.y+.1,Et.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(b.impact>5){for(let Xt=0;Xt<10;Xt++)it.emit(b.x,b.y+.7,b.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);St&&St.hit(b.impact),S=Math.max(S,Math.min(.9,b.impact*.07))}if(b.landed>6){St&&St.land(b.landed),S=Math.max(S,Math.min(.7,b.landed*.03));for(let Xt=0;Xt<8;Xt++)_t.emit(b.x+(Math.random()-.5)*3,b.y+.2,b.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);b.landed=0}xf(O)}let ic=!1;function vf(O){let b=P,Z=U,ut=yf,$t=0;for(let et=0;et<st.coins.length;et++){let ft=st.coins[et];if($n.has(et))ut.position.set(0,-999,0),ut.scale.setScalar(1e-4);else{ut.position.set(ft.x,ft.y+Math.sin(Z*2+et)*.15,ft.z),ut.rotation.set(0,Z*2.4+et,0),ut.scale.setScalar(1);let Xt=b.x-ft.x,ge=b.z-ft.z;if(Xt*Xt+ge*ge<16&&Math.abs(b.y+1-ft.y)<4){$n.add(et);let le=s.pay(1.5);if(Ds=1,St&&St.coin(),Ke(`\u{1FA99} Coin ${$n.size}/${st.coins.length} \xB7 +${on(le)}`,"gold"),$n.size===st.coins.length){let Re=s.pay(120);Ke(`\u{1F3C6} All coins found! +${on(Re)}`,"gold"),St&&St.medal()}On()}}ut.updateMatrix(),gt.setMatrixAt(et,ut.matrix);let Ft=ut.scale.x;ut.rotation.set(0,0,0),ut.position.y+=20,ut.scale.set(Ft,Ft,Ft),ut.updateMatrix(),bt.setMatrixAt(et,ut.matrix),$t++}gt.instanceMatrix.needsUpdate=!0,bt.instanceMatrix.needsUpdate=!0;for(let et of st.marks)if(!Yn.has(et.id)&&Math.hypot(b.x-et.x,b.z-et.z)<75){Yn.add(et.id);let ft=s.pay(14);St&&St.medal(),Ke(`\u{1F4CD} Discovered ${sn(et.name)} \xB7 +${on(ft)}`,"gold"),On()}Ie-=O;for(let et of st.traps){let ft=b.x-et.x,Ft=b.z-et.z,Xt=ft*et.tx+Ft*et.tz;if(Math.abs(-ft*et.tz+Ft*et.tx)<et.hw+1&&Math.abs(Xt)<2.2&&b.grounded&&!et.hit){et.hit=!0;let le=b.speed,Re=i.traps[et.id]||0,Le=le*3.6,Ce=Le>=230?3:Le>=190?2:Le>=150?1:0,_e=Re*3.6>=230?3:Re*3.6>=190?2:Re*3.6>=150?1:0;n.nfx.style.opacity=0,Mf();let fe=0;Ce>_e&&(fe=s.pay(10*(Ce-_e))),le>Re&&(i.traps[et.id]=le),Ke(`\u{1F4F8} ${sn(et.name)}: ${Math.round(le*Fn()[1])} ${Fn()[0]} ${"\u2605".repeat(Ce)}${"\u2606".repeat(3-Ce)}${fe?" \xB7 +"+on(fe):""}`,"cyan"),St&&St.cp(),On()}Math.abs(Xt)>12&&(et.hit=!1)}if(b.drifting)Qt+=O,Tt+=O*Math.abs(b.slip)*Math.min(b.speed,40)*(1+Qt*.3)*.9,At=0,b.nitro=Math.min(1,b.nitro+O*.06);else if(Tt>0){if(At+=O,b.impact>4||!b.grounded&&At>.4)Tt=0,Qt=0,At=0;else if(At>1.1){if(Tt>250){if(de+=Tt,Zt)ne+=Tt;else{let et=s.pay(Tt/500);Ke(`\u{1F300} Drift ${Math.round(Tt)} pts \xB7 +${on(et)}`,"cyan")}Ii("driftBest",Math.round(Tt))}Tt=0,Qt=0,At=0}}let Vt=null;for(let et of st.zones)Math.hypot(b.x-et.x,b.z-et.z)<et.r&&(Vt=et);if(Vt&&!Zt)Zt=Vt,ne=0,Ke(`\u{1F300} ${sn(Vt.name)} \u2014 drift for points! Best ${Math.round(i.zones[Vt.id]||0)}`,"cyan");else if(!Vt&&Zt){let et=Zt;Zt=null,Tt>250&&(ne+=Tt,Tt=0);let ft=i.zones[et.id]||0;if(ne>300){let Ft=ne>=16e3?3:ne>=8e3?2:ne>=3e3?1:0,Xt=ft>=16e3?3:ft>=8e3?2:ft>=3e3?1:0,ge=s.pay(ne/600+20*Math.max(0,Ft-Xt));ne>ft&&(i.zones[et.id]=Math.round(ne)),Ke(`\u{1F300} ${sn(et.name)}: ${Math.round(ne)} pts ${"\u2605".repeat(Ft)}${"\u2606".repeat(3-Ft)} \xB7 +${on(ge)}`,"gold"),On()}ne=0}if(!b.grounded&&!Ut&&b.airT>.12&&(Ut={x:b.x,z:b.z,t:0}),Ut&&(Ut.t+=O,b.grounded)){let et=Math.hypot(b.x-Ut.x,b.z-Ut.z);if(Ut.t>.7&&et>22){let ft=null,Ft=60;for(let Xt of _.items.jumps){let ge=Math.hypot(Ut.x-Xt.x,Ut.z-Xt.z);ge<Ft&&(Ft=ge,ft=Xt)}if(ft){let Xt=i.jumps[ft.id]||0,ge=0;et>Xt+3&&(i.jumps[ft.id]=et,ge=s.pay(6+et/8)),Ke(`\u{1F680} ${sn(ft.name)}: ${Math.round(et)} m air${ge?" \xB7 +"+on(ge):""}`,"gold"),On()}else Ke(`\u{1F680} ${Math.round(et)} m air`,"cyan")}Ut=null}}let yf=new Xe,Ns=document.createElement("div");Ns.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(Ns);let Mf=()=>{Ns.style.transition="none",Ns.style.opacity=.7,requestAnimationFrame(()=>{Ns.style.transition="opacity .45s",Ns.style.opacity=0})},$i=new G;function bf(O){let b=P,Z=b.speed;if(Rt==="menu"||Rt==="paused"&&(xe==="garage"||xe==="home"||xe==="events"||xe==="tt"||xe==="results"&&!1)){dt+=O*.28;let Ft=7.2+(xe==="garage"?.6:.8),Xt=dt+(xe==="garage"?.9:0);$i.set(b.x+Math.sin(Xt)*Ft,b.y+1.9+Math.sin(dt*.5)*.35,b.z+Math.cos(Xt)*Ft),ot.lerp($i,Math.min(1,O*3)),wt.set(b.x,b.y+.7,b.z),m.position.copy(ot),m.lookAt(wt),yt+=(48-yt)*Math.min(1,O*4),m.fov=yt,m.updateProjectionMatrix();return}if(Rt==="photo"&&ce){$i.set(b.x+Math.sin(ce.a)*Math.cos(ce.e)*ce.d,b.y+1+Math.sin(ce.e)*ce.d,b.z+Math.cos(ce.a)*Math.cos(ce.e)*ce.d),ot.lerp($i,Math.min(1,O*8)),m.position.copy(ot),m.lookAt(b.x,b.y+.8,b.z),yt+=(45-yt)*Math.min(1,O*5),m.fov=yt,m.updateProjectionMatrix();return}let ut=Z>4?Math.atan2(b.vx,b.vz):b.yaw,$t=b.yaw+Ca(b.yaw,ut)*(b.fwd>0?.5:0);J+=Ca(J,$t)*Math.min(1,O*(Z>5?4.2:2));let Vt=b.boost?1:0,et=(jt===2?74:60)+he(Z,0,90)*.26+Vt*11;yt+=(et-yt)*Math.min(1,O*3);let ft=0;if(a().shake==="1"&&(ft=S*.35+(b.grounded?he(Z/80,0,1)*(b.surf==="asphalt"?.008:.05):0)+Vt*.02),S=Math.max(0,S-O*2.2),jt===2){b.pt(0,b.def.H*.95,b.def.L*.12,Et),m.position.set(Et.x,Et.y,Et.z);let Ft=ec.set(Math.sin(b.yaw)*30,0,Math.cos(b.yaw)*30).add(m.position);Ft.y+=-b.pitch*14,m.lookAt(Ft),m.rotateZ(-b.roll*.6),B.group.visible=!1}else{B.group.visible=!0;let Ft=(jt===1?5:6.6)+he(Z*.018,0,1.6)+Vt*.6,Xt=(jt===1?1.7:2.3)+he(Z*.004,0,.5);$i.set(b.x-Math.sin(J)*Ft,b.y+Xt,b.z-Math.cos(J)*Ft),ot.x+=($i.x-ot.x)*Math.min(1,O*14),ot.z+=($i.z-ot.z)*Math.min(1,O*14),ot.y+=($i.y-ot.y)*Math.min(1,O*6);let ge=_.H(ot.x,ot.z)+.9;ot.y<ge&&(ot.y=ge),m.position.copy(ot),wt.set(b.x+Math.sin(J)*3.5,b.y+1.1+(jt===1?.2:.5),b.z+Math.cos(J)*3.5),m.lookAt(wt)}ft>.001&&(m.position.x+=(Math.random()-.5)*ft,m.position.y+=(Math.random()-.5)*ft,m.position.z+=(Math.random()-.5)*ft),m.fov=yt,m.updateProjectionMatrix()}function Sf(O){let b=P,[Z,ut]=Fn(),$t=he(b.speed/(b.def.speed*Ia(b.lv).eng),0,1.1)*5.4,Vt=Math.min(6,1+Math.floor($t));af(n.speedo,{speed:b.speed*ut,unit:Z,rpm:$t%1*.8+.2+(b.boost?.1:0),nitro:b.nitro,boost:b.boost,gear:b.fwd<-.6?"R":b.speed<.6?"N":String(Vt),drift:Tt>60?Math.round(Tt):0}),n.nfx.style.opacity=b.boost?1:0,n.vig.style.opacity=.3+he(b.speed/90,0,.5);let et=ke,ft=se,Ft=ft/2/330*(oe/_.size)*(_.size/1)/1;et.setTransform(1,0,0,1,0,0),et.clearRect(0,0,ft,ft),et.save(),et.translate(ft/2,ft/2),et.rotate(b.yaw+Math.PI);let Xt=ft/2/330,ge=oe/_.size;et.scale(Xt/ge,Xt/ge);let[le,Re]=Te(b.x,b.z);et.translate(-le,-Re),et.drawImage(me,0,0);let Le=1/(Xt/ge),Ce=(He,Mn,mn,Be)=>{let[En,Li]=Te(He,Mn);et.fillStyle=Be,et.beginPath(),et.arc(En,Li,mn*Le*1,0,we),et.fill()};if(w&&w.state!=="done"){let He=w.P;et.beginPath();for(let mn=0;mn<He.n;mn+=2){let[Be,En]=Te(He.X[mn],He.Z[mn]);mn?et.lineTo(Be,En):et.moveTo(Be,En)}et.lineWidth=6*Le,et.strokeStyle="rgba(255,214,58,.9)",et.stroke();let Mn=He.cps[w.cp%He.K];w.cp<He.total&&Ce(Mn.x,Mn.z,8,"#fff");for(let mn of w.bots)Ce(mn.x,mn.z,6,"#ff4d4d");w.gh&&w.gh._o&&Ce(w.gh._o.x,w.gh._o.z,6,"#66f0ff")}else{for(let He of kt)Ce(He.e.start.x,He.e.start.z,9,He.e.def.tier===3?"#ff5a3a":He.e.def.tier===2?"#ffa22a":"#39d6ff");st.coins.forEach((He,Mn)=>{!$n.has(Mn)&&Math.hypot(He.x-b.x,He.z-b.z)<330&&Ce(He.x,He.z,4,"#ffd24a")})}if(et.restore(),et.fillStyle="#ff2d55",et.strokeStyle="#fff",et.lineWidth=2,et.beginPath(),et.moveTo(ft/2,ft/2-14),et.lineTo(ft/2+10,ft/2+11),et.lineTo(ft/2,ft/2+6),et.lineTo(ft/2-10,ft/2+11),et.closePath(),et.fill(),et.stroke(),w&&w.state!=="count"||w&&w.state==="count"){let He=n.topl.querySelector(".pos b"),Mn=n.topl.querySelector(".lap b"),mn=n.topl.querySelector(".tim b"),Be=n.topl.querySelector(".tim .d");if(He){let En=w.P;He.textContent=w.kind==="race"?w.rank+" / "+(w.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=w.kind==="race"?"Position":"Time trial",Mn.textContent=En.closed?Math.min(En.laps,Math.floor(w.cp/En.K)+1)+" / "+En.laps:"CP "+Math.min(w.cp+1,En.total)+"/"+En.total,mn.textContent=Nn(w.state==="done"?w.finalMs:w.t*1e3);let Li=i.best[w.def.id+":"+w.kind];Be.innerHTML=Li!=null?"Best "+Nn(Li):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${on(s.money())}</div><div class="chip">\u{1FA99} ${$n.size}/${st.coins.length}</div>`+(St&&St.station()>=0?`<div class="chip">\u{1F4FB} ${St.stations[St.station()]}</div>`:"");let _e=Rt==="roam"?ii():null,fe="";_e?fe=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${sn(_e.e.def.name)}\u201D</div>`:Un>0&&Rt==="roam"&&(fe="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==fe&&(n.botl.dataset.h=fe,n.botl.innerHTML=fe),n.botl.style.opacity=fe?1:0}function Ph(O){a().tod==="auto"?ye=(ye+O*(24/900))%24:ye=+a().tod,a().weather==="auto"?(Kt-=O,Kt<=0&&(Kt=80+Math.random()*160,Ue=Math.random()<.3?.4+Math.random()*.6:0)):Ue=+a().weather,It+=(Ue-It)*Math.min(1,O*.25)}let Ih=performance.now(),Lh=!0,sc=0,wf=0;function Dh(O){if(!Lh)return;sc=requestAnimationFrame(Dh);let b=Math.min(.05,(O-Ih)/1e3);if(Ih=O,U+=b,wf++,La+=b,nc++,La>4){let ft=nc/La;La=0,nc=0,a().q==="auto"&&Rt!=="menu"&&(ft<30?(Da++,Da>=2&&(Da=0,f>.65?(f=Math.max(.6,f-.15),A()):C?C=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,x.sun.castShadow=!1,u.traverse(Ft=>{Ft.material&&(Array.isArray(Ft.material)?Ft.material:[Ft.material]).forEach(ge=>ge.needsUpdate=!0)})))):Da=0)}let Z=Rt==="roam"||Rt==="event";dn(b);let ut=Rt==="event"&&w&&(w.state==="count"||w.state==="done");if(Ph(b),Z||Rt==="menu"||Rt==="paused"||Rt==="photo"){if(Z){let ft=ut?w.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:at;if(P.brakeOn=ft.brk>0&&P.fwd>1||ft.hand?1:0,ic=ft.brk>.8&&P.fwd>20&&P.grounded,Rt==="event"&&w&&w.state==="count")P.sync(b);else{let Ft=P.x,Xt=P.z;P.step(b,ft,_,{rain:It,noNitro:!1}),i.odo+=Math.hypot(P.x-Ft,P.z-Xt)}if(P.water){St&&St.splash();for(let Xt=0;Xt<24;Xt++)it.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);Ke("\u{1F30A} Splash! Back on the road","cyan");let Ft=P.lastSafe;P.reset(_,Ft.x,Ft.z,Ft.yaw),Nt()}if(Rt==="event"&&w&&Oe(b),vf(b),_f(b),Un>0&&(Un-=b*(P.speed>5?1:.2)),$e>0&&($e-=b,$e<=0&&(n.center.innerHTML="")),Na+=b,Na>.033&&(Na=0,rn||Sf(b)),St){let Ft=he(P.speed/(P.def.speed*Ia(P.lv).eng),0,1.1)*5.4;St.update(Ft%1*.8+.2+(P.boost?.12:0),at.thr,P.speed,P.grounded?he((Math.abs(P.slip)-2)/8,0,1)+(ic?.4:0):0,P.boost,P.surf,!ut||!0,1)}}else if(Rt==="paused"||Rt==="menu"){if(P.sync(b),St&&St.update(.2,0,0,0,!1,"asphalt",!1),Rt==="paused"&&w&&w.state==="done")for(let ft of w.bots)ft.step(b,_,1,!0);Rt==="menu"&&Na++}Rt==="photo"&&P.sync(b)}let $t=.28+It*.55,Vt=g.update(ye,$t,It,b,m.position,!1);x.update(Vt,It,ec.set(P.x,P.y,P.z));let et=Vt.night;_.mats.windows&&"emissiveIntensity"in _.mats.windows&&(_.mats.windows.emissiveIntensity=et*1.4),tt&&(tt.visible=K.visible=et>.25,K.material.opacity=he((et-.2)*.9,0,.7));{let ft=he((et-.15)*1.5+(It>.5?.4:0),0,1);if(B.setLights(ft>.3),B.setNight(ft,P.brakeOn),w)for(let Ft of w.bots)Ft.model.setLights(ft>.3),Ft.model.setNight(ft,0)}q.intensity=he((et-.2)*1.4,0,1)*1800,q.intensity>0&&(P.pt(0,.7,2,Et),q.position.set(Et.x,Et.y,Et.z),P.pt(0,.2,40,Et),q.target.position.set(Et.x,Et.y,Et.z),q.target.updateMatrixWorld()),_.seaTex&&_.seaTex.forEach((ft,Ft)=>{ft.offset.x=U*(Ft?-.004:.003),ft.offset.y=U*(Ft?.002:.004)}),_.treeTime.value=U,_.windmillBlades&&(_.windmillBlades.rotation.z=U*.6);for(let ft of kt)ft.bm.uniforms.uT.value=U,ft.ring.rotation.z=U*.5,ft.g.visible=(Rt!=="event"||!w)&&Rt!=="menu",ft.lb.visible=Math.hypot(P.x-ft.e.start.x,P.z-ft.e.start.z)<1400,ft.lb.scale.setScalar(Math.max(1,Math.hypot(m.position.x-ft.e.start.x,m.position.z-ft.e.start.z)/160));for(let ft of Yt)ft.bm.uniforms.uT.value=U;if(bf(b),_t.update(b,m.fov,p.domElement.height),it.update(b,m.fov,p.domElement.height),vt.update(U,m.position,It,ec.set(P.vx,P.vy,P.vz)),C&&tc){if(M.render(),v<4&&(v++,v===4)){let ft=p.getContext(),Ft=new Uint8Array(8);ft.readPixels(Math.floor(ft.drawingBufferWidth/2),Math.floor(ft.drawingBufferHeight/2),1,1,ft.RGBA,ft.UNSIGNED_BYTE,Ft),Ft[3]===0&&(tc=!1,C=!1)}}else p.render(u,m)}let Tf=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),D(),Rt="menu"};Ph(0),g.update(ye,.3,0,0,m.position,!0),Nt(),m.position.copy(ot);try{p.compile(u,m)}catch{}sc=requestAnimationFrame(Dh),Tf();function Nh(){Lh=!1,cancelAnimationFrame(sc),removeEventListener("keydown",Ve,!0),removeEventListener("keyup",yi,!0),removeEventListener("resize",A),removeEventListener("blur",Vn),St&&St.dispose();try{p.dispose(),M.dispose()}catch{}e.remove(),s.save()}return{destroy:Nh,debug:{W:_,scene:u,camera:m,player:P,renderer:p,comp:M,get ev(){return w},startEvent:Jt,startRoam:Lt,act:Sr,EV:Bt,COL:st,setTod:O=>{ye=O,a().tod=String(O)},get mode(){return Rt},keys:rt,openGarage:R,openEvents:d,sky:g,lights:x,onKey:ln,get photo(){return ce}}}}export{Ab as boot};
