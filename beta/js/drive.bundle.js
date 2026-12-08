var Tu=0,Wc=1,Eu=2;var Es=1,Au=2,fr=3,os=0,yn=1,An=2,Vi=0,ls=1,Nn=2,Xc=3,qc=4,Ru=5;var As=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,Yc=204,$c=205,Ou=206,Bu=207,zu=208,ku=209,Hu=210,Gu=211,Vu=212,Wu=213,Xu=214,mo=0,go=1,xo=2,tr=3,_o=4,vo=5,yo=6,Mo=7,$o=0,qu=1,Yu=2,Ri=0,ca=1,ha=2,ua=3,Rs=4,da=5,fa=6,pa=7;var Zc=300,Cs=301,pr=302,Zo=303,Jo=304,es=1e3,bi=1001,bo=1002,En=1003,$u=1004;var ma=1005;var Hn=1006,Ko=1007;var Wi=1008;var Zn=1009,Jc=1010,Kc=1011,mr=1012,Qo=1013,gi=1014,li=1015,Mn=1016,jo=1017,tl=1018,Ps=1020,Qc=35902,jc=35899,th=1021,eh=1022,xi=1023,ki=1026,Xi=1027,el=1028,nl=1029,cs=1030,il=1031;var sl=1033,ga=33776,xa=33777,_a=33778,va=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,ya=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,Ma=36285,Nl=36286;var Ur=2300,So=2301,fo=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var Zu=3200;var ba=0,Ju=1,_i="",kn="srgb",Fr="srgb-linear",Or="linear",He="srgb";var po=7680;var Ku=519,Qu=512,ju=513,td=514,nh=515,ed=516,nd=517,ih=518,sh=519,rh=35044,hs=35048;var ah="300 es",ai=2e3,er=2001;function Df(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Br("canvas");return s.style.display="block",s}var Vh={},nr=null;function zr(...s){let t="THREE."+s.shift();nr?nr("log",t,...s):console.log(t,...s)}function sd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ce(...s){s=sd(s);let t="THREE."+s.shift();if(nr)nr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function pe(...s){s=sd(s);let t="THREE."+s.shift();if(nr)nr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _s(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,ce(...s))}function rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[mo]:mo,[xo]:yo,[_o]:_o,[tr]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:tr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,kr=180/Math.PI;function Is(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function Uf(s,t){return(s%t+t)%t}function cc(s,t,e){return(1-e)*s+e*t}function od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cd(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var Kt=dh,wi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(f!==m||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*m;g<0&&(p=-p,u=-u,d=-d,m=-m,g=-g);let x=1-o;if(g<.9995){let w=Math.acos(g),I=Math.sin(w);x=Math.sin(x*w)/I,o=Math.sin(o*w)/I,l=l*x+p*o,c=c*x+u*o,h=h*x+d*o,f=f*x+m*o}else{l=l*x+p*o,c=c*x+u*o,h=h*x+d*o,f=f*x+m*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-o*u,t[e+2]=c*d+h*u+o*p-l*f,t[e+3]=h*d-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var Y=fh,hc=new Y,Wh=new wi,ph=class ph{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],d=n[8],m=i[0],g=i[3],x=i[6],w=i[1],I=i[4],A=i[7],D=i[2],C=i[5],v=i[8];return r[0]=a*m+o*w+l*D,r[3]=a*g+o*I+l*C,r[6]=a*x+o*A+l*v,r[1]=c*m+h*w+f*D,r[4]=c*g+h*I+f*C,r[7]=c*x+h*A+f*v,r[2]=p*m+u*w+d*D,r[5]=p*g+u*I+d*C,r[8]=p*x+u*A+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,d=e*f+n*p+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=p*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var xe=ph,uc=new xe,Xh=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}var Ue=Ff();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Br("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dc(i[a].image)):r.push(dc(i[a]))}else r=dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Bf=0,fc=new Y,Gn=class s extends Si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=Hn,a=Wi,o=xi,l=Zn,c=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Is(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Zc;Gn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(u+1)/2,D=(x+1)/2,C=(h+p)/4,v=(f+m)/4,R=(d+g)/4;return I>A&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=C/n,r=v/n):A>D?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=C/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=v/r,i=R/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-d)*(g-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(f-m)/w,this.z=(p-h)/w,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var rn=mh,To=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends Gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=d,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-m*c,e[9]=-o*l,e[2]=m-p*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p+m*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=m+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p-m*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+m,e[1]=l*f,e[5]=m*c+p,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,d=o*l,m=o*c;e[0]=l*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*l,u=a*c,d=o*l,m=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+m,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,n){let i=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ji.crossVectors(n,Qn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ji.crossVectors(n,Qn)),Ji.normalize(),Ba.crossVectors(Qn,Ji),i[0]=Ji.x,i[4]=Ba.x,i[8]=Qn.x,i[1]=Ji.y,i[5]=Ba.y,i[9]=Qn.y,i[2]=Ji.z,i[6]=Ba.z,i[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],d=n[2],m=n[6],g=n[10],x=n[14],w=n[3],I=n[7],A=n[11],D=n[15],C=i[0],v=i[4],R=i[8],H=i[12],P=i[1],G=i[5],V=i[9],K=i[13],O=i[2],Q=i[6],it=i[10],et=i[14],bt=i[3],at=i[7],xt=i[11],Et=i[15];return r[0]=a*C+o*P+l*O+c*bt,r[4]=a*v+o*G+l*Q+c*at,r[8]=a*R+o*V+l*it+c*xt,r[12]=a*H+o*K+l*et+c*Et,r[1]=h*C+f*P+p*O+u*bt,r[5]=h*v+f*G+p*Q+u*at,r[9]=h*R+f*V+p*it+u*xt,r[13]=h*H+f*K+p*et+u*Et,r[2]=d*C+m*P+g*O+x*bt,r[6]=d*v+m*G+g*Q+x*at,r[10]=d*R+m*V+g*it+x*xt,r[14]=d*H+m*K+g*et+x*Et,r[3]=w*C+I*P+A*O+D*bt,r[7]=w*v+I*G+A*Q+D*at,r[11]=w*R+I*V+A*it+D*xt,r[15]=w*H+I*K+A*et+D*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],g=t[11],x=t[15],w=l*u-c*p,I=o*u-c*f,A=o*p-l*f,D=a*u-c*h,C=a*p-l*h,v=a*f-o*h;return e*(m*w-g*I+x*A)-n*(d*w-g*D+x*C)+i*(d*I-m*D+x*v)-r*(d*A-m*C+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],g=t[14],x=t[15],w=e*o-n*a,I=e*l-i*a,A=e*c-r*a,D=n*l-i*o,C=n*c-r*o,v=i*c-r*l,R=h*m-f*d,H=h*g-p*d,P=h*x-u*d,G=f*g-p*m,V=f*x-u*m,K=p*x-u*g,O=w*K-I*V+A*G+D*P-C*H+v*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/O;return t[0]=(o*K-l*V+c*G)*Q,t[1]=(i*V-n*K-r*G)*Q,t[2]=(m*v-g*C+x*D)*Q,t[3]=(p*C-f*v-u*D)*Q,t[4]=(l*P-a*K-c*H)*Q,t[5]=(e*K-i*P+r*H)*Q,t[6]=(g*A-d*v-x*I)*Q,t[7]=(h*v-p*A+u*I)*Q,t[8]=(a*V-o*P+c*R)*Q,t[9]=(n*P-e*V-r*R)*Q,t[10]=(d*C-m*A+x*w)*Q,t[11]=(f*A-h*C-u*w)*Q,t[12]=(o*H-a*G-l*R)*Q,t[13]=(e*G-n*H+i*R)*Q,t[14]=(m*I-d*D-g*w)*Q,t[15]=(h*D-f*I+p*w)*Q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,d=r*f,m=a*h,g=a*f,x=o*f,w=l*c,I=l*h,A=l*f,D=n.x,C=n.y,v=n.z;return i[0]=(1-(m+x))*D,i[1]=(u+A)*D,i[2]=(d-I)*D,i[3]=0,i[4]=(u-A)*C,i[5]=(1-(p+x))*C,i[6]=(g+w)*C,i[7]=0,i[8]=(d+I)*v,i[9]=(g-w)*v,i[10]=(1-(p+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(i[0],i[1],i[2]).length(),o=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,f=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),d,m;if(l)d=r/(a-r),m=a*r/(a-r);else if(o===ai)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===er)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),d,m;if(l)d=1/(a-r),m=a/(a-r);else if(o===ai)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===er)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var Ve=Yo,Fs=new Y,ui=new Ve,zf=new Y(0,0,0),kf=new Y(1,1,1),Ji=new Y,Ba=new Y,Qn=new Y,Yh=new Ve,$h=new wi,Ti=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,Zh=new Y,Os=new wi,Di=new Ve,za=new Y,Tr=new Y,Gf=new Y,Vf=new wi,Jh=new Y(1,0,0),Kh=new Y(0,1,0),Qh=new Y(0,0,1),jh={type:"added"},Wf={type:"removed"},Bs={type:"childadded",child:null},pc={type:"childremoved",child:null},Ze=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Y,e=new Ti,n=new wi,i=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Tr,za,this.up):Di.lookAt(za,Tr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(Di),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new Y(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ka={h:0,s:0,l:0};function mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ue.workingColorSpace){if(t=Uf(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return Ue.colorSpaceToWorking(this,i),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return Ue.workingToColorSpace(Ln.copy(this),t),Math.round(Ne(Ln.r*255,0,255))*65536+Math.round(Ne(Ln.g*255,0,255))*256+Math.round(Ne(Ln.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,i=Ln.g,r=Ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=kn){Ue.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,i=Ln.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(ka);let n=cc(Ki.h,ka.h,e),i=cc(Ki.s,ka.s,e),r=cc(Ki.l,ka.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new $t;$t.NAMES=hd;var Vr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new Y,Ni=new Y,gc=new Y,Ui=new Y,zs=new Y,ks=new Y,tu=new Y,xc=new Y,_c=new Y,vc=new Y,yc=new rn,Mc=new rn,bc=new rn,Bi=class s{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Ni.subVectors(n,e),gc.subVectors(t,e);let a=di.dot(di),o=di.dot(Ni),l=di.dot(gc),c=Ni.dot(Ni),h=Ni.dot(gc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return yc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Ni.subVectors(t,e),di.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),di.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;zs.subVectors(i,n),ks.subVectors(r,n),xc.subVectors(t,n);let l=zs.dot(xc),c=ks.dot(xc);if(l<=0&&c<=0)return e.copy(n);_c.subVectors(t,i);let h=zs.dot(_c),f=ks.dot(_c);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(zs,a);vc.subVectors(t,r);let u=zs.dot(vc),d=ks.dot(vc);if(d>=0&&u<=d)return e.copy(r);let m=u*c-l*d;if(m<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ks,o);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return tu.subVectors(r,i),o=(f-h)/(f-h+(u-d)),e.copy(i).addScaledVector(tu,o);let x=1/(g+m+p);return a=m*x,o=p*x,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Ga.subVectors(this.max,Er),Hs.subVectors(t.a,Er),Gs.subVectors(t.b,Er),Vs.subVectors(t.c,Er),Qi.subVectors(Gs,Hs),ji.subVectors(Vs,Gs),ps.subVectors(Hs,Vs);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-ps.z,ps.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!Sc(e,Hs,Gs,Vs,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Hs,Gs,Vs,Ga))?!1:(Va.crossVectors(Qi,ji),e=[Va.x,Va.y,Va.z],Sc(e,Hs,Gs,Vs,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],fi=new Y,Ha=new Ei,Hs=new Y,Gs=new Y,Vs=new Y,Qi=new Y,ji=new Y,ps=new Y,Er=new Y,Ga=new Y,Va=new Y,ms=new Y;function Sc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ms.fromArray(s,r);let o=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _n=new Y,Wa=new Kt,qf=0,$e=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var ys=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new Ei,Ar=new Y,wc=new Y,Ai=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(wc)),this.expandByPoint(Ar.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$f=0,ri=new Ve,Tc=new Ze,Ws=new Y,jn=new Ei,Rr=new Ei,Tn=new Y,We=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(jn.min,Rr.min),jn.expandByPoint(Tn),Tn.addVectors(jn.max,Rr.max),jn.expandByPoint(Tn)):(jn.expandByPoint(Rr.min),jn.expandByPoint(Rr.max))}jn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),Tn.add(Ws)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new Y,l[H]=new Y;let h=new Y,f=new Y,p=new Y,u=new Kt,d=new Kt,m=new Kt,g=new Y,x=new Y;function w(H,P,G){c[H]=c[P]=c[G]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,G),u.fromBufferAttribute(r,H),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,G),f.sub(h),p.sub(h),d.sub(u),m.sub(u);let V=1/(d.x*m.y-m.x*d.y);isFinite(V)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(V),x.copy(p).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(V),o[H].add(g),o[P].add(g),o[G].add(g),l[H].add(x),l[P].add(x),l[G].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let H=0,P=I.length;H<P;++H){let G=I[H],V=G.start,K=G.count;for(let O=V,Q=V+K;O<Q;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new Y,D=new Y,C=new Y,v=new Y;function R(H){C.fromBufferAttribute(i,H),v.copy(C);let P=o[H];A.copy(P),A.sub(C.multiplyScalar(C.dot(P))).normalize(),D.crossVectors(v,P);let V=D.dot(l[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,V)}for(let H=0,P=n.count;H<P;++H)c[H]&&R(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?u=l[m]*o.data.stride+o.offset:u=l[m]*h;for(let x=0;x<h;x++)p[d++]=c[u++]}return new $e(p,h,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Is()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var zn=new Y,rr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.data.array)}},Ec=new Y,Zf=new Y,Jf=new xe,pi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ec.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),i=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,oi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=ls,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ar=class extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Cr=new Y,qs=new Y,Ys=new Y,$s=new Kt,Pr=new Kt,ud=new Ve,Xa=new Y,Ir=new Y,qa=new Y,nu=new Kt,Ac=new Kt,iu=new Kt,Xr=class extends Ze{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new rr(n,3,0,!1)),Xs.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new Kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ya(Xa.set(-.5,-.5,0),Ys,a,qs,i,r),Ya(Ir.set(.5,-.5,0),Ys,a,qs,i,r),Ya(qa.set(.5,.5,0),Ys,a,qs,i,r),nu.set(0,0),Ac.set(1,0),iu.set(1,1);let o=t.ray.intersectTriangle(Xa,Ir,qa,!1,Cr);if(o===null&&(Ya(Ir.set(-.5,.5,0),Ys,a,qs,i,r),Ac.set(0,1),o=t.ray.intersectTriangle(Xa,qa,Ir,!1,Cr),o===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Bi.getInterpolation(Cr,Xa,Ir,qa,nu,Ac,iu,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ya(s,t,e,n,i,r){$s.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*$s.x-i*$s.y,Pr.y=i*$s.x+r*$s.y):Pr.copy($s),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(ud)}var Oi=new Y,Rc=new Y,$a=new Y,Za=new Y,or=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*l-o,p=a*o-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Rc).addScaledVector($a,p),u}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,d=e.x-a.x,m=e.y-a.y,g=e.z-a.z,x=n.x-a.x,w=n.y-a.y,I=n.z-a.z,A=Math.abs(l),D=Math.abs(c),C=Math.abs(h),v,R,H,P,G,V,K,O,Q,it,et,bt;if(A>=D&&A>=C?(H=l,V=f,Q=d,bt=x,l>=0?(v=c,R=h,P=p,G=u,K=m,O=g,it=w,et=I):(v=h,R=c,P=u,G=p,K=g,O=m,it=I,et=w)):D>=C?(H=c,V=p,Q=m,bt=w,c>=0?(v=h,R=l,P=u,G=f,K=g,O=d,it=I,et=x):(v=l,R=h,P=f,G=u,K=d,O=g,it=x,et=I)):(H=h,V=u,Q=g,bt=I,h>=0?(v=l,R=c,P=f,G=p,K=d,O=m,it=x,et=w):(v=c,R=l,P=p,G=f,K=m,O=d,it=w,et=x)),H===0)return null;let at=v/H,xt=R/H,Et=1/H,Nt=P-at*V,dt=G-xt*V,nt=K-at*Q,vt=O-xt*Q,Ct=it-at*bt,St=et-xt*bt,Tt=Ct*vt-St*nt,Gt=Nt*St-dt*Ct,me=nt*dt-vt*Nt;if(i){if(Tt<0||Gt<0||me<0)return null}else if((Tt<0||Gt<0||me<0)&&(Tt>0||Gt>0||me>0))return null;let Lt=Tt+Gt+me;if(Lt===0)return null;let Wt=Et*(Tt*V+Gt*Q+me*bt);return(Lt>0?Wt<0:Wt>0)?null:this.at(Wt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Ve,gs=new or,Ja=new Ai,ru=new Y,Ka=new Y,Qa=new Y,ja=new Y,Cc=new Y,to=new Y,au=new Y,eo=new Y,oe=class extends Ze{constructor(t=new We,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Cc.fromBufferAttribute(f,t),a?to.addScaledVector(Cc,h):to.addScaledVector(Cc.sub(e),h))}e.add(to)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Ja.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ja,ru)===null||gs.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),gs.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let g=p[d],x=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=o.getX(A),v=o.getX(A+1),R=o.getX(A+2);i=no(this,x,t,n,c,h,f,C,v,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let g=d,x=m;g<x;g+=3){let w=o.getX(g),I=o.getX(g+1),A=o.getX(g+2);i=no(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let g=p[d],x=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=A,v=A+1,R=A+2;i=no(this,x,t,n,c,h,f,C,v,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=d,x=m;g<x;g+=3){let w=g,I=g+1,A=g+2;i=no(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Qf(s,t,e,n,i,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===os,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ka),s.getVertexPosition(l,Qa),s.getVertexPosition(c,ja);let h=Qf(s,t,e,n,Ka,Qa,ja,au);if(h){let f=new Y;Bi.getBarycoord(au,Ka,Qa,ja,f),i&&(h.uv=Bi.getInterpolatedAttribute(i,o,l,c,f,new Kt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,f,new Kt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Y,materialIndex:0};Bi.getNormal(Ka,Qa,ja,p.normal),h.face=p,h.barycoord=f}return h}var qr=class extends Gn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=En,h=En,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends $e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Ve,ou=new Ve,io=[],lu=new Ei,jf=new Ve,Lr=new oe,Dr=new Ai,mi=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),lu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Dr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),ou.multiplyMatrices(n,Zs),Lr.matrixWorld=ou,Lr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(i*this.count),i,this.count,el,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Ai,tp=new Kt(.5,.5),so=new Y,ns=class{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,a=new pi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],g=r[10],x=r[11],w=r[12],I=r[13],A=r[14],D=r[15];if(i[0].setComponents(c-a,u-h,x-d,D-w).normalize(),i[1].setComponents(c+a,u+h,x+d,D+w).normalize(),i[2].setComponents(c+o,u+f,x+m,D+I).normalize(),i[3].setComponents(c-o,u-f,x-m,D-I).normalize(),n)i[4].setComponents(l,p,g,A).normalize(),i[5].setComponents(c-l,u-p,x-g,D-A).normalize();else if(i[4].setComponents(c-l,u-p,x-g,D-A).normalize(),e===ai)i[5].setComponents(c+l,u+p,x+g,D+A).normalize();else if(e===er)i[5].setComponents(l,p,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=tp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Ve,Ao=class s{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ns),n[i].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ro=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new Y,Po=new Y,hu=new Ve,Nr=new or,ro=new Ai,Pc=new Y,uu=new Y,Io=class extends Ze{constructor(t=new We,e=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Co.fromBufferAttribute(e,i-1),Po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new Te(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;hu.copy(i).invert(),Nr.copy(t.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,g=d-1;m<g;m+=c){let x=h.getX(m),w=h.getX(m+1),I=ao(this,t,Nr,l,x,w,m);I&&e.push(I)}if(this.isLineLoop){let m=h.getX(d-1),g=h.getX(u),x=ao(this,t,Nr,l,m,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=u,g=d-1;m<g;m+=c){let x=ao(this,t,Nr,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=ao(this,t,Nr,l,d-1,u,d-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Co.fromBufferAttribute(o,i),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Pc,uu)>n)return;Pc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var du=new Y,fu=new Y,Yr=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)du.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+du.distanceTo(fu);t.setAttribute("lineDistance",new Te(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lo=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Ve,zc=new or,oo=new Ai,lo=new Y,$r=class extends Ze{constructor(t=new We,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;pu.copy(i).invert(),zc.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let d=p,m=u;d<m;d++){let g=c.getX(d);lo.fromBufferAttribute(f,g),mu(lo,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,m=u;d<m;d++)lo.fromBufferAttribute(f,d),mu(lo,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,t,e,n,i,r,a){let o=zc.distanceSqToPoint(s);if(o<e){let l=new Y;zc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends Gn{constructor(t=[],e=Cs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends Gn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Gn{constructor(t,e,n=gi,i,r,a,o=En,l=En,c,h=ki,f=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Hi{constructor(t,e=gi,n=Cs,i,r,a=En,o=En,l,c=ki){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends We{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2));function d(m,g,x,w,I,A,D,C,v,R,H){let P=A/v,G=D/R,V=A/2,K=D/2,O=C/2,Q=v+1,it=R+1,et=0,bt=0,at=new Y;for(let xt=0;xt<it;xt++){let Et=xt*G-K;for(let Nt=0;Nt<Q;Nt++){let dt=Nt*P-V;at[m]=dt*w,at[g]=Et*I,at[x]=O,c.push(at.x,at.y,at.z),at[m]=0,at[g]=0,at[x]=C>0?1:-1,h.push(at.x,at.y,at.z),f.push(Nt/v),f.push(1-xt/R),et+=1}}for(let xt=0;xt<R;xt++)for(let Et=0;Et<v;Et++){let Nt=p+Et+Q*xt,dt=p+Et+Q*(xt+1),nt=p+(Et+1)+Q*(xt+1),vt=p+(Et+1)+Q*xt;l.push(Nt,dt,vt),l.push(dt,nt,vt),bt+=6}o.addGroup(u,bt,H),u+=bt,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ss=class s extends We{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class s extends We{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],g=n/2,x=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(p,3)),this.setAttribute("uv",new Te(u,2));function w(){let A=new Y,D=new Y,C=0,v=(e-t)/n;for(let R=0;R<=r;R++){let H=[],P=R/r,G=P*(e-t)+t;for(let V=0;V<=i;V++){let K=V/i,O=K*l+o,Q=Math.sin(O),it=Math.cos(O);D.x=G*Q,D.y=-P*n+g,D.z=G*it,f.push(D.x,D.y,D.z),A.set(Q,v,it).normalize(),p.push(A.x,A.y,A.z),u.push(K,1-P),H.push(d++)}m.push(H)}for(let R=0;R<i;R++)for(let H=0;H<r;H++){let P=m[H][R],G=m[H+1][R],V=m[H+1][R+1],K=m[H][R+1];(t>0||H!==0)&&(h.push(P,G,K),C+=3),(e>0||H!==r-1)&&(h.push(G,V,K),C+=3)}c.addGroup(x,C,0),x+=C}function I(A){let D=d,C=new Kt,v=new Y,R=0,H=A===!0?t:e,P=A===!0?1:-1;for(let V=1;V<=i;V++)f.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),d++;let G=d;for(let V=0;V<=i;V++){let O=V/i*l+o,Q=Math.cos(O),it=Math.sin(O);v.x=H*it,v.y=g*P,v.z=H*Q,f.push(v.x,v.y,v.z),p.push(0,P,0),C.x=Q*.5+.5,C.y=it*.5*P+.5,u.push(C.x,C.y),d++}for(let V=0;V<i;V++){let K=D+V,O=G+V;A===!0?h.push(O,O+1,K):h.push(O+1,O,K),R+=3}c.addGroup(x,R,A===!0?1:2),x+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Do=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,i=[],r=[],a=[],o=new Y,l=new Ve;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ne(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Ne(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function oh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var gu=new Y,xu=new Y,Ic=new oh,Lc=new oh,Dc=new oh,Qr=class extends Do{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Y){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xu.subVectors(i[0],i[1]).add(i[0]),c=xu);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),g<1e-4&&(g=m),Ic.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,m,g),Lc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,m,g),Dc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,m,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Lc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Dc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var jr=class s extends We{constructor(t=[new Kt(0,-.5),new Kt(.5,0),new Kt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ne(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new Y,p=new Kt,u=new Y,d=new Y,m=new Y,g=0,x=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(d)}for(let w=0;w<=e;w++){let I=n+w*h*i,A=Math.sin(I),D=Math.cos(I);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*A,f.y=t[C].y,f.z=t[C].x*D,a.push(f.x,f.y,f.z),p.x=w/e,p.y=C/(t.length-1),o.push(p.x,p.y);let v=l[3*C+0]*A,R=l[3*C+1],H=l[3*C+0]*D;c.push(v,R,H)}}for(let w=0;w<e;w++)for(let I=0;I<t.length-1;I++){let A=I+w*t.length,D=A,C=A+t.length,v=A+t.length+1,R=A+1;r.push(D,C,R),r.push(v,R,C)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Vn=class s extends We{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],d=[],m=[],g=[];for(let x=0;x<h;x++){let w=x*p-a;for(let I=0;I<c;I++){let A=I*f-r;d.push(A,-w,0),m.push(0,0,1),g.push(I/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<o;w++){let I=w+c*x,A=w+c*(x+1),D=w+1+c*(x+1),C=w+1+c*x;u.push(I,A,C),u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(m,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ta=class s extends We{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new Y,d=new Kt;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let x=r+g/n*a;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let m=0;m<i;m++){let g=m*(n+1);for(let x=0;x<n;x++){let w=x+g,I=w,A=w+n+1,D=w+n+2,C=w+1;o.push(I,A,C),o.push(A,D,C)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cr=class s extends We{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,p=new Y,u=[],d=[],m=[],g=[];for(let x=0;x<=n;x++){let w=[],I=x/n,A=a+I*o,D=t*Math.cos(A),C=Math.sqrt(t*t-D*D),v=0;x===0&&a===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let H=R/e,P=i+H*r;f.x=-C*Math.cos(P),f.y=D,f.z=C*Math.sin(P),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(H+v,1-I),w.push(c++)}h.push(w)}for(let x=0;x<n;x++)for(let w=0;w<e;w++){let I=h[x][w+1],A=h[x][w],D=h[x+1][w],C=h[x+1][w+1];(x!==0||a>0)&&u.push(I,A,C),(x!==n-1||l<Math.PI)&&u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(m,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class s extends We{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new Y,u=new Y,d=new Y;for(let m=0;m<=n;m++){let g=a+m/n*o;for(let x=0;x<=i;x++){let w=x/i*r;u.x=(t+e*Math.cos(g))*Math.cos(w),u.y=(t+e*Math.cos(g))*Math.sin(w),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(x/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,w=(i+1)*(m-1)+g-1,I=(i+1)*(m-1)+g,A=(i+1)*m+g;l.push(x,w,A),l.push(w,I,A)}this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ls(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(_u(i))i.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_u(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Un(s){let t={};for(let e=0;e<s.length;e++){let n=Ls(s[e]);for(let i in n)t[i]=n[i]}return t}function _u(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ep(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var qi={clone:Ls,merge:Un},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(i.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hr=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},is=class extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case Bc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case Bc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),m=d*d,g=m*d,x=-p*g+2*p*m-p*d,w=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*d+1,I=(-1-u)*g+(1.5+u)*m+.5*d,A=u*g-u*m;for(let D=0;D!==o;++D)r[D]=x*a[h+D]+w*a[c+D]+I*a[l+D]+A*a[f+D];return r}},Oo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Bo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(i-e),m=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*d;return r}let p=o*2,u=t-1;for(let d=0;d!==o;++d){let m=a[c+d],g=a[l+d],x=u*p+d*2,w=f[x],I=f[x+1],A=t*p+d*2,D=h[A],C=h[A+1],v=rp(n,e,w,D,i);r[d]=dd(v,m,I,C,g)}return r}};function dd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function sp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function rp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=dd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=sp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),co(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;co(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;co(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){pe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Nf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let d=0;d!==n;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function vu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function yu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=So;var rs=class extends ei{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ur;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="color";var Ho=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="number";var Go=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends ei{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ur;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};Vo.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new Ve,Mu=new Y,bu=new Y,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new Y,uo=new wi,Mi=new Y,ra=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ho,uo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new Y,Su=new Kt,wu=new Kt,Dn=class extends ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kc=class extends sa{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=kr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},aa=class extends ur{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ts=class extends ra{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends sa{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,Qs=1,dr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(Ks,Qs,t,e);i.layers=this.layers,this.add(i);let r=new Dn(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},qo=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ap.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ap(){this._document.hidden===!1&&this.reset()}var ch="\\[\\]\\.:\\/",op=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",lp="[^"+ch.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",hh),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),fp=new RegExp("^"+cp+hp+up+dp+"$"),pp=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let i=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Gc;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var gh=class gh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};gh.prototype.isMatrix2=!0;var Vc=gh;function uh(s,t,e,n){let i=mp(n);switch(e){case th:return s*t;case el:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case eh:return s*t*3/i.components*i.byteLength;case xi:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(s,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ul:case ya:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ma:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(s){switch(s){case Zn:case Jc:return{byteLength:1,components:1};case mr:case Kc:case Mn:return{byteLength:2,components:1};case jo:case tl:return{byteLength:2,components:4};case gi:case Qo:case li:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ud(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],m=f[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let m=f[u];s.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var bp=`#ifdef USE_ALPHAHASH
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
}`,Ce={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:$p,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:$m,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:$0,points_vert:Z0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tg},Yt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Pi={basic:{uniforms:Un([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Un([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Un([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Un([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Un([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Un([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Un([Yt.points,Yt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Un([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Un([Yt.common,Yt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Un([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Un([Yt.sprite,Yt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Un([Yt.common,Yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Un([Yt.lights,Yt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Pi.physical={uniforms:Un([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Fl={r:0,b:0,g:0},eg=new Ve,Fd=new xe;Fd.set(-1,0,0,0,1,0,0,0,1);function ng(s,t,e,n,i,r){let a=new $t(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let A=w.backgroundBlurriness>0;I=t.get(I,A)}return I}function d(w){let I=!1,A=u(w);A===null?g(a,o):A&&A.isColor&&(g(A,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,I){let A=u(I);A&&A.isCubeTexture?(c===void 0&&(c=new oe(new Gi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ls(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(I.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=Ue.getTransfer(A.colorSpace)!==He,(h!==A||f!==A.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new oe(new Vn(2,2),new an({name:"BackgroundMaterial",uniforms:Ls(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(A.colorSpace)!==He,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,I){w.getRGB(Fl,lh(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,I,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,I=1){a.set(w),o=I,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(a,o)},render:d,addToRenderList:m,dispose:x}}function ig(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(G,V,K,O,Q){let it=!1,et=f(G,O,K,V);r!==et&&(r=et,c(r.object)),it=u(G,O,K,Q),it&&d(G,O,K,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,A(G,V,K,O),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return s.createVertexArray()}function c(G){return s.bindVertexArray(G)}function h(G){return s.deleteVertexArray(G)}function f(G,V,K,O){let Q=O.wireframe===!0,it=n[V.id];it===void 0&&(it={},n[V.id]=it);let et=G.isInstancedMesh===!0?G.id:0,bt=it[et];bt===void 0&&(bt={},it[et]=bt);let at=bt[K.id];at===void 0&&(at={},bt[K.id]=at);let xt=at[Q];return xt===void 0&&(xt=p(l()),at[Q]=xt),xt}function p(G){let V=[],K=[],O=[];for(let Q=0;Q<e;Q++)V[Q]=0,K[Q]=0,O[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:O,object:G,attributes:{},index:null}}function u(G,V,K,O){let Q=r.attributes,it=V.attributes,et=0,bt=K.getAttributes();for(let at in bt)if(bt[at].location>=0){let Et=Q[at],Nt=it[at];if(Nt===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(Nt=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(Nt=G.instanceColor)),Et===void 0||Et.attribute!==Nt||Nt&&Et.data!==Nt.data)return!0;et++}return r.attributesNum!==et||r.index!==O}function d(G,V,K,O){let Q={},it=V.attributes,et=0,bt=K.getAttributes();for(let at in bt)if(bt[at].location>=0){let Et=it[at];Et===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(Et=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(Et=G.instanceColor));let Nt={};Nt.attribute=Et,Et&&Et.data&&(Nt.data=Et.data),Q[at]=Nt,et++}r.attributes=Q,r.attributesNum=et,r.index=O}function m(){let G=r.newAttributes;for(let V=0,K=G.length;V<K;V++)G[V]=0}function g(G){x(G,0)}function x(G,V){let K=r.newAttributes,O=r.enabledAttributes,Q=r.attributeDivisors;K[G]=1,O[G]===0&&(s.enableVertexAttribArray(G),O[G]=1),Q[G]!==V&&(s.vertexAttribDivisor(G,V),Q[G]=V)}function w(){let G=r.newAttributes,V=r.enabledAttributes;for(let K=0,O=V.length;K<O;K++)V[K]!==G[K]&&(s.disableVertexAttribArray(K),V[K]=0)}function I(G,V,K,O,Q,it,et){et===!0?s.vertexAttribIPointer(G,V,K,Q,it):s.vertexAttribPointer(G,V,K,O,Q,it)}function A(G,V,K,O){m();let Q=O.attributes,it=K.getAttributes(),et=V.defaultAttributeValues;for(let bt in it){let at=it[bt];if(at.location>=0){let xt=Q[bt];if(xt===void 0&&(bt==="instanceMatrix"&&G.instanceMatrix&&(xt=G.instanceMatrix),bt==="instanceColor"&&G.instanceColor&&(xt=G.instanceColor)),xt!==void 0){let Et=xt.normalized,Nt=xt.itemSize,dt=t.get(xt);if(dt===void 0)continue;let nt=dt.buffer,vt=dt.type,Ct=dt.bytesPerElement,St=vt===s.INT||vt===s.UNSIGNED_INT||xt.gpuType===Qo;if(xt.isInterleavedBufferAttribute){let Tt=xt.data,Gt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,me=xt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Lt=0;Lt<at.locationSize;Lt++)x(at.location+Lt,Tt.meshPerAttribute);G.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Lt=0;Lt<at.locationSize;Lt++)g(at.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Lt=0;Lt<at.locationSize;Lt++)I(at.location+Lt,Nt/at.locationSize,vt,Et,Gt*Ct,(me+Nt/at.locationSize*Lt)*Ct,St)}else{if(xt.isInstancedBufferAttribute){for(let Tt=0;Tt<at.locationSize;Tt++)x(at.location+Tt,xt.meshPerAttribute);G.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Tt=0;Tt<at.locationSize;Tt++)g(at.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Tt=0;Tt<at.locationSize;Tt++)I(at.location+Tt,Nt/at.locationSize,vt,Et,Nt*Ct,Nt/at.locationSize*Tt*Ct,St)}}else if(et!==void 0){let Et=et[bt];if(Et!==void 0)switch(Et.length){case 2:s.vertexAttrib2fv(at.location,Et);break;case 3:s.vertexAttrib3fv(at.location,Et);break;case 4:s.vertexAttrib4fv(at.location,Et);break;default:s.vertexAttrib1fv(at.location,Et)}}}}w()}function D(){H();for(let G in n){let V=n[G];for(let K in V){let O=V[K];for(let Q in O){let it=O[Q];for(let et in it)h(it[et].object),delete it[et];delete O[Q]}}delete n[G]}}function C(G){if(n[G.id]===void 0)return;let V=n[G.id];for(let K in V){let O=V[K];for(let Q in O){let it=O[Q];for(let et in it)h(it[et].object),delete it[et];delete O[Q]}}delete n[G.id]}function v(G){for(let V in n){let K=n[V];for(let O in K){let Q=K[O];if(Q[G.id]===void 0)continue;let it=Q[G.id];for(let et in it)h(it[et].object),delete it[et];delete Q[G.id]}}}function R(G){for(let V in n){let K=n[V],O=G.isInstancedMesh===!0?G.id:0,Q=K[O];if(Q!==void 0){for(let it in Q){let et=Q[it];for(let bt in et)h(et[bt].object),delete et[bt];delete Q[it]}delete K[O],Object.keys(K).length===0&&delete n[V]}}}function H(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:H,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:w}}function sg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==xi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let R=v===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==li&&!R&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:A,maxSamples:D,samples:C}}function ag(s){let t=this,e=null,n=0,i=!1,r=!1,a=new pi,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,x=s.get(f);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,I=w*4,A=x.clippingState||null;l.value=A,A=h(d,p,I,u);for(let D=0;D!==I;++D)A[D]=e[D];x.clippingState=A,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,d!==!0||g===null){let x=u+m*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<x)&&(g=new Float32Array(x));for(let I=0,A=u;I!==m;++I,A+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Ta=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new oe(i,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Hn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},pd=256,og=3,lg=20,Od=256,Bd=16,cg=3,hg=new Y,ug=new $t,xr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new oe(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=hg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(ug));let g=new dr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,od(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===pr?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=md(t,!1,!1),n=Math.log2(t)-og;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-cg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Od*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function md(s,t,e){return new Ta(s,{minFilter:Wi,generateMipmaps:t,type:Mn,colorSpace:Fr,depthBuffer:e})}function Ea(s,t,e){return new an({name:s,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:yn,blending:Vi,depthTest:!1,depthWrite:!1})}function dg(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function mg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Zo||u===Jo)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let m=new Ta(d.height);return m.fromEquirectangularTexture(s,p),t.set(p,m),p.addEventListener("dispose",c),o(m.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===Zo||u===Jo,m=u===Cs||u===pr;if(d||m){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new xr(s)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let w=p.image;return d&&w&&w.height>0||m&&w&&l(w)?(n===null&&(n=new xr(s)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===Zo?p.mapping=Cs:u===Jo&&(p.mapping=pr),p}function l(p){let u=0,d=6;for(let m=0;m<d;m++)p[m]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function gg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&_s("WebGLRenderer: "+n+" extension not supported."),i}}}function xg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,m){return i[m.id]!==void 0||(m.addEventListener("dispose",o),i[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(d){let m=d.attributes;for(let g in m)t.update(m[g],s.ARRAY_BUFFER)}function f(d){let m=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let w=m!==null?m.array.length:g.array.length/3-1,I=g.count>=65535?Ms:ys,A=new I(Math.ceil(w/3)*6,1),D=A.array;if(m!==null){let v=m.array;x=m.version;for(let R=0,H=0;R<w;R+=3){let P=v[R+0],G=v[R+1],V=v[R+2];D[H++]=P,D[H++]=G,D[H++]=G,D[H++]=V,D[H++]=V,D[H++]=P}}else{x=g.version;for(let v=0,R=0;v<w;v+=3){let H=v+0,P=v+1,G=v+2;D[R++]=H,D[R++]=P,D[R++]=P,D[R++]=G,D[R++]=G,D[R++]=H}}A.version=x;let C=r.get(d);C&&t.remove(C),r.set(d,A)}function p(d){let m=r.get(d);if(m){let g=d.index;g!==null&&m.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in i){let m=i[d].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function _g(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let m=0;for(let g=0;g<u;g++)m+=p[g];e.update(m,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yg(s,t,e){let n=new WeakMap,i=new rn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let H=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",H)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;u===!0&&(I=1),d===!0&&(I=2),m===!0&&(I=3);let A=o.attributes.position.count*I,D=1;A>t.maxTextureSize&&(D=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*D*4*f),v=new Hr(C,A,D,f);v.type=li,v.needsUpdate=!0;let R=I*4;for(let P=0;P<f;P++){let G=g[P],V=x[P],K=w[P],O=A*D*4*P;for(let Q=0;Q<G.count;Q++){let it=Q*R;u===!0&&(i.fromBufferAttribute(G,Q),C[O+it+0]=i.x,C[O+it+1]=i.y,C[O+it+2]=i.z,C[O+it+3]=0),d===!0&&(i.fromBufferAttribute(V,Q),C[O+it+4]=i.x,C[O+it+5]=i.y,C[O+it+6]=i.z,C[O+it+7]=0),m===!0&&(i.fromBufferAttribute(K,Q),C[O+it+8]=i.x,C[O+it+9]=i.y,C[O+it+10]=i.z,C[O+it+11]=K.itemSize===4?i.w:1)}}p={count:f,texture:v,size:new Kt(A,D)},n.set(o,p),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Mg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bg={[ca]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[da]:"CUSTOM_TONE_MAPPING"};function Sg(s,t,e,n,i,r){let a=new gn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let f=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new oe(h,f),u=new Ts(-1,1,1,-1,0,1),d=null,m=null,g=!1,x,w=null,I=[],A=!1;this.setSize=function(D,C){a.setSize(D,C),o!==null&&o.setSize(D,C),l!==null&&l.setSize(D,C);for(let v=0;v<I.length;v++){let R=I[v];R.setSize&&R.setSize(D,C)}},this.setEffects=function(D){I=D,A=I.length>0&&I[0].isRenderPass===!0;let C=a.width,v=a.height;I.length>0&&o===null&&(o=new gn(C,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(C,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&I.some(H=>H.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Hi(C,v),r===!0&&(c.format=Xi,c.type=Ps)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let H=0;H<I.length;H++){let P=I[H];P.setSize&&P.setSize(C,v),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(D,C){if(g||D.toneMapping===Ri&&I.length===0)return!1;if(w=C,C!==null){let v=C.width,R=C.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return A===!1&&D.setRenderTarget(a),x=D.toneMapping,D.toneMapping=Ri,!0},this.hasRenderPass=function(){return A},this.end=function(D,C){D.toneMapping=x,g=!0;let v=a,R=o;for(let H=0;H<I.length;H++){let P=I[H];P.enabled!==!1&&(P.render(D,R,v,C),P.needsSwap!==!1&&(v=R,R=R===o?l:o))}if(d!==D.outputColorSpace||m!==D.toneMapping){d=D.outputColorSpace,m=D.toneMapping,f.defines={},Ue.getTransfer(d)===He&&(f.defines.SRGB_TRANSFER="");let H=bg[m];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,D.setRenderTarget(w),D.render(p,u),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var zd=new Gn,kd=new Hi(1,1),Hd=new Jr(1),Gd=new Hr,Vd=new Eo,Wd=new Zr,_d=[],vd=[],yd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function _r(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=_d[i];if(r===void 0&&(r=new Float32Array(i),_d[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function bn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zl(s,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2fv(this.addr,t),Sn(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;s.uniform3fv(this.addr,t),Sn(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4fv(this.addr,t),Sn(e,t)}}function Rg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;bd.set(n),s.uniformMatrix2fv(this.addr,!1,bd),Sn(e,n)}}function Cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;Md.set(n),s.uniformMatrix3fv(this.addr,!1,Md),Sn(e,n)}}function Pg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;yd.set(n),s.uniformMatrix4fv(this.addr,!1,yd),Sn(e,n)}}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2iv(this.addr,t),Sn(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3iv(this.addr,t),Sn(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4iv(this.addr,t),Sn(e,t)}}function Ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2uiv(this.addr,t),Sn(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3uiv(this.addr,t),Sn(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4uiv(this.addr,t),Sn(e,t)}}function kl(s){return s.version===0&&(s.compareFunction=sh,s.needsUpdate=!0),s}function zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kl(kd):r=zd,e.setTexture2D(t||r,i)}function kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vd,i)}function Hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kl(Hd):r=Wd,e.setTextureCube(t||r,i)}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gd,i)}function Vg(s){switch(s){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(s,t){s.uniform1fv(this.addr,t)}function Xg(s,t){let e=_r(t,this.size,2);s.uniform2fv(this.addr,e)}function qg(s,t){let e=_r(t,this.size,3);s.uniform3fv(this.addr,e)}function Yg(s,t){let e=_r(t,this.size,4);s.uniform4fv(this.addr,e)}function $g(s,t){let e=_r(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zg(s,t){let e=_r(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jg(s,t){let e=_r(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kg(s,t){s.uniform1iv(this.addr,t)}function Qg(s,t){s.uniform2iv(this.addr,t)}function jg(s,t){s.uniform3iv(this.addr,t)}function tx(s,t){s.uniform4iv(this.addr,t)}function ex(s,t){s.uniform1uiv(this.addr,t)}function nx(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function sx(s,t){s.uniform4uiv(this.addr,t)}function rx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kl(kd):a=zd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ax(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vd,r[a])}function ox(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kl(Hd):a=Wd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function lx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function cx(s){switch(s){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Sd(s,t){s.seq.push(t),s.map[t.id]=t}function hx(s,t,e){let n=s.name,i=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sd(e,c===void 0?new vh(o,s,t):new yh(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Mh(o),Sd(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function wd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ux=37297,dx=0;function fx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Td=new xe;function px(s){Ue._getMatrix(Td,Ue.workingColorSpace,s);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ed(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fx(s.getShaderSource(t),o)}else return r}function mx(s,t){let e=px(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[ca]:"Linear",[ha]:"Reinhard",[ua]:"Cineon",[Rs]:"ACESFilmic",[fa]:"AgX",[pa]:"Neutral",[da]:"Custom"};function xx(s,t){let e=gx[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new Y;function _x(){Ue.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function yx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wa(s){return s!==""}function Ad(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(s){return s.replace(bx,Sx)}function Sx(s,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(s){return s.replace(wx,Tx)}function Tx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[Es]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return Ex[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[pr]:"ENVMAP_MODE_REFRACTION"};function Cx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[$o]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Ix(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Px[s.combine]||"ENVMAP_BLENDING_NONE"}function Lx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ax(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(e),f=Ix(e),p=vx(e),u=yx(r),d=i.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),g.length>0&&(g+=`
`)):(m=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),g=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Ri?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=bh(a),a=Ad(a,e),a=Rd(a,e),o=bh(o),o=Ad(o,e),o=Rd(o,e),a=Cd(a),o=Cd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+m+a,I=x+g+o,A=wd(i,i.VERTEX_SHADER,w),D=wd(i,i.FRAGMENT_SHADER,I);i.attachShader(d,A),i.attachShader(d,D),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function C(P){if(s.debug.checkShaderErrors){let G=i.getProgramInfoLog(d)||"",V=i.getShaderInfoLog(A)||"",K=i.getShaderInfoLog(D)||"",O=G.trim(),Q=V.trim(),it=K.trim(),et=!0,bt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,A,D);else{let at=Ed(i,A,"vertex"),xt=Ed(i,D,"fragment");pe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+at+`
`+xt)}else O!==""?ce("WebGLProgram: Program Info Log:",O):(Q===""||it==="")&&(bt=!1);bt&&(P.diagnostics={runnable:et,programLog:O,vertexShader:{log:Q,prefix:m},fragmentShader:{log:it,prefix:g}})}i.deleteShader(A),i.deleteShader(D),v=new gr(i,d),R=Mx(i,d)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(d,ux)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=A,this.fragmentShader=D,this}var Dx=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Nx(s){return s===cs||s===ya||s===Ma}function Ux(s,t,e,n,i,r){let a=new Gr,o=new Sh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,R,H,P,G,V){let K=P.fog,O=G.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,et=t.get(v.envMap||Q,it),bt=p[v.type],at=n.precision;v.precision!==null&&(at=n.getMaxPrecision(v.precision),at!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",at,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Et=xt!==void 0?xt.length:0,Nt=0;O.morphAttributes.position!==void 0&&(Nt=1),O.morphAttributes.normal!==void 0&&(Nt=2),O.morphAttributes.color!==void 0&&(Nt=3);let dt,nt,vt,Ct;if(bt){let Ft=Pi[bt];dt=Ft.vertexShader,nt=Ft.fragmentShader}else{dt=v.vertexShader,nt=v.fragmentShader;let Ft=o.getVertexShaderStage(v),Fe=o.getFragmentShaderStage(v);o.update(v,Ft,Fe),vt=Ft.id,Ct=Fe.id}let St=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Gt=G.isInstancedMesh===!0,me=G.isBatchedMesh===!0,Lt=!!v.map,Wt=!!v.matcap,ne=!!et,jt=ne&&et.isPMREMTexture===!0,Re=!!v.aoMap,_e=!!v.lightMap,ye=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,Ie=!!v.displacementMap,Ee=!!v.emissiveMap,kt=!!v.metalnessMap,Ae=!!v.roughnessMap,ge=v.anisotropy>0,Z=v.clearcoat>0,vn=v.diffuseRoughness>0,ke=v.dispersion>0,Be=v.retroreflectivity>0,lt=v.iridescence>0,de=v.sheen>0,Jt=v.transmission>0,te=ge&&!!v.anisotropyMap,L=Z&&!!v.clearcoatMap,T=Z&&!!v.clearcoatNormalMap,j=Z&&!!v.clearcoatRoughnessMap,It=vn&&!!v.diffuseRoughnessMap,gt=lt&&!!v.iridescenceMap,zt=lt&&!!v.iridescenceThicknessMap,Rt=de&&!!v.sheenColorMap,X=de&&!!v.sheenRoughnessMap,ut=!!v.specularMap,Pt=!!v.specularColorMap,B=!!v.specularIntensityMap,mt=Jt&&!!v.transmissionMap,pt=Jt&&!!v.thicknessMap,Ht=!!v.gradientMap,Ut=!!v.alphaMap,Vt=v.alphaTest>0,q=!!v.alphaHash,le=!!v.extensions,At=Ri;v.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(At=s.toneMapping);let ee=jt?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,ie={shaderID:bt,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:nt,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:at,batching:me,batchingColor:me&&G._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&G.instanceColor!==null,instancingMorph:Gt&&G.morphTexture!==null,outputColorSpace:St===null?s.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:Wt,envMap:ne,envMapMode:ne&&et.mapping,envMapPMREM:jt,envMapMaxLod:jt?ee.length-1:null,envMapSize:jt?ee[0].width:null,aoMap:Re,lightMap:_e,bumpMap:ye,normalMap:Me,displacementMap:Ie,emissiveMap:Ee,normalMapObjectSpace:Me&&v.normalMapType===Ju,normalMapTangentSpace:Me&&v.normalMapType===ba,packedNormalMap:Me&&v.normalMapType===ba&&Nx(v.normalMap.format),metalnessMap:kt,roughnessMap:Ae,anisotropy:ge,anisotropyMap:te,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:vn,diffuseRoughnessMap:It,dispersion:ke,retroreflection:Be,iridescence:lt,iridescenceMap:gt,iridescenceThicknessMap:zt,sheen:de,sheenColorMap:Rt,sheenRoughnessMap:X,specularMap:ut,specularColorMap:Pt,specularIntensityMap:B,transmission:Jt,transmissionMap:mt,thicknessMap:pt,gradientMap:Ht,opaque:v.transparent===!1&&v.blending===ls&&v.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Vt,alphaHash:q,combine:v.combine,mapUv:Lt&&u(v.map.channel),aoMapUv:Re&&u(v.aoMap.channel),lightMapUv:_e&&u(v.lightMap.channel),bumpMapUv:ye&&u(v.bumpMap.channel),normalMapUv:Me&&u(v.normalMap.channel),displacementMapUv:Ie&&u(v.displacementMap.channel),emissiveMapUv:Ee&&u(v.emissiveMap.channel),metalnessMapUv:kt&&u(v.metalnessMap.channel),roughnessMapUv:Ae&&u(v.roughnessMap.channel),anisotropyMapUv:te&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&u(v.sheenRoughnessMap.channel),specularMapUv:ut&&u(v.specularMap.channel),specularColorMapUv:Pt&&u(v.specularColorMap.channel),specularIntensityMapUv:B&&u(v.specularIntensityMap.channel),transmissionMapUv:mt&&u(v.transmissionMap.channel),thicknessMapUv:pt&&u(v.thicknessMap.channel),alphaMapUv:Ut&&u(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||ge),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(Lt||Ut),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Nt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:V.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&Ue.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function m(v){let R=[];if(v.shaderID?R.push(v.shaderID):(R.push(v.customVertexShaderID),R.push(v.customFragmentShaderID)),v.defines!==void 0)for(let H in v.defines)R.push(H),R.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(g(R,v),x(R,v),R.push(s.outputColorSpace)),R.push(v.customProgramCacheKey),R.join()}function g(v,R){v.push(R.precision),v.push(R.outputColorSpace),v.push(R.envMapMode),v.push(R.envMapPMREM),v.push(R.envMapMaxLod),v.push(R.envMapSize),v.push(R.mapUv),v.push(R.alphaMapUv),v.push(R.lightMapUv),v.push(R.aoMapUv),v.push(R.bumpMapUv),v.push(R.normalMapUv),v.push(R.displacementMapUv),v.push(R.emissiveMapUv),v.push(R.metalnessMapUv),v.push(R.roughnessMapUv),v.push(R.anisotropyMapUv),v.push(R.clearcoatMapUv),v.push(R.clearcoatNormalMapUv),v.push(R.clearcoatRoughnessMapUv),v.push(R.diffuseRoughnessMapUv),v.push(R.iridescenceMapUv),v.push(R.iridescenceThicknessMapUv),v.push(R.sheenColorMapUv),v.push(R.sheenRoughnessMapUv),v.push(R.specularMapUv),v.push(R.specularColorMapUv),v.push(R.specularIntensityMapUv),v.push(R.transmissionMapUv),v.push(R.thicknessMapUv),v.push(R.combine),v.push(R.fogExp2),v.push(R.sizeAttenuation),v.push(R.morphTargetsCount),v.push(R.numSunLights),v.push(R.numDirLights),v.push(R.numPointLights),v.push(R.numSpotLights),v.push(R.numSpotLightMaps),v.push(R.numHemiLights),v.push(R.numRectAreaLights),v.push(R.numSunLightShadows),v.push(R.numDirLightShadows),v.push(R.numPointLightShadows),v.push(R.numSpotLightShadows),v.push(R.numSpotLightShadowsWithMaps),v.push(R.numLightProbes),v.push(R.numLightProbeGrids),v.push(R.shadowMapType),v.push(R.toneMapping),v.push(R.numClippingPlanes),v.push(R.numClipIntersection),v.push(R.depthPacking)}function x(v,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let R=p[v.type],H;if(R){let P=Pi[R];H=qi.clone(P.uniforms)}else H=v.uniforms;return H}function I(v,R){let H=h.get(R);return H!==void 0?++H.usedTimes:(H=new Lx(s,R,v,i),c.push(H),h.set(R,H)),H}function A(v){if(--v.usedTimes===0){let R=c.indexOf(v);c[R]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function D(v){o.remove(v)}function C(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:w,acquireProgram:I,releaseProgram:A,releaseShaderCache:D,programs:c,dispose:C}}function Fx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ox(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Id(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ld(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,m,g,x){let w=s[t];return w===void 0?(w={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:m,renderOrder:p.renderOrder,z:g,group:x},s[t]=w):(w.id=p.id,w.object=p,w.geometry=u,w.material=d,w.materialVariant=a(p),w.groupOrder=m,w.renderOrder=p.renderOrder,w.z=g,w.group=x),t++,w}function l(p,u,d,m,g,x,w){w.reversedDepth===!0&&(g=-g);let I=o(p,u,d,m,g,x);d.transmission>0?n.push(I):d.transparent===!0?i.push(I):e.push(I)}function c(p,u,d,m,g,x){let w=o(p,u,d,m,g,x);d.transmission>0?n.unshift(w):d.transparent===!0?i.unshift(w):e.unshift(w)}function h(p,u){e.length>1&&e.sort(p||Ox),n.length>1&&n.sort(u||Id),i.length>1&&i.sort(u||Id)}function f(){for(let p=t,u=s.length;p<u;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Bx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ld,s.set(n,[a])):i>=r.length?(a=new Ld,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new $t};break;case"SpotLight":e={position:new Y,direction:new Y,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function kx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Hx=0;function Gx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vx(s){let t=new zx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let i=new Y,r=new Ve,a=new Ve;function o(c){let h=0,f=0,p=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,d=0,m=0,g=0,x=0,w=0,I=0,A=0,D=0,C=0,v=0,R=0,H=0,P=0;c.sort(Gx);for(let V=0,K=c.length;V<K;V++){let O=c[V],Q=O.color,it=O.intensity,et=O.distance,bt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===cs?bt=O.shadow.map.texture:bt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Q.r*it,f+=Q.g*it,p+=Q.b*it;else if(O.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(O.sh.coefficients[at],it);P++}else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,Et=e.get(O);Et.shadowIntensity=xt.intensity,Et.shadowBias=xt.bias,Et.shadowNormalBias=xt.normalBias,Et.shadowRadius=xt.radius,Et.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[d]=Et,n.sunShadowMap[d]=bt;let Nt=xt.getViewportCount();for(let dt=0;dt<Nt;dt++)n.sunShadowMatrix[m+dt]=xt.getMatrix(dt),n.sunShadowCascade[m+dt]=xt._cascadeData[dt];m+=Nt,d++}n.sun[u]=at,u++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,Et=e.get(O);Et.shadowIntensity=xt.intensity,Et.shadowBias=xt.bias,Et.shadowNormalBias=xt.normalBias,Et.shadowRadius=xt.radius,Et.shadowMapSize=xt.mapSize,n.directionalShadow[g]=Et,n.directionalShadowMap[g]=bt,n.directionalShadowMatrix[g]=O.shadow.matrix,D++}n.directional[g]=at,g++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(Q).multiplyScalar(it),at.distance=et,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,n.spot[w]=at;let xt=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,xt.updateMatrices(O),O.castShadow&&H++),n.spotLightMatrix[w]=xt.matrix,O.castShadow){let Et=e.get(O);Et.shadowIntensity=xt.intensity,Et.shadowBias=xt.bias,Et.shadowNormalBias=xt.normalBias,Et.shadowRadius=xt.radius,Et.shadowMapSize=xt.mapSize,n.spotShadow[w]=Et,n.spotShadowMap[w]=bt,v++}w++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(Q).multiplyScalar(it),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),n.rectArea[I]=at,I++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let xt=O.shadow,Et=e.get(O);Et.shadowIntensity=xt.intensity,Et.shadowBias=xt.bias,Et.shadowNormalBias=xt.normalBias,Et.shadowRadius=xt.radius,Et.shadowMapSize=xt.mapSize,Et.shadowCameraNear=xt.camera.near,Et.shadowCameraFar=xt.camera.far,n.pointShadow[x]=Et,n.pointShadowMap[x]=bt,n.pointShadowMatrix[x]=O.shadow.matrix,C++}n.point[x]=at,x++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(it),at.groundColor.copy(O.groundColor).multiplyScalar(it),n.hemi[A]=at,A++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let G=n.hash;(G.sunLength!==u||G.directionalLength!==g||G.pointLength!==x||G.spotLength!==w||G.rectAreaLength!==I||G.hemiLength!==A||G.numSunShadows!==d||G.numDirectionalShadows!==D||G.numPointShadows!==C||G.numSpotShadows!==v||G.numSpotMaps!==R||G.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=w,n.rectArea.length=I,n.point.length=x,n.hemi.length=A,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+R-H,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=P,G.sunLength=u,G.directionalLength=g,G.pointLength=x,G.spotLength=w,G.rectAreaLength=I,G.hemiLength=A,G.numSunShadows=d,G.numDirectionalShadows=D,G.numPointShadows=C,G.numSpotShadows=v,G.numSpotMaps=R,G.numLightProbes=P,n.version=Hx++)}function l(c,h){let f=0,p=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let A=c[w];if(A.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(x),p++}else if(A.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(x),d++}else if(A.isRectAreaLight){let D=n.rectArea[m];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),m++}else if(A.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),u++}else if(A.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Dd(s){let t=new Vx(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Dd(s),t.set(i,[o])):r>=a.length?(o=new Dd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xx=`void main() {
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
}`,Yx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],$x=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Nd=new Ve,Sa=new Y,_h=new Y;function Zx(s,t,e){let n=new ns,i=new Kt,r=new Kt,a=new rn,o=new No,l=new Uo,c={},h=e.maxTextureSize,f={[os]:yn,[yn]:os,[An]:An},p=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new We;d.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new oe(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let x=this.type;this.render=function(C,v,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Au&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let H=s.getRenderTarget(),P=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Vi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=x!==this.type;K&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(Q=>Q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,Q=C.length;O<Q;O++){let it=C[O],et=it.shadow;if(et===void 0){ce("WebGLShadowMap:",it,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;i.copy(et.mapSize);let bt=et.getFrameExtents();i.multiply(bt),r.copy(et.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/bt.x),i.x=r.x*bt.x,et.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/bt.y),i.y=r.y*bt.y,et.mapSize.y=r.y));let at=s.state.buffers.depth.getReversed();if(et.camera._reversedDepth=at,et.map===null||K===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===fr){if(it.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new gn(i.x,i.y,{format:cs,type:Mn,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),et.map.texture.name=it.name+".shadowMap",et.map.depthTexture=new Hi(i.x,i.y,li),et.map.depthTexture.name=it.name+".shadowMapDepth",et.map.depthTexture.format=ki,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=En,et.map.depthTexture.magFilter=En}else it.isPointLight?(et.map=new Ta(i.x),et.map.depthTexture=new Jr(i.x,gi)):(et.map=new gn(i.x,i.y),et.map.depthTexture=new Hi(i.x,i.y,gi)),et.map.depthTexture.name=it.name+".shadowMap",et.map.depthTexture.format=ki,this.type===Es?(et.map.depthTexture.compareFunction=at?ih:nh,et.map.depthTexture.minFilter=Hn,et.map.depthTexture.magFilter=Hn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=En,et.map.depthTexture.magFilter=En);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==i.x||et.map.height!==i.y)&&et.map.setSize(i.x,i.y);let xt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();it.isPointLight!==!0&&et.updateMatrices(it,R);let Et=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:R.layers;for(let Nt=0;Nt<xt;Nt++){let dt=et.getCamera(Nt);if(it.isPointLight){let nt=et.camera,vt=et.matrix,Ct=it.distance||nt.far;Ct!==nt.far&&(nt.far=Ct,nt.updateProjectionMatrix()),Sa.setFromMatrixPosition(it.matrixWorld),nt.position.copy(Sa),_h.copy(nt.position),_h.add(Yx[Nt]),nt.up.copy($x[Nt]),nt.lookAt(_h),nt.updateMatrixWorld(),vt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Nd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(Nd,nt.coordinateSystem,nt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)s.setRenderTarget(et.map,Nt),s.clear();else{Nt===0&&(s.setRenderTarget(et.map),s.clear());let nt=et.getViewport(Nt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),V.viewport(a)}n=et.getFrustum(Nt),A(v,R,dt,it,Et,this.type)}et.isPointLightShadow!==!0&&this.type===fr&&w(et,R),et.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(H,P,G)};function w(C,v){let R=t.update(m);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new gn(i.x,i.y,{format:cs,type:Mn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(v,null,R,p,m,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(v,null,R,u,m,null)}function I(C,v,R,H){let P=null,G=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)P=G;else if(P=R.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=P.uuid,K=v.uuid,O=c[V];O===void 0&&(O={},c[V]=O);let Q=O[K];Q===void 0&&(Q=P.clone(),O[K]=Q,v.addEventListener("dispose",D)),P=Q}if(P.visible=v.visible,P.wireframe=v.wireframe,H===fr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=s.properties.get(P);V.light=R}return P}function A(C,v,R,H,P,G){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===fr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=t.update(C),Q=C.material;if(Array.isArray(Q)){let it=O.groups;for(let et=0,bt=it.length;et<bt;et++){let at=it[et],xt=Q[at.materialIndex];if(xt&&xt.visible){let Et=I(C,xt,H,G);C.onBeforeShadow(s,C,v,R,O,Et,at),s.renderBufferDirect(R,null,O,Et,C,at),C.onAfterShadow(s,C,v,R,O,Et,at)}}}else if(Q.visible){let it=I(C,Q,H,G);C.onBeforeShadow(s,C,v,R,O,it,null),s.renderBufferDirect(R,null,O,it,C,null),C.onAfterShadow(s,C,v,R,O,it,null)}}let K=C.children;for(let O=0,Q=K.length;O<Q;O++)A(K[O],v,R,H,P,G)}function D(C){C.target.removeEventListener("dispose",D);for(let R in c){let H=c[R],P=C.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function Jx(s,t){function e(){let B=!1,mt=new rn,pt=null,Ht=new rn(0,0,0,0);return{setMask:function(Ut){pt!==Ut&&!B&&(s.colorMask(Ut,Ut,Ut,Ut),pt=Ut)},setLocked:function(Ut){B=Ut},setClear:function(Ut,Vt,q,le,At){At===!0&&(Ut*=le,Vt*=le,q*=le),mt.set(Ut,Vt,q,le),Ht.equals(mt)===!1&&(s.clearColor(Ut,Vt,q,le),Ht.copy(mt))},reset:function(){B=!1,pt=null,Ht.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,pt=null,Ht=null,Ut=null;return{setReversed:function(Vt){if(mt!==Vt){let q=t.get("EXT_clip_control");Vt?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),mt=Vt;let le=Ut;Ut=null,this.setClear(le)}},getReversed:function(){return mt},setTest:function(Vt){Vt?Tt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(Vt){pt!==Vt&&!B&&(s.depthMask(Vt),pt=Vt)},setFunc:function(Vt){if(mt&&(Vt=ad[Vt]),Ht!==Vt){switch(Vt){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case tr:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ht=Vt}},setLocked:function(Vt){B=Vt},setClear:function(Vt){Ut!==Vt&&(Ut=Vt,mt&&(Vt=1-Vt),s.clearDepth(Vt))},reset:function(){B=!1,pt=null,Ht=null,Ut=null,mt=!1}}}function i(){let B=!1,mt=null,pt=null,Ht=null,Ut=null,Vt=null,q=null,le=null,At=null;return{setTest:function(ee){B||(ee?Tt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(ee){mt!==ee&&!B&&(s.stencilMask(ee),mt=ee)},setFunc:function(ee,ie,Ft){(pt!==ee||Ht!==ie||Ut!==Ft)&&(s.stencilFunc(ee,ie,Ft),pt=ee,Ht=ie,Ut=Ft)},setOp:function(ee,ie,Ft){(Vt!==ee||q!==ie||le!==Ft)&&(s.stencilOp(ee,ie,Ft),Vt=ee,q=ie,le=Ft)},setLocked:function(ee){B=ee},setClear:function(ee){At!==ee&&(s.clearStencil(ee),At=ee)},reset:function(){B=!1,mt=null,pt=null,Ht=null,Ut=null,Vt=null,q=null,le=null,At=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],m=null,g=!1,x=null,w=null,I=null,A=null,D=null,C=null,v=null,R=new $t(0,0,0),H=0,P=!1,G=null,V=null,K=null,O=null,Q=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,bt=0,at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(bt=parseFloat(/^WebGL (\d)/.exec(at)[1]),et=bt>=1):at.indexOf("OpenGL ES")!==-1&&(bt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),et=bt>=2);let xt=null,Et={},Nt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),nt=new rn().fromArray(Nt),vt=new rn().fromArray(dt);function Ct(B,mt,pt,Ht){let Ut=new Uint8Array(4),Vt=s.createTexture();s.bindTexture(B,Vt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let q=0;q<pt;q++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,Ht,0,s.RGBA,s.UNSIGNED_BYTE,Ut):s.texImage2D(mt+q,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ut);return Vt}let St={};St[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(s.DEPTH_TEST),a.setFunc(tr),ye(!1),Me(Wc),Tt(s.CULL_FACE),Re(Vi);function Tt(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Gt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function me(B,mt){return p[B]!==mt?(s.bindFramebuffer(B,mt),p[B]=mt,B===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=mt),B===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Lt(B,mt){let pt=d,Ht=!1;if(B){pt=u.get(mt),pt===void 0&&(pt=[],u.set(mt,pt));let Ut=B.textures;if(pt.length!==Ut.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Vt=0,q=Ut.length;Vt<q;Vt++)pt[Vt]=s.COLOR_ATTACHMENT0+Vt;pt.length=Ut.length,Ht=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,Ht=!0);Ht&&s.drawBuffers(pt)}function Wt(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let ne={[As]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};ne[Iu]=s.MIN,ne[Lu]=s.MAX;let jt={[Du]:s.ZERO,[Nu]:s.ONE,[Uu]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[$c]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Bu]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function Re(B,mt,pt,Ht,Ut,Vt,q,le,At,ee){if(B===Vi){g===!0&&(Gt(s.BLEND),g=!1);return}if(g===!1&&(Tt(s.BLEND),g=!0),B!==Ru){if(B!==x||ee!==P){if((w!==As||D!==As)&&(s.blendEquation(s.FUNC_ADD),w=As,D=As),ee)switch(B){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:pe("WebGLState: Invalid blending: ",B);break}else switch(B){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",B);break}I=null,A=null,C=null,v=null,R.set(0,0,0),H=0,x=B,P=ee}return}Ut=Ut||mt,Vt=Vt||pt,q=q||Ht,(mt!==w||Ut!==D)&&(s.blendEquationSeparate(ne[mt],ne[Ut]),w=mt,D=Ut),(pt!==I||Ht!==A||Vt!==C||q!==v)&&(s.blendFuncSeparate(jt[pt],jt[Ht],jt[Vt],jt[q]),I=pt,A=Ht,C=Vt,v=q),(le.equals(R)===!1||At!==H)&&(s.blendColor(le.r,le.g,le.b,At),R.copy(le),H=At),x=B,P=!1}function _e(B,mt){B.side===An?Gt(s.CULL_FACE):Tt(s.CULL_FACE);let pt=B.side===yn;mt&&(pt=!pt),ye(pt),B.blending===ls&&B.transparent===!1?Re(Vi):Re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ht=B.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ee(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(B){G!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),G=B)}function Me(B){B!==Tu?(Tt(s.CULL_FACE),B!==V&&(B===Wc?s.cullFace(s.BACK):B===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),V=B}function Ie(B){B!==K&&(et&&s.lineWidth(B),K=B)}function Ee(B,mt,pt){B?(Tt(s.POLYGON_OFFSET_FILL),(O!==mt||Q!==pt)&&(O=mt,Q=pt,a.getReversed()&&(mt=-mt,pt=-pt),s.polygonOffset(mt,pt))):Gt(s.POLYGON_OFFSET_FILL)}function kt(B){B?Tt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function Ae(B){B===void 0&&(B=s.TEXTURE0+it-1),xt!==B&&(s.activeTexture(B),xt=B)}function ge(B,mt,pt){pt===void 0&&(xt===null?pt=s.TEXTURE0+it-1:pt=xt);let Ht=Et[pt];Ht===void 0&&(Ht={type:void 0,texture:void 0},Et[pt]=Ht),(Ht.type!==B||Ht.texture!==mt)&&(xt!==pt&&(s.activeTexture(pt),xt=pt),s.bindTexture(B,mt||St[B]),Ht.type=B,Ht.texture=mt)}function Z(){let B=Et[xt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function vn(){try{s.compressedTexImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function ke(){try{s.compressedTexImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function Be(){try{s.texSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function lt(){try{s.texSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Jt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function te(){try{s.texStorage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function L(){try{s.texStorage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function j(){try{s.texImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function It(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function gt(B,mt){f[B]!==mt&&(s.pixelStorei(B,mt),f[B]=mt)}function zt(B){nt.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function Rt(B){vt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function X(B,mt){let pt=c.get(mt);pt===void 0&&(pt=new WeakMap,c.set(mt,pt));let Ht=pt.get(B);Ht===void 0&&(Ht=s.getUniformBlockIndex(mt,B.name),s.uniformBlockBinding(mt,Ht,Ht),pt.set(B,Ht))}function ut(B,mt,pt){let Ut=c.get(mt).get(B);l[Ut]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ut,pt),l[Ut]=pt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},xt=null,Et={},p={},l={},u=new WeakMap,d=[],m=null,g=!1,x=null,w=null,I=null,A=null,D=null,C=null,v=null,R=new $t(0,0,0),H=0,P=!1,G=null,V=null,K=null,O=null,Q=null,nt.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Gt,bindFramebuffer:me,drawBuffers:Lt,useProgram:Wt,setBlending:Re,setMaterial:_e,setFlipSided:ye,setCullFace:Me,setLineWidth:Ie,setPolygonOffset:Ee,setScissorTest:kt,activeTexture:Ae,bindTexture:ge,unbindTexture:Z,compressedTexImage2D:vn,compressedTexImage3D:ke,texImage2D:T,texImage3D:j,pixelStorei:gt,getParameter:It,updateUBOMapping:X,uniformBlockBinding:ut,texStorage2D:te,texStorage3D:L,texSubImage2D:Be,texSubImage3D:lt,compressedTexSubImage2D:de,compressedTexSubImage3D:Jt,scissor:zt,viewport:Rt,reset:Pt}}function Kx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,m=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return g?new OffscreenCanvas(L,T):Br("canvas")}function w(L,T,j){let It=1,gt=te(L);if((gt.width>j||gt.height>j)&&(It=j/Math.max(gt.width,gt.height)),It<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let zt=Math.floor(It*gt.width),Rt=Math.floor(It*gt.height);p===void 0&&(p=x(zt,Rt));let X=T?x(zt,Rt):p;return X.width=zt,X.height=Rt,X.getContext("2d").drawImage(L,0,0,zt,Rt),ce("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+zt+"x"+Rt+")."),X}else return"data"in L&&ce("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function I(L){return L.generateMipmaps}function A(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,j,It,gt,zt=!1){if(L!==null){if(s[L]!==void 0)return s[L];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;It&&(Rt=t.get("EXT_texture_norm16"),Rt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===s.RED&&(j===s.FLOAT&&(X=s.R32F),j===s.HALF_FLOAT&&(X=s.R16F),j===s.UNSIGNED_BYTE&&(X=s.R8),j===s.UNSIGNED_SHORT&&Rt&&(X=Rt.R16_EXT),j===s.SHORT&&Rt&&(X=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(X=s.R8UI),j===s.UNSIGNED_SHORT&&(X=s.R16UI),j===s.UNSIGNED_INT&&(X=s.R32UI),j===s.BYTE&&(X=s.R8I),j===s.SHORT&&(X=s.R16I),j===s.INT&&(X=s.R32I)),T===s.RG&&(j===s.FLOAT&&(X=s.RG32F),j===s.HALF_FLOAT&&(X=s.RG16F),j===s.UNSIGNED_BYTE&&(X=s.RG8),j===s.UNSIGNED_SHORT&&Rt&&(X=Rt.RG16_EXT),j===s.SHORT&&Rt&&(X=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(X=s.RG8UI),j===s.UNSIGNED_SHORT&&(X=s.RG16UI),j===s.UNSIGNED_INT&&(X=s.RG32UI),j===s.BYTE&&(X=s.RG8I),j===s.SHORT&&(X=s.RG16I),j===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(X=s.RGB8UI),j===s.UNSIGNED_SHORT&&(X=s.RGB16UI),j===s.UNSIGNED_INT&&(X=s.RGB32UI),j===s.BYTE&&(X=s.RGB8I),j===s.SHORT&&(X=s.RGB16I),j===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),j===s.UNSIGNED_INT&&(X=s.RGBA32UI),j===s.BYTE&&(X=s.RGBA8I),j===s.SHORT&&(X=s.RGBA16I),j===s.INT&&(X=s.RGBA32I)),T===s.RGB&&(j===s.UNSIGNED_SHORT&&Rt&&(X=Rt.RGB16_EXT),j===s.SHORT&&Rt&&(X=Rt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),T===s.RGBA){let ut=zt?Or:Ue.getTransfer(gt);j===s.FLOAT&&(X=s.RGBA32F),j===s.HALF_FLOAT&&(X=s.RGBA16F),j===s.UNSIGNED_BYTE&&(X=ut===He?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Rt&&(X=Rt.RGBA16_EXT),j===s.SHORT&&Rt&&(X=Rt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(L,T){let j;return L?T===null||T===gi||T===Ps?j=s.DEPTH24_STENCIL8:T===li?j=s.DEPTH32F_STENCIL8:T===mr&&(j=s.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===Ps?j=s.DEPTH_COMPONENT24:T===li?j=s.DEPTH_COMPONENT32F:T===mr&&(j=s.DEPTH_COMPONENT16),j}function R(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function H(L){let T=new WeakRef(L);n.get(L).__ref=T,d.add(T),m.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(d.delete(T),m.unregister(T))}function G(L){K(L.target)}function V(L){O(L.target)}function K(L){L.removeEventListener("dispose",G),P(L),it(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",V),P(L),bt(L)}function Q(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):K(T))}d.clear(),f.clear()}function it(L){let T=n.get(L);if(T.__webglInit===void 0)return;let j=L.source,It=u.get(j);if(It){let gt=It[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&et(L),Object.keys(It).length===0&&u.delete(j)}n.remove(L)}function et(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let j=L.source,It=u.get(j);delete It[T.__cacheKey],a.memory.textures--}function bt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&K(j),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let zt=0;zt<T.__webglFramebuffer[gt].length;zt++)s.deleteFramebuffer(T.__webglFramebuffer[gt][zt]);else s.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[gt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let It=L.textures;for(let gt=0,zt=It.length;gt<zt;gt++){let Rt=n.get(It[gt]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(It[gt])}n.remove(L)}let at=0;function xt(){at=0}function Et(){return at}function Nt(L){at=L}function dt(){let L=at;return L>=i.maxTextures&&ce("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),at+=1,L}function nt(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function vt(L,T){let j=n.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let It=L.image;if(It===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(j,L,T);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+T)}function Ct(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){_e(j,L,T);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+T)}function St(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){_e(j,L,T);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+T)}function Tt(L,T){let j=n.get(L);if(L.version>0&&j.__version!==L.version){ye(j,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+T)}let Gt={[es]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[bo]:s.MIRRORED_REPEAT},me={[En]:s.NEAREST,[$u]:s.NEAREST_MIPMAP_NEAREST,[ma]:s.NEAREST_MIPMAP_LINEAR,[Hn]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},Lt={[Qu]:s.NEVER,[sh]:s.ALWAYS,[ju]:s.LESS,[nh]:s.LEQUAL,[td]:s.EQUAL,[ih]:s.GEQUAL,[ed]:s.GREATER,[nd]:s.NOTEQUAL};function Wt(L,T){if(T.type===li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===Ko||T.magFilter===ma||T.magFilter===Wi||T.minFilter===Hn||T.minFilter===Ko||T.minFilter===ma||T.minFilter===Wi)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Gt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Gt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Gt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,me[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,me[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==ma&&T.minFilter!==Wi||T.type===li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",G),H(T));let It=T.source,gt=u.get(It);gt===void 0&&(gt={},u.set(It,gt));let zt=nt(T);if(zt!==L.__cacheKey){gt[zt]===void 0&&(gt[zt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),gt[zt].usedTimes++;let Rt=gt[L.__cacheKey];Rt!==void 0&&(gt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&et(T)),L.__cacheKey=zt,L.__webglTexture=gt[zt].texture}return j}function jt(L,T,j){return Math.floor(Math.floor(L/j)/T)}function Re(L,T,j,It){let zt=L.updateRanges;if(zt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,j,It,T.data);else{zt.sort((B,mt)=>B.start-mt.start);let Rt=0;for(let B=1;B<zt.length;B++){let mt=zt[Rt],pt=zt[B],Ht=mt.start+mt.count,Ut=jt(pt.start,T.width,4),Vt=jt(mt.start,T.width,4);pt.start<=Ht+1&&Ut===Vt&&jt(pt.start+pt.count-1,T.width,4)===Ut?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++Rt,zt[Rt]=pt)}zt.length=Rt+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,mt=zt.length;B<mt;B++){let pt=zt[B],Ht=Math.floor(pt.start/4),Ut=Math.ceil(pt.count/4),Vt=Ht%T.width,q=Math.floor(Ht/T.width),le=Ut,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,Vt,q,le,At,j,It,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function _e(L,T,j){let It=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(It=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(It=s.TEXTURE_3D);let gt=ne(L,T),zt=T.source;e.bindTexture(It,L.__webglTexture,s.TEXTURE0+j);let Rt=n.get(zt);if(zt.version!==Rt.__version||gt===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let At=Ue.getPrimaries(Ue.workingColorSpace),ee=T.colorSpace===_i?null:Ue.getPrimaries(T.colorSpace),ie=T.colorSpace===_i||At===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=w(T.image,!1,i.maxTextureSize);ut=Jt(T,ut);let Pt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),mt=C(T.internalFormat,Pt,B,T.normalized,T.colorSpace,T.isVideoTexture);Wt(It,T);let pt,Ht=T.mipmaps,Ut=T.isVideoTexture!==!0,Vt=Rt.__version===void 0||gt===!0,q=zt.dataReady,le=R(T,ut);if(T.isDepthTexture)mt=v(T.format===Xi,T.type),Vt&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,mt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,null));else if(T.isDataTexture)if(Ht.length>0){Ut&&Vt&&e.texStorage2D(s.TEXTURE_2D,le,mt,Ht[0].width,Ht[0].height);for(let At=0,ee=Ht.length;At<ee;At++)pt=Ht[At],Ut?q&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,B,pt.data):e.texImage2D(s.TEXTURE_2D,At,mt,pt.width,pt.height,0,Pt,B,pt.data);T.generateMipmaps=!1}else Ut?(Vt&&e.texStorage2D(s.TEXTURE_2D,le,mt,ut.width,ut.height),q&&Re(T,ut,Pt,B)):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ut&&Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,mt,Ht[0].width,Ht[0].height,ut.depth);for(let At=0,ee=Ht.length;At<ee;At++)if(pt=Ht[At],T.format!==xi)if(Pt!==null)if(Ut){if(q)if(T.layerUpdates.size>0){let ie=uh(pt.width,pt.height,T.format,T.type);for(let Ft of T.layerUpdates){let Fe=pt.data.subarray(Ft*ie/pt.data.BYTES_PER_ELEMENT,(Ft+1)*ie/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Ft,pt.width,pt.height,1,Pt,Fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,ut.depth,Pt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,mt,pt.width,pt.height,ut.depth,0,pt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,ut.depth,Pt,B,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,mt,pt.width,pt.height,ut.depth,0,Pt,B,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ut&&Vt&&e.texStorage2D(s.TEXTURE_2D,le,mt,Ht[0].width,Ht[0].height);for(let At=0,ee=Ht.length;At<ee;At++)pt=Ht[At],T.format!==xi?Pt!==null?Ut?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,At,mt,pt.width,pt.height,0,pt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?q&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,B,pt.data):e.texImage2D(s.TEXTURE_2D,At,mt,pt.width,pt.height,0,Pt,B,pt.data)}else if(T.isDataArrayTexture)if(Ut){if(Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,mt,ut.width,ut.height,ut.depth),q)if(T.layerUpdates.size>0){let At=uh(ut.width,ut.height,T.format,T.type);for(let ee of T.layerUpdates){let ie=ut.data.subarray(ee*At/ut.data.BYTES_PER_ELEMENT,(ee+1)*At/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,ut.width,ut.height,1,Pt,B,ie)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isData3DTexture)Ut?(Vt&&e.texStorage3D(s.TEXTURE_3D,le,mt,ut.width,ut.height,ut.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)):e.texImage3D(s.TEXTURE_3D,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isFramebufferTexture){if(Vt)if(Ut)e.texStorage2D(s.TEXTURE_2D,le,mt,ut.width,ut.height);else{let At=ut.width,ee=ut.height;for(let ie=0;ie<le;ie++)e.texImage2D(s.TEXTURE_2D,ie,mt,At,ee,0,Pt,B,null),At>>=1,ee>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let At=s.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),ut.parentNode!==At){At.appendChild(ut),f.add(T),At.onpaint=ee=>{let ie=ee.changedElements;for(let Ft of f)ie.includes(Ft.image)&&(Ft.needsUpdate=!0)},At.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ut);else{let ie=s.RGBA,Ft=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ie,Ft,Fe,ut)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Ut&&Vt){let At=te(Ht[0]);e.texStorage2D(s.TEXTURE_2D,le,mt,At.width,At.height)}for(let At=0,ee=Ht.length;At<ee;At++)pt=Ht[At],Ut?q&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,Pt,B,pt):e.texImage2D(s.TEXTURE_2D,At,mt,Pt,B,pt);T.generateMipmaps=!1}else if(Ut){if(Vt){let At=te(ut);e.texStorage2D(s.TEXTURE_2D,le,mt,At.width,At.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,B,ut)}else e.texImage2D(s.TEXTURE_2D,0,mt,Pt,B,ut);I(T)&&T.mipmapsAutoUpdate===!0&&A(It),Rt.__version=zt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ye(L,T,j){if(T.image.length!==6)return;let It=ne(L,T),gt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let zt=n.get(gt);if(gt.version!==zt.__version||It===!0){e.activeTexture(s.TEXTURE0+j);let Rt=Ue.getPrimaries(Ue.workingColorSpace),X=T.colorSpace===_i?null:Ue.getPrimaries(T.colorSpace),ut=T.colorSpace===_i||Rt===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Ft=0;Ft<6;Ft++)!Pt&&!B?mt[Ft]=w(T.image[Ft],!0,i.maxCubemapSize):mt[Ft]=B?T.image[Ft].image:T.image[Ft],mt[Ft]=Jt(T,mt[Ft]);let pt=mt[0],Ht=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),Vt=C(T.internalFormat,Ht,Ut,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,le=zt.__version===void 0||It===!0,At=gt.dataReady,ee=R(T,pt);Wt(s.TEXTURE_CUBE_MAP,T);let ie;if(T.isDepthTexture){if(Vt=v(T.format===Xi,T.type),le)if(q)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Vt,pt.width,pt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Vt,pt.width,pt.height,0,Ht,Ut,null)}else if(Pt){q&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Vt,pt.width,pt.height);for(let Ft=0;Ft<6;Ft++){ie=mt[Ft].mipmaps;for(let Fe=0;Fe<ie.length;Fe++){let dn=ie[Fe];T.format!==xi?Ht!==null?q?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,0,0,dn.width,dn.height,Ht,dn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,Vt,dn.width,dn.height,0,dn.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,0,0,dn.width,dn.height,Ht,Ut,dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,Vt,dn.width,dn.height,0,Ht,Ut,dn.data)}}}else{if(ie=T.mipmaps,q&&le){ie.length>0&&ee++;let Ft=te(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Vt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(B){q?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,mt[Ft].width,mt[Ft].height,Ht,Ut,mt[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Vt,mt[Ft].width,mt[Ft].height,0,Ht,Ut,mt[Ft].data);for(let Fe=0;Fe<ie.length;Fe++){let Rn=ie[Fe].image[Ft].image;q?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,0,0,Rn.width,Rn.height,Ht,Ut,Rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,Vt,Rn.width,Rn.height,0,Ht,Ut,Rn.data)}}else{q?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Ht,Ut,mt[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Vt,Ht,Ut,mt[Ft]);for(let Fe=0;Fe<ie.length;Fe++){let dn=ie[Fe];q?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,0,0,Ht,Ut,dn.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,Vt,Ht,Ut,dn.image[Ft])}}}I(T)&&T.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),zt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Me(L,T,j,It,gt,zt){let Rt=r.convert(j.format,j.colorSpace),X=r.convert(j.type),ut=C(j.internalFormat,Rt,X,j.normalized,j.colorSpace),Pt=n.get(T),B=n.get(j);if(B.__renderTarget=T,!Pt.__hasExternalTextures){let mt=Math.max(1,T.width>>zt),pt=Math.max(1,T.height>>zt);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?e.texImage3D(gt,zt,ut,mt,pt,T.depth,0,Rt,X,null):e.texImage2D(gt,zt,ut,mt,pt,0,Rt,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,It,gt,B.__webglTexture,0,Be(T)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,It,gt,B.__webglTexture,zt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(L,T,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let It=T.depthTexture,gt=It&&It.isDepthTexture?It.type:null,zt=v(T.stencilBuffer,gt),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be(T),zt,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be(T),zt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,zt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,L)}else{let It=T.textures;for(let gt=0;gt<It.length;gt++){let zt=It[gt],Rt=r.convert(zt.format,zt.colorSpace),X=r.convert(zt.type),ut=C(zt.internalFormat,Rt,X,zt.normalized,zt.colorSpace);lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be(T),ut,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(L,T,j){let It=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let zt=It?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||zt.width!==T.width||zt.height!==T.height)&&(zt.width=T.width,zt.height=T.height,T.depthTexture.needsUpdate=!0),It?Tt(T.depthTexture,0):vt(T.depthTexture,0);let Rt=gt.__webglTexture,X=Be(T),ut=It?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Pt=T.depthTexture.format===Xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else if(T.depthTexture.format===Xi)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(L){let T=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let It=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),It){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,It.removeEventListener("dispose",gt)};It.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=It}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let It=0;It<6;It++)Ee(T.__webglFramebuffer[It],L,It);else L.texture.mipmaps.length>0?Ee(T.__webglFramebuffer[0],L,0):Ee(T.__webglFramebuffer,L,0);else if(j){T.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[It]),T.__webglDepthbuffer[It]===void 0)T.__webglDepthbuffer[It]=s.createRenderbuffer(),Ie(T.__webglDepthbuffer[It],L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer[It];s.bindRenderbuffer(s.RENDERBUFFER,zt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,zt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ie(T.__webglDepthbuffer,L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,zt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,zt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(L,T,j){let It=n.get(L);T!==void 0&&Me(It.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&kt(L)}function ge(L){let T=L.texture,j=n.get(L),It=n.get(T);L.addEventListener("dispose",V),H(L);let gt=L.textures,zt=L.isWebGLCubeRenderTarget===!0,Rt=gt.length>1;if(Rt||(It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture()),It.__version=T.version,a.memory.textures++),zt){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let ut=0;ut<T.mipmaps.length;ut++)j.__webglFramebuffer[X][ut]=s.createFramebuffer()}else j.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)j.__webglFramebuffer[X]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let X=0,ut=gt.length;X<ut;X++){let Pt=n.get(gt[X]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&lt(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let X=0;X<gt.length;X++){let ut=gt[X];j.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[X]);let Pt=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),mt=C(ut.internalFormat,Pt,B,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),pt=Be(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,mt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,j.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(zt){e.bindTexture(s.TEXTURE_CUBE_MAP,It.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)Me(j.__webglFramebuffer[X][ut],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut);else Me(j.__webglFramebuffer[X],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);I(T)?A(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let X=0,ut=gt.length;X<ut;X++){let Pt=gt[X],B=n.get(Pt),mt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,B.__webglTexture),Wt(mt,Pt),Me(j.__webglFramebuffer,L,Pt,s.COLOR_ATTACHMENT0+X,mt,0),I(Pt)&&A(mt)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(X=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,It.__webglTexture),Wt(X,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)Me(j.__webglFramebuffer[ut],L,T,s.COLOR_ATTACHMENT0,X,ut);else Me(j.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,X,0);I(T)?A(X):T.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&kt(L)}function Z(L){let T=L.textures;for(let j=0,It=T.length;j<It;j++){let gt=T[j];if(I(gt)&&gt.mipmapsAutoUpdate===!0){let zt=D(L),Rt=n.get(gt).__webglTexture;e.bindTexture(zt,Rt),A(zt),e.unbindTexture()}}}let vn=[];function ke(L){if(L.samples>0){if(lt(L)===!1){let T=L.textures,j=L.width,It=L.height,gt=s.COLOR_BUFFER_BIT,zt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(L),X=T.length>1;if(X)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,j,It,0,0,j,It,gt,s.NEAREST),l===!0&&(vn.length=0,vn.push(s.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vn.push(zt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,B,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Be(L){return Math.min(i.maxSamples,L.samples)}function lt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Jt(L,T){let j=L.colorSpace,It=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Fr&&j!==_i&&(Ue.getTransfer(j)===He?(It!==xi||gt!==Zn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",j)),T}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=xt,this.getTextureUnits=Et,this.setTextureUnits=Nt,this.setTexture2D=vt,this.setTexture2DArray=Ct,this.setTexture3D=St,this.setTextureCube=Tt,this.rebindTextures=Ae,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt,this.dispose=Q}function Qx(s,t){function e(n,i=_i){let r,a=Ue.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return s.BYTE;if(n===Kc)return s.SHORT;if(n===mr)return s.UNSIGNED_SHORT;if(n===Qo)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===li)return s.FLOAT;if(n===Mn)return s.HALF_FLOAT;if(n===th)return s.ALPHA;if(n===eh)return s.RGB;if(n===xi)return s.RGBA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===el)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===ya||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Ma||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var jx=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:jx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Si{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding<"u",g=new Th,x={},w=e.getContextAttributes(),I=null,A=null,D=[],C=[],v=new Kt,R=null,H=null,P=new Dn;P.viewport=new rn;let G=new Dn;G.viewport=new rn;let V=[P,G],K=new qo,O=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let vt=D[nt];return vt===void 0&&(vt=new sr,D[nt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(nt){let vt=D[nt];return vt===void 0&&(vt=new sr,D[nt]=vt),vt.getGripSpace()},this.getHand=function(nt){let vt=D[nt];return vt===void 0&&(vt=new sr,D[nt]=vt),vt.getHandSpace()};function it(nt){let vt=C.indexOf(nt.inputSource);if(vt===-1)return;let Ct=D[vt];Ct!==void 0&&(Ct.update(nt.inputSource,nt.frame,c||a),Ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function et(){i.removeEventListener("select",it),i.removeEventListener("selectstart",it),i.removeEventListener("selectend",it),i.removeEventListener("squeeze",it),i.removeEventListener("squeezestart",it),i.removeEventListener("squeezeend",it),i.removeEventListener("end",et),i.removeEventListener("inputsourceschange",bt);for(let nt=0;nt<D.length;nt++){let vt=C[nt];vt!==null&&(C[nt]=null,D[nt].disconnect(vt))}O=null,Q=null,g.reset();for(let nt in x)delete x[nt];if(t.setRenderTarget(I),u=null,p=null,f=null,i=null,A=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),H!==null){let nt=H.camera;nt.fov=H.fov,nt.zoom=H.zoom,nt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",it),i.addEventListener("selectstart",it),i.addEventListener("selectend",it),i.addEventListener("squeeze",it),i.addEventListener("squeezestart",it),i.addEventListener("squeezeend",it),i.addEventListener("end",et),i.addEventListener("inputsourceschange",bt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,St=null,Tt=null;w.depth&&(Tt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=w.stencil?Xi:ki,St=w.stencil?Ps:gi);let Gt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Gt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),A=new gn(p.textureWidth,p.textureHeight,{format:xi,type:Zn,depthTexture:new Hi(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new gn(u.framebufferWidth,u.framebufferHeight,{format:xi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function bt(nt){for(let vt=0;vt<nt.removed.length;vt++){let Ct=nt.removed[vt],St=C.indexOf(Ct);St>=0&&(C[St]=null,D[St].disconnect(Ct))}for(let vt=0;vt<nt.added.length;vt++){let Ct=nt.added[vt],St=C.indexOf(Ct);if(St===-1){for(let Gt=0;Gt<D.length;Gt++)if(Gt>=C.length){C.push(Ct),St=Gt;break}else if(C[Gt]===null){C[Gt]=Ct,St=Gt;break}if(St===-1)break}let Tt=D[St];Tt&&Tt.connect(Ct)}}function at(nt,vt){vt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(vt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let vt=nt.near,Ct=nt.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),K.near=G.near=P.near=vt,K.far=G.far=P.far=Ct,(O!==K.near||Q!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),O=K.near,Q=K.far),K.layers.mask=nt.layers.mask|6,P.layers.mask=K.layers.mask&-5,G.layers.mask=K.layers.mask&-3;let St=nt.parent,Tt=K.cameras;at(K,St);for(let Gt=0;Gt<Tt.length;Gt++)at(Tt[Gt],St);K.projectionMatrix.copy(P.projectionMatrix),K.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&nt.isPerspectiveCamera&&(H={camera:nt,fov:nt.fov,zoom:nt.zoom}),xt(nt,K,St)};function xt(nt,vt,Ct){Ct===null?nt.matrix.copy(vt.matrixWorld):(nt.matrix.copy(Ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(vt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=kr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(nt){return x[nt]};let Et=null;function Nt(nt,vt){if(h=vt.getViewerPose(c||a),d=vt,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A));let St=!1;Ct.length!==K.cameras.length&&(K.cameras.length=0,St=!0);for(let Lt=0;Lt<Ct.length;Lt++){let Wt=Ct[Lt],ne=null;if(u!==null)ne=u.getViewport(Wt);else{let Re=f.getViewSubImage(p,Wt);ne=Re.viewport,Lt===0&&(t.setRenderTargetTextures(A,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(A))}let jt=V[Lt];jt===void 0&&(jt=new Dn,jt.layers.enable(Lt),jt.viewport=new rn,V[Lt]=jt),jt.matrix.fromArray(Wt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Wt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ne.x,ne.y,ne.width,ne.height),Lt===0&&(K.matrix.copy(jt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),St===!0&&K.cameras.push(jt)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let Lt=f.getDepthInformation(Ct[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,i.renderState)}if(Tt&&Tt.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<Ct.length;Lt++){let Wt=Ct[Lt].camera;if(Wt){let ne=x[Wt];ne||(ne=new Kr,x[Wt]=ne);let jt=f.getCameraImage(Wt);ne.sourceTexture=jt}}}}for(let Ct=0;Ct<D.length;Ct++){let St=C[Ct],Tt=D[Ct];St!==null&&Tt!==void 0&&Tt.update(St,vt,c||a)}Et&&Et(nt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),d=null}let dt=new Ud;dt.setAnimationLoop(Nt),this.setAnimationLoop=function(nt){Et=nt},this.dispose=function(){}}},e_=new Ve,Xd=new xe;Xd.set(-1,0,0,0,1,0,0,0,1);function n_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,lh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,w,I,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,A)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,w,I):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===yn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===yn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let w=t.get(x),I=w.envMap,A=w.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,w,I){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*w,g.scale.value=I*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,w){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let w=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i_(s,t,e,n){let i={},r={};function a(w,I){let A=I.program;n.uniformBlockBinding(w,A,i[w.id])}function o(w,I){let A=i[w.id];A===void 0&&(d(w),A=l(w),i[w.id]=A,w.addEventListener("dispose",g));let D=I.program;n.updateUBOMapping(w,D);let C=t.render.frame;r[w.id]!==C&&(c(w),r[w.id]=C)}function l(w){let I=s.createBuffer(),A=w.__size,D=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,A,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(w){let I=i[w.id],A=w.uniforms,D=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let C=0,v=A.length;C<v;C++){let R=A[C];if(Array.isArray(R))for(let H=0,P=R.length;H<P;H++)h(R[H],C,H,D);else h(R,C,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,I,A,D){if(p(w,I,A,D)===!0){let C=w.__offset,v=w.value;if(Array.isArray(v)){let R=0;for(let H=0;H<v.length;H++){let P=v[H],G=m(P,!0);f(P,w.__data,R),R+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}function f(w,I,A){typeof w=="number"||typeof w=="boolean"?I[A]=w:w.isMatrix3?(I[A]=w.elements[0],I[A+1]=w.elements[1],I[A+2]=w.elements[2],I[A+3]=0,I[A+4]=w.elements[3],I[A+5]=w.elements[4],I[A+6]=w.elements[5],I[A+7]=0,I[A+8]=w.elements[6],I[A+9]=w.elements[7],I[A+10]=w.elements[8],I[A+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-A),A):w.toArray(I,A)}function p(w,I,A,D){let C=w.value,v=I+"_"+A;if(Array.isArray(C)){D[v]===void 0&&(D[v]=[]);let R=D[v],H=!1;for(let P=0;P<C.length;P++)u(C[P],R,P)===!0&&(H=!0);return H}return u(C,D,v)}function u(w,I,A){if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:ArrayBuffer.isView(w)?I[A]=w.slice():I[A]=w.clone(),!0;{let D=I[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return I[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function d(w){let I=w.uniforms,A=0,D=16;for(let v=0,R=I.length;v<R;v++){let H=Array.isArray(I[v])?I[v]:[I[v]];for(let P=0,G=H.length;P<G;P++){let V=H[P],K=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(I[v])||Array.isArray(V.value),Q=A;for(let et=0,bt=K.length;et<bt;et++){let at=K[et],xt=m(at,O),Et=A%D,Nt=Et%xt.boundary,dt=Et+Nt;A+=Nt,dt!==0&&D-dt<xt.storage&&(A+=D-dt),et===0&&(Q=A),A+=xt.storage}let it=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new it((A-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}let C=A%D;return C>0&&(A+=D-C),w.__size=A,w.__cache={},this}function m(w,I){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(w){let I=w.target;I.removeEventListener("dispose",g),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function x(){for(let w in i)s.deleteBuffer(i[w]);i={},r={}}return{bind:a,update:o,dispose:x}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function r_(){return Ci===null&&(Ci=new qr(s_,16,16,cs,Mn),Ci.name="DFG_LUT",Ci.minFilter=Hn,Ci.magFilter=Hn,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Bl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Zn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=u,g=new Set([sl,il,nl]),x=new Set([Zn,gi,mr,Ps,jo,tl]),w=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},D=null,C=null,v=[],R=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,V=null,K=null,O=null,Q=null;this._outputColorSpace=kn;let it=0,et=0,bt=null,at=-1,xt=null,Et=new rn,Nt=new rn,dt=null,nt=new $t(0),vt=0,Ct=e.width,St=e.height,Tt=1,Gt=null,me=null,Lt=new rn(0,0,Ct,St),Wt=new rn(0,0,Ct,St),ne=!1,jt=new ns,Re=new Ao,_e=!1,ye=!1,Me=new Ve,Ie=new Y,Ee=new rn,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function ge(){return bt===null?Tt:1}let Z=n;function vn(E,_){return e.getContext(E,_)}let ke,Be,lt,de,Jt,te,L,T,j,It,gt,zt,Rt,X,ut,Pt,B,mt,pt,Ht,Ut,Vt,q;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),Z===null){let _="webgl2";if(Z=vn(_,E),Z===null)throw vn(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),pe("WebGLRenderer: "+E.message),E}function le(){ke=new gg(Z),ke.init(),Ut=new Qx(Z,ke),Be=new rg(Z,ke,t,Ut),lt=new Jx(Z,ke),Be.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),K=Z.createFramebuffer(),O=Z.createFramebuffer(),Q=Z.createFramebuffer(),de=new vg(Z),Jt=new Fx,te=new Kx(Z,ke,lt,Jt,Be,Ut,de),L=new mg(P),T=new Mp(Z),Vt=new ig(Z,T),j=new xg(Z,T,de,Vt),It=new Mg(Z,j,T,Vt,de),mt=new yg(Z,Be,te),ut=new ag(Jt),gt=new Ux(P,L,ke,Be,Vt,ut),zt=new n_(P,Jt),Rt=new Bx,X=new Wx(ke),B=new ng(P,L,lt,It,d,l),Pt=new Zx(P,It,Be),q=new i_(Z,de,Be,lt),pt=new sg(Z,ke,de),Ht=new _g(Z,ke,de),de.programs=gt.programs,P.capabilities=Be,P.extensions=ke,P.properties=Jt,P.renderLists=Rt,P.shadowMap=Pt,P.state=lt,P.info=de}m!==Zn&&(H=new Sg(m,e.width,e.height,o,i,r));let At=new Eh(P,Z);this.xr=At,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(E){E!==void 0&&(Tt=E,this.setSize(Ct,St,!1))},this.getSize=function(E){return E.set(Ct,St)},this.setSize=function(E,_,y=!0){if(At.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,St=_,e.width=Math.floor(E*Tt),e.height=Math.floor(_*Tt),y===!0&&(e.style.width=E+"px",e.style.height=_+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,E,_)},this.getDrawingBufferSize=function(E){return E.set(Ct*Tt,St*Tt).floor()},this.setDrawingBufferSize=function(E,_,y){Ct=E,St=_,Tt=y,e.width=Math.floor(E*y),e.height=Math.floor(_*y),this.setViewport(0,0,E,_)},this.setEffects=function(E){if(m===Zn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let _=0;_<E.length;_++)if(E[_].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Et)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,_,y,S){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,_,y,S),lt.viewport(Et.copy(Lt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,_,y,S){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,_,y,S),lt.scissor(Nt.copy(Wt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){lt.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,_=!0,y=!0){let S=0;if(E){let M=!1;if(bt!==null){let F=bt.texture.format;M=g.has(F)}if(M){let F=bt.texture.type,U=x.has(F),z=B.getClearColor(),k=B.getClearAlpha(),W=z.r,$=z.g,ot=z.b;U?(w[0]=W,w[1]=$,w[2]=ot,w[3]=k,Z.clearBufferuiv(Z.COLOR,0,w)):(I[0]=W,I[1]=$,I[2]=ot,I[3]=k,Z.clearBufferiv(Z.COLOR,0,I))}else S|=Z.COLOR_BUFFER_BIT}_&&(S|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),y&&(S|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S!==0&&Z.clear(S)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),V=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),B.dispose(),Rt.dispose(),X.dispose(),te.dispose(),Jt.dispose(),L.dispose(),It.dispose(),j.dispose(),Vt.dispose(),q.dispose(),gt.dispose(),At.dispose(),At.removeEventListener("sessionstart",ds),At.removeEventListener("sessionend",vi),Bn.stop()};function ee(E){E.preventDefault(),zr("WebGLRenderer: Context Lost."),G=!0}function ie(){zr("WebGLRenderer: Context Restored."),G=!1;let E=de.autoReset,_=Pt.enabled,y=Pt.autoUpdate,S=Pt.needsUpdate,M=Pt.type;le(),de.autoReset=E,Pt.enabled=_,Pt.autoUpdate=y,Pt.needsUpdate=S,Pt.type=M}function Ft(E){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let _=E.target;_.removeEventListener("dispose",Fe),dn(_)}function dn(E){Rn(E),Jt.remove(E)}function Rn(E){let _=Jt.get(E).programs;_!==void 0&&(_.forEach(function(y){gt.releaseProgram(y)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,_,y,S,M,F){_===null&&(_=kt);let U=M.isMesh&&M.matrixWorld.determinantAffine()<0,z=fs(E,_,y,S,M);lt.setMaterial(S,U);let k=y.index,W=1;if(S.wireframe===!0){if(k=j.getWireframeAttribute(y),k===void 0)return;W=2}let $=y.drawRange,ot=y.attributes.position,st=$.start*W,Mt=($.start+$.count)*W;F!==null&&(st=Math.max(st,F.start*W),Mt=Math.min(Mt,(F.start+F.count)*W)),k!==null?(st=Math.max(st,0),Mt=Math.min(Mt,k.count)):ot!=null&&(st=Math.max(st,0),Mt=Math.min(Mt,ot.count));let _t=Mt-st;if(_t<0||_t===1/0)return;Vt.setup(M,S,z,y,k);let rt,wt=pt;if(k!==null&&(rt=T.get(k),wt=Ht,wt.setIndex(rt)),M.isMesh)S.wireframe===!0?(lt.setLineWidth(S.wireframeLinewidth*ge()),wt.setMode(Z.LINES)):wt.setMode(Z.TRIANGLES);else if(M.isLine){let yt=S.linewidth;yt===void 0&&(yt=1),lt.setLineWidth(yt*ge()),M.isLineSegments?wt.setMode(Z.LINES):M.isLineLoop?wt.setMode(Z.LINE_LOOP):wt.setMode(Z.LINE_STRIP)}else M.isPoints?wt.setMode(Z.POINTS):M.isSprite&&wt.setMode(Z.TRIANGLES);if(M.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))wt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let yt=M._multiDrawStarts,ft=M._multiDrawCounts,Ot=M._multiDrawCount,qt=k?T.get(k).bytesPerElement:1,se=Jt.get(S).currentProgram.getUniforms();for(let Qt=0;Qt<Ot;Qt++)se.setValue(Z,"_gl_DrawID",Qt),wt.render(yt[Qt]/qt,ft[Qt])}else if(M.isInstancedMesh)wt.renderInstances(st,_t,M.count);else if(y.isInstancedBufferGeometry){let yt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,ft=Math.min(y.instanceCount,yt);wt.renderInstances(st,_t,ft)}else wt.render(st,_t)};function ci(E,_,y,S){V!==null&&E.isNodeMaterial&&V.setObject(S,E),_e===!0&&ut.setState(E,y,!1),E.transparent===!0&&E.side===An&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,pn(E,_,S),E.side=os,E.needsUpdate=!0,pn(E,_,S),E.side=An):pn(E,_,S)}this.compile=function(E,_,y=null){y===null&&(y=E),V!==null&&V.renderStart(E,_,y),C=X.get(y),C.init(_),R.push(C),y.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),E!==y&&E.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),ye=this.localClippingEnabled,_e=ut.init(this.clippingPlanes,ye),_e===!0&&ut.setGlobalState(this.clippingPlanes,_),V!==null&&Pt.render(C.state.shadowsArray,y,_);let S=new Set;return E.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let F=M.material;if(F)if(Array.isArray(F))for(let U=0;U<F.length;U++){let z=F[U];ci(z,y,_,M),S.add(z)}else ci(F,y,_,M),S.add(F)}),C=R.pop(),V!==null&&V.renderEnd(),S},this.compileAsync=function(E,_,y=null){let S=this.compile(E,_,y);return new Promise(M=>{function F(){if(S.forEach(function(U){let k=Jt.get(U).currentProgram;(k===void 0||k.isReady())&&S.delete(U)}),S.size===0){M(E);return}setTimeout(F,10)}ke.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let wn=null;function qn(E){wn&&wn(E)}function ds(){Bn.stop()}function vi(){Bn.start()}let Bn=new Ud;Bn.setAnimationLoop(qn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){wn=E,At.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},At.addEventListener("sessionstart",ds),At.addEventListener("sessionend",vi),this.render=function(E,_){if(_!==void 0&&_.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(E,_);let y=At.enabled===!0&&At.isPresenting===!0,S=H!==null&&(bt===null||y)&&H.begin(P,bt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(_),_=At.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,_,bt),C=X.get(E,R.length),C.init(_),C.state.textureUnits=te.getTextureUnits(),R.push(C),Me.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?Re.setFromArrayCamera(_):jt.setFromProjectionMatrix(Me,ai,_.reversedDepth),ye=this.localClippingEnabled,_e=ut.init(this.clippingPlanes,ye),D=Rt.get(E,v.length),D.init(),v.push(D),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let U=P.xr.getDepthSensingMesh();U!==null&&$i(U,_,-1/0,P.sortObjects)}$i(E,_,0,P.sortObjects),D.finish(),V!==null&&V.updateLights(C.state.lightsArray),P.sortObjects===!0&&D.sort(Gt,me),Ae=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ae&&B.addToRenderList(D,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ut.beginShadows();let M=C.state.shadowsArray;if(Pt.render(M,E,_),_e===!0&&ut.endShadows(),(S&&H.hasRenderPass())===!1){let U=D.opaque,z=D.transmissive;if(C.setupLights(),_.isArrayCamera){let k=_.cameras;if(z.length>0)for(let W=0,$=k.length;W<$;W++){let ot=k[W];Je(U,z,E,ot)}Ae&&B.render(E);for(let W=0,$=k.length;W<$;W++){let ot=k[W];Jn(D,E,ot,ot.viewport)}}else z.length>0&&Je(U,z,E,_),Ae&&B.render(E),Jn(D,E,_)}bt!==null&&et===0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt)),S&&H.end(P),E.isScene===!0&&E.onAfterRender(P,E,_),Vt.resetDefaultState(),at=-1,xt=null,R.pop(),R.length>0?(C=R[R.length-1],te.setTextureUnits(C.state.textureUnits),_e===!0&&ut.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,V!==null&&V.renderEnd()};function $i(E,_,y,S){if(E.visible===!1)return;if(E.layers.test(_.layers)){if(E.isGroup)y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(_);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){let U=_.isArrayCamera?Re:jt;if(!E.frustumCulled||E.intersectsFrustum(U)){S&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);let z=It.update(E),k=E.material;k.visible&&D.push(E,z,k,y,Ee.z,null,_)}}else if(E.isMesh||E.isLine||E.isPoints){let U=_.isArrayCamera?Re:jt;if(!E.frustumCulled||E.intersectsFrustum(U)){let z=It.update(E),k=E.material;if(S&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Ee.copy(z.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(k)){let W=z.groups;for(let $=0,ot=W.length;$<ot;$++){let st=W[$],Mt=k[st.materialIndex];Mt&&Mt.visible&&D.push(E,z,Mt,y,Ee.z,st,_)}}else k.visible&&D.push(E,z,k,y,Ee.z,null,_)}}}let F=E.children;for(let U=0,z=F.length;U<z;U++)$i(F[U],_,y,S)}function Jn(E,_,y,S){let{opaque:M,transmissive:F,transparent:U}=E;C.setupLightsView(y),_e===!0&&ut.setGlobalState(P.clippingPlanes,y),S&&lt.viewport(Et.copy(S)),M.length>0&&qe(M,_,y),F.length>0&&qe(F,_,y),U.length>0&&qe(U,_,y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Je(E,_,y,S){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[S.id]===void 0){let st=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[S.id]=new gn(1,1,{generateMipmaps:!0,type:st?Mn:Zn,minFilter:Wi,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let F=C.state.transmissionRenderTarget[S.id],U=S.viewport||Et;F.setSize(U.z*P.transmissionResolutionScale,U.w*P.transmissionResolutionScale);let z=P.getRenderTarget(),k=P.getActiveCubeFace(),W=P.getActiveMipmapLevel();P.setRenderTarget(F),P.getClearColor(nt),vt=P.getClearAlpha(),vt<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&B.render(y);let $=P.toneMapping;P.toneMapping=Ri;let ot=S.viewport;if(S.viewport!==void 0&&(S.viewport=void 0),C.setupLightsView(S),_e===!0&&ut.setGlobalState(P.clippingPlanes,S),qe(E,y,S),te.updateMultisampleRenderTarget(F),te.updateRenderTargetMipmap(F),ke.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Mt=0,_t=_.length;Mt<_t;Mt++){let rt=_[Mt],{object:wt,geometry:yt,material:ft,group:Ot}=rt;if(ft.side===An&&wt.layers.test(S.layers)){let qt=ft.side;ft.side=yn,ft.needsUpdate=!0,Yn(wt,y,S,yt,ft,Ot),ft.side=qt,ft.needsUpdate=!0,st=!0}}st===!0&&(te.updateMultisampleRenderTarget(F),te.updateRenderTargetMipmap(F))}P.setRenderTarget(z,k,W),P.setClearColor(nt,vt),ot!==void 0&&(S.viewport=ot),P.toneMapping=$}function qe(E,_,y){let S=_.isScene===!0?_.overrideMaterial:null;for(let M=0,F=E.length;M<F;M++){let U=E[M],{object:z,geometry:k,group:W}=U,$=U.material;$.allowOverride===!0&&S!==null&&($=S),z.layers.test(y.layers)&&Yn(z,_,y,k,$,W)}}function Yn(E,_,y,S,M,F){V!==null&&M.isNodeMaterial&&V.setObject(E,M),E.onBeforeRender(P,_,y,S,M,F),E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),M.onBeforeRender(P,_,y,S,E,F),M.transparent===!0&&M.side===An&&M.forceSinglePass===!1?(M.side=yn,M.needsUpdate=!0,P.renderBufferDirect(y,_,S,M,E,F),M.side=os,M.needsUpdate=!0,P.renderBufferDirect(y,_,S,M,E,F),M.side=An):P.renderBufferDirect(y,_,S,M,E,F),E.onAfterRender(P,_,y,S,M,F)}function yi(E){let _=0;for(let y of E)y.texture!==null&&_++;return _}function pn(E,_,y){_.isScene!==!0&&(_=kt);let S=Jt.get(E),M=C.state.lights,F=C.state.shadowsArray,U=M.state.version,z=gt.getParameters(E,M.state,F,_,y,C.state.lightProbeGridArray),k=gt.getProgramCacheKey(z),W=S.programs;S.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?_.environment:null,S.fog=_.fog;let $=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;S.envMap=L.get(E.envMap||S.environment,$),S.envMapRotation=S.environment!==null&&E.envMap===null?_.environmentRotation:E.envMapRotation,W===void 0&&(E.addEventListener("dispose",Fe),W=new Map,S.programs=W,S.programVariants=new Map);let ot=W.get(k);if(ot!==void 0){if(S.currentProgram===ot&&S.lightsStateVersion===U)return Ii(E,z),ot}else z.uniforms=gt.getUniforms(E),V!==null&&E.isNodeMaterial&&V.build(E,y,z),E.onBeforeCompile(z,P),ot=gt.acquireProgram(z,k),W.set(k,ot),S.uniforms=z.uniforms;let st=S.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(st.clippingPlanes=ut.uniform),Ii(E,z),S.needsLights=hi(E),S.lightsStateVersion=U,S.needsLights&&(st.ambientLightColor.value=M.state.ambient,st.lightProbe.value=M.state.probe,st.sunLights.value=M.state.sun,st.sunLightShadows.value=M.state.sunShadow,st.directionalLights.value=M.state.directional,st.directionalLightShadows.value=M.state.directionalShadow,st.spotLights.value=M.state.spot,st.spotLightShadows.value=M.state.spotShadow,st.rectAreaLights.value=M.state.rectArea,st.ltc_1.value=M.state.rectAreaLTC1,st.ltc_2.value=M.state.rectAreaLTC2,st.pointLights.value=M.state.point,st.pointLightShadows.value=M.state.pointShadow,st.hemisphereLights.value=M.state.hemi,st.sunShadowMatrix.value=M.state.sunShadowMatrix,st.sunShadowCascade.value=M.state.sunShadowCascade,st.directionalShadowMatrix.value=M.state.directionalShadowMatrix,st.spotLightMatrix.value=M.state.spotLightMatrix,st.spotLightMap.value=M.state.spotLightMap,st.pointShadowMatrix.value=M.state.pointShadowMatrix),S.numLightProbeGrids=yi(C.state.lightProbeGridArray),S.currentProgram=ot,S.uniformsList=null,ot}function Ke(E,_,y,S,M){let F=Jt.get(E),U=F.currentProgram.id+","+S+","+M,z=F.programVariants.get(U);return z===void 0?(z=pn(E,_,y),F.programVariants.set(U,z)):(F.currentProgram=z,F.uniformsList=null,F.outputColorSpace=S,F.toneMapping=M),z}function wr(E){if(E.uniformsList===null){let _=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(_.seq,E.uniforms)}return E.uniformsList}function Ii(E,_){let y=Jt.get(E);y.outputColorSpace=_.outputColorSpace,y.batching=_.batching,y.batchingColor=_.batchingColor,y.instancing=_.instancing,y.instancingColor=_.instancingColor,y.instancingMorph=_.instancingMorph,y.skinning=_.skinning,y.morphTargets=_.morphTargets,y.morphNormals=_.morphNormals,y.morphColors=_.morphColors,y.morphTargetsCount=_.morphTargetsCount,y.numClippingPlanes=_.numClippingPlanes,y.numIntersection=_.numClipIntersection,y.vertexAlphas=_.vertexAlphas,y.vertexTangents=_.vertexTangents,y.toneMapping=_.toneMapping}function fs(E,_,y,S,M){_.isScene!==!0&&(_=kt),te.resetTextureUnits();let F=_.fog,U=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?_.environment:null,z=bt===null?P.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Ue.workingColorSpace,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,W=L.get(S.envMap||U,k),$=S.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,ot=!!y.attributes.tangent&&(!!S.normalMap||S.anisotropy>0),st=!!y.morphAttributes.position,Mt=!!y.morphAttributes.normal,_t=!!y.morphAttributes.color,rt=Ri;S.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(rt=P.toneMapping);let wt=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,yt=wt!==void 0?wt.length:0,ft=Jt.get(S),Ot=C.state.lights;if(_e===!0&&(ye===!0||E!==xt)){let je=E===xt&&S.id===at;ut.setState(S,E,je)}let qt=!1,se=!1;S.version===ft.__version?ft.needsLights&&ft.lightsStateVersion!==Ot.state.version||M.isBatchedMesh&&ft.batching===!1||!M.isBatchedMesh&&ft.batching===!0||M.isBatchedMesh&&ft.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&ft.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&ft.instancing===!1||!M.isInstancedMesh&&ft.instancing===!0||M.isSkinnedMesh&&ft.skinning===!1||!M.isSkinnedMesh&&ft.skinning===!0||M.isInstancedMesh&&ft.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&ft.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&ft.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&ft.instancingMorph===!1&&M.morphTexture!==null||ft.envMap!==W||S.fog===!0&&ft.fog!==F||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==ut.numPlanes||ft.numIntersection!==ut.numIntersection)||ft.vertexAlphas!==$||ft.vertexTangents!==ot||ft.morphTargets!==st||ft.morphNormals!==Mt||ft.morphColors!==_t||ft.morphTargetsCount!==yt||ft.numLightProbeGrids!==yi(C.state.lightProbeGridArray)?qt=!0:(ft.outputColorSpace!==z||ft.toneMapping!==rt)&&(se=!0):(qt=!0,ft.__version=S.version);let Qt=ft.currentProgram;(qt===!0||se===!0)&&(Qt=se===!0?Ke(S,_,M,z,rt):pn(S,_,M),V&&S.isNodeMaterial&&V.onUpdateProgram(S,Qt,ft));let ue=!1,be=!1,fn=!1,Se=Qt.getUniforms(),Qe=ft.uniforms;if(lt.useProgram(Qt.program)&&(ue=!0,be=!0,fn=!0),S.id!==at&&(at=S.id,be=!0),ue||xt!==E){lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(Z,"projectionMatrix",E.projectionMatrix),Se.setValue(Z,"viewMatrix",E.matrixWorldInverse);let mn=Se.map.cameraPosition;mn!==void 0&&mn.setValue(Z,Ie.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Se.setValue(Z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(S.isMeshPhongMaterial||S.isMeshToonMaterial||S.isMeshLambertMaterial||S.isMeshBasicMaterial||S.isMeshStandardMaterial||S.isShaderMaterial)&&Se.setValue(Z,"isOrthographic",E.isOrthographicCamera===!0),xt!==E&&(xt=E,be=!0,fn=!0)}if(ft.needsLights&&(Ot.state.sunShadowMap.length>0&&Se.setValue(Z,"sunShadowMap",Ot.state.sunShadowMap,te),Ot.state.directionalShadowMap.length>0&&Se.setValue(Z,"directionalShadowMap",Ot.state.directionalShadowMap,te),Ot.state.spotShadowMap.length>0&&Se.setValue(Z,"spotShadowMap",Ot.state.spotShadowMap,te),Ot.state.pointShadowMap.length>0&&Se.setValue(Z,"pointShadowMap",Ot.state.pointShadowMap,te)),M.isSkinnedMesh){Se.setOptional(Z,M,"bindMatrix"),Se.setOptional(Z,M,"bindMatrixInverse");let je=M.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Se.setValue(Z,"boneTexture",je.boneTexture,te))}M.isBatchedMesh&&(Se.setOptional(Z,M,"batchingTexture"),Se.setValue(Z,"batchingTexture",M._matricesTexture,te),Se.setOptional(Z,M,"batchingIdTexture"),Se.setValue(Z,"batchingIdTexture",M._indirectTexture,te),Se.setOptional(Z,M,"batchingColorTexture"),M._colorsTexture!==null&&Se.setValue(Z,"batchingColorTexture",M._colorsTexture,te));let $n=y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&mt.update(M,y,Qt),(be||ft.receiveShadow!==M.receiveShadow)&&(ft.receiveShadow=M.receiveShadow,Se.setValue(Z,"receiveShadow",M.receiveShadow)),(S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial)&&S.envMap===null&&_.environment!==null&&(Qe.envMapIntensity.value=_.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=r_()),be){if(Se.setValue(Z,"toneMappingExposure",P.toneMappingExposure),ft.needsLights&&Li(Qe,fn),F&&S.fog===!0&&zt.refreshFogUniforms(Qe,F),zt.refreshMaterialUniforms(Qe,S,Tt,St,C.state.transmissionRenderTarget[E.id]),ft.needsLights&&ft.numLightProbeGrids>0){let je=A,mn=0;for(let Pn of C.state.lightProbeGridArray)Pn.texture!==null&&(je.textures[mn]=Pn.texture,je.min[mn]=Pn.boundingBox.min,je.max[mn]=Pn.boundingBox.max,je.resolution[mn]=Pn.resolution,mn++);for(let Pn in je)je[Pn].length=mn;Qe.probesSH.value=je.textures,Qe.probesMin.value=je.min,Qe.probesMax.value=je.max,Qe.probesResolution.value=je.resolution}gr.upload(Z,wr(ft),Qe,te)}if(S.isShaderMaterial&&S.uniformsNeedUpdate===!0&&(gr.upload(Z,wr(ft),Qe,te),S.uniformsNeedUpdate=!1),S.isSpriteMaterial&&Se.setValue(Z,"center",M.center),Se.setValue(Z,"modelViewMatrix",M.modelViewMatrix),Se.setValue(Z,"normalMatrix",M.normalMatrix),Se.setValue(Z,"modelMatrix",M.matrixWorld),S.uniformsGroups!==void 0){let je=S.uniformsGroups;for(let mn=0,Pn=je.length;mn<Pn;mn++){let La=je[mn];q.update(La,Qt),q.bind(La,Qt)}}return Qt}function Li(E,_){E.ambientLightColor.needsUpdate=_,E.lightProbe.needsUpdate=_,E.sunLights.needsUpdate=_,E.sunLightShadows.needsUpdate=_,E.directionalLights.needsUpdate=_,E.directionalLightShadows.needsUpdate=_,E.pointLights.needsUpdate=_,E.pointLightShadows.needsUpdate=_,E.spotLights.needsUpdate=_,E.spotLightShadows.needsUpdate=_,E.rectAreaLights.needsUpdate=_,E.hemisphereLights.needsUpdate=_}function hi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return bt},this.setRenderTargetTextures=function(E,_,y){let S=Jt.get(E);S.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,S.__autoAllocateDepthBuffer===!1&&(S.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=_,Jt.get(E.depthTexture).__webglTexture=S.__autoAllocateDepthBuffer?void 0:y,S.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,_){let y=Jt.get(E);y.__webglFramebuffer=_,y.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(E,_=0,y=0){bt=E,it=_,et=y;let S=null,M=!1,F=!1;if(E){let z=Jt.get(E);if(z.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(Z.FRAMEBUFFER,z.__webglFramebuffer),Et.copy(E.viewport),Nt.copy(E.scissor),dt=E.scissorTest,lt.viewport(Et),lt.scissor(Nt),lt.setScissorTest(dt),at=-1;return}else if(z.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(z.__hasExternalTextures)te.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $=E.depthTexture;if(z.__boundDepthTexture!==$){if($!==null&&Jt.has($)&&(E.width!==$.image.width||E.height!==$.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let k=E.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(F=!0);let W=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(W[_])?S=W[_][y]:S=W[_],M=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?S=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(W)?S=W[y]:S=W,Et.copy(E.viewport),Nt.copy(E.scissor),dt=E.scissorTest}else Et.copy(Lt).multiplyScalar(Tt).floor(),Nt.copy(Wt).multiplyScalar(Tt).floor(),dt=ne;if(y!==0&&(S=K),lt.bindFramebuffer(Z.FRAMEBUFFER,S)&&lt.drawBuffers(E,S),lt.viewport(Et),lt.scissor(Nt),lt.setScissorTest(dt),M){let z=Jt.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+_,z.__webglTexture,y)}else if(F){let z=_;for(let k=0;k<E.textures.length;k++){let W=Jt.get(E.textures[k]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+k,W.__webglTexture,y,z)}}else if(E!==null&&y!==0){let z=Jt.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,z.__webglTexture,y)}at=-1};function Kn(E){let _=Jt.get(E);return(_.__readFormat!==E.format||_.__readType!==E.type)&&(_.__readFormat=E.format,_.__readType=E.type,_.__formatReadable=Be.textureFormatReadable(E.format),_.__typeReadable=Be.textureTypeReadable(E.type)),_}this.readRenderTargetPixels=function(E,_,y,S,M,F,U,z=0){if(!(E&&E.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&U!==void 0&&(k=k[U],Array.isArray(k)&&(k=k[0])),k){lt.bindFramebuffer(Z.FRAMEBUFFER,k);try{let W=E.textures[z],$=W.format,ot=W.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+z);let st=Kn(W);if(st.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=E.width-S&&y>=0&&y<=E.height-M&&Z.readPixels(_,y,S,M,Ut.convert($),Ut.convert(ot),F)}finally{let W=bt!==null?Jt.get(bt).__webglFramebuffer:null;lt.bindFramebuffer(Z.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(E,_,y,S,M,F,U,z=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&U!==void 0&&(k=k[U],Array.isArray(k)&&(k=k[0])),k)if(_>=0&&_<=E.width-S&&y>=0&&y<=E.height-M){lt.bindFramebuffer(Z.FRAMEBUFFER,k);let W=E.textures[z],$=W.format,ot=W.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+z);let st=Kn(W);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Mt),Z.bufferData(Z.PIXEL_PACK_BUFFER,F.byteLength,Z.STREAM_READ),Z.readPixels(_,y,S,M,Ut.convert($),Ut.convert(ot),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let _t=bt!==null?Jt.get(bt).__webglFramebuffer:null;lt.bindFramebuffer(Z.FRAMEBUFFER,_t);let rt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await rd(Z,rt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Mt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,F),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Mt),Z.deleteSync(rt),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,_=null,y=0){let S=Math.pow(2,-y),M=Math.floor(E.image.width*S),F=Math.floor(E.image.height*S),U=_!==null?_.x:0,z=_!==null?_.y:0;te.setTexture2D(E,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,y,0,0,U,z,M,F),lt.unbindTexture()},this.copyTextureToTexture=function(E,_,y=null,S=null,M=0,F=0){let U,z,k,W,$,ot,st,Mt,_t,rt=E.isCompressedTexture?E.mipmaps[F]:E.image;if(y!==null)U=y.max.x-y.min.x,z=y.max.y-y.min.y,k=y.isBox3?y.max.z-y.min.z:1,W=y.min.x,$=y.min.y,ot=y.isBox3?y.min.z:0;else{let Se=Math.pow(2,-M);U=Math.floor(rt.width*Se),z=Math.floor(rt.height*Se),E.isDataArrayTexture?k=rt.depth:E.isData3DTexture?k=Math.floor(rt.depth*Se):k=1,W=0,$=0,ot=0}S!==null?(st=S.x,Mt=S.y,_t=S.z):(st=0,Mt=0,_t=0);let wt=Ut.convert(_.format),yt=Ut.convert(_.type),ft;_.isData3DTexture?(te.setTexture3D(_,0),ft=Z.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(te.setTexture2DArray(_,0),ft=Z.TEXTURE_2D_ARRAY):(te.setTexture2D(_,0),ft=Z.TEXTURE_2D),lt.activeTexture(Z.TEXTURE0),lt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,_.flipY),lt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),lt.pixelStorei(Z.UNPACK_ALIGNMENT,_.unpackAlignment);let Ot=lt.getParameter(Z.UNPACK_ROW_LENGTH),qt=lt.getParameter(Z.UNPACK_IMAGE_HEIGHT),se=lt.getParameter(Z.UNPACK_SKIP_PIXELS),Qt=lt.getParameter(Z.UNPACK_SKIP_ROWS),ue=lt.getParameter(Z.UNPACK_SKIP_IMAGES);lt.pixelStorei(Z.UNPACK_ROW_LENGTH,rt.width),lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,rt.height),lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,W),lt.pixelStorei(Z.UNPACK_SKIP_ROWS,$),lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ot);let be=E.isDataArrayTexture||E.isData3DTexture,fn=_.isDataArrayTexture||_.isData3DTexture;if(E.isDepthTexture){let Se=Jt.get(E),Qe=Jt.get(_),$n=Jt.get(Se.__renderTarget),je=Jt.get(Qe.__renderTarget);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,$n.__webglFramebuffer),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let mn=0;mn<k;mn++)be&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,M,ot+mn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.get(_).__webglTexture,F,_t+mn)),Z.blitFramebuffer(W,$,W+U,$+z,st,Mt,st+U,Mt+z,Z.DEPTH_BUFFER_BIT,Z.NEAREST);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(M!==0||E.isRenderTargetTexture||Jt.has(E)){let Se=Jt.get(E),Qe=Jt.get(_);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,O),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Q);for(let $n=0;$n<k;$n++)be?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Se.__webglTexture,M,ot+$n):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Se.__webglTexture,M),fn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qe.__webglTexture,F,_t+$n):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qe.__webglTexture,F),M!==0?Z.blitFramebuffer(W,$,W+U,$+z,st,Mt,st+U,Mt+z,Z.COLOR_BUFFER_BIT,Z.NEAREST):fn?Z.copyTexSubImage3D(ft,F,st,Mt,_t+$n,W,$,U,z):Z.copyTexSubImage2D(ft,F,st,Mt,W,$,U,z);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else fn?E.isDataTexture||E.isData3DTexture?Z.texSubImage3D(ft,F,st,Mt,_t,U,z,k,wt,yt,rt.data):_.isCompressedArrayTexture?Z.compressedTexSubImage3D(ft,F,st,Mt,_t,U,z,k,wt,rt.data):Z.texSubImage3D(ft,F,st,Mt,_t,U,z,k,wt,yt,rt):E.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,F,st,Mt,U,z,wt,yt,rt.data):E.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,F,st,Mt,rt.width,rt.height,wt,rt.data):Z.texSubImage2D(Z.TEXTURE_2D,F,st,Mt,U,z,wt,yt,rt);lt.pixelStorei(Z.UNPACK_ROW_LENGTH,Ot),lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qt),lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,se),lt.pixelStorei(Z.UNPACK_SKIP_ROWS,Qt),lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ue),F===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&Z.generateMipmap(ft),lt.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){it=0,et=0,bt=null,lt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a_=new Ts(-1,1,1,-1,0,1),Ah=class extends We{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}},o_=new Ah,us=class{constructor(t){this._mesh=new oe(o_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,a_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hl=class extends ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof an?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new an({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ra=class extends ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Kt);this._width=n.width,this._height=n.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hl(vr),this.copyPass.material.blending=Vi,this.timer=new la}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends ni{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class s extends ni{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new gn(r,a,{type:Mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new gn(r,a,{type:Mn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=qd;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Kt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(vr.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Kt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new an({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new Kt(1,0);yr.BlurDirectionY=new Kt(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xl=class extends ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(Ca.uniforms),this.material=new hr({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ca?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var he=(s,t,e)=>s<t?t:s>e?e:s,Oe=(s,t,e)=>s+(t-s)*e,ln=(s,t,e)=>{let n=he((e-s)/(t-s),0,1);return n*n*(3-2*n)},Pe=Math.PI*2,Mr=(s,t)=>{let e=(t-s)%Pe;return e>Math.PI&&(e-=Pe),e<-Math.PI&&(e+=Pe),e},Yi=Math.hypot;function ii(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yl(s){let t=ii(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,d=h&255,m=n[e[e[u]+d]],g=n[e[e[u+1]+d]],x=n[e[e[u]+d+1]],w=n[e[e[u+1]+d+1]],I=i(f),A=i(p);return Oe(Oe(m,g,I),Oe(x,w,I),A)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,d=1,m=0;for(let g=0;g<c;g++)p+=r(o*d+g*17.3,l*d-g*9.1)*u,m+=u,u*=f,d*=h;return p/m}return{n2:r,fbm:a}}var ql=new $t;function on(s){return ql.set(s),[ql.r,ql.g,ql.b]}var Ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?on(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,d=r/2,m=a/2,g=(I,A,D)=>[t+I*f+D*p,e+A,n-I*p+D*f],x=(I,A,D)=>[I*f+D*p,A,-I*p+D*f],w=[[[u,-d,-m],[u,-d,m],[u,d,m],[u,d,-m],[1,0,0],a,r],[[-u,-d,m],[-u,-d,-m],[-u,d,-m],[-u,d,m],[-1,0,0],a,r],[[-u,d,-m],[u,d,-m],[u,d,m],[-u,d,m],[0,1,0],i,a],[[-u,-d,m],[u,-d,m],[u,-d,-m],[-u,-d,-m],[0,-1,0],i,a],[[u,-d,m],[-u,-d,m],[-u,d,m],[u,d,m],[0,0,1],i,r],[[-u,-d,-m],[u,-d,-m],[u,d,-m],[-u,d,-m],[0,0,-1],i,r]];for(let[I,A,D,C,v,R,H]of w){let P=x(...v),G=c?1/c:0,V=[I,A,D,C].map((K,O)=>{let Q=g(...K);return this.vert(Q[0],Q[1],Q[2],P[0],P[1],P[2],h,[0,R*G,R*G,0][O],[0,0,H*G,H*G][O])});this.quad(V[0],V[3],V[2],V[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?on(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let d=0;d<=o;d++){let m=d/o*Pe,g=Math.cos(m),x=Math.sin(m);this.vert(t+g*i,e,n+x*i,g*u,p*u,x*u,h,d/o,0),this.vert(t+g*r,e+a,n+x*r,g*u,p*u,x*u,h,d/o,1)}for(let d=0;d<o;d++){let m=f+d*2;this.quad(m,m+2,m+3,m+1)}if(c&&r>.001){let d=this.vert(t,e+a,n,0,1,0,h);for(let m=0;m<o;m++){let g=m/o*Pe,x=(m+1)/o*Pe,w=this.vert(t+Math.cos(g)*r,e+a,n+Math.sin(g)*r,0,1,0,h),I=this.vert(t+Math.cos(x)*r,e+a,n+Math.sin(x)*r,0,1,0,h);this.tri(d,I,w)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?on(o):o,p=ii(l*977+13),u=Math.max(3,c-2),d=this.vc,m=[];for(let g=0;g<=u;g++)for(let x=0;x<c;x++){let w=g/u*Math.PI,I=x/c*Pe,A=1+(p()-.5)*h*(g===0||g===u?0:1);m.push([t+Math.sin(w)*Math.cos(I)*i*A,e+Math.cos(w)*r*A,n+Math.sin(w)*Math.sin(I)*a*A])}for(let g=0;g<u;g++)for(let x=0;x<c;x++){let w=g*c+x,I=g*c+(x+1)%c,A=(g+1)*c+(x+1)%c,D=(g+1)*c+x,C=[m[w],m[I],m[A],m[D]],v=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],R=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],H=v[1]*R[2]-v[2]*R[1],P=v[2]*R[0]-v[0]*R[2],G=v[0]*R[1]-v[1]*R[0],V=Math.hypot(H,P,G)||1;H/=V,P/=V,G/=V;let K=(m[w][0]-t)*H+(m[w][1]-e)*P+(m[w][2]-n)*G;K<0&&(H=-H,P=-P,G=-G);let O=C.map(Q=>this.vert(Q[0],Q[1],Q[2],H,P,G,f));K<0?this.quad(O[3],O[2],O[1],O[0]):this.quad(O[0],O[1],O[2],O[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?on(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,d=r/2+c,m=i>=r,g=(H,P,G)=>[t+H*f+G*p,e+P,n-H*p+G*f],x=m?[-u,a,0]:[0,a,-d],w=m?[u,a,0]:[0,a,d],I=[-u,0,-d],A=[u,0,-d],D=[u,0,d],C=[-u,0,d],v=[t,e+a/3,n],R=(H,P,G)=>{let V=g(...H),K=g(...P),O=g(...G),Q=(K[1]-V[1])*(O[2]-V[2])-(K[2]-V[2])*(O[1]-V[1]),it=(K[2]-V[2])*(O[0]-V[0])-(K[0]-V[0])*(O[2]-V[2]),et=(K[0]-V[0])*(O[1]-V[1])-(K[1]-V[1])*(O[0]-V[0]);if(Q*(V[0]-v[0])+it*(V[1]-v[1])+et*(V[2]-v[2])<0){let at=K;K=O,O=at,Q=-Q,it=-it,et=-et}let bt=Math.hypot(Q,it,et)||1;Q/=bt,it/=bt,et/=bt,this.tri(this.vert(V[0],V[1],V[2],Q,it,et,h),this.vert(K[0],K[1],K[2],Q,it,et,h),this.vert(O[0],O[1],O[2],Q,it,et,h))};m?(R(I,A,w),R(I,w,x),R(C,x,w),R(C,w,D),R(I,x,C),R(A,D,w)):(R(I,x,w),R(I,w,C),R(A,w,x),R(A,D,w),R(I,A,x),R(C,w,D))}build(t={}){let e=new We;return e.setAttribute("position",new Te(this.p,3)),e.setAttribute("normal",new Te(this.n,3)),e.setAttribute("color",new Te(this.c,3)),e.setAttribute("uv",new Te(this.uv,2)),e.setIndex(this.vc>65535?new Ms(this.i,1):new ys(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Wn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new bs(i);return a.colorSpace=n.linear?_i:kn,n.repeat!==!1&&(a.wrapS=a.wrapT=es),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var $l=0,l_=1500,br=()=>new Promise(s=>setTimeout(s,0));async function Yd(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=Yl(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new Cn,mats:{},items:{},loops:{}};function r(_,y){let S=Yi(_,y)/l_,M=Math.atan2(y,_),F=1+.16*n.n2(Math.cos(M)*1.7+3,Math.sin(M)*1.7)+.07*n.n2(Math.cos(M)*5,Math.sin(M)*5+9),U=S*F,z=ln(1.02,.72,U),k=Math.pow(ln(.62,.04,U),1.25),W=n.fbm(_*.0016+10,y*.0016+4,4)*.5+.5,$=n.fbm(_*.008,y*.008,3)*.5+.5,ot=1-Math.abs(n.fbm(_*.0021+3,y*.0021,4)),st=z*(13+W*40+$*9)+k*(110+230*ot*ot);return st-=(1-z)*46,st}i.baseH=r;let a=(_,y,S,M)=>{let F=Math.max(6,r(_,y)*.7+4);return i.plateaus.push({x:_,z:y,r:S,fade:M,y:F}),F},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,330,190);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(_,y)=>{let S=r(_,y);for(let M of i.plateaus){let F=Yi(_-M.x,y-M.z);F<M.r+M.fade&&(S=Oe(S,M.y,1-ln(M.r,M.r+M.fade,F)))}return S};function h(_,y,S={}){let M=!!S.closed,F=new Qr(y.map(_t=>new Y(_t[0],0,_t[1])),M,"centripetal"),U=F.getLength(),z=Math.max(12,Math.round(U/4)),k=F.getSpacedPoints(z);M&&k.pop();let W=k.length,$=new Float32Array(W),ot=S.flat!=null?W:Math.max(2,Math.round((S.smoothLen||90)/4));for(let _t=0;_t<W;_t++){if(S.flat!=null){$[_t]=S.flat;continue}let rt=0,wt=0;for(let yt=-ot;yt<=ot;yt++){let ft=_t+yt;M?ft=(ft%W+W)%W:ft=he(ft,0,W-1),rt+=c(k[ft].x,k[ft].z),wt++}$[_t]=Math.max(S.minY!=null?S.minY:3,rt/wt)}let st=(S.grade||.16)*4;for(let _t=0;_t<3;_t++){for(let rt=1;rt<W;rt++)$[rt]=he($[rt],$[rt-1]-st,$[rt-1]+st);for(let rt=W-2;rt>=0;rt--)$[rt]=he($[rt],$[rt+1]-st,$[rt+1]+st);M&&($[0]=($[0]+$[W-1])/2,$[W-1]=$[0])}if(S.flat==null){let rt=Float32Array.from($),wt=!M;for(let yt=0;yt<8;yt++){let ft=Float32Array.from($);for(let Ot=0;Ot<W;Ot++){if(wt&&(Ot<2||Ot>W-3))continue;let qt=0;for(let se=-5;se<=5;se++){let Qt=Ot+se;Qt=M?(Qt%W+W)%W:he(Qt,0,W-1),qt+=ft[Qt]}$[Ot]=qt/11}}}if(S.pin){let _t=Math.min(40,W>>1);for(let rt=0;rt<_t;rt++){let wt=1-rt/_t,yt=wt*wt;S.pin[0]!=null&&($[rt]=Oe($[rt],S.pin[0],yt)),S.pin[1]!=null&&($[W-1-rt]=Oe($[W-1-rt],S.pin[1],yt))}}let Mt={id:_,name:S.name||_,closed:M,width:S.width||12,shoulder:S.shoulder||26,surface:S.surface||"asphalt",pts:k,ys:$,m:W,len:U,kerbs:!!S.kerbs,lines:S.lines!==!1,idx:i.roads.length,s:new Float32Array(W)};for(let _t=1;_t<W;_t++)Mt.s[_t]=Mt.s[_t-1]+Math.hypot(k[_t].x-k[_t-1].x,k[_t].z-k[_t-1].z);return i.roads.push(Mt),Mt}function f(_){for(let y=1700;y>300;y-=5)if(r(Math.cos(_)*y,Math.sin(_)*y)>=18)return y;return 900}let p=84,u=Array.from({length:p},(_,y)=>f(y/p*Pe)-55);for(let _=0;_<4;_++)u=u.map((y,S)=>(u[(S+p-1)%p]+y*2+u[(S+1)%p])/4);let d=h("hwy",u.map((_,y)=>{let S=y/p*Pe,M=28*n.n2(y*.33,7.7);return[Math.cos(S)*(_+M),Math.sin(S)*(_+M)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),m=[];for(let _=0;_<=46;_++){let y=_/46,S=230+(u[0]-200)*Math.pow(Math.abs(2*y-1),1.15),M=(214+161*y+13*Math.sin(y*Math.PI*9)*(.4+.6*Math.sin(y*Math.PI)))*Math.PI/180;m.push([Math.cos(M)*S,Math.sin(M)*S])}let g=(_,y)=>{let S=1e9,M=0;for(let F=0;F<d.m;F++){let U=(d.pts[F].x-_)**2+(d.pts[F].z-y)**2;U<S&&(S=U,M=F)}return M};{let _=g(m[0][0],m[0][1]),y=g(m[m.length-1][0],m[m.length-1][1]);m.unshift([d.pts[_].x,d.pts[_].z]),m.push([d.pts[y].x,d.pts[y].z])}let x=h("pass",m,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[d.ys[g(m[0][0],m[0][1])],d.ys[g(m[m.length-1][0],m[m.length-1][1])]]}),w=(_,y,S,M)=>M.map(([F,U])=>[_+F*Math.cos(S)-U*Math.sin(S),y+F*Math.sin(S)+U*Math.cos(S)]),I=[];for(let _=0;_<40;_++){let y=_/40*Pe,S=1+.3*Math.sin(2*y+.6)+.17*Math.sin(3*y+2.1)+.09*Math.sin(5*y+.3)+.05*Math.sin(7*y);I.push([Math.cos(y)*250*S*1.55,Math.sin(y)*250*S*.95])}let A=h("auto",w(o.x,o.z,o.rot,I),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,C=210,v=55,R=[[-D+v,-C],[D-v,-C],[D,-C+v],[D,C-v],[D-v,C],[-D+v,C],[-D,C-v],[-D,-C+v]],H=h("town",w(l.x,l.z,l.rot,R),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),P=[h("townH",w(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",w(l.x,l.z,l.rot,[[-60,-C],[-60,0],[-60,C]]),{width:12,flat:l.y,shoulder:20}),h("townV2",w(l.x,l.z,l.rot,[[170,-C],[170,0],[170,C]]),{width:11,flat:l.y,shoulder:20})],G={x:-560,z:-150},V=[];for(let _=0;_<28;_++){let y=_/28*Pe,S=1+.32*Math.sin(2*y+1)+.2*Math.sin(3*y+.4)+.12*Math.sin(6*y);V.push([G.x+Math.cos(y)*185*S*1.2,G.z+Math.sin(y)*185*S])}let K=h("rally",V,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),O=(_,y,S)=>{let M=1e18,F=0,U=0;for(let z=0;z<_.m;z+=3)for(let k=0;k<y.m;k+=3){if(S&&Math.hypot(y.pts[k].x-S[0],y.pts[k].z-S[1])<500)continue;let W=(_.pts[z].x-y.pts[k].x)**2+(_.pts[z].z-y.pts[k].z)**2;W<M&&(M=W,F=z,U=k)}return[F,U]};function Q(_,y,S,M={}){let[F,U]=O(y,S,M.avoid),z=y.pts[F],k=S.pts[U],W=k.x-z.x,$=k.z-z.z,ot=Math.hypot(W,$)||1,st=-$/ot,Mt=W/ot,_t=[[z.x,z.z],[z.x+W*.33+st*ot*.06,z.z+$*.33+Mt*ot*.06],[z.x+W*.66-st*ot*.05,z.z+$*.66-Mt*ot*.05],[k.x,k.z]];return h(_,_t,{width:11,name:M.name||_,smoothLen:60,pin:[y.ys[F],S.ys[U]],shoulder:22})}Q("spurAuto",A,d,{name:"Via dell'Autodromo"}),Q("spurTown",H,d,{name:"Via del Centro"}),Q("spurRally",K,d,{name:"Via del Bosco"}),Q("spurTown2",H,d,{name:"Via del Porto",avoid:[d.pts[O(H,d)[1]].x,d.pts[O(H,d)[1]].z]}),i.loops={hwy:d,pass:x,auto:A,town:H,rally:K};let it=i.roads.reduce((_,y)=>_+y.m,0),et=new Float32Array(it),bt=new Float32Array(it),at=new Float32Array(it),xt=new Float32Array(it),Et=new Float32Array(it),Nt=new Uint8Array(it),dt=new Int32Array(it),nt=new Float32Array(it);{let _=0;for(let y of i.roads){y.base=_;for(let S=0;S<y.m;S++,_++)et[_]=y.pts[S].x,bt[_]=y.pts[S].z,at[_]=y.ys[S],xt[_]=y.width/2,Et[_]=y.shoulder,Nt[_]=y.idx,nt[_]=y.s[S],dt[_]=S<y.m-1?_+1:y.closed?y.base:-1}}let vt=48,Ct=new Map,St=(_,y)=>_*4096+y;for(let _=0;_<it;_++){let y=Math.floor(et[_]/vt),S=Math.floor(bt[_]/vt);for(let M=-1;M<=1;M++)for(let F=-1;F<=1;F++){let U=St(y+M,S+F),z=Ct.get(U);z||Ct.set(U,z=[]),z.push(_)}}let Tt={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function Gt(_,y){let S=Ct.get(St(Math.floor(_/vt),Math.floor(y/vt)));if(!S)return Tt.d=1e9,Tt.road=-1,Tt;let M=1e18,F=-1,U=0;for(let W=0;W<S.length;W++){let $=S[W],ot=dt[$],st=et[$],Mt=bt[$],_t=0,rt=st,wt=Mt;if(ot>=0){let ft=et[ot]-st,Ot=bt[ot]-Mt,qt=ft*ft+Ot*Ot||1;_t=he(((_-st)*ft+(y-Mt)*Ot)/qt,0,1),rt=st+ft*_t,wt=Mt+Ot*_t}let yt=(rt-_)**2+(wt-y)**2;yt<M&&(M=yt,F=$,U=_t)}let z=dt[F],k=z>=0?Oe(at[F],at[z],U):at[F];if(Tt.d=Math.sqrt(M),Tt.y=k,Tt.hw=xt[F],Tt.sh=Et[F],Tt.road=Nt[F],Tt.s=nt[F]+(z>=0?(nt[z]>nt[F]?nt[z]-nt[F]:4)*U:0),z>=0){let W=et[z]-et[F],$=bt[z]-bt[F],ot=Math.hypot(W,$)||1;Tt.tx=W/ot,Tt.tz=$/ot}else Tt.tx=0,Tt.tz=1;return Tt}i.near=Gt;function me(_,y){let S=0;for(let M of i.ramps){let F=_-M.x,U=y-M.z,z=F*M.fx+U*M.fz,k=-F*M.fz+U*M.fx;z<0||z>M.len||Math.abs(k)>M.w||(S=Math.max(S,M.h*Math.pow(z/M.len,1.25)*ln(M.w,M.w*.78,Math.abs(k))))}return S}i.ramps.length=0,i.rampH=me;function Lt(_,y){let S=r(_,y);for(let F of i.plateaus){let U=Yi(_-F.x,y-F.z);U<F.r+F.fade&&(S=Oe(S,F.y,1-ln(F.r,F.r+F.fade,U)))}let M=Gt(_,y);return M.road>=0&&M.d<M.hw+M.sh&&(S=Oe(S,M.y,1-ln(M.hw+.6,M.hw+M.sh,M.d))),i.ramps.length&&!i.skipRamps&&(S+=me(_,y)),S}i.H=Lt,i.roadAt=Gt;function Wt(_,y,S=2.6,M=16,F=5.5){let U=Math.floor(y*_.m)%_.m,z=_.pts[U],k=_.pts[(U+2)%_.m],W=k.x-z.x,$=k.z-z.z,ot=Math.hypot(W,$),st={x:z.x,z:z.z,fx:W/ot,fz:$/ot,len:M,h:S,w:F,y:_.ys[U],road:_.id,i:U};return i.ramps.push(st),st}Wt(d,.08),Wt(d,.52,3,18),Wt(A,.02,2.4,14),Wt(x,.5,2.4,14),i.items.jumps=i.ramps.map((_,y)=>({id:"j"+y,x:_.x,z:_.z,fx:_.fx,fz:_.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][y]})),t(.08,"Shaping the island"),await br(),i.skipRamps=!0;let ne=e==="low"?300:e==="med"?360:420,jt=3300,Re=jt/ne,_e=new Vn(jt,jt,ne,ne);_e.rotateX(-Math.PI/2);let ye=_e.attributes.position,Me=new Float32Array(ye.count*3),Ie=new Float32Array(ye.count),Ee=Yl(99),kt={sand:on("#dccb97"),wet:on("#b8a374"),g1:on("#6a9a3a"),g2:on("#527f30"),g3:on("#7aa044"),dry:on("#a3a352"),rock:on("#837c72"),rock2:on("#6a645c"),snow:on("#eef3f6"),grav:on("#8b8374"),shallow:on("#2fa7a8"),deep:on("#0a3d5e"),dirt:on("#7d6446"),plaza:on("#a39b8e")},Ae=(_,y,S,M)=>(M[0]=Oe(_[0],y[0],S),M[1]=Oe(_[1],y[1],S),M[2]=Oe(_[2],y[2],S),M),ge=[0,0,0],Z=[0,0,0];for(let _=0;_<ye.count;_++){let y=ye.getX(_),S=ye.getZ(_),M=Lt(y,S),F=Tt.road>=0?Tt:null,U=0;F&&F.d<F.hw+9&&(U=1-ln(F.hw+1,F.hw+9,F.d)),Ie[_]=M,ye.setY(_,M-.5*U*(M>$l+1?1:0))}_e.computeVertexNormals();let vn=_e.attributes.normal;for(let _=0;_<ye.count;_++){let y=ye.getX(_),S=ye.getZ(_),M=Ie[_],F=1-vn.getY(_),U=Ee.fbm(y*.012,S*.012,3)*.5+.5,z=Ee.n2(y*.05,S*.05)*.5+.5,k;M<$l-14?k=kt.deep:M<$l?k=Ae(kt.shallow,kt.deep,ln(0,-14,M)*1,ge):M<4.5?k=Ae(kt.wet,kt.sand,ln(0,2.2,M),ge):(k=Ae(kt.g1,kt.g2,U,ge),Ae(k,kt.g3,z*.5,ge),k=ge,M>30&&Ae(ge,kt.dry,ln(30,120,M)*.8,ge),Ae(ge,kt.sand,(1-ln(4.5,11,M))*.7,ge),(F>.12||M>150)&&Ae(ge,U>.5?kt.rock:kt.rock2,Math.max(ln(.1,.32,F),ln(140,220,M)),ge),M>250&&Ae(ge,kt.snow,ln(250,290,M)*(1-ln(.2,.5,F)*.6),ge));let W=i.near(y,S);if(W.road>=0){let st=1-ln(W.hw+.5,W.hw+5,W.d);st>0&&(Ae(k,W.road===i.loops.rally.idx?kt.dirt:kt.grav,st*.85,Z),k=Z)}let $=i.plateaus[1];if($&&Yi(y-$.x,S-$.z)<300){let st=1-ln(230,320,Yi(y-$.x,S-$.z));Ae(k,kt.plaza,st*.5,Z),k=Z}let ot=.93+z*.14;Me[_*3]=k[0]*ot,Me[_*3+1]=k[1]*ot,Me[_*3+2]=k[2]*ot}_e.setAttribute("color",new $e(Me,3));let ke=_e.attributes.uv;for(let _=0;_<ke.count;_++)ke.setXY(_,ye.getX(_)/14,ye.getZ(_)/14);let Be=Wn(256,256,(_,y,S)=>{_.fillStyle="#fff",_.fillRect(0,0,y,S);let M=ii(5);for(let F=0;F<4200;F++){let U=200+M()*55|0,z=M()*y,k=M()*S;_.fillStyle=`rgba(${U-40},${U-20},${U-60},.35)`,_.fillRect(z,k,1+M()*2,2+M()*4)}for(let F=0;F<1500;F++)_.fillStyle=`rgba(255,255,255,${M()*.4})`,_.fillRect(M()*y,M()*S,1+M()*3,1+M()*3)}),lt=new Xe({vertexColors:!0,map:Be,roughness:.96,metalness:0}),de=new oe(_e,lt);de.receiveShadow=!0,de.name="terrain",i.group.add(de),i.mats.terrain=lt,i.skipRamps=!1,t(.3,"Paving the roads"),await br();let Jt=Wn(256,512,(_,y,S)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,y,S);let M=ii(11);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*y,M()*S,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.18)",_.fillRect(y*.28,0,y*.12,S),_.fillRect(y*.6,0,y*.12,S),_.fillStyle="#e8e8e2",_.fillRect(y*.03,0,y*.022,S),_.fillRect(y*.948,0,y*.022,S),_.fillStyle="#e8e8e2";for(let F=0;F<2;F++)_.fillRect(y*.494,F*S/2,y*.014,S*.24)}),te=Wn(256,512,(_,y,S)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,y,S);let M=ii(12);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*y,M()*S,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.16)",_.fillRect(y*.28,0,y*.12,S),_.fillRect(y*.6,0,y*.12,S)}),L=Wn(256,512,(_,y,S)=>{_.fillStyle="#7a5f42",_.fillRect(0,0,y,S);let M=ii(13);for(let F=0;F<9e3;F++){let U=90+M()*60|0;_.fillStyle=`rgba(${U+20},${U},${U-30},.55)`,_.fillRect(M()*y,M()*S,1+M()*3,1+M()*3)}_.fillStyle="rgba(40,25,10,.35)",_.fillRect(y*.26,0,y*.13,S),_.fillRect(y*.61,0,y*.13,S),_.fillStyle="rgba(110,130,60,.25)",_.fillRect(y*.46,0,y*.08,S)}),T=Wn(16,64,(_,y,S)=>{_.fillStyle="#d8232a",_.fillRect(0,0,y,S/2),_.fillStyle="#f4f4f0",_.fillRect(0,S/2,y,S/2)});for(let _ of[Jt,te,L])_.anisotropy=8;let j={asphalt:new Xe({map:Jt,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new Xe({map:te,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new Xe({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Xe({map:T,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=j;function It(_,y,S,M,F,U){let z=_.m,k=_.closed?z+1:z,W=new Float32Array(k*6),$=new Float32Array(k*4),ot=[];for(let rt=0;rt<k;rt++){let wt=rt%z,yt=_.pts[wt],ft=_.pts[(wt+1)%z],Ot=_.pts[(wt-1+z)%z],qt=ft.x-Ot.x,se=ft.z-Ot.z;!_.closed&&wt===0&&(qt=ft.x-yt.x,se=ft.z-yt.z),!_.closed&&wt===z-1&&(qt=yt.x-Ot.x,se=yt.z-Ot.z);let Qt=Math.hypot(qt,se)||1;qt/=Qt,se/=Qt;let ue=-se,be=qt,fn=_.ys[wt]+M;W.set([yt.x+ue*y,fn,yt.z+be*y,yt.x+ue*S,fn,yt.z+be*S],rt*6);let Se=rt<z?_.s[rt]:_.s[z-1]+Math.hypot(_.pts[0].x-_.pts[z-1].x,_.pts[0].z-_.pts[z-1].z);if($.set([0,Se/U,1,Se/U],rt*4),rt<k-1){let Qe=rt*2;ot.push(Qe,Qe+1,Qe+2,Qe+1,Qe+3,Qe+2)}}let st=new We;st.setAttribute("position",new $e(W,3)),st.setAttribute("uv",new $e($,2)),st.setIndex(ot),st.computeVertexNormals();let Mt=st.attributes.normal;for(let rt=0;rt<Mt.count;rt++)Mt.getY(rt)<0&&Mt.setXYZ(rt,-Mt.getX(rt),-Mt.getY(rt),-Mt.getZ(rt));let _t=new oe(st,F);return _t.receiveShadow=!0,_t}i.roadMeshes=[];for(let _ of i.roads){let y=_.width/2,S=_.surface==="dirt"?j.dirt:_.lines?j.asphalt:j.plain,M=It(_,-y,y,.06+_.idx*.004,S,12);i.group.add(M),i.roadMeshes.push(M),_.kerbs&&(i.group.add(It(_,-y-1.5,-y,.07,j.kerb,3)),i.group.add(It(_,y,y+1.5,.07,j.kerb,3)))}{let _=new Ye;for(let y of i.ramps){let S=Math.atan2(y.fx,y.fz),M=y.fx,F=y.fz,U=-y.fz,z=y.fx,k=y.w*.78,W=y.y+.06,$=8,ot=(_t,rt,wt)=>[y.x+M*_t+U*rt,W+wt,y.z+F*_t+z*rt],st=_t=>y.h*Math.pow(_t/y.len,1.25),Mt=(_t,rt,wt,yt,ft)=>{let Ot=[rt[0]-_t[0],rt[1]-_t[1],rt[2]-_t[2]],qt=[yt[0]-_t[0],yt[1]-_t[1],yt[2]-_t[2]],se=[Ot[1]*qt[2]-Ot[2]*qt[1],Ot[2]*qt[0]-Ot[0]*qt[2],Ot[0]*qt[1]-Ot[1]*qt[0]],Qt=Math.hypot(...se)||1;se=se.map(be=>be/Qt);let ue=[_t,rt,wt,yt].map(be=>_.vert(be[0],be[1],be[2],se[0],se[1],se[2],ft));_.quad(ue[0],ue[1],ue[2],ue[3])};for(let _t=0;_t<$;_t++){let rt=y.len*_t/$,wt=y.len*(_t+1)/$,yt=_t%2?on("#1c1c20"):on("#ffc21a");Mt(ot(rt,-k,st(rt)),ot(rt,k,st(rt)),ot(wt,k,st(wt)),ot(wt,-k,st(wt)),yt),Mt(ot(rt,k,0),ot(wt,k,0),ot(wt,k,st(wt)),ot(rt,k,st(rt)),on("#2a2a30")),Mt(ot(wt,-k,0),ot(rt,-k,0),ot(rt,-k,st(rt)),ot(wt,-k,st(wt)),on("#2a2a30"))}Mt(ot(y.len,k,0),ot(y.len,-k,0),ot(y.len,-k,y.h),ot(y.len,k,y.h),on("#c9252b"))}if(_.vc){let y=new oe(_.build(),new Xe({vertexColors:!0,roughness:.6}));y.castShadow=!0,y.receiveShadow=!0,i.group.add(y)}}{let _=new Ye;_.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),_.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let y=new Ye;y.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),y.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),y.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let S=[],M=[];for(let z of i.roads){if(z.surface==="dirt")continue;let k=z.width/2+1.2;for(let W=0;W<z.m;W+=6){let $=z.pts[W],ot=z.pts[(W+1)%z.m],st=ot.x-$.x,Mt=ot.z-$.z,_t=Math.hypot(st,Mt)||1,rt=-Mt/_t,wt=st/_t;for(let yt of[-1,1])S.push([$.x+rt*k*yt,Lt($.x+rt*k*yt,$.z+wt*k*yt)-.05,$.z+wt*k*yt,Math.atan2(-wt*yt,rt*yt)]);W%24===0&&(z.id.startsWith("town")||z.id==="auto"||z.id==="hwy"&&W%48===0)&&M.push([$.x+rt*(k+.8),Lt($.x+rt*(k+.8),$.z+wt*(k+.8))-.05,$.z+wt*(k+.8),Math.atan2(wt,-rt)])}}let F=(z,k,W,$)=>{let ot=new mi(z.build(),W,k.length),st=new Ze;return k.forEach((Mt,_t)=>{st.position.set(Mt[0],Mt[1],Mt[2]),st.rotation.set(0,Mt[3],0),st.updateMatrix(),ot.setMatrixAt(_t,st.matrix)}),ot.castShadow=$,ot.frustumCulled=!1,i.group.add(ot),ot},U=new Xe({vertexColors:!0,roughness:.7,metalness:.2});F(_,S,U,!1),i.lampMesh=F(y,M,U,!1),i.lamps=M}t(.45,"Planting trees"),await br();let gt=24,zt=(_,y)=>Math.floor(_/gt)*8192+Math.floor(y/gt);function Rt(_,y,S,M){let F=zt(_,y),U=i.colliders.get(F);U||i.colliders.set(F,U=[]),U.push([_,y,S,M?1:0])}i.collide=function(_,y,S,M){M.n=0;for(let F=-1;F<=1;F++)for(let U=-1;U<=1;U++){let z=i.colliders.get(zt(_+F*gt,y+U*gt));if(z)for(let k of z){let W=_-k[0],$=y-k[1],ot=Math.hypot(W,$),st=k[2]+S;if(ot<st&&ot>.001)return M.n++,M.x=W/ot,M.z=$/ot,M.pen=st-ot,M.tree=k[3],!0}}return!1};let X=ii(777),ut=new Ye,Pt=new Ye,B=new Ye,mt=new Ye,pt=new Ye,Ht=new Ye;ut.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let _=0;_<4;_++)ut.cyl(0,1.6+_*1.9,0,2.5-_*.5,.15,3.6,7,_%2?"#2e5a34":"#386840");Pt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Pt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Pt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Pt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),B.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let _=0;_<7;_++){let y=_/7*Pe;for(let S=0;S<3;S++){let M=.8+S*.9,F=7.4-S*.45;B.box(Math.cos(y)*M,F,Math.sin(y)*M,1.8,.07,.5,-y,"#3f8a3f")}}Ht.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),Ht.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),mt.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),mt.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),pt.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),pt.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Ut=new Xe({vertexColors:!0,roughness:.92,metalness:0}),Vt={value:0};i.treeTime=Vt,Ut.onBeforeCompile=_=>{_.uniforms.uTime=Vt,_.vertexShader=`uniform float uTime;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Ut;let q={pine:[ut,1],broad:[Pt,.9],palm:[B,1],cyp:[Ht,1],bush:[mt,1],rock:[pt,1]},le=400,At=new Map,ee=e==="low"?.45:e==="med"?.75:1;function ie(_,y,S,M,F,U){let z=Math.floor((y+1650)/le),k=Math.floor((S+1650)/le),W=z*100+k,$=At.get(W);$||At.set(W,$={}),($[_]=$[_]||[]).push([y,S,M,F,U])}let Ft=(_,y,S)=>{let M=Gt(_,y);return M.road>=0&&M.d<M.hw+S},Fe=Math.round(14e3*ee),dn=0;for(let _=0;_<Fe;_++){let y=(X()*2-1)*1550,S=(X()*2-1)*1550,M=Lt(y,S);if(M<1.6||Ft(y,S,8))continue;let F=!0;for(let st of i.plateaus)if(Yi(y-st.x,S-st.z)<st.r*.8&&X()<.96){F=!1;break}if(!F)continue;let U=Lt(y+3,S);if(Math.abs(U-M)/3>.7){X()<.5&&M>20&&ie("rock",y,S,.8+X()*1.6,X()*Pe,.8+X()*.4);continue}let k=n.fbm(y*.004+40,S*.004,3)*.5+.5,W=X(),$=null;if(M<11)W<.08*(1.2-M/11)?$="palm":W<.2&&($="bush");else if(M<120){let st=ln(.42,.62,k);W<.62*st+.03?$=k>.55&&W<.18?"cyp":X()<.45?"pine":"broad":W<.62*st+.12?$="bush":W>.995&&($="rock")}else M<230&&(W<.22*ln(230,120,M)+.02?$="pine":W>.97&&($="rock"));if(!$)continue;let ot=$==="bush"?.7+X()*.9:$==="rock"?.7+X()*1.8:.85+X()*.65;ie($,y,S,ot,X()*Pe,.82+X()*.3),dn++,$==="pine"||$==="broad"||$==="palm"||$==="cyp"?Rt(y,S,.55*ot,!0):$==="rock"&&Rt(y,S,1.2*ot,!1)}let Rn=(_,y,S)=>{for(let M of qe){let F=_-M[0],U=y-M[1];if(Math.abs(F)>30||Math.abs(U)>30)continue;let z=Math.cos(M[4]),k=Math.sin(M[4]);if(Math.abs(F*z-U*k)<M[2]/2+S&&Math.abs(F*k+U*z)<M[3]/2+S)return!0}return!1};function ci(){let _=new Ze,y=new $t,S={};for(let[M,F]of At)for(let U in F){let z=F[U].filter($=>!Ft($[0],$[1],1.6)&&!Rn($[0],$[1],4)),[k]=q[U],W=new mi(S[U]||(S[U]=k.build()),Ut,z.length);z.forEach(($,ot)=>{let[st,Mt,_t,rt,wt]=$;_.position.set(st,Lt(st,Mt)-.15,Mt),_.rotation.set(0,rt,0),_.scale.set(_t,_t*(.9+(wt-.8)*.5),_t),_.updateMatrix(),W.setMatrixAt(ot,_.matrix),y.setRGB(wt,wt*(.95+rt%1*.1),wt*.95),W.setColorAt(ot,y)}),W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),W.computeBoundingSphere(),W.castShadow=U!=="bush",W.receiveShadow=!1,i.group.add(W)}}i.treeCount=dn,t(.62,"Building the town"),await br();let wn=Wn(128,128,(_,y,S)=>{_.fillStyle="#fff",_.fillRect(0,0,y,S);for(let M=0;M<2;M++)for(let F=0;F<2;F++)_.fillStyle="#34445a",_.fillRect(14+M*56,22+F*56,34,34),_.fillStyle="#4a6080",_.fillRect(16+M*56,24+F*56,30,14),_.fillStyle="#e8e4da",_.fillRect(12+M*56,56+F*56-1,38,4)}),qn=Wn(128,128,(_,y,S)=>{_.fillStyle="#000",_.fillRect(0,0,y,S);let M=ii(3);for(let F=0;F<2;F++)for(let U=0;U<2;U++)M()<.55&&(_.fillStyle="#ffd68a",_.fillRect(16+F*56,24+U*56,30,30))}),ds=new Xe({vertexColors:!0,map:wn,emissiveMap:qn,emissive:new $t("#ffcf88"),emissiveIntensity:0,roughness:.85}),vi=new Xe({vertexColors:!0,roughness:.8});i.mats.windows=ds;let Bn=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],$i=["#b4533a","#a64a34","#c0603f","#8c4030"];i.items.land=[];let Jn=new Ye,Je=new Ye,qe=[];function Yn(_,y,S,M,F,U){{let wt=Math.cos(U),yt=Math.sin(U),ft=4;for(let Ot=-1;Ot<=1;Ot+=.5)for(let qt=-1;qt<=1;qt+=.5){let se=Ot*(S/2+ft),Qt=qt*(M/2+ft),ue=i.near(_+se*wt+Qt*yt,y-se*yt+Qt*wt);if(ue.road>=0&&ue.d<ue.hw+2.5)return!1}}let z=-1e9,k=1e9;{let wt=Math.cos(U),yt=Math.sin(U);for(let ft=-1;ft<=1;ft+=.5)for(let Ot=-1;Ot<=1;Ot+=.5){let qt=ft*S/2,se=Ot*M/2,Qt=Lt(_+qt*wt+se*yt,y-qt*yt+se*wt);Qt>z&&(z=Qt),Qt<k&&(k=Qt)}}if(z-k>3.2)return!1;let W=z,$=F*3.3+.6,ot=Bn[X()*Bn.length|0],st=$i[X()*$i.length|0],Mt=k-.7,_t=W+$-.3;Jn.box(_,(Mt+_t)/2,y,S,_t-Mt,M,U,ot,6.6),Je.roof(_,W+$-.35,y,S,M,2+X()*1.4,U,st,.45),qe.push([_,y,S,M,U]);{let wt=Math.cos(U),yt=Math.sin(U),ft=(Qt,ue)=>[_+Qt*wt+ue*yt,y-Qt*yt+ue*wt],Ot=["#c9252b","#2f6fb0","#2e8b57","#e0a21b","#8a3cff"],qt=Ot[X()*Ot.length|0];if(S>11&&F>=1)for(let Qt of[-1,1]){let[ue,be]=ft(0,Qt*(M/2+.9));Je.box(ue,W+3.3,be,S*.8,.22,1.9,U,qt)}let se=ft(S*.22,M*.12);if(Je.box(se[0],W+$+.9,se[1],1.1,3.2,1.1,U,"#6b5a50"),F>=3){let Qt=ft(-S*.2,-M*.15);Je.box(Qt[0],W+$+.7,Qt[1],2.6,1.6,2.6,U,"#7d7f86"),Je.cyl(Qt[0]+2.4,W+$,Qt[1],1.1,1.1,2.2,10,"#9a7a52")}}let rt=Math.max(1,Math.round(Math.max(S,M)/8));for(let wt=0;wt<rt;wt++){let yt=(wt+.5)/rt-.5,ft=Math.cos(U)*(S>=M?yt*S:0)+Math.sin(U)*(S>=M?0:yt*M),Ot=-Math.sin(U)*(S>=M?yt*S:0)+Math.cos(U)*(S>=M?0:yt*M);Rt(_+ft,y+Ot,Math.min(S,M)*.5+1.5,!1)}}{let _=Math.cos(l.rot),y=Math.sin(l.rot),S=(W,$)=>[l.x+W*_-$*y,l.z+W*y+$*_],M=[-D,-60,170,D],F=[-C,0,C];for(let W=0;W<M.length-1;W++)for(let $=0;$<F.length-1;$++){let ot=M[W]+15,st=M[W+1]-15,Mt=F[$]+15,_t=F[$+1]-15;for(let rt=ot;rt<st-14;rt+=24+X()*8)for(let wt of[Mt+8,_t-8]){if(X()<.12)continue;let[yt,ft]=S(rt+11,wt);Yn(yt,ft,16+X()*6,12+X()*5,1+(X()*4|0),-l.rot)}for(let rt=Mt+28;rt<_t-30;rt+=24+X()*8)for(let wt of[ot+8,st-8]){if(X()<.15)continue;let[yt,ft]=S(wt,rt+11);Yn(yt,ft,12+X()*4,16+X()*6,1+(X()*4|0),-l.rot)}if(X()<.7){let[rt,wt]=S((ot+st)/2,(Mt+_t)/2);for(let yt=0;yt<5;yt++){let ft=rt+(X()-.5)*30,Ot=wt+(X()-.5)*20;ie("broad",ft,Ot,.8+X()*.4,X()*Pe,.9),Rt(ft,Ot,.6,!0)}}}let[U,z]=S(55,108),k=Lt(U,z);Jn.box(U,k+17,z,8,34,8,0,"#e4d4b2",8),Je.roof(U,k+34,z,8,8,7,0,"#9a3f2c",.6),Je.box(U,k+30.5,z,5,3,5,0,"#b8a888"),Rt(U,z,6,!1),i.items.tower=[U,z]}for(let _=0;_<26;_++)for(let y=0;y<30;y++){let S=X()*Pe,M=300+X()*950,F=Math.cos(S)*M,U=Math.sin(S)*M,z=Lt(F,U);if(!(z<9||z>90||Ft(F,U,20))&&!i.plateaus.some(k=>Yi(F-k.x,U-k.z)<k.r+40)&&!(Math.abs(Lt(F+6,U)-z)>2||Math.abs(Lt(F,U+6)-z)>2)){Yn(F,U,11+X()*4,8+X()*3,1+(X()<.3?1:0),X()*Pe);for(let k=0;k<4;k++)ie("cyp",F+12+k*4,U+12,1,0,1);break}}{let _=Math.cos(l.rot),y=Math.sin(l.rot),S=(U,z)=>[l.x+U*_-z*y,l.z+U*y+z*_],M=[-D,-60,170,D],F=[-C,0,C];for(let U=0;U<3;U++)for(let z=0;z<2;z++){let k=M[U]+50,W=M[U+1]-50,$=F[z]+55,ot=F[z+1]-55,st=U===1?1:0;for(let Mt=k;Mt<W-10;Mt+=34+X()*8)for(let _t=$;_t<ot-10;_t+=36+X()*8){if(X()<.15)continue;let[rt,wt]=S(Mt+8,_t+8);Math.hypot(rt-i.items.tower[0],wt-i.items.tower[1])<26||Yn(rt,wt,15+X()*8,14+X()*8,st?3+(X()*6|0):1+(X()*4|0),-l.rot)}}{let[U,z]=S(55,-108),k=Lt(U,z);Je.cyl(U,k,z,7.5,7.5,.9,24,"#bdb6a6"),Je.cyl(U,k+.9,z,6.4,6.4,.2,24,"#4a9bd0"),Je.cyl(U,k,z,1.6,1,3.6,12,"#cfc8b8"),Je.cyl(U,k+3.4,z,3.2,3.2,.4,16,"#cfc8b8"),Je.cyl(U,k+3.8,z,.5,.2,1.6,8,"#cfc8b8"),Rt(U,z,8.5,!1),i.items.land.push({id:"fountain",name:"Piazza della Fontana",x:U,z})}for(let U of i.roads)if(U.id.startsWith("town"))for(let z=4;z<U.m-2;z+=6){let k=U.pts[z],W=U.pts[(z+1)%U.m],$=W.x-k.x,ot=W.z-k.z,st=Math.hypot($,ot)||1,Mt=-ot/st,_t=$/st,rt=U.width/2+4.2;for(let wt of[-1,1]){let yt=k.x+Mt*rt*wt,ft=k.z+_t*rt*wt;qe.some(Ot=>Math.abs(Ot[0]-yt)<14&&Math.abs(Ot[1]-ft)<14&&(()=>{let qt=yt-Ot[0],se=ft-Ot[1],Qt=Math.cos(Ot[4]),ue=Math.sin(Ot[4]);return Math.abs(qt*Qt-se*ue)<Ot[2]/2+1.5&&Math.abs(qt*ue+se*Qt)<Ot[3]/2+1.5})())||(X()<.7?(ie("broad",yt,ft,.65+X()*.25,X()*Pe,.9),Rt(yt,ft,.5,!0)):Je.box(yt,Lt(yt,ft)+.5,ft,.5,.9,2.2,Math.atan2(Mt,_t),"#6b4a2e"))}}}{let _=[.07,.19,.31,.46,.62,.78,.9];for(let y of _){let S=Math.floor(y*d.m),M=d.pts[S],F=d.pts[(S+3)%d.m],U=F.x-M.x,z=F.z-M.z,k=Math.hypot(U,z)||1,W=U/k,$=z/k,ot=-M.x,st=-M.z,Mt=Math.hypot(ot,st)||1,_t=-$,rt=W;_t*ot+rt*st<0&&(_t=-_t,rt=-rt);let wt=Math.atan2(W,$),yt=0;for(let ft=-4;ft<=4&&yt<12;ft++)for(let Ot of[0,1]){let qt=24+Ot*22+X()*6,se=M.x+W*ft*17+_t*qt,Qt=M.z+$*ft*17+rt*qt,ue=Lt(se,Qt);if(ue<4||ue>95||i.plateaus.some(fn=>Yi(se-fn.x,Qt-fn.z)<fn.r+30)||Math.abs(Lt(se+7,Qt)-ue)>2.4||Math.abs(Lt(se,Qt+7)-ue)>2.4||X()<.18)continue;let be=qe.length;Yn(se,Qt,8+X()*5,8+X()*4,1+(X()<.35?1:0),wt+(X()-.5)*.25),qe.length>be&&(yt++,X()<.6&&ie("cyp",se+6,Qt+6,.9,0,1))}yt>2&&i.items.land.push({id:"vil"+y,name:["Borgo Rosa","San Dueck","Porto Vecchio","Casa Mare","Le Dune","Villa Sole","Monte Alto"][_.indexOf(y)],x:M.x+_t*40,z:M.z+rt*40})}}{let _=new Ye;for(let M of[.14,.4,.68,.86]){let F=Math.floor(M*d.m),U=d.pts[F],z=d.pts[(F+3)%d.m],k=z.x-U.x,W=z.z-U.z,$=Math.hypot(k,W)||1,ot=k/$,st=W/$,Mt=Math.atan2(ot,st),_t=-st,rt=ot;_t*-U.x+rt*-U.z<0&&(_t=-_t,rt=-rt);let wt=d.width/2+16,yt=U.x+_t*wt,ft=U.z+rt*wt,Ot=Lt(yt,ft);if(Ot<4||Math.abs(Lt(yt+8,ft)-Ot)>2||Math.abs(Lt(yt,ft+8)-Ot)>2)continue;let qt=Math.cos(Mt),se=Math.sin(Mt),Qt=(ue,be)=>[yt+ue*qt+be*se,ft-ue*se+be*qt];{let ue=d.width/2,be=ue+(wt-ue)/2+4,fn=U.x+_t*be,Se=U.z+rt*be;_.box(fn,Ot-1.2,Se,wt-ue+8,2.9,24,Mt,"#4a4c52")}for(let[ue,be]of[[-7,-3],[7,-3],[-7,3],[7,3]]){let[fn,Se]=Qt(ue,be);_.box(fn,Ot+2.6,Se,.5,5.2,.5,Mt,"#e8e8e8")}_.box(yt,Ot+5.4,ft,17,.5,9,Mt,"#e8e8e8"),_.box(yt,Ot+5.75,ft,17.2,.3,9.2,Mt,"#c9252b");for(let ue of[-3.5,3.5]){let[be,fn]=Qt(ue,0);_.box(be,Ot+.6,fn,.9,1.2,1.8,Mt,"#d8d8d8"),_.box(be,Ot+1,fn,.95,.5,1.4,Mt,"#e0a21b")}{let[ue,be]=Qt(0,11);_.box(ue,Ot+2,be,14,4,6,Mt,"#e9e1cc"),_.box(ue,Ot+4.2,be,14.6,.5,6.6,Mt,"#c9252b"),_.box(ue,Ot+1.4,be-0,12,1.6,.2+6.05,Mt,"#4a6a88"),Rt(ue,be,6,!1)}{let[ue,be]=Qt(-12,0);_.box(ue,Ot+5,be,.5,10,.5,Mt,"#555"),_.box(ue,Ot+10,be,3,3.4,.5,Mt,"#c9252b")}i.items.land.push({id:"gas"+M,name:"Stazione di servizio",x:yt,z:ft})}let y=["#f2c230","#2f6fb0","#c9252b","#2e8b57","#ff7a1a","#8a3cff"];for(let M=0;M<18;M++){let F=(M+.37)/18,U=Math.floor(F*d.m),z=d.pts[U],k=d.pts[(U+3)%d.m],W=k.x-z.x,$=k.z-z.z,ot=Math.hypot(W,$)||1,st=W/ot,Mt=$/ot,_t=Math.atan2(st,Mt),rt=-Mt,wt=st;X()<.5&&(rt=-rt,wt=-wt);let yt=d.width/2+7+X()*3,ft=z.x+rt*yt,Ot=z.z+wt*yt,qt=Lt(ft,Ot);if(qt<3||Ft(ft,Ot,3.5))continue;let se=y[X()*y.length|0],Qt=_t+Math.PI/2;_.box(ft,qt+2.5,Ot,.4,7.4,.4,0,"#444"),_.box(ft,qt+7.2,Ot,9,4.2,.35,_t+(rt*Mt-wt*st>0,0),"#2a2d34"),_.box(ft,qt+7.2,Ot,8.4,3.6,.4,_t,se),_.box(ft,qt+7.2,Ot,5,.5,.45,_t,"#fff")}{let M=Math.PI*.55,F=1700;for(;F>300&&!(r(Math.cos(M)*F,Math.sin(M)*F)>=1);F-=3);let U=Math.cos(M)*(F-60),z=Math.sin(M)*(F-60),k=M+Math.PI/2,W=["#c9252b","#2f6fb0","#e0a21b","#2e8b57","#d8d8d0","#8a3cff"],$=Math.cos(k),ot=Math.sin(k),st=(_t,rt)=>[U+_t*$+rt*ot,z-_t*ot+rt*$],Mt=Lt(U,z);if(Mt>1&&!Ft(U,z,40)){for(let wt=0;wt<6;wt++)for(let yt=0;yt<3;yt++){let ft=(X()*3|0)+1;for(let Ot=0;Ot<ft;Ot++){let[qt,se]=st(wt*6.4-16,yt*2.9-8);_.box(qt,Mt+1.4+Ot*2.7,se,6.1,2.6,2.5,k,W[X()*W.length|0])}}Rt(...st(0,-6),14,!1);for(let wt of[-1,1]){let[yt,ft]=st(-22,wt*9);_.box(yt,Mt+9,ft,1,18,1,k,"#f2c230")}let[_t,rt]=st(-22,0);_.box(_t,Mt+18,rt,1.2,1.2,28,k+Math.PI/2,"#f2c230"),i.items.land.push({id:"harbour",name:"Porto Container",x:U,z})}}let S=new oe(_.build(),new Xe({vertexColors:!0,roughness:.7}));S.castShadow=!0,S.receiveShadow=!0,i.group.add(S)}let yi=new oe(Jn.build(),ds);yi.castShadow=!0,yi.receiveShadow=!0,i.group.add(yi),vi.side=An;let pn=new oe(Je.build(),vi);pn.castShadow=!0,i.group.add(pn),ci(),t(.75,"Raising landmarks"),await br();let Ke=new Ye,wr=[];{let y=1700;for(;y>300&&!(r(Math.cos(.25)*y,Math.sin(.25)*y)>=5);y-=3);let S=Math.cos(.25)*(y-6),M=Math.sin(.25)*(y-6),F=Math.max(Lt(S,M),3);for(let U=0;U<6;U++)Ke.cyl(S,F+U*6.5,M,5.2-U*.42,4.8-U*.42,6.5,12,U%2?"#f4f4f0":"#c9252b");Ke.cyl(S,F+39,M,4.2,4.2,1,12,"#2a2a30"),Ke.cyl(S,F+40,M,2.6,2.6,4,12,"#ffe9a0"),Ke.cyl(S,F+44,M,4,.2,2.4,12,"#c9252b"),Rt(S,M,5.5,!1),i.items.lighthouse=[S,F+42,M],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:S,z:M})}{let _=0,y=0,S=-1;for(let F=0;F<4e3;F++){let U=(X()-.5)*700,z=(X()-.5)*700,k=r(U,z);k>S&&(S=k,_=U,y=z)}let M=S;for(let F=0;F<10;F++){let U=6-F*.45;Ke.box(_,M+F*5+2.5,y,U,5,U,0,F%2?"#dcdcdc":"#c9252b")}Ke.cyl(_,M+50,y,.4,.1,14,6,"#aaaaaa"),Ke.box(_+6,M+1.5,y,7,3,7,.3,"#8a8478"),Rt(_,y,4,!1),i.items.tower2=[_,M+62,y],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:_,z:y}),i.items.summit=[_,M,y]}for(let _=0;_<400;_++){let y=X()*Pe,S=500+X()*600,M=Math.cos(y)*S,F=Math.sin(y)*S,U=Lt(M,F);if(!(U<25||U>80||Ft(M,F,25)||Math.abs(Lt(M+8,F)-U)>3)){Ke.cyl(M,U,F,4.2,2.6,11,10,"#efe6d2"),Ke.cyl(M,U+11,F,3.2,.1,3.2,10,"#8c4030"),Rt(M,F,4.5,!1),i.items.windmill=[M,U+9,F],i.items.land.push({id:"windmill",name:"Il Mulino",x:M,z:F});break}}{for(let U=0;U<600;U++){let z=X()*Pe,k=700+X()*400,W=Math.cos(z)*k,$=Math.sin(z)*k,ot=Lt(W,$);if(!(ot<30||ot>70||Ft(W,$,30)||Math.abs(Lt(W+14,$)-ot)>2||Math.abs(Lt(W,$+14)-ot)>2)){Yn(W,$,26,14,3,.4),Ke.box(W+17,ot+1,$+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:W,z:$});break}}let _=Math.PI*.55,y=1700;for(;y>300&&!(r(Math.cos(_)*y,Math.sin(_)*y)>=1);y-=3);let S=Math.cos(_)*y,M=Math.sin(_)*y,F=Math.atan2(Math.sin(_),Math.cos(_));for(let U=0;U<14;U++)Ke.box(S+Math.cos(_)*U*3,1,M+Math.sin(_)*U*3,3,.4,5,-F+Math.PI/2,"#8a6a46"),U%3===0&&Ke.cyl(S+Math.cos(_)*U*3+2,-1,M+Math.sin(_)*U*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:S,z:M})}let Ii=new oe(Ke.build(),new Xe({vertexColors:!0,roughness:.75}));if(Ii.castShadow=!0,Ii.receiveShadow=!0,i.group.add(Ii),i.items.windmill){let _=new Ye;for(let U=0;U<4;U++){let z=U*Math.PI/2;_.box(Math.cos(z)*5,Math.sin(z)*5,0,1.2,9,.15,0,"#f3ecd8")}let y=new oe(_.build(),new Xe({vertexColors:!0})),[S,M,F]=i.items.windmill;y.position.set(S,M,F+3.4),i.group.add(y),i.windmillBlades=y}{let _=new Ye,y=A.pts[0],S=A.pts[3],M=S.x-y.x,F=S.z-y.z,U=Math.atan2(M,F),z=A.ys[0],k=Math.cos(U),W=-Math.sin(U),$=A.width/2+3;for(let yt of[-1,1])_.box(y.x+k*$*yt,z+4.5,y.z+W*$*yt,1.2,9,1.2,U,"#2a2d34");_.box(y.x,z+9.2,y.z,$*2+1.2,1.8,1.4,U,"#c9252b"),_.box(y.x,z+8.2,y.z,$*2+1,.4,1.2,U,"#f4f4f0");for(let yt=0;yt<3;yt++){let ft=A.pts[12+yt*9].x,Ot=A.pts[12+yt*9].z}let ot=A.pts[10],st=A.pts[11],Mt=Math.atan2(st.x-ot.x,st.z-ot.z),_t=Math.cos(Mt),rt=-Math.sin(Mt);for(let yt=0;yt<6;yt++)_.box(ot.x+_t*(-$-12-yt*2.2),z+1+yt*1.3,ot.z+rt*(-$-12-yt*2.2),2.2,2+yt*1.3,46,Mt,yt%2?"#2f5fa8":"#c9252b");let wt=new oe(_.build(),new Xe({vertexColors:!0,roughness:.6}));wt.castShadow=!0,i.group.add(wt),i.startGantry=[y.x,z,y.z];for(let yt=0;yt<6;yt++)for(let ft=0;ft<46;ft+=2);Rt(ot.x+_t*(-$-16),ot.z+rt*(-$-16),6,!1)}let fs=(()=>{let y=new Float32Array(65536),S=Yl(31);for(let k=0;k<256;k++)for(let W=0;W<256;W++){let $=W/256*Pe,ot=k/256*Pe;y[k*256+W]=S.fbm(Math.cos($)*2.2+5,Math.sin($)*2.2+Math.cos(ot)*2.2,4)+S.fbm(Math.sin(ot)*2.6,Math.cos(ot)*2.6+Math.sin($)*1.7,3)*.6}let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),U=F.createImageData(256,256);for(let k=0;k<256;k++)for(let W=0;W<256;W++){let $=y[k*256+(W+1)%256]-y[k*256+(W+256-1)%256],ot=y[(k+1)%256*256+W]-y[(k+256-1)%256*256+W],st=Math.hypot($*6,ot*6,1),Mt=(k*256+W)*4;U.data[Mt]=($*6/st*.5+.5)*255,U.data[Mt+1]=(ot*6/st*.5+.5)*255,U.data[Mt+2]=(1/st*.5+.5)*255,U.data[Mt+3]=255}F.putImageData(U,0,0);let z=new bs(M);return z.wrapS=z.wrapT=es,z.repeat.set(220,220),z.anisotropy=8,z})(),Li=fs.clone();Li.repeat.set(70,70),Li.needsUpdate=!0;let hi=new is({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:fs,normalScale:new Kt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Kn=new oe(new Vn(14e3,14e3),hi);Kn.rotation.x=-Math.PI/2,Kn.position.y=$l,Kn.receiveShadow=!0,i.group.add(Kn),i.sea=Kn,i.mats.sea=hi,i.seaTex=[fs,Li];let E=new oe(new Vn(14e3,14e3),new en({color:535360}));E.rotation.x=-Math.PI/2,E.position.y=-60,i.group.add(E),t(.9,"Placing the events"),await br();{let _=Math.floor(d.m*.285),y=d.pts[_],S=d.pts[_+3];i.spawn={x:y.x,z:y.z,yaw:Math.atan2(S.x-y.x,S.z-y.z)}}i.size=jt,i.near=Gt;{let _={};for(let[y,S]of i.colliders){let M=S.filter(F=>{let U=i.near(F[0],F[1]);return!(U.road>=0&&U.d<U.hw+F[2]+2.2)});M.length?_[y]=M:i.colliders.delete(y),M.length&&i.colliders.set(y,M)}}return i.addCollider=Rt,i}var cn=s=>new $t(s),c_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",h_=`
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
}`;function $d(s,t){let e={uSun:{value:new Y(0,1,0)},uMoon:{value:new Y(0,-1,0)},uZen:{value:cn("#2f6fc4")},uHor:{value:cn("#9cc7ee")},uCloudLit:{value:cn("#ffffff")},uCloudDark:{value:cn("#8a94a8")},uSunCol:{value:cn("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new an({uniforms:e,vertexShader:c_,fragmentShader:h_,side:yn,depthWrite:!1,depthTest:!1,fog:!1}),i=new oe(new cr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new vs,a=new oe(new cr(100,32,16),n);r.add(a);let o=new xr(t),l=null,c="",h={night:[cn("#03050d"),cn("#080d1c")],dusk:[cn("#27386a"),cn("#ff8a52")],day:[cn("#2a68c0"),cn("#a6cdf0")]};function f(p,u,d,m,g,x){e.uTime.value+=m;let w=(p-6)/24*Pe,I=Math.cos(w),A=Math.sin(w),D=new Y(I*.82,A,I*.57).normalize(),C=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let v=ln(-.06,.32,C),R=he(1-Math.abs(C-.02)/.2,0,1),H=1-ln(-.22,.02,C),P=new $t().copy(h.night[0]).lerp(h.dusk[0],1-H).lerp(h.day[0],v),G=new $t().copy(h.night[1]).lerp(h.dusk[1],he(1-H,0,1)*(1-v*.55)).lerp(h.day[1],v);G.lerp(cn("#ff7f45"),R*.45*(1-d*.7));let V=cn("#7d8794").multiplyScalar(.25+.75*v);P.lerp(V,d*.75),G.lerp(V.clone().multiplyScalar(1.15),d*.8),e.uZen.value.copy(P),e.uHor.value.copy(G),e.uNight.value=H,e.uCloud.value=u,e.uRain.value=d,e.uSunCol.value.copy(cn("#ffe6b8")).lerp(cn("#ff9a55"),he(1-C*3.2,0,1)),e.uCloudLit.value.copy(cn("#ffffff")).lerp(cn("#ffb27a"),R*.8).multiplyScalar(.15+.85*v+.12*H),e.uCloudDark.value.copy(cn("#7e889c")).lerp(cn("#6a4a5a"),R*.5).multiplyScalar(.12+.88*v+.05*H),i.position.copy(g);let K=Math.round(p*3)+"|"+Math.round(d*4)+"|"+Math.round(u*3);if(x||K!==c){c=K;let O=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,O&&O.dispose()}return{sun:D,e:C,day:v,dusk:R,night:H,zen:P,hor:G}}return{update:f,uniforms:e,dome:i}}function Zd(s,t,e){let n=new oa(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new ia(11192575,4866096,.35);s.add(a),s.fog=new Vr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=Es;let o=150/i,l=new Y;function c(h,f,p){let u=h.e>-.1,d=u?h.sun:h.sun.clone().multiplyScalar(-1),m=3.4*ln(-.04,.3,h.e)*(1-f*.65),g=.95*h.night*(1-f*.4);n.intensity=Math.max(m,g)+1e-4,n.color.copy(cn("#fff0d6")).lerp(cn("#ff9d5c"),he(1-h.e*3.4,0,1)*(u?1:0)).lerp(cn("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(d,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(cn("#ffffff"),.45),a.groundColor.copy(cn("#4a4030")).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=Oe(150,40,f),s.fog.far=Oe(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var u_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,d_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",Pa=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new We;i.setAttribute("position",new $e(this.pos,3).setUsage(hs)),i.setAttribute("aSize",new $e(this.size,1).setUsage(hs)),i.setAttribute("aAlpha",new $e(this.alpha,1).setUsage(hs)),i.setAttribute("aColor",new $e(this.color,3).setUsage(hs)),this.uniforms={uScale:{value:600}},this.mat=new an({uniforms:this.uniforms,vertexShader:u_,fragmentShader:d_,transparent:!0,depthWrite:!1,blending:n?Nn:ls}),this.pts=new $r(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let d=this.head;this.head=(this.head+1)%this.max,this.pos[d*3]=t,this.pos[d*3+1]=e,this.pos[d*3+2]=n,this.vel[d*3]=i,this.vel[d*3+1]=r,this.vel[d*3+2]=a,this.life[d]=o,this.max_[d]=o,this.s0[d]=l,this.s1[d]=c,this.a0[d]=f,this.grav[d]=p,this.drag[d]=u,this.color[d*3]=h[0],this.color[d*3+1]=h[1],this.color[d*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Oe(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},Zl=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new We;i.setAttribute("position",new $e(this.p,3).setUsage(hs)),i.setAttribute("color",new $e(this.c,4).setUsage(hs)),i.setIndex(n),this.geo=i,this.mesh=new oe(i,new en({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,d=c.hx*o,m=-a*o,g=r*o;this.p.set([c.x-u,c.y+.04,c.z-d,c.x+u,c.y+.04,c.z+d,e-m,n+.04,i-g,e+m,n+.04,i+g],f);for(let x=0;x<4;x++)this.c[p+x*4]=.02,this.c[p+x*4+1]=.02,this.c[p+x*4+2]=.03,this.c[p+x*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function Jd(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=ii(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new We;r.setAttribute("position",new $e(e,3)),r.setAttribute("aEnd",new $e(n,1));let a={uTime:{value:0},uCam:{value:new Y},uRain:{value:0},uVel:{value:new Y}},o=new an({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new Yr(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function Qd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new We;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Kd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][p]);let d=Kd(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Kd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $e(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);o.setComponent(p+f,d,m)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Fn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],tf=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],ef=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],Ia=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),Ch=(s,t)=>s.speed*Ia(t||[]).eng;var hn={};function f_(){if(hn.ok)return hn;let s=(e,n)=>{let i=new ti(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};hn.tireM=new Xe({color:1381655,roughness:.92,metalness:0}),hn.rimM=new Xe({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),hn.discM=new Xe({color:526346,roughness:.5,metalness:.4}),hn.glassM=new is({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),hn.trimM=new ea({vertexColors:!0}),hn.headM=new en({color:new $t(1.6,1.55,1.3),toneMapped:!1}),hn.arch=new en({color:328966}),hn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new Kt(o,l*n));n<0&&r.reverse();let a=new jr(r,i);return a.rotateZ(-Math.PI/2),a};return hn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(hn.wg[a])return hn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let g=0;g<p;g++){let x=new Gi(l*.34,o*.82,o*(r?.2:.14));x.translate(i*l*.72,o*.5,0),x.rotateX(g/p*Pe),f.push(x)}let u=new ti(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let d=Qd(f.map(g=>{let x=g.index?g.toNonIndexed():g;return x.deleteAttribute("uv"),x})),m=new ti(o*.82,o*.82,.035,26);return m.rotateZ(Math.PI/2),m.translate(-i*l*.1,0,0),hn.wg[a]={tire:c,rim:d,disc:m},hn.wg[a]},hn.rubber=new Xe({color:1710620,roughness:.9,metalness:0}),hn.alloy=new Xe({color:12173514,roughness:.22,metalness:.95,side:An}),hn.caliper=new Xe({color:14163996,roughness:.5,metalness:.2}),hn.discM=new Xe({color:5593182,roughness:.45,metalness:.8}),hn.archIn=new en({color:328966,side:yn}),hn.glow=Wn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),hn.beam=Wn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),hn.ok=!0,hn}function Kl(s,t,e={}){let n=f_(),i=new Cn,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new en({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new is({color:new $t(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,d=l*.56,m=s.spoiler>=3,g=(Wt,ne,jt)=>{let Re=(_e,ye,Me,Ie)=>{let Ee=ne[_e],kt=ne[ye],Ae=ne[Me],ge=ne[Ie],Z=kt[0]-Ee[0],vn=kt[1]-Ee[1],ke=kt[2]-Ee[2],Be=ge[0]-Ee[0],lt=ge[1]-Ee[1],de=ge[2]-Ee[2],Jt=vn*de-ke*lt,te=ke*Be-Z*de,L=Z*lt-vn*Be,T=Math.hypot(Jt,te,L)||1;Jt/=T,te/=T,L/=T;let j=(Ee[0]+Ae[0])/2,It=(Ee[1]+Ae[1])/2,gt=(Ee[2]+Ae[2])/2,zt=ne.reduce((Pt,B)=>Pt+B[0],0)/8,Rt=ne.reduce((Pt,B)=>Pt+B[1],0)/8,X=ne.reduce((Pt,B)=>Pt+B[2],0)/8;(j-zt)*Jt+(It-Rt)*te+(gt-X)*L<0&&(Jt=-Jt,te=-te,L=-L,[ye,Ie]=[Ie,ye]);let ut=[_e,ye,Me,Ie].map(Pt=>Wt.vert(ne[Pt][0],ne[Pt][1],ne[Pt][2],Jt,te,L,jt));Wt.quad(ut[0],ut[1],ut[2],ut[3])};Re(0,1,2,3),Re(4,5,6,7),Re(0,1,5,4),Re(1,2,6,5),Re(2,3,7,6),Re(3,0,4,7)},x=(Wt,ne,jt,Re,_e,ye,Me,Ie,Ee=0)=>[[-jt,Me,Wt],[jt,Me,Wt],[jt,Me,ne],[-jt,Me,ne],[-ye,Ie,Re],[ye,Ie,Re],[ye,Ie,_e],[-ye,Ie,_e]],w=new Ye,I="#ffffff";g(w,x(-a,a,o*.98,-a,a-.07,o*.94,u,d),I),g(w,x(a*.35,a,o*.97,a*.35,a-.05,o*.9,d-.02,d+.05-(m?.12:.03)),I);let A=-a*.08-(m?.1:0),D=s.cabLen/2,C=l,v=d+.04,R=new Ye;g(R,x(A-D-.18,A+D+.42,o*.9,A-D+.12,A+D-.28-(m?.25:0),o*.74,v,C),"#0d1118");let P=new Ye;P.box(0,C+.025,A-.05-(m?.05:0),o*1.42,.06,A+D-.28-(m?.25:0)-(A-D+.12)+.28,0,I);let G=new oe(w.build(),p);G.geometry.deleteAttribute("color"),G.castShadow=!f,i.add(G);let V=new oe(R.build(),f?p:n.glassM);V.geometry.deleteAttribute("color"),V.castShadow=!f,i.add(V);let K=new oe(P.build(),p);K.geometry.deleteAttribute("color"),K.castShadow=!f,i.add(K);let O=f?p:n.trimM,Q=new Ye,it="#0e0f12",et="#2a2d33",bt="#b8bec8",at=d;Q.box(0,u+.05,a-.06,o*1.96,.13,.16,0,it),Q.box(0,u+.08,-a+.06,o*1.96,.16,.16,0,it),Q.box(0,u-.02,a+.02,o*1.9,.05,.3,0,et),Q.box(0,u+.04,0,o*2,.1,r*.78,0,it),Q.box(0,d-.17,a+.005,o*.8,.16,.04,0,et);for(let Wt=0;Wt<3;Wt++)Q.box(0,d-.2+Wt*.05,a+.025,o*.7,.012,.01,0,bt);for(let Wt of[-1,1])Q.box(Wt*o*.7,u+.05,-a-.05,.12,.12,.2,0,bt),Q.box(Wt*(o*.88+.06),v+.02,A+D*.82,.13,.1,.17,0,it);if(s.spoiler>=1){let Wt=s.spoiler===1?.12:.34+.04*s.spoiler,ne=o*(s.spoiler===1?1.5:1.9);for(let jt of[-1,1])Q.box(jt*o*.62,d+Wt*.45,-a+.3,.07,Wt,.18,0,it);Q.box(0,d+Wt*.9,-a+.3,ne,.05,.3,0,it)}let xt=new oe(Q.build(),O);i.add(xt);let Et=new Ye;for(let Wt of[-1,1])Et.box(Wt*o*.66,d-.07,a+.012,o*.5,.075,.05,0,I),Et.box(Wt*o*.66,d-.17,a+.01,o*.34,.03,.05,0,I);m&&Et.box(0,d-.07,a+.015,o*.5,.025,.04,0,I);let Nt=new oe(Et.build(),f?p:n.headM);i.add(Nt);let dt=f?p:new en({color:new $t(.7,.02,.02),toneMapped:!1}),nt=new Ye;nt.box(0,d-.05,-a-.012,o*1.7,.06,.04,0,I);for(let Wt of[-1,1])nt.box(Wt*o*.72,d-.12,-a-.012,o*.46,.1,.04,0,I);let vt=new oe(nt.build(),dt);i.add(vt);let Ct=new Ye;Ct.box(0,u+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new oe(Ct.build(),O));let St=[];if(!f){let Wt=(jt,Re,_e,ye,Me,Ie,Ee,kt)=>{let Ae=new oe(new Vn(_e,ye),new en({map:jt,color:Re,transparent:!0,opacity:0,depthWrite:!1,blending:Nn,toneMapped:!1,side:An,fog:!1}));return Ae.position.set(Me,Ie,Ee),Ae.rotation.set(kt,0,0),Ae.renderOrder=3,i.add(Ae),Ae},ne=new $t(t).multiplyScalar(1.6);St.push([Wt(n.glow,ne,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let jt of[-1,1])St.push([Wt(n.beam,new $t(1,.96,.82),2.6,15,jt*o*.58,.55,a+7.2,-Math.PI/2),.5]),St.push([Wt(n.glow,new $t(1,.95,.8),1.2,1.2,jt*o*.62,at-.36,a+.2,0),.8]),St.push([Wt(n.glow,new $t(1,.08,.05),1.4,.9,jt*o*.7,at-.15,-a-.15,0),.9,1])}let Tt=[],Gt=r*.34,me=o*.99-h*.5+.09;for(let Wt of[1,-1])for(let ne of[1,-1]){let jt=ne*Gt*(ne>0?1.04:1),Re=new Cn,_e=new Cn;Re.position.set(Wt*me,c,jt),Re.add(_e);let ye=n.getWheel(c,h,Wt,s.spoiler>=2),Me=new oe(ye.tire,f?p:n.rubber),Ie=new oe(ye.rim,f?p:n.alloy);if(Me.castShadow=!f,_e.add(Me,Ie),!f){_e.add(new oe(ye.disc,n.discM));let Ee=new oe(new Gi(.07,c*.55,c*.5),n.caliper);Ee.position.set(-Wt*h*.1,0,c*.42),Re.add(Ee);let kt=new oe(new Ss(c*1.2,28),n.arch);kt.rotation.y=Wt*Math.PI/2,kt.position.set(Wt*(o*.99+.012),c,jt),i.add(kt)}i.add(Re),Tt.push({pivot:Re,spin:_e,front:ne>0,x:Wt*me,z:jt,r:c})}return{group:i,wheels:Tt,wr:c,body:p,tail:dt,def:s,setBrake(Wt){f||dt.color.setRGB(.55+Wt*2.4,.02+Wt*.05,.02+Wt*.05)},setLights(Wt){f||n.headM.color.setScalar(Wt?2.6:.9)},setNight(Wt,ne){for(let[jt,Re,_e]of St)jt.material.opacity=Wt*Re*(_e?.5+ne:1)},setColor(Wt){f||p.color.set(Wt).multiplyScalar(.92)},dispose(){}}}var jd={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},Rh=26,Jl=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=Ia(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),d=n.near(this.x,this.z),m=d.road>=0&&d.d<d.hw+1.3;this.onRoad=m;let g="grass";m?g=n.roads[d.road].surface:this.y<2.3&&this.grounded&&(g="sand"),this.surf=g;let x=jd[g]||jd.grass,w=x[0]*r.grip*a.tyr;(g==="asphalt"||g==="dirt")&&i.rain&&(w*=1-.3*i.rain),this.grounded||(w=.04);let I=!!e.hand,A=e.thr||0,D=e.brk||0,C=A-D,v=r.gk*a.tyr*x[0]*(this.grounded?1:.05)*((g==="asphalt"||g==="dirt")&&i.rain?1-.28*i.rain:1),R=o*(this.boost?1.18:1)*(g==="grass"?.9:g==="sand"?.8:1);this.boost=!1;let H=Math.sin(this.yaw),P=Math.cos(this.yaw),G=r.L*.36,V=r.W*.45,K=n.H(this.x+H*G,this.z+P*G),O=n.H(this.x-H*G,this.z-P*G),Q=n.H(this.x+P*V,this.z-H*V),it=n.H(this.x-P*V,this.z+H*V),et=(K-O)/(2*G),bt=(Q-it)/(2*V),at=Math.hypot(f,p),xt=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,xt=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(g==="asphalt"||g==="dirt")&&(I||A>0&&Math.abs(e.steer)>.9&&at>R*.6)){this.drift=!0,this.dT=0;let St=Math.atan2(this.vx,this.vz);this.slipA=Mr(St,this.yaw)-e.steer*.18}let Et=he(v/r.gk*1.1+.1,.3,1);if(this.drift){let St=at,Tt=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let Gt=-this.steer*1.25*he(St/10,0,1);Tt+=Gt*t;let me=-this.steer*.7;this.slipA+=(me-this.slipA)*Math.min(1,t*(Math.abs(me)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=Tt+this.slipA,this.yr=Gt,C>0?St+=(r.acc*.6+xt*8)*C*Math.max(0,1-St/R)*t:C<0&&(St-=14*-C*t),St-=(1+Math.abs(this.slipA)*2)*t,I&&(St-=2.5*t),St=Math.max(0,St),this.vx=Math.sin(Tt)*St,this.vz=Math.cos(Tt)*St,(St<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),H=Math.sin(this.yaw),P=Math.cos(this.yaw),f=this.vx*H+this.vz*P,p=this.vx*P-this.vz*H,this.driftAng=Math.abs(this.slipA)}else{C>0?f<-.5?f+=22*C*t:f+=r.acc*(this.boost?1.5:1)*Et*C*t*Math.max(0,1-f/R)*(1.3-.3*he(f/R,0,1))+xt*10*t*he(1-f/R,0,1):C<0?f>.5?f+=r.brake*.8*C*t*he(Et+.3,.5,1):f=Math.max(-10,f+6*C*t):f*=Math.max(0,1-.5*t),I&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+x[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?et*Rh*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=et*Rh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let St=Math.abs(f),Tt=-this.steer*he(f/6,-1,1)*2.1*(1-.5*he(St/R,0,1))*(I?1.35:1);this.grounded?(this.yr=Tt,this.yaw+=Tt*t):this.yaw+=this.yr*t*.6,H=Math.sin(this.yaw),P=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(I?1.1:r.gk*a.tyr*x[0]*(i.rain&&g!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*H+p*P,this.vz=f*P-p*H}let Nt=H*et+P*bt,dt=P*et-H*bt,nt=Math.hypot(Nt,dt);if(nt>.85&&this.grounded){let St=(nt-.85)*40*t/nt;this.vx-=Nt*St,this.vz-=dt*St}this.accel=C>0?r.acc*C*Math.max(0,1-f/R):C<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let vt=this.rq;this.impact=0;for(let St=0;St<2;St++)if(n.collide(this.x,this.z,r.W*.5+.05,vt)){this.x+=vt.x*vt.pen,this.z+=vt.z*vt.pen;let Tt=this.vx*vt.x+this.vz*vt.z;if(Tt<0){let Gt=vt.tree?.12:.28;this.vx-=(1+Gt)*Tt*vt.x,this.vz-=(1+Gt)*Tt*vt.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-Tt),this.yr+=(Math.random()-.5)*Math.min(2,-Tt*.08)}}let Ct=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=Rh*t,this.y+=this.vy*t,this.y<=Ct){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let St=(Ct-this.gPrev)/t||0;isFinite(St)||(St=0),this.y=Ct,this.vy=St>4&&this.rampT>0?Math.min(St*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>Ct+.5||this.y>Ct+.2&&this.vy>4:this.y>Ct+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=Ct,this.vy=0):this.grounded=!0;if(this.gPrev=Ct,this.wh[0]=K,this.wh[1]=O,this.wh[2]=Q,this.wh[3]=it,this.sl=et,this.sw=bt,Ct<-.35&&this.y<.2&&(this.water=!0),m&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let St=Math.atan2(d.tx,d.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-St)<0?St+Math.PI:St,y:Ct}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(g==="asphalt"||g==="dirt"),this.rpm=he(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=he(-this.yr*this.fwd*.004,-.05,.05),c=he(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%Pe;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var nf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],nc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Ph(s,t){let e=s.roads.find(m=>m.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let m=Math.floor(t.f0*n);for(let g=0;g<n;g++)r.push((m+g)%n);r.push(r[0])}else{let m=Math.floor(t.f0*n),g=Math.min(n-1,Math.floor(t.f1*n));for(let x=m;x<=g;x++)r.push(x)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let m=0;m<a;m++){let g=e.pts[r[m]];o[m]=g.x,l[m]=g.z,c[m]=e.ys[r[m]],m&&(h[m]=h[m-1]+Math.hypot(o[m]-o[m-1],l[m]-l[m-1]))}for(let m=0;m<a;m++){let g=Math.max(0,m-1),x=Math.min(a-1,m+1),w=o[x]-o[g],I=l[x]-l[g];i&&(m===0||m===a-1)&&(w=o[1]-o[a-2],I=l[1]-l[a-2]);let A=Math.hypot(w,I)||1;f[m]=w/A,p[m]=I/A}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},d=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=d,u.cps=[];for(let m=0;m<d;m++){let g=(m+1)/d*u.len,x=Xn(u,g,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}if(u.total=d*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let m=(u.len-u.s0)/d;u.cps=[];for(let g=0;g<d;g++){let x=Xn(u,u.s0+(g+1)*m,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function Xn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=he(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,d=s.n-1;for(;d-u>1;){let m=u+d>>1;s.S[m]<=t?u=m:d=m}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=he((t-s.S[i])/a,0,1),l=Oe(s.TX[i],s.TX[r],o),c=Oe(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:Oe(s.X[i],s.X[r],o)+f*e,z:Oe(s.Z[i],s.Z[r],o)+p*e,y:Oe(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Ih(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),d=Math.atan2(s.TX[p],s.TZ[p]),m=Math.abs(d-u);m>Math.PI&&(m=Pe-m);let g=s.S[p]-s.S[f];g<0&&(g+=s.len),g=g||1,o[h]=m/g}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function p_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function sf(s,t){let e=Ph(s,t),n=e.road.surface==="dirt",i=Ih(e,n?42:66,n?22:38,17,30),r=p_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var Ql=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=Xn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%Pe-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=Xn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=Xn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=he(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%Pe;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},jl=8,tc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/jl;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:jl,ms:t,car:e,color:n,p:this.a.slice()}}},ec=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||jl,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=Oe(n[c],n[h],l)/10,e.z=Oe(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%Pe-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%Pe;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function rf(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||jl,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function af(s){let t=ii(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(m,g,x)=>{let w=s.near(m,g);return!(w.d<w.hw+x)},i=s.roads.find(m=>m.id==="hwy"),r=s.roads.find(m=>m.id==="pass"),a=s.roads.find(m=>m.id==="auto"),o=s.roads.find(m=>m.id==="town"),l=s.roads.find(m=>m.id==="rally"),c=(m,g,x=0)=>{let w=Math.floor(g*m.m)%m.m,I=m.pts[w],A=m.pts[(w+1)%m.m],D=A.x-I.x,C=A.z-I.z,v=Math.hypot(D,C)||1;return[I.x-C/v*x,I.z+D/v*x]},h=(m,g,x)=>e.coins.push({x:m,z:g,y:s.H(m,g)+1.3,tag:x});for(let m=0;m<8;m++){let[g,x]=c(i,.03+m*.12,m%2?2:-2);h(g,x,"coast")}for(let m=0;m<5;m++){let[g,x]=c(r,.1+m*.19,0);h(g,x,"pass")}for(let m=0;m<3;m++){let[g,x]=c(l,.1+m*.3,0);h(g,x,"rally")}for(let m=0;m<3;m++){let[g,x]=c(a,.15+m*.3,0);h(g,x,"auto")}for(let m=0;m<3;m++){let[g,x]=c(o,.12+m*.3,0);h(g,x,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let m=t()*Pe,g=250+t()*1300,x=Math.cos(m)*g,w=Math.sin(m)*g,I=s.H(x,w);I<3||I>120||!n(x,w,14)||h(x,w,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[m,g,x]of p){let w=Math.floor(g*m.m),I=m.pts[w],A=m.pts[w+1],D=A.x-I.x,C=A.z-I.z,v=Math.hypot(D,C);e.traps.push({id:"t"+e.traps.length,name:x,x:I.x,z:I.z,y:m.ys[w],tx:D/v,tz:C/v,hw:m.width/2})}let u=(m,g,x,w)=>{let I=null,A=-1;for(let D=0;D<400;D++){let C=t()*Pe,v=Math.sqrt(t())*x,R=m+Math.cos(C)*v,H=g+Math.sin(C)*v,P=s.H(R,H),G=!0,V=1e9;for(let O=0;O<8;O++){let Q=s.H(R+Math.cos(O*.785)*w,H+Math.sin(O*.785)*w);Math.abs(Q-P)>1.3&&(G=!1);let it=s.near(R+Math.cos(O*.785)*w,H+Math.sin(O*.785)*w);V=Math.min(V,it.d-it.hw)}if(!G)continue;let K=V;K>A&&P>3&&(A=K,I=[R,H])}return I},d=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[m,g,x,w,I]of d){let A=u(m,g,x,w);A&&e.zones.push({id:"z"+e.zones.length,name:I,x:A[0],z:A[1],r:w,y:s.H(A[0],A[1])})}for(let m of s.items.land||[])e.marks.push({id:m.id,name:m.name,x:m.x,z:m.z});return e}function of(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let dt=0;dt<o.length;dt++)o[dt]=Math.random()*2-1;let l=()=>{let dt=t.createBufferSource();return dt.buffer=a,dt.loop=!0,dt.start(),dt},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let d=t.createGain(),m=t.createGain(),g=t.createGain();d.gain.value=.5,m.gain.value=.22,g.gain.value=.5,c.connect(d).connect(p),h.connect(m).connect(p),f.connect(g).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let x=l(),w=t.createBiquadFilter(),I=t.createGain();w.type="bandpass",w.frequency.value=1500,w.Q.value=3,I.gain.value=0,x.connect(w).connect(I).connect(n);let A=l(),D=t.createBiquadFilter(),C=t.createGain();D.type="lowpass",D.frequency.value=400,C.gain.value=0,A.connect(D).connect(C).connect(n);let v=l(),R=t.createBiquadFilter(),H=t.createGain();R.type="highpass",R.frequency.value=1800,H.gain.value=0,v.connect(R).connect(H).connect(n);let P=l(),G=t.createBiquadFilter(),V=t.createGain();G.type="lowpass",G.frequency.value=220,V.gain.value=0,P.connect(G).connect(V).connect(n);let K={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(dt){K.muted=dt,e.gain.setTargetAtTime(dt?0:.8,t.currentTime,.05)},setMusic(dt){i.gain.setTargetAtTime(dt*.6,t.currentTime,.1)},setSfx(dt){n.gain.setTargetAtTime(dt,t.currentTime,.1)},update(dt,nt,vt,Ct,St,Tt,Gt,me){let Lt=t.currentTime,Wt=(46+dt*150)*(me||1);c.frequency.setTargetAtTime(Wt,Lt,.03),h.frequency.setTargetAtTime(Wt*.5,Lt,.03),f.frequency.setTargetAtTime(Wt*1.5,Lt,.03),p.frequency.setTargetAtTime(380+dt*1300+nt*900,Lt,.05),u.gain.setTargetAtTime(Gt?.13+nt*.1:0,Lt,.06),I.gain.setTargetAtTime(Gt?Math.min(.22,Ct*.25):0,Lt,.04),w.frequency.setTargetAtTime(1100+Ct*900,Lt,.1),C.gain.setTargetAtTime(Gt?Math.min(.2,vt*vt*45e-6):0,Lt,.1),D.frequency.setTargetAtTime(300+vt*18,Lt,.1),H.gain.setTargetAtTime(St?.12:0,Lt,.05),V.gain.setTargetAtTime(Gt&&Tt!=="asphalt"?Math.min(.25,vt*.005):Gt?Math.min(.06,vt*.0012):0,Lt,.1),G.frequency.setTargetAtTime(Tt==="asphalt"?160:420,Lt,.2)},tone(dt,nt=.15,vt="sine",Ct=.25,St=0,Tt=0){let Gt=t.currentTime+Tt,me=t.createOscillator(),Lt=t.createGain();me.type=vt,me.frequency.setValueAtTime(dt,Gt),St&&me.frequency.exponentialRampToValueAtTime(Math.max(30,dt+St),Gt+nt),Lt.gain.setValueAtTime(Ct,Gt),Lt.gain.exponentialRampToValueAtTime(.001,Gt+nt),me.connect(Lt).connect(n),me.start(Gt),me.stop(Gt+nt+.05)},hit(dt){let nt=t.currentTime,vt=t.createBufferSource(),Ct=t.createBiquadFilter(),St=t.createGain();vt.buffer=a,Ct.type="lowpass",Ct.frequency.value=600+dt*60,St.gain.setValueAtTime(Math.min(.7,.1+dt*.04),nt),St.gain.exponentialRampToValueAtTime(.001,nt+.35),vt.connect(Ct).connect(St).connect(n),vt.start(nt,Math.random()),vt.stop(nt+.4),K.tone(90,.25,"sine",Math.min(.5,.1+dt*.03),-50)},coin(){K.tone(1318,.09,"square",.12),K.tone(1760,.22,"square",.12,0,.08)},cp(){K.tone(880,.12,"triangle",.22),K.tone(1320,.18,"triangle",.18,0,.07)},beep(dt){K.tone(dt?1100:600,dt?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((dt,nt)=>K.tone(dt,.25,"triangle",.2,0,nt*.11))},splash(){let dt=t.currentTime,nt=t.createBufferSource(),vt=t.createBiquadFilter(),Ct=t.createGain();nt.buffer=a,vt.type="bandpass",vt.frequency.value=900,Ct.gain.setValueAtTime(.4,dt),Ct.gain.exponentialRampToValueAtTime(.001,dt+.8),nt.connect(vt).connect(Ct).connect(n),nt.start(dt,Math.random()),nt.stop(dt+.9)},land(dt){K.tone(70,.3,"sine",Math.min(.5,dt*.03),-30)}},O=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],Q=-1,it=0,et=0,bt=0,at=dt=>440*Math.pow(2,(dt-69)/12);function xt(dt,nt,vt,Ct,St,Tt){let Gt=t.createOscillator(),me=t.createGain(),Lt=t.createBiquadFilter();Gt.type=Ct,Gt.frequency.value=dt,Lt.type="lowpass",Lt.frequency.value=2200,me.gain.setValueAtTime(1e-4,nt),me.gain.linearRampToValueAtTime(St,nt+.01),me.gain.exponentialRampToValueAtTime(1e-4,nt+vt),Gt.connect(Lt).connect(me).connect(Tt),Gt.start(nt),Gt.stop(nt+vt+.05)}function Et(dt,nt){let vt=t.createBufferSource(),Ct=t.createBiquadFilter(),St=t.createGain();vt.buffer=a,nt==="k"?(Ct.type="lowpass",Ct.frequency.value=140,St.gain.setValueAtTime(.8,dt),St.gain.exponentialRampToValueAtTime(.001,dt+.18),xt(60,dt,.16,"sine",.6,i)):(Ct.type="highpass",Ct.frequency.value=7e3,St.gain.setValueAtTime(.15,dt),St.gain.exponentialRampToValueAtTime(.001,dt+.05)),vt.connect(Ct).connect(St).connect(i),vt.start(dt,Math.random()),vt.stop(dt+.25)}function Nt(){if(Q<0)return;let dt=O[Q],nt=60/dt.bpm/4;for(;et<t.currentTime+.2;){let vt=Math.floor(it/16)%4,Ct=dt.prog[vt],St=it%16,Tt=dt.root+Ct;dt.kick&&St%4===0&&Et(et,"k"),(St%2===1||dt.bpm>100&&St%2===0)&&Et(et,"h"),(St%4===0||St%8===6)&&xt(at(Tt-12),et,nt*3,"sawtooth",.22,i);let Gt=[0,2,1,3,2,4,3,1][St%8]%dt.scale.length;if(St%2===0&&xt(at(Tt+12+dt.scale[Gt]),et,nt*1.8,dt.wave,.07,i),St===0)for(let me of[0,7,12])xt(at(Tt+me),et,nt*15,"triangle",.05,i);et+=nt,it++}}return K.station=()=>Q,K.stations=O.map(dt=>dt.name),K.tune=dt=>{Q=dt,it=0,et=t.currentTime+.1,clearInterval(bt),dt>=0&&(bt=setInterval(Nt,40))},K.dispose=()=>{clearInterval(bt);try{t.close().catch(()=>{})}catch{}},K}var m_=`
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
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var On=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},hf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),un=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),g_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function uf(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let f=e.createLinearGradient(r-o,a,r+o,a);f.addColorStop(0,"#ffcc33"),f.addColorStop(.7,"#ff8a1f"),f.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":f,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let p=0;p<=20;p++){let u=l+(c-l)*p/20;e.beginPath(),e.moveTo(r+Math.cos(u)*(o-20),a+Math.sin(u)*(o-20)),e.lineTo(r+Math.cos(u)*(o-(p%5?27:34)),a+Math.sin(u)*(o-(p%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function df(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${un(s.line)}</div></div>`}function ff(s,t){let e=s.map(n=>`<div class="card"><div class="t">${un(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${g_(n.medal)}</span><span>Best ${On(n.best)}</span></div><p>${un(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${un(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function pf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${un(i.name)}</td><td>${un(i.car)}</td><td>${On(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${un(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${On(s.par.gold)} &nbsp; <span class="medal m2"></span>${On(s.par.silver)} &nbsp; <span class="medal m1"></span>${On(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${On(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+On(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function mf(s){let t=Fn.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(f,p)=>`<div class="bar"><i style="width:${Math.round(100*f/p)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${un(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${un(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=Fn.find(a=>a.id===s.car),n=s.lv,i=ef.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=tf.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${un(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function gf(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function Sr(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function xf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${un(e.name)}</td><td>${e.ms==null?"DNF":On(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${un(s.title)}</h2><div class="tag">${un(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(un).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function _f(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${un(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+un(t.note):""}</div></div>`).join("")}</div></div>`}var x_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},__=[.3,.6,1.2],v_=[1,.55,.32,.18,.1,.05],vf="dueckDriveGhosts1",yf=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Db(s,t){lf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=cf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Fn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},x_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(N,b)=>{n.lb.style.width=Math.round(N*100)+"%",b&&(n.lt.textContent=b)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new Bl({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=Rs,p.setClearColor(10274798);let u=new vs,d=new Dn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(N=>setTimeout(N,30));let m=await Yd({quality:h,progress:(N,b)=>o(.05+N*.6,b)});u.add(m.group),o(.7,"Painting the sky\u2026"),await new Promise(N=>setTimeout(N,10));let g=$d(u,p),x=Zd(u,p,h),w=new Vl(p,new gn(4,4,{type:Mn,samples:h==="high"?4:h==="med"?2:0})),I=new Wl(u,d),A=new yr(new Kt(256,256),.5,.55,.88),D=new Xl;w.addPass(I),w.addPass(A),w.addPass(D);let C=h!=="low",v=0,R=()=>{let N=e.clientWidth||innerWidth,b=e.clientHeight||innerHeight,J=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(J),p.setSize(N,b,!1),w.setPixelRatio(J),w.setSize(N,b),d.aspect=N/b,d.updateProjectionMatrix()};R(),addEventListener("resize",R),o(.78,"Wheeling out the cars\u2026");let H=N=>Fn.find(b=>b.id===N)||Fn[0],P=null,G=null,V=()=>{G&&u.remove(G.group);let N=H(i.car),b=i.cars[N.id]||i.cars.pico;G=Kl(N,b.color||N.color),u.add(G.group);let J=P;return P=new Jl(N,G,b.lv),J&&P.reset(m,J.x,J.z,J.yaw),P};V(),P.reset(m,m.spawn.x,m.spawn.z,m.spawn.yaw);let K=new aa(16773328,0,120,.5,.65,1.4);K.position.set(0,.8,1.5),u.add(K),u.add(K.target);let O=Wn(128,128,(N,b,J)=>{let ct=N.createRadialGradient(b/2,J/2,0,b/2,J/2,b/2);ct.addColorStop(0,"rgba(255,230,170,0.9)"),ct.addColorStop(.35,"rgba(255,200,120,0.28)"),ct.addColorStop(1,"rgba(255,190,100,0)"),N.fillStyle=ct,N.fillRect(0,0,b,J)},{repeat:!1}),Q=(m.lamps||[]).length,it=null,et=null;if(Q){let N=new mi(new Vn(1.2,.7).rotateX(Math.PI/2),new en({color:new $t(3.2,2.6,1.6),toneMapped:!1,fog:!0}),Q),b=new mi(new Vn(1,1).rotateX(-Math.PI/2),new en({map:O,transparent:!0,depthWrite:!1,blending:Nn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),Q),J=new Ze;m.lamps.forEach((ct,Zt)=>{let Bt=ct[0]+Math.cos(ct[3])*1.7,tt=ct[2]-Math.sin(ct[3])*1.7;J.position.set(Bt,ct[1]+6.9,tt),J.rotation.set(0,ct[3],0),J.scale.set(1,1,1),J.updateMatrix(),N.setMatrixAt(Zt,J.matrix),J.position.set(Bt,ct[1]+.1,tt),J.scale.set(26,1,26),J.rotation.set(0,0,0),J.updateMatrix(),b.setMatrixAt(Zt,J.matrix)}),N.frustumCulled=!1,b.frustumCulled=!1,N.visible=!1,b.visible=!1,u.add(N,b),it=N,et=b}let bt=new Pa(u,700,!1),at=new Pa(u,500,!0),xt=new Zl(u,2200),Et=Jd(u,h==="low"?1200:2600),Nt={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let dt=af(m),nt=new ti(.62,.62,.13,20).rotateX(Math.PI/2),vt=new mi(nt,new Xe({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),dt.coins.length);vt.frustumCulled=!1,u.add(vt);let Ct=new mi(new ti(.1,.1,40,6,1,!0),new en({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:Nn}),dt.coins.length);Ct.frustumCulled=!1,u.add(Ct);let St=(N,b=.5)=>new an({transparent:!0,depthWrite:!1,blending:Nn,side:An,uniforms:{uC:{value:new $t(N)},uO:{value:b},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let N=new Ye;for(let J of dt.traps){let ct=-J.tz,Zt=J.tx,Bt=Math.atan2(J.tx,J.tz);for(let tt of[-1,1])N.box(J.x+ct*tt*(J.hw+1.6),J.y+3.6,J.z+Zt*tt*(J.hw+1.6),.5,7.2,.5,Bt,"#3b4252");N.box(J.x,J.y+7.1,J.z,(J.hw+1.6)*2+.6,.9,.7,Bt,"#2b303c"),N.box(J.x,J.y+7.1,J.z,(J.hw+1.6)*2-1,.5,.78,Bt,"#ffb020")}let b=new oe(N.build(),new Xe({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));b.castShadow=!0,u.add(b)}let Tt=new en({color:16742938,transparent:!0,opacity:.8,blending:Nn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let N of dt.zones){let b=new oe(new ta(N.r-.7,N.r,72).rotateX(-Math.PI/2),Tt);b.position.set(N.x,N.y+.1,N.z),u.add(b);let J=new oe(new Ss(N.r-.7,48).rotateX(-Math.PI/2),new en({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:Nn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));J.position.set(N.x,N.y+.08,N.z),u.add(J);let ct=St(16742938,.35);for(let Zt=0;Zt<4;Zt++){let Bt=Zt*Math.PI/2,tt=new oe(new ti(.5,.5,60,8,1,!0).translate(0,30,0),ct);tt.position.set(N.x+Math.cos(Bt)*N.r,N.y,N.z+Math.sin(Bt)*N.r),u.add(tt)}}o(.9,"Laying out the events\u2026");let Gt=nf.map(N=>{let b=Ph(m,N),J=sf(m,N),ct=Xn(b,b.closed?0:b.s0,0);return{def:N,P:b,par:J,start:ct,km:(b.closed?b.len*b.laps:b.len-b.s0)/1e3,laps:b.closed?N.laps:1,type:N.type}}),me=(N,b)=>{let J=Wn(512,128,(Zt,Bt,tt)=>{Zt.clearRect(0,0,Bt,tt),Zt.fillStyle="rgba(8,12,22,.78)",Zt.fillRect(0,20,Bt,88),Zt.fillStyle=b,Zt.fillRect(0,20,10,88),Zt.font="italic 900 40px Segoe UI,system-ui,sans-serif",Zt.fillStyle="#fff",Zt.textAlign="center",Zt.fillText(N,Bt/2+6,76)},{repeat:!1}),ct=new Xr(new ar({map:J,depthTest:!1,transparent:!0,fog:!1}));return ct.scale.set(26,6.5,1),ct.renderOrder=20,ct},Lt=Gt.map(N=>{let b=new Cn,J=N.def.tier===3?16734778:N.def.tier===2?16753194:3790591,ct=St(J,.6),Zt=new oe(new ti(1.3,1.3,220,18,1,!0).translate(0,110,0),ct);b.add(Zt);let Bt=new oe(new ws(N.P.hw+1.5,.45,8,48),new en({color:J,toneMapped:!1}));Bt.rotation.y=N.start.yaw,Bt.position.y=0,b.add(Bt);let tt=me(N.def.name,"#"+new $t(J).getHexString());return tt.position.y=24,b.add(tt),b.position.set(N.start.x,N.start.y,N.start.z),u.add(b),{g:b,bm:ct,ring:Bt,lb:tt,e:N}}),Wt=N=>{let b=new Cn,J=St(N,.7);b.add(new oe(new ti(1.2,1.2,150,12,1,!0).translate(0,75,0),J));let ct=new oe(new ws(8,.5,8,48),new en({color:N,toneMapped:!1}));return b.add(ct),b.visible=!1,u.add(b),{g:b,ring:ct,bm:J,c:N}},ne=Wn(128,128,(N,b,J)=>{N.clearRect(0,0,b,J),N.lineJoin="miter";for(let[ct,Zt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])N.strokeStyle=Zt,N.lineWidth=ct,N.beginPath(),N.moveTo(34,18),N.lineTo(88,64),N.lineTo(34,110),N.stroke()}),jt=Array.from({length:8},()=>new en({map:ne,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1,side:An,opacity:0})),Re=new Vn(6.4,6.4),_e=[0,1].map(()=>{let N=new Cn;N.visible=!1;let b=[];for(let J=0;J<8;J++){let ct=new oe(Re,jt[J]);ct.frustumCulled=!1,N.add(ct),b.push(ct)}return u.add(N),{g:N,arr:b}});function ye(N){let b=[],Zt=Math.floor(N.len/6),Bt=null,tt=ht=>Xn(N,ht,0).yaw;for(let ht=0;ht<=Zt;ht++){let Dt=ht*6,Xt=Mr(tt(Dt-28),tt(Dt+28)),re=Math.abs(Xt);re>.34?((!Bt||Math.sign(Xt)!==Bt.sg)&&(Bt&&b.push(Bt),Bt={sg:Math.sign(Xt),best:0,s:Dt}),re>Bt.best&&(Bt.best=re,Bt.s=Dt)):Bt&&(b.push(Bt),Bt=null)}return Bt&&b.push(Bt),b.map(ht=>{let Dt=Xn(N,ht.s,0),Xt=Xn(N,ht.s-24,0),re=[Math.sin(Xt.yaw),Math.cos(Xt.yaw)];return{s:ht.s,x:Dt.x,z:Dt.z,din:re,left:ht.sg>0,mag:ht.best}})}function Me(){if(!q||q.state==="done"||!q.P){for(let Bt of _e)Bt.g.visible=!1;return}let N=q.P;N.corners||(N.corners=ye(N));let b=N.s0+q.prog,J=N.closed?(b%N.len+N.len)%N.len:b,ct=[];for(let Bt of N.corners){let tt=Bt.s-J;N.closed&&tt<-20&&(tt+=N.len),tt>-12&&tt<230&&ct.push([tt,Bt])}ct.sort((Bt,tt)=>Bt[0]-tt[0]);let Zt=Rt*1.3;for(let Bt=0;Bt<2;Bt++){let tt=_e[Bt],ht=ct[Bt];if(!ht){tt.g.visible=!1;continue}let Dt=ht[1],Xt=ht[0],re=N.hw,ae=Dt.left,we=Dt.din[0],Le=Dt.din[1],De=ae?Le:-Le,ve=ae?-we:we,fe=Math.min(8,Math.ceil((re*2+8)/6.4)),Ge=(Bt===0?1:.6)*he((230-Xt)/80,0,1)*he((Xt+12)/14,0,1);tt.g.visible=!0;for(let tn=0;tn<8;tn++){let nn=tt.arr[tn];if(tn>=fe){nn.visible=!1;continue}nn.visible=!0;let ze=-re+1.6+tn*6.4,xn=Dt.x+we*(re+3)+De*ze,si=Dt.z+Le*(re+3)+ve*ze,Fa=m.H(xn,si)+4.2;nn.position.set(xn,Fa,si),nn.rotation.set(0,Math.atan2(-we,-Le),0),nn.scale.set(ae?-1:1,1,1);let Oa=((Zt-tn*.15)%1+1)%1;jt[tn].opacity=Ge*(.55+.7*Math.pow(1-Oa,2.5))}}}let Ie=[Wt(16765754),Wt(3790591),Wt(3790591),Wt(16777215)],Ee=(N,b,J,ct)=>{if(!b){N.g.visible=!1;return}N.g.visible=!0,N.g.position.set(b.x,b.y,b.z),N.ring.rotation.y=b.yaw+Math.PI/2*0,N.ring.geometry.dispose(),N.ring.geometry=new ws(J+1.5,.45,8,48),ct!=null&&(N.ring.material.color.set(ct),N.bm.uniforms.uC.value.set(ct))},kt=null,Ae=()=>{kt?kt.resume():(kt=of(),kt&&(kt.setMusic(a().music),kt.setSfx(a().sfx),kt.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(N=>setTimeout(N,10));let ge=512,Z=document.createElement("canvas");Z.width=Z.height=ge;{let N=Z.getContext("2d"),b=N.createImageData(ge,ge),J=m.size,ct=b.data;for(let Bt=0;Bt<ge;Bt++)for(let tt=0;tt<ge;tt++){let ht=(tt/ge-.5)*J,Dt=(Bt/ge-.5)*J,Xt=m.H(ht,Dt),re=m.H(ht+14,Dt)-m.H(ht-14,Dt),ae=he(1+re*.05,.6,1.4),we,Le,De;if(Xt<0){let fe=he(-Xt/40,0,1);we=Oe(40,10,fe),Le=Oe(110,40,fe),De=Oe(150,80,fe)}else if(Xt<3)we=206,Le=190,De=140;else if(Xt<140){let fe=Xt/140;we=Oe(80,60,fe)*ae,Le=Oe(130,96,fe)*ae,De=Oe(70,62,fe)*ae}else{let fe=he((Xt-140)/200,0,1);we=Oe(110,235,fe)*ae,Le=Oe(105,235,fe)*ae,De=Oe(98,240,fe)*ae}let ve=(Bt*ge+tt)*4;ct[ve]=we,ct[ve+1]=Le,ct[ve+2]=De,ct[ve+3]=255}N.putImageData(b,0,0);let Zt=(Bt,tt)=>[(Bt/J+.5)*ge,(tt/J+.5)*ge];for(let Bt of m.roads)N.beginPath(),Bt.pts.forEach((tt,ht)=>{let[Dt,Xt]=Zt(tt.x,tt.z);ht?N.lineTo(Dt,Xt):N.moveTo(Dt,Xt)}),Bt.closed&&N.closePath(),N.lineWidth=Bt.id==="hwy"?3.2:2.2,N.strokeStyle=Bt.surface==="dirt"?"#b58a50":Bt.id==="hwy"?"#ffffff":"#e8e8e8",N.lineJoin="round",N.stroke()}let vn=n.mini.getContext("2d"),ke=n.mini.width,Be=(N,b)=>[(N/m.size+.5)*ge,(b/m.size+.5)*ge],lt="menu",de="home",Jt="roam",te=!1,L=null,T=a().tod==="auto"?17.2:+a().tod,j=0,It=a().weather==="auto"?0:+a().weather,gt=120,zt=0,Rt=0,X=0,ut=P.yaw,Pt=62,B=new Y,mt=new Y,pt=.8,Ht={thr:0,brk:0,steer:0,hand:0,nitro:0},Ut={},Vt={on:!1},q=null,le={rows:[],state:"load"},At={diff:"norm",ghost:"none",ttEvent:null},ee=null,ie=null,Ft=0,Fe=0,dn=0,Rn=0,ci=null,wn=0,qn=null,ds=0,vi=0,Bn=14,$i=0,Jn=new Set(i.found),Je=new Set(i.coins),qe=(N,b="")=>{let J=document.createElement("div");for(J.className="tt "+b,J.innerHTML=N,n.toasts.appendChild(J),setTimeout(()=>J.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},Yn=(N,b,J,ct=1400)=>{n.center.innerHTML=`<div class="big ${J?"sm":""}">${N}</div>${b?`<div class="sub">${b}</div>`:""}`,vi=ct/1e3},yi=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],pn=N=>s.fmt(N),Ke=()=>{i.coins=[...Je],i.found=[...Jn],s.save()},wr=(N,b)=>{b>(i[N]||0)&&(i[N]=b)},Ii=()=>{try{return JSON.parse(localStorage.getItem(vf)||"{}")}catch{return{}}},fs=(N,b)=>{try{let J=Ii();J[N]=b,localStorage.setItem(vf,JSON.stringify(J))}catch{}},Li=N=>Ii()[N]||null,hi=s.net,Kn=()=>!!(hi&&hi.ready&&hi.ready());async function E(N){if(le={rows:[],state:Kn()?"load":"off"},!Kn())return le;try{le={rows:((await hi.call("GET","/api/drive/board?track="+encodeURIComponent(N))).rows||[]).map(J=>({pid:J.pid,name:J.name,car:J.car,ms:J.ms,me:!!J.me})),state:"ok"}}catch{le={rows:[],state:"err"}}return le}let _=n.menu;function y(N,b,J){lt=lt==="menu"||lt==="paused"?lt:"menu",de=N,_.className="menu on"+(J?" clear":""),_.innerHTML=b}function S(){_.className="menu",_.innerHTML="",de=""}let M=()=>`Cash ${pn(s.money())} \xB7 ${i.coins.length}/${dt.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,F=()=>{lt="menu",rt(!1),y("home",df({line:M()}),!0)},U=()=>{let N=Gt.map(b=>({id:b.def.id,name:b.def.name,blurb:b.def.blurb,km:b.km,laps:b.laps,type:b.type,medal:i.medals[b.def.id]||0,best:i.best[b.def.id+":tt"]}));y("events",ff(N,{diff:At.diff,diffs:nc,diffName:nc.find(b=>b.id===At.diff).name,carName:H(i.car).name}))},z=async N=>{let b=Gt.find(ct=>ct.def.id===N);At.ttEvent=N;let J=()=>y("tt",pf({id:N,name:b.def.name,par:b.par,best:i.best[N+":tt"],hasLocal:!!Li(N)},le,At));le={rows:[],state:Kn()?"load":"off"},J(),await E(N),de==="tt"&&J()},k=()=>{let N=H(i.car),b=i.cars[N.id];return{owned:Object.fromEntries(Fn.map(J=>[J.id,!!i.cars[J.id]])),car:i.car,money:s.money(),prices:Fn.map(J=>s.price(J.price)),fmt:pn,lv:b.lv,upPrice:[0,1,2].map(J=>s.price([3e3*(1+N.price[1]/400),60+180*(b.lv[J]+1)**1.6*(1+N.price[1]/800)])),color:b.color}},W=()=>y("garage",mf(k()),!1),$=()=>y("settings",gf(a())),ot=()=>{let N=Object.values(i.medals).reduce((J,ct)=>J+ct,0),b=[{name:"Event medals",n:N,of:Gt.length*3},{name:"Coins",n:i.coins.length,of:dt.coins.length},{name:"Landmarks found",n:Jn.size,of:dt.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:dt.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:dt.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:m.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Fn.length},{name:"Races won",n:Object.values(i.wins).reduce((J,ct)=>J+ct,0),of:Math.max(Gt.length,1),note:i.races+" started"}];b.forEach(J=>{J.of=Math.max(J.of,J.n,1)}),y("progress",_f({items:b,total:b.reduce((J,ct)=>J+ct.n,0),max:b.reduce((J,ct)=>J+ct.of,0)}))},st=()=>{lt="paused",y("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let N=_.querySelector("canvas"),b=N.getContext("2d"),J=720/ge;b.drawImage(Z,0,0,720,720);let ct=(tt,ht)=>{let[Dt,Xt]=Be(tt,ht);return[Dt*J,Xt*J]};b.font="700 13px Segoe UI",b.textAlign="center";for(let tt of Gt){let[ht,Dt]=ct(tt.start.x,tt.start.z);b.fillStyle=tt.def.tier===3?"#ff5a3a":tt.def.tier===2?"#ffa22a":"#39d6ff",b.beginPath(),b.arc(ht,Dt,7,0,Pe),b.fill(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke(),b.fillStyle="#fff",b.strokeStyle="#000",b.lineWidth=3,b.strokeText(tt.def.name,ht,Dt-12),b.fillText(tt.def.name,ht,Dt-12)}for(let tt of dt.marks){let[ht,Dt]=ct(tt.x,tt.z);b.fillStyle=Jn.has(tt.id)?"#9cff9c":"#ffffff55",b.fillRect(ht-4,Dt-4,8,8),Jn.has(tt.id)&&(b.fillStyle="#fff",b.strokeStyle="#000",b.strokeText(tt.name,ht,Dt-8),b.fillText(tt.name,ht,Dt-8))}for(let tt of dt.zones){let[ht,Dt]=ct(tt.x,tt.z);b.fillStyle="#ff7a1a",b.beginPath(),b.arc(ht,Dt,5,0,Pe),b.fill()}dt.coins.forEach((tt,ht)=>{if(Je.has(ht))return;let[Dt,Xt]=ct(tt.x,tt.z);b.fillStyle="#ffd24a",b.fillRect(Dt-2,Xt-2,4,4)});let[Zt,Bt]=ct(P.x,P.z);b.save(),b.translate(Zt,Bt),b.rotate(-P.yaw+Math.PI),b.fillStyle="#ff2d55",b.strokeStyle="#fff",b.lineWidth=2,b.beginPath(),b.moveTo(0,-11),b.lineTo(8,9),b.lineTo(0,5),b.lineTo(-8,9),b.closePath(),b.fill(),b.stroke(),b.restore()},Mt=()=>{lt==="menu"||lt==="paused"||(Jt=lt,lt="paused",y("pause",Sr(lt==="paused"&&!!q),!0),_.classList.remove("clear"),_.innerHTML=Sr(!!q))},_t=()=>{S(),lt=Jt||"roam",rt(!0)},rt=N=>{n.hud.classList.toggle("off",!N||te)};function wt(N){n.fade.style.opacity=1,setTimeout(()=>{N(),n.fade.style.opacity=0},380)}function yt(){Ae(),S(),wt(()=>{Ot(),lt="roam",rt(!0),Bn=14})}function ft(N){Ae();let b=Gt.find(J=>J.def.id===N);S(),wt(()=>{Ot();let J=Xn(b.P,b.P.closed?-14:b.P.s0-14,0);P.reset(m,J.x,J.z,J.yaw),se(),lt="roam",rt(!0)})}function Ot(){if(q){for(let N of q.bots)u.remove(N.model.group);q.gh&&u.remove(q.gh.model.group),q=null}for(let N of Ie)N.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function qt(){}let se=()=>{ut=P.yaw,B.set(P.x-Math.sin(ut)*7,P.y+3,P.z-Math.cos(ut)*7)};async function Qt(N,b){Ae();let J=Gt.find(ze=>ze.def.id===N),ct=J.P,Zt=nc.find(ze=>ze.id===At.diff),Bt=J.def;S();let tt=null;if(b==="tt"&&At.ghost!=="none"){if(At.ghost==="mine")tt=Li(N);else if(At.ghost==="world"||/^pid:/.test(At.ghost))try{let ze=At.ghost==="world"?(le.rows[0]||{}).pid:At.ghost.slice(4);ze!=null&&(tt=(await hi.call("GET","/api/drive/ghost?track="+encodeURIComponent(N)+"&pid="+encodeURIComponent(ze))).data||null)}catch{qe("Couldn't fetch that ghost","red")}tt&&!(tt.p&&tt.p.length>12)&&(tt=null)}n.fade.style.opacity=1,await new Promise(ze=>setTimeout(ze,380)),Ot(),i.races++,Bt.tod!=null&&a().tod==="auto"&&(T=Bt.tod),a().weather==="auto"&&(It=0);let ht=Ch(H(i.car),P.lv),Dt=ct.road.surface==="dirt",Xt=b==="race"?5:0,re=[];q={def:Bt,e:J,P:ct,kind:b,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:re,gh:null,rec:new tc,lapT:0,laps:[],splits:[],diff:Zt,prog:0,rank:1,over:0,ghT:null,ghData:tt};let ae=Dt?22:38,we=Ih(ct,ht*.97*(Dt?.8:1),ae,H(i.car).acc*.9,30),Le=Fn.filter(ze=>ze.speed<=Ch(H(i.car),P.lv)*1.2),De=6,ve=3,fe=0,Ge=ze=>{let xn=ze>>1,si=ze&1?2.7:-2.7;return{s:ct.s0-8-xn*9.5,off:si}};for(let ze=0;ze<De;ze++){if(ze===ve)continue;if(re.length>=Xt)break;let xn=Ge(ze),si=Le[Math.floor(Math.random()*Le.length)]||Fn[0],Fa=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Oa=Fa[(fe*3+1)%Fa.length],Gh=Kl(si,Oa);u.add(Gh.group);let Lf=new Ql(ct,Gh,{name:yf[fe%yf.length],skill:Zt.pace*(1-fe*.012)*(.985+Math.random()*.02),lane:xn.off,s0:xn.s,color:Oa,def:si});re.push(Lf),fe++}q.bots=re;let tn=Ge(ve),nn=Xn(ct,tn.s,tn.off);if(P.reset(m,nn.x,nn.z,nn.yaw),P.nitro=1,se(),tt){let ze=Kl(H(Fn[tt.car]?Fn[tt.car].id:i.car),"#66f0ff",{ghost:!0});u.add(ze.group),q.gh=new ec(tt,ze),q.ghT=ue(tt,ct),ze.group.visible=!0}Ee(Ie[3],Xn(ct,ct.closed?0:ct.s0,0),ct.hw,16777215),lt="event",rt(!0),n.fade.style.opacity=0,ie={id:N,kind:b},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',be(),kt&&kt.beep(!1)}function ue(N,b){let J=[],ct=N.p.length/3,Zt=N.hz||8,Bt=0;for(let tt=0;tt<b.total;tt++){let ht=b.cps[tt%b.K],Dt=b.hw+9,Xt=-1;for(let re=Bt;re<ct;re++)if(Math.hypot(N.p[re*3]/10-ht.x,N.p[re*3+1]/10-ht.z)<Dt){Xt=re;break}Xt<0?J.push(null):(J.push(Xt/Zt),Bt=Xt+1)}return J}function be(){if(!q)return;let N=q.P,b=N.hw,J=q.cp<N.total?N.cps[q.cp%N.K]:null,ct=q.cp+1<N.total?N.cps[(q.cp+1)%N.K]:null;Ee(Ie[0],J,b,q.cp===N.total-1?16777215:16765754),Ee(Ie[1],ct,b,q.cp+1===N.total-1?16777215:3790591),Ie[2].g.visible=!1,q.state!=="count"&&(Ie[3].g.visible=!1),J&&Ie[0].ring.scale.setScalar(1)}function fn(N){let b=q.P;if(q.state==="count"){let J=Math.ceil(q.cd);q.cd-=N;let ct=Math.ceil(q.cd);q.cd<=0?(q.state="go",q.t=0,q.rec.start(),Ie[3].g.visible=!1,Yn("GO!",""),kt&&kt.beep(!0)):ct!==J&&ct<=3&&ct>0&&(Yn(String(ct),q.def.name,!1,900),kt&&kt.beep(!1));for(let Zt of q.bots)Zt.step(N,m,1,!1);return q.gh&&q.gh.update(0,N,m),!1}if(q.state==="go"||q.state==="done"){q.state==="go"&&(q.t+=N);let J=q.prog;for(let ct of q.bots){let Zt=ct.s-b.s0,Bt=Zt-J,tt=q.diff.id==="hard"?1:he(1-Bt/700,.94,1.07);ct.step(N,m,q.kind==="race"?tt:1,q.state==="go"||!0)}if(q.state==="go"){q.rec.tick(N,P.x,P.z,P.yaw),q.gh&&q.gh.update(q.t,N,m);for(let ae of q.bots){let we=P.x-ae.x,Le=P.z-ae.z,De=Math.hypot(we,Le);if(De<3.1&&De>.01&&Math.abs(P.y-ae.y)<2){let ve=we/De,fe=Le/De,Ge=3.1-De;P.x+=ve*Ge*.75,P.z+=fe*Ge*.75;let tn=(P.vx-Math.sin(ae.yaw)*ae.v)*ve+(P.vz-Math.cos(ae.yaw)*ae.v)*fe;if(tn<0){P.vx-=1.25*tn*ve*.55,P.vz-=1.25*tn*fe*.55,ae.hit=.7,tn<-3&&kt&&kt.hit(-tn),X=Math.max(X,Math.min(.6,-tn*.05));for(let nn=0;nn<6;nn++)at.emit(ae.x+ve*1.5,ae.y+.6,ae.z+fe*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ct=b.cps[q.cp%b.K],Zt=b.hw+9;if(Math.hypot(P.x-ct.x,P.z-ct.z)<Zt){q.cp++;let ae=q.t;kt&&kt.cp();let we=null;if(q.ghT&&q.ghT[q.cp-1]!=null&&(we=(ae-q.ghT[q.cp-1])*1e3),q.splits.push(ae),q.cp%b.K===0&&b.closed&&q.cp<b.total){let Le=ae-q.lapT;q.lapT=ae,q.laps.push(Le),qe(`Lap ${q.cp/b.K} \xB7 ${On(Le*1e3)}`,"cyan")}else q.cp<b.total&&Yn(we!=null?`<span class="${we<=0?"good":"bad"}">${hf(we)}</span>`:"Checkpoint","",!0,1e3);if(q.cp>=b.total)return Se(),!0;be()}let tt=b.cps[q.cp%b.K],ht=q.cp?b.cps[(q.cp-1)%b.K]:{x:Xn(b,b.closed?0:b.s0,0).x,z:Xn(b,b.closed?0:b.s0,0).z},Dt=Math.hypot(tt.x-ht.x,tt.z-ht.z)||1,Xt=Math.hypot(P.x-tt.x,P.z-tt.z);q.prog=q.cp*b.seg+he(1-Xt/Dt,0,1)*b.seg;let re=1;for(let ae of q.bots)(!ae.done&&ae.s-b.s0>q.prog||ae.done)&&re++;q.rank=re}}return!1}function Se(){let N=q.P,b=q.def,J=Math.round(q.t*1e3);q.state="done",q.finalMs=J,Ie[0].g.visible=Ie[1].g.visible=!1;let ct=[],Zt,Bt=b.name,tt=q.kind==="race"?"Race \xB7 "+q.diff.name:"Time trial",ht=b.id+":"+q.kind,Dt=i.best[ht],Xt=Dt==null||J<Dt;Xt&&(i.best[ht]=J);let re=null,ae=0;if(q.kind==="race"){let we=q.bots.map(ve=>({name:ve.name,ms:ve.done?Math.round(ve.finish*1e3):null,est:Math.round((q.t+Math.max(0,N.endS-ve.s)/Math.max(12,ve.v||20))*1e3)})),Le=[{name:"You",ms:J,me:!0},...we.map(ve=>({name:ve.name,ms:ve.ms!=null&&ve.ms<J?ve.ms:ve.est>J?ve.est:ve.est+J}))].sort((ve,fe)=>ve.ms-fe.ms),De=Le.findIndex(ve=>ve.me)+1;re=Le.map(ve=>({name:ve.name,ms:ve.ms,me:ve.me})),Zt=["1st","2nd","3rd","4th","5th","6th"][De-1]+(De===1?" \u{1F3C6}":""),ae=s.pay(b.pay*(v_[De-1]||.03)*q.diff.mult),ct.push(`Time ${On(J)}${Xt&&Dt!=null?" \xB7 personal best!":""}`,`Prize ${pn(ae)}`),De===1&&(i.wins[b.id]=(i.wins[b.id]||0)+1)}else{let we=q.e.par,Le=J<=we.gold?3:J<=we.silver?2:J<=we.bronze?1:0,De=i.medals[b.id]||0;Zt=On(J),ct.push(Le?["Bronze","Silver","Gold"][Le-1]+" medal"+(Xt&&Dt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+On(we.bronze));let ve=0;for(let fe=De+1;fe<=Le;fe++)ve+=__[fe-1]*b.pay;if(Le>De&&(i.medals[b.id]=Le),ae=s.pay(b.pay*.12+ve),ct.push(`Reward ${pn(ae)}${Le>De?" (medal bonus!)":""}`),Le>De&&kt&&kt.medal(),Xt){let fe=q.rec.data(J,Math.max(0,Fn.findIndex(Ge=>Ge.id===i.car)),i.cars[i.car].color);rf(fe,J)&&(fs(b.id,fe),Qe(b.id,J,fe))}if(q.ghT&&q.gh){let fe=q.gh.d.ms;ct.push(J<fe?`Beat the ghost by ${((fe-J)/1e3).toFixed(2)}s`:`Ghost won by ${((J-fe)/1e3).toFixed(2)}s`)}}s.save(),Ke(),ee={title:Bt,sub:tt,big:Zt,lines:ct,rows:re},setTimeout(()=>{lt==="event"&&q&&q.state==="done"&&(lt="paused",Jt="roam",y("results",xf(Object.assign({next:null},ee)),!1))},1800),Yn(q.kind==="race"?"FINISH!":On(J),"")}async function Qe(N,b,J){if(Kn())try{let ct=await hi.call("POST","/api/drive/ghost",{track:N,ms:b,car:H(i.car).name,data:J});ct&&ct.improved&&qe(`\u{1F30D} World rank #${ct.rank} on ${un(Gt.find(Zt=>Zt.def.id===N).def.name)}`,"gold")}catch{}}let $n=N=>{if(["INPUT","SELECT","TEXTAREA"].includes(N.target.tagName))return;let b=N.key.toLowerCase();Ut[b]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(b)&&N.preventDefault(),!N.repeat&&Pn(b)},je=N=>{Ut[N.key.toLowerCase()]=!1};addEventListener("keydown",$n,!0),addEventListener("keyup",je,!0);let mn=()=>{for(let N in Ut)Ut[N]=!1;(lt==="roam"||lt==="event")&&Mt()};addEventListener("blur",mn);function Pn(N){if(Ae(),N==="escape"){lt==="menu"?de!=="home"&&F():lt==="paused"?de==="pause"||de==="results"?de==="pause"&&_t():(de==="map"||de==="settings"||de==="events"||de==="garage"||de==="progress"||de==="tt")&&(q||lt==="paused")&&(y("pause",Sr(!!q),!0),_.classList.remove("clear")):lt==="roam"||lt==="event"?Mt():lt==="photo"&&Lh();return}if(lt==="roam"||lt==="event")if(N==="c")zt=(zt+1)%3,qe(["Chase camera","Close camera","Hood camera"][zt]);else if(N==="m")Jt=lt,lt="paused",st();else if(N==="h")te=!te,rt(!0);else if(N==="p")La();else if(N==="n"){if(kt){let b=(kt.station()+2)%4-1;kt.tune(b),a().station=b,qe(b<0?"Radio off":"\u{1F4FB} "+kt.stations[b],"cyan")}}else if(N==="r"){if(lt==="event"&&q&&q.state==="count")return;P.respawn(m),P.vx=P.vz=0,se()}else N==="enter"&&lt==="roam"&&Nh()&&(Jt="roam",lt="paused",U());else lt==="photo"?N==="p"&&Lh():lt==="paused"&&N==="m"&&de==="map"&&y("pause",Sr(!!q),!0)}function La(){L={a:ut+Math.PI,e:.18,d:7},Jt=lt,lt="photo",rt(!1),qe("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function Lh(){L=null,lt=Jt==="event"&&q?"event":"roam",rt(!0)}let Ds=null;n.canvas.addEventListener("mousedown",N=>{Ds=[N.clientX,N.clientY]}),addEventListener("mouseup",()=>{Ds=null}),addEventListener("mousemove",N=>{Ds&&L&&(L.a-=(N.clientX-Ds[0])*.005,L.e=he(L.e+(N.clientY-Ds[1])*.004,-.05,1.3),Ds=[N.clientX,N.clientY])}),n.canvas.addEventListener("wheel",N=>{L&&(L.d=he(L.d+N.deltaY*.01,3,24),N.preventDefault())},{passive:!1});let Dh={};function Mf(N){let b=Ut,J=b.w||b.arrowup?1:0,ct=b.s||b.arrowdown?1:0,Zt=(b.a||b.arrowleft?-1:0)+(b.d||b.arrowright?1:0),Bt=b[" "]?1:0,tt=b.shift?1:0,ht=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Dt=>Dt&&Dt.connected);if(ht){let Dt=ht.axes[0]||0;Math.abs(Dt)>.12&&(Zt=he(Dt*1.15,-1,1));let Xt=ht.buttons[7]?ht.buttons[7].value:0,re=ht.buttons[6]?ht.buttons[6].value:0;Xt>.05&&(J=Xt),re>.05&&(ct=re),ht.buttons[0]&&ht.buttons[0].pressed&&(Bt=1),(ht.buttons[2]&&ht.buttons[2].pressed||ht.buttons[5]&&ht.buttons[5].pressed)&&(tt=1);let ae=(we,Le)=>{let De=ht.buttons[we]&&ht.buttons[we].pressed;De&&!Dh[we]&&Le(),Dh[we]=De};ae(9,()=>Pn("escape")),ae(3,()=>Pn("r")),ae(4,()=>Pn("c")),ae(8,()=>Pn("m"))}if(a().assist==="1"&&!ht){let Dt=P.speed;Zt*=1/(1+Dt*.006)}Ht.thr=J,Ht.brk=ct,Ht.steer=Zt,Ht.hand=Bt,Ht.nitro=tt}let Nh=()=>{for(let N of Lt)if(Math.hypot(P.x-N.e.start.x,P.z-N.e.start.z)<16)return N;return null},Uh=(N,b,J)=>{switch(N){case"roam":yt();break;case"events":Ae(),U();break;case"garage":Ae(),W();break;case"settings":$();break;case"progress":ot();break;case"quit":Hh(),s.close();break;case"back":lt==="paused"&&(Jt==="roam"||Jt==="event")&&de!=="home"?(y("pause",Sr(!!q),!0),_.classList.remove("clear")):F();break;case"diff":At.diff=b.id,U();break;case"race":Qt(b.id,"race");break;case"tt":At.ghost=Li(b.id)?"mine":"none",z(b.id);break;case"ghostsel":At.ghost=b.id,z(At.ttEvent);break;case"ghost":At.ghost="pid:"+b.pid,qe("Ghost selected","cyan"),Qt(At.ttEvent,"tt");break;case"ttgo":Qt(b.id,"tt");break;case"travel":ft(b.id);break;case"resume":_t();break;case"restart":ie&&Qt(ie.id,ie.kind);break;case"retry":ie&&Qt(ie.id,ie.kind);break;case"abandon":S(),Ot(),lt="roam",rt(!0);break;case"map":st();break;case"drive":{i.car=b.id;let ct=i.cars[b.id];V(),P.setUpgrades(ct.lv),Ke(),W();break}case"buy":{let ct=Fn.find(Bt=>Bt.id===b.id),Zt=s.price(ct.price);s.spend(Zt)&&(i.cars[ct.id]={lv:[0,0,0],color:ct.color},i.car=ct.id,V(),Ke(),kt&&kt.medal(),qe("\u{1F697} "+ct.name+" is yours!","gold")),W();break}case"upgrade":{let ct=+b.id,Zt=k(),Bt=i.cars[i.car];Bt.lv[ct]<3&&s.spend(Zt.upPrice[ct])&&(Bt.lv[ct]++,P.setUpgrades(Bt.lv),Ke(),kt&&kt.cp()),W();break}case"paint":{i.cars[i.car].color=b.id,G.setColor(b.id),Ke(),W();break}}};_.addEventListener("click",N=>{let b=N.target.closest("[data-act]");b&&(Ae(),Uh(b.dataset.act,b.dataset,b))}),_.addEventListener("input",Fh),_.addEventListener("change",Fh);function Fh(N){let b=N.target.dataset&&N.target.dataset.set;if(!b)return;let J=N.target.value;(b==="music"||b==="sfx")&&(J=+J),a()[b]=J,b==="music"&&kt&&kt.setMusic(J),b==="sfx"&&kt&&kt.setSfx(J),b==="station"&&(a().station=+J,kt&&kt.tune(+J)),b==="tod"&&(T=J==="auto"?T:+J),b==="weather"&&(It=J==="auto"?0:+J),b==="q"&&bf(J),s.save()}function bf(N){h=N==="auto"?c<=4?"med":"high":N,C=h!=="low"&&ic,f=1,R(),p.shadowMap.enabled=h!=="low",x.sun.castShadow=h!=="low",u.traverse(b=>{b.material&&(Array.isArray(b.material)?b.material:[b.material]).forEach(ct=>ct.needsUpdate=!0)})}let ic=!0,sc=new Y,y_=new Y(0,1,0),Da=0,rc=0,Na=0,Ua=0;function Sf(N){if(P.boost)for(let b of[-1,1]){P.pt(b*P.def.W*.36,.3,-P.def.L/2-.1,Nt);let J=-1,ct=Math.sin(P.yaw),Zt=Math.cos(P.yaw);at.emit(Nt.x,Nt.y,Nt.z,ct*J*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,Zt*J*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function wf(N){let b=P,J=Math.sin(b.yaw),ct=Math.cos(b.yaw),Zt=b.speed,Bt=b.def.W*.46,tt=-b.def.L*.3,ht=Math.abs(b.slip),Dt=b.grounded&&b.surf!=="asphalt"&&Zt>6;for(let Xt=0;Xt<2;Xt++){let re=Xt?1:-1;b.pt(re*Bt,.05,tt,Nt);let ae="r"+Xt;if(b.grounded&&ht>2.6&&Zt>8&&(b.surf==="asphalt"||b.surf==="dirt")?xt.mark(ae,Nt.x,Nt.y,Nt.z,J,ct,.17,b.surf==="dirt"?.35:he(ht*.1,.25,.7)):xt.release(ae),b.grounded&&(ht>3&&Zt>8&&b.surf==="asphalt"||ac&&Zt>10)&&Math.random()<N*60*he(ht*.12,.2,.8)&&bt.emit(Nt.x,Nt.y+.2,Nt.z,(Math.random()-.5)*2-b.vx*.05,.8+Math.random(),(Math.random()-.5)*2-b.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Dt&&Math.random()<N*60*he(Zt/40,.2,1)){let we=b.surf==="sand"?[.85,.75,.55]:b.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];bt.emit(Nt.x,Nt.y+.2,Nt.z,(Math.random()-.5)*3-b.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-b.vz*.08,1.1,.7,2.8,we,.4,-.2,.96)}j>.3&&b.grounded&&Zt>12&&b.surf==="asphalt"&&Math.random()<N*40&&bt.emit(Nt.x,Nt.y+.1,Nt.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(b.impact>5){for(let Xt=0;Xt<10;Xt++)at.emit(b.x,b.y+.7,b.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);kt&&kt.hit(b.impact),X=Math.max(X,Math.min(.9,b.impact*.07))}if(b.landed>6){kt&&kt.land(b.landed),X=Math.max(X,Math.min(.7,b.landed*.03));for(let Xt=0;Xt<8;Xt++)bt.emit(b.x+(Math.random()-.5)*3,b.y+.2,b.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);b.landed=0}Sf(N)}let ac=!1;function Tf(N){let b=P,J=Rt,ct=Ef,Zt=0;for(let tt=0;tt<dt.coins.length;tt++){let ht=dt.coins[tt];if(Je.has(tt))ct.position.set(0,-999,0),ct.scale.setScalar(1e-4);else{ct.position.set(ht.x,ht.y+Math.sin(J*2+tt)*.15,ht.z),ct.rotation.set(0,J*2.4+tt,0),ct.scale.setScalar(1);let Xt=b.x-ht.x,re=b.z-ht.z;if(Xt*Xt+re*re<16&&Math.abs(b.y+1-ht.y)<4){Je.add(tt);let ae=s.pay(1.5);if($i=1,kt&&kt.coin(),qe(`\u{1FA99} Coin ${Je.size}/${dt.coins.length} \xB7 +${pn(ae)}`,"gold"),Je.size===dt.coins.length){let we=s.pay(120);qe(`\u{1F3C6} All coins found! +${pn(we)}`,"gold"),kt&&kt.medal()}Ke()}}ct.updateMatrix(),vt.setMatrixAt(tt,ct.matrix);let Dt=ct.scale.x;ct.rotation.set(0,0,0),ct.position.y+=20,ct.scale.set(Dt,Dt,Dt),ct.updateMatrix(),Ct.setMatrixAt(tt,ct.matrix),Zt++}vt.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0;for(let tt of dt.marks)if(!Jn.has(tt.id)&&Math.hypot(b.x-tt.x,b.z-tt.z)<75){Jn.add(tt.id);let ht=s.pay(14);kt&&kt.medal(),qe(`\u{1F4CD} Discovered ${un(tt.name)} \xB7 +${pn(ht)}`,"gold"),Ke()}ds-=N;for(let tt of dt.traps){let ht=b.x-tt.x,Dt=b.z-tt.z,Xt=ht*tt.tx+Dt*tt.tz;if(Math.abs(-ht*tt.tz+Dt*tt.tx)<tt.hw+1&&Math.abs(Xt)<2.2&&b.grounded&&!tt.hit){tt.hit=!0;let ae=b.speed,we=i.traps[tt.id]||0,Le=ae*3.6,De=Le>=230?3:Le>=190?2:Le>=150?1:0,ve=we*3.6>=230?3:we*3.6>=190?2:we*3.6>=150?1:0;n.nfx.style.opacity=0,Af();let fe=0;De>ve&&(fe=s.pay(10*(De-ve))),ae>we&&(i.traps[tt.id]=ae),qe(`\u{1F4F8} ${un(tt.name)}: ${Math.round(ae*yi()[1])} ${yi()[0]} ${"\u2605".repeat(De)}${"\u2606".repeat(3-De)}${fe?" \xB7 +"+pn(fe):""}`,"cyan"),kt&&kt.cp(),Ke()}Math.abs(Xt)>12&&(tt.hit=!1)}if(b.drifting)Fe+=N,Ft+=N*Math.abs(b.slip)*Math.min(b.speed,40)*(1+Fe*.3)*.9,Rn=0,b.nitro=Math.min(1,b.nitro+N*.06);else if(Ft>0){if(Rn+=N,b.impact>4||!b.grounded&&Rn>.4)Ft=0,Fe=0,Rn=0;else if(Rn>1.1){if(Ft>250){if(dn+=Ft,ci)wn+=Ft;else{let tt=s.pay(Ft/500);qe(`\u{1F300} Drift ${Math.round(Ft)} pts \xB7 +${pn(tt)}`,"cyan")}wr("driftBest",Math.round(Ft))}Ft=0,Fe=0,Rn=0}}let Bt=null;for(let tt of dt.zones)Math.hypot(b.x-tt.x,b.z-tt.z)<tt.r&&(Bt=tt);if(Bt&&!ci)ci=Bt,wn=0,qe(`\u{1F300} ${un(Bt.name)} \u2014 drift for points! Best ${Math.round(i.zones[Bt.id]||0)}`,"cyan");else if(!Bt&&ci){let tt=ci;ci=null,Ft>250&&(wn+=Ft,Ft=0);let ht=i.zones[tt.id]||0;if(wn>300){let Dt=wn>=16e3?3:wn>=8e3?2:wn>=3e3?1:0,Xt=ht>=16e3?3:ht>=8e3?2:ht>=3e3?1:0,re=s.pay(wn/600+20*Math.max(0,Dt-Xt));wn>ht&&(i.zones[tt.id]=Math.round(wn)),qe(`\u{1F300} ${un(tt.name)}: ${Math.round(wn)} pts ${"\u2605".repeat(Dt)}${"\u2606".repeat(3-Dt)} \xB7 +${pn(re)}`,"gold"),Ke()}wn=0}if(!b.grounded&&!qn&&b.airT>.12&&(qn={x:b.x,z:b.z,t:0}),qn&&(qn.t+=N,b.grounded)){let tt=Math.hypot(b.x-qn.x,b.z-qn.z);if(qn.t>.7&&tt>22){let ht=null,Dt=60;for(let Xt of m.items.jumps){let re=Math.hypot(qn.x-Xt.x,qn.z-Xt.z);re<Dt&&(Dt=re,ht=Xt)}if(ht){let Xt=i.jumps[ht.id]||0,re=0;tt>Xt+3&&(i.jumps[ht.id]=tt,re=s.pay(6+tt/8)),qe(`\u{1F680} ${un(ht.name)}: ${Math.round(tt)} m air${re?" \xB7 +"+pn(re):""}`,"gold"),Ke()}else qe(`\u{1F680} ${Math.round(tt)} m air`,"cyan")}qn=null}}let Ef=new Ze,Ns=document.createElement("div");Ns.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(Ns);let Af=()=>{Ns.style.transition="none",Ns.style.opacity=.7,requestAnimationFrame(()=>{Ns.style.transition="opacity .45s",Ns.style.opacity=0})},Zi=new Y;function Rf(N){let b=P,J=b.speed;if(lt==="menu"||lt==="paused"&&(de==="garage"||de==="home"||de==="events"||de==="tt"||de==="results"&&!1)){pt+=N*.28;let Dt=7.2+(de==="garage"?.6:.8),Xt=pt+(de==="garage"?.9:0);Zi.set(b.x+Math.sin(Xt)*Dt,b.y+1.9+Math.sin(pt*.5)*.35,b.z+Math.cos(Xt)*Dt),B.lerp(Zi,Math.min(1,N*3)),mt.set(b.x,b.y+.7,b.z),d.position.copy(B),d.lookAt(mt),Pt+=(48-Pt)*Math.min(1,N*4),d.fov=Pt,d.updateProjectionMatrix();return}if(lt==="photo"&&L){Zi.set(b.x+Math.sin(L.a)*Math.cos(L.e)*L.d,b.y+1+Math.sin(L.e)*L.d,b.z+Math.cos(L.a)*Math.cos(L.e)*L.d),B.lerp(Zi,Math.min(1,N*8)),d.position.copy(B),d.lookAt(b.x,b.y+.8,b.z),Pt+=(45-Pt)*Math.min(1,N*5),d.fov=Pt,d.updateProjectionMatrix();return}let ct=J>4?Math.atan2(b.vx,b.vz):b.yaw,Zt=b.yaw+Mr(b.yaw,ct)*(b.fwd>0?.5:0);ut+=Mr(ut,Zt)*Math.min(1,N*(J>5?4.2:2));let Bt=b.boost?1:0,tt=(zt===2?74:60)+he(J,0,90)*.26+Bt*11;Pt+=(tt-Pt)*Math.min(1,N*3);let ht=0;if(a().shake==="1"&&(ht=X*.35+(b.grounded?he(J/80,0,1)*(b.surf==="asphalt"?.008:.05):0)+Bt*.02),X=Math.max(0,X-N*2.2),zt===2){b.pt(0,b.def.H*.95,b.def.L*.12,Nt),d.position.set(Nt.x,Nt.y,Nt.z);let Dt=sc.set(Math.sin(b.yaw)*30,0,Math.cos(b.yaw)*30).add(d.position);Dt.y+=-b.pitch*14,d.lookAt(Dt),d.rotateZ(-b.roll*.6),G.group.visible=!1}else{G.group.visible=!0;let Dt=(zt===1?5:6.6)+he(J*.018,0,1.6)+Bt*.6,Xt=(zt===1?1.7:2.3)+he(J*.004,0,.5);Zi.set(b.x-Math.sin(ut)*Dt,b.y+Xt,b.z-Math.cos(ut)*Dt),B.x+=(Zi.x-B.x)*Math.min(1,N*14),B.z+=(Zi.z-B.z)*Math.min(1,N*14),B.y+=(Zi.y-B.y)*Math.min(1,N*6);let re=m.H(B.x,B.z)+.9;B.y<re&&(B.y=re),d.position.copy(B),mt.set(b.x+Math.sin(ut)*3.5,b.y+1.1+(zt===1?.2:.5),b.z+Math.cos(ut)*3.5),d.lookAt(mt)}ht>.001&&(d.position.x+=(Math.random()-.5)*ht,d.position.y+=(Math.random()-.5)*ht,d.position.z+=(Math.random()-.5)*ht),d.fov=Pt,d.updateProjectionMatrix()}function Cf(N){let b=P,[J,ct]=yi(),Zt=he(b.speed/(b.def.speed*Ia(b.lv).eng),0,1.1)*5.4,Bt=Math.min(6,1+Math.floor(Zt));uf(n.speedo,{speed:b.speed*ct,unit:J,rpm:Zt%1*.8+.2+(b.boost?.1:0),nitro:b.nitro,boost:b.boost,gear:b.fwd<-.6?"R":b.speed<.6?"N":String(Bt),drift:Ft>60?Math.round(Ft):0}),n.nfx.style.opacity=b.boost?1:0,n.vig.style.opacity=.3+he(b.speed/90,0,.5);let tt=vn,ht=ke,Dt=ht/2/330*(ge/m.size)*(m.size/1)/1;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,ht,ht),tt.save(),tt.translate(ht/2,ht/2),tt.rotate(b.yaw+Math.PI);let Xt=ht/2/330,re=ge/m.size;tt.scale(Xt/re,Xt/re);let[ae,we]=Be(b.x,b.z);tt.translate(-ae,-we),tt.drawImage(Z,0,0);let Le=1/(Xt/re),De=(Ge,tn,nn,ze)=>{let[xn,si]=Be(Ge,tn);tt.fillStyle=ze,tt.beginPath(),tt.arc(xn,si,nn*Le*1,0,Pe),tt.fill()};if(q&&q.state!=="done"){let Ge=q.P;tt.beginPath();for(let nn=0;nn<Ge.n;nn+=2){let[ze,xn]=Be(Ge.X[nn],Ge.Z[nn]);nn?tt.lineTo(ze,xn):tt.moveTo(ze,xn)}tt.lineWidth=6*Le,tt.strokeStyle="rgba(255,214,58,.9)",tt.stroke();let tn=Ge.cps[q.cp%Ge.K];q.cp<Ge.total&&De(tn.x,tn.z,8,"#fff");for(let nn of q.bots)De(nn.x,nn.z,6,"#ff4d4d");q.gh&&q.gh._o&&De(q.gh._o.x,q.gh._o.z,6,"#66f0ff")}else{for(let Ge of Lt)De(Ge.e.start.x,Ge.e.start.z,9,Ge.e.def.tier===3?"#ff5a3a":Ge.e.def.tier===2?"#ffa22a":"#39d6ff");dt.coins.forEach((Ge,tn)=>{!Je.has(tn)&&Math.hypot(Ge.x-b.x,Ge.z-b.z)<330&&De(Ge.x,Ge.z,4,"#ffd24a")})}if(tt.restore(),tt.fillStyle="#ff2d55",tt.strokeStyle="#fff",tt.lineWidth=2,tt.beginPath(),tt.moveTo(ht/2,ht/2-14),tt.lineTo(ht/2+10,ht/2+11),tt.lineTo(ht/2,ht/2+6),tt.lineTo(ht/2-10,ht/2+11),tt.closePath(),tt.fill(),tt.stroke(),q&&q.state!=="count"||q&&q.state==="count"){let Ge=n.topl.querySelector(".pos b"),tn=n.topl.querySelector(".lap b"),nn=n.topl.querySelector(".tim b"),ze=n.topl.querySelector(".tim .d");if(Ge){let xn=q.P;Ge.textContent=q.kind==="race"?q.rank+" / "+(q.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=q.kind==="race"?"Position":"Time trial",tn.textContent=xn.closed?Math.min(xn.laps,Math.floor(q.cp/xn.K)+1)+" / "+xn.laps:"CP "+Math.min(q.cp+1,xn.total)+"/"+xn.total,nn.textContent=On(q.state==="done"?q.finalMs:q.t*1e3);let si=i.best[q.def.id+":"+q.kind];ze.innerHTML=si!=null?"Best "+On(si):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${pn(s.money())}</div><div class="chip">\u{1FA99} ${Je.size}/${dt.coins.length}</div>`+(kt&&kt.station()>=0?`<div class="chip">\u{1F4FB} ${kt.stations[kt.station()]}</div>`:"");let ve=lt==="roam"?Nh():null,fe="";ve?fe=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${un(ve.e.def.name)}\u201D</div>`:Bn>0&&lt==="roam"&&(fe="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==fe&&(n.botl.dataset.h=fe,n.botl.innerHTML=fe),n.botl.style.opacity=fe?1:0}function Oh(N){a().tod==="auto"?T=(T+N*(24/900))%24:T=+a().tod,a().weather==="auto"?(gt-=N,gt<=0&&(gt=80+Math.random()*160,It=Math.random()<.3?.4+Math.random()*.6:0)):It=+a().weather,j+=(It-j)*Math.min(1,N*.25)}let Bh=performance.now(),zh=!0,oc=0,Pf=0;function kh(N){if(!zh)return;oc=requestAnimationFrame(kh);let b=Math.min(.05,(N-Bh)/1e3);if(Bh=N,Rt+=b,Pf++,Da+=b,rc++,Da>4){let ht=rc/Da;Da=0,rc=0,a().q==="auto"&&lt!=="menu"&&(ht<30?(Na++,Na>=2&&(Na=0,f>.65?(f=Math.max(.6,f-.15),R()):C?C=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,x.sun.castShadow=!1,u.traverse(Dt=>{Dt.material&&(Array.isArray(Dt.material)?Dt.material:[Dt.material]).forEach(re=>re.needsUpdate=!0)})))):Na=0)}let J=lt==="roam"||lt==="event";Mf(b);let ct=lt==="event"&&q&&(q.state==="count"||q.state==="done");if(Oh(b),J||lt==="menu"||lt==="paused"||lt==="photo"){if(J){let ht=ct?q.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:Ht;if(P.brakeOn=ht.brk>0&&P.fwd>1||ht.hand?1:0,ac=ht.brk>.8&&P.fwd>20&&P.grounded,lt==="event"&&q&&q.state==="count")P.sync(b);else{let Dt=P.x,Xt=P.z;P.step(b,ht,m,{rain:j,noNitro:!1}),i.odo+=Math.hypot(P.x-Dt,P.z-Xt)}if(P.water){kt&&kt.splash();for(let Xt=0;Xt<24;Xt++)at.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);qe("\u{1F30A} Splash! Back on the road","cyan");let Dt=P.lastSafe;P.reset(m,Dt.x,Dt.z,Dt.yaw),se()}if(lt==="event"&&q&&fn(b),Tf(b),wf(b),Bn>0&&(Bn-=b*(P.speed>5?1:.2)),vi>0&&(vi-=b,vi<=0&&(n.center.innerHTML="")),Ua+=b,Ua>.033&&(Ua=0,te||Cf(b)),kt){let Dt=he(P.speed/(P.def.speed*Ia(P.lv).eng),0,1.1)*5.4;kt.update(Dt%1*.8+.2+(P.boost?.12:0),Ht.thr,P.speed,P.grounded?he((Math.abs(P.slip)-2)/8,0,1)+(ac?.4:0):0,P.boost,P.surf,!ct||!0,1)}}else if(lt==="paused"||lt==="menu"){if(P.sync(b),kt&&kt.update(.2,0,0,0,!1,"asphalt",!1),lt==="paused"&&q&&q.state==="done")for(let ht of q.bots)ht.step(b,m,1,!0);lt==="menu"&&Ua++}lt==="photo"&&P.sync(b)}let Zt=.28+j*.55,Bt=g.update(T,Zt,j,b,d.position,!1);x.update(Bt,j,sc.set(P.x,P.y,P.z));let tt=Bt.night;m.mats.windows&&"emissiveIntensity"in m.mats.windows&&(m.mats.windows.emissiveIntensity=tt*1.4),it&&(it.visible=et.visible=tt>.25,et.material.opacity=he((tt-.2)*.9,0,.7));{let ht=he((tt-.15)*1.5+(j>.5?.4:0),0,1);if(G.setLights(ht>.3),G.setNight(ht,P.brakeOn),q)for(let Dt of q.bots)Dt.model.setLights(ht>.3),Dt.model.setNight(ht,0)}K.intensity=he((tt-.2)*1.4,0,1)*1800,K.intensity>0&&(P.pt(0,.7,2,Nt),K.position.set(Nt.x,Nt.y,Nt.z),P.pt(0,.2,40,Nt),K.target.position.set(Nt.x,Nt.y,Nt.z),K.target.updateMatrixWorld()),m.seaTex&&m.seaTex.forEach((ht,Dt)=>{ht.offset.x=Rt*(Dt?-.004:.003),ht.offset.y=Rt*(Dt?.002:.004)}),m.treeTime.value=Rt,m.windmillBlades&&(m.windmillBlades.rotation.z=Rt*.6);for(let ht of Lt)ht.bm.uniforms.uT.value=Rt,ht.ring.rotation.z=Rt*.5,ht.g.visible=(lt!=="event"||!q)&&lt!=="menu",ht.lb.visible=Math.hypot(P.x-ht.e.start.x,P.z-ht.e.start.z)<1400,ht.lb.scale.setScalar(Math.max(1,Math.hypot(d.position.x-ht.e.start.x,d.position.z-ht.e.start.z)/160));for(let ht of Ie)ht.bm.uniforms.uT.value=Rt;if(Me(),Rf(b),bt.update(b,d.fov,p.domElement.height),at.update(b,d.fov,p.domElement.height),Et.update(Rt,d.position,j,sc.set(P.vx,P.vy,P.vz)),C&&ic){if(w.render(),v<4&&(v++,v===4)){let ht=p.getContext(),Dt=new Uint8Array(8);ht.readPixels(Math.floor(ht.drawingBufferWidth/2),Math.floor(ht.drawingBufferHeight/2),1,1,ht.RGBA,ht.UNSIGNED_BYTE,Dt),Dt[3]===0&&(ic=!1,C=!1)}}else p.render(u,d)}let If=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),F(),lt="menu"};Oh(0),g.update(T,.3,0,0,d.position,!0),se(),d.position.copy(B);try{p.compile(u,d)}catch{}oc=requestAnimationFrame(kh),If();function Hh(){zh=!1,cancelAnimationFrame(oc),removeEventListener("keydown",$n,!0),removeEventListener("keyup",je,!0),removeEventListener("resize",R),removeEventListener("blur",mn),kt&&kt.dispose();try{p.dispose(),w.dispose()}catch{}e.remove(),s.save()}return{destroy:Hh,debug:{W:m,scene:u,camera:d,player:P,renderer:p,comp:w,get ev(){return q},startEvent:Qt,startRoam:yt,act:Uh,EV:Gt,COL:dt,setTod:N=>{T=N,a().tod=String(N)},get mode(){return lt},keys:Ut,openGarage:W,openEvents:U,sky:g,lights:x,onKey:Pn,get photo(){return L}}}}export{Db as boot};
