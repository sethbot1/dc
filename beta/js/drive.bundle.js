var Tu=0,Wc=1,Eu=2;var As=1,Au=2,pr=3,ls=0,_n=1,Tn=2,Vi=0,cs=1,Nn=2,Xc=3,qc=4,Ru=5;var Rs=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,Yc=204,$c=205,Ou=206,Bu=207,zu=208,ku=209,Hu=210,Gu=211,Vu=212,Wu=213,Xu=214,mo=0,go=1,xo=2,er=3,_o=4,vo=5,yo=6,Mo=7,$o=0,qu=1,Yu=2,Ai=0,ca=1,ha=2,ua=3,Cs=4,da=5,fa=6,pa=7;var Zc=300,Ps=301,mr=302,Zo=303,Jo=304,ns=1e3,Mi=1001,bo=1002,wn=1003,$u=1004;var ma=1005;var Gn=1006,Ko=1007;var Wi=1008;var Zn=1009,Jc=1010,Kc=1011,gr=1012,Qo=1013,gi=1014,oi=1015,vn=1016,jo=1017,tl=1018,Is=1020,Qc=35902,jc=35899,th=1021,eh=1022,xi=1023,ki=1026,Xi=1027,el=1028,nl=1029,hs=1030,il=1031;var sl=1033,ga=33776,xa=33777,_a=33778,va=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,ya=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,Ma=36285,Nl=36286;var Ur=2300,So=2301,fo=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var Zu=3200;var ba=0,Ju=1,_i="",Hn="srgb",Fr="srgb-linear",Or="linear",He="srgb";var po=7680;var Ku=519,Qu=512,ju=513,td=514,nh=515,ed=516,nd=517,ih=518,sh=519,rh=35044,us=35048;var ah="300 es",ri=2e3,nr=2001;function Df(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Br("canvas");return s.style.display="block",s}var Vh={},ir=null;function zr(...s){let t="THREE."+s.shift();ir?ir("log",t,...s):console.log(t,...s)}function sd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function le(...s){s=sd(s);let t="THREE."+s.shift();if(ir)ir("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function de(...s){s=sd(s);let t="THREE."+s.shift();if(ir)ir("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vs(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,le(...s))}function rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[mo]:mo,[xo]:yo,[_o]:_o,[er]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:er},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,kr=180/Math.PI;function Ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Le(s,t,e){return Math.max(t,Math.min(e,s))}function Uf(s,t){return(s%t+t)%t}function cc(s,t,e){return(1-e)*s+e*t}function od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cd(s,t){if(t.constructor===Float32Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var Zt=dh,Si=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],p=n[i+3],m=r[a+0],d=r[a+1],f=r[a+2],g=r[a+3];if(p!==g||l!==m||c!==d||h!==f){let x=l*m+c*d+h*f+p*g;x<0&&(m=-m,d=-d,f=-f,g=-g,x=-x);let _=1-o;if(x<.9995){let S=Math.acos(x),I=Math.sin(S);_=Math.sin(_*S)/I,o=Math.sin(o*S)/I,l=l*_+m*o,c=c*_+d*o,h=h*_+f*o,p=p*_+g*o}else{l=l*_+m*o,c=c*_+d*o,h=h*_+f*o,p=p*_+g*o;let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],p=r[a],m=r[a+1],d=r[a+2],f=r[a+3];return t[e]=o*f+h*p+l*d-c*m,t[e+1]=l*f+h*m+c*p-o*d,t[e+2]=c*f+h*d+o*m-l*p,t[e+3]=h*f-o*p-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),p=o(r/2),m=l(n/2),d=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=m*h*p+c*d*f,this._y=c*d*p-m*h*f,this._z=c*h*f+m*d*p,this._w=c*h*p-m*d*f;break;case"YXZ":this._x=m*h*p+c*d*f,this._y=c*d*p-m*h*f,this._z=c*h*f-m*d*p,this._w=c*h*p+m*d*f;break;case"ZXY":this._x=m*h*p-c*d*f,this._y=c*d*p+m*h*f,this._z=c*h*f+m*d*p,this._w=c*h*p-m*d*f;break;case"ZYX":this._x=m*h*p-c*d*f,this._y=c*d*p+m*h*f,this._z=c*h*f-m*d*p,this._w=c*h*p+m*d*f;break;case"YZX":this._x=m*h*p+c*d*f,this._y=c*d*p+m*h*f,this._z=c*h*f-m*d*p,this._w=c*h*p-m*d*f;break;case"XZY":this._x=m*h*p-c*d*f,this._y=c*d*p-m*h*f,this._z=c*h*f+m*d*p,this._w=c*h*p+m*d*f;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],m=n+o+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=i+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var Y=fh,hc=new Y,Wh=new Si,ph=class ph{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],m=n[2],d=n[5],f=n[8],g=i[0],x=i[3],_=i[6],S=i[1],I=i[4],E=i[7],D=i[2],C=i[5],y=i[8];return r[0]=a*g+o*S+l*D,r[3]=a*x+o*I+l*C,r[6]=a*_+o*E+l*y,r[1]=c*g+h*S+p*D,r[4]=c*x+h*I+p*C,r[7]=c*_+h*E+p*y,r[2]=m*g+d*S+f*D,r[5]=m*x+d*I+f*C,r[8]=m*_+d*E+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,m=o*l-h*r,d=c*r-a*l,f=e*p+n*m+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=p*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=m*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var me=ph,uc=new me,Xh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),s}var De=Ff();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Br("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dc(i[a].image)):r.push(dc(i[a]))}else r=dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Bf=0,fc=new Y,Vn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=Gn,a=Wi,o=xi,l=Zn,c=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ls(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Zc;Vn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],p=l[8],m=l[1],d=l[5],f=l[9],g=l[2],x=l[6],_=l[10];if(Math.abs(h-m)<.01&&Math.abs(p-g)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(f+x)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(d+1)/2,D=(_+1)/2,C=(h+m)/4,y=(p+g)/4,A=(f+x)/4;return I>E&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=C/n,r=y/n):E>D?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=C/i,r=A/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=y/r,i=A/r),this.set(n,i,r,e),this}let S=Math.sqrt((x-f)*(x-f)+(p-g)*(p-g)+(m-h)*(m-h));return Math.abs(S)<.001&&(S=1),this.x=(x-f)/S,this.y=(p-g)/S,this.z=(m-h)/S,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var sn=mh,To=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends Vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,i,r,a,o,l,c,h,p,m,d,f,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,p,m,d,f,g,x)}set(t,e,n,i,r,a,o,l,c,h,p,m,d,f,g,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=p,_[14]=m,_[3]=d,_[7]=f,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*h,d=a*p,f=o*h,g=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+f*c,e[5]=m-g*c,e[9]=-o*l,e[2]=g-m*c,e[6]=f+d*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,d=l*p,f=c*h,g=c*p;e[0]=m+g*o,e[4]=f*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-f,e[6]=g+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,d=l*p,f=c*h,g=c*p;e[0]=m-g*o,e[4]=-a*p,e[8]=f+d*o,e[1]=d+f*o,e[5]=a*h,e[9]=g-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,d=a*p,f=o*h,g=o*p;e[0]=l*h,e[4]=f*c-d,e[8]=m*c+g,e[1]=l*p,e[5]=g*c+m,e[9]=d*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,d=a*c,f=o*l,g=o*c;e[0]=l*h,e[4]=g-m*p,e[8]=f*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+f,e[10]=m-g*p}else if(t.order==="XZY"){let m=a*l,d=a*c,f=o*l,g=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=m*p+g,e[5]=a*h,e[9]=d*p-f,e[2]=f*p-d,e[6]=o*h,e[10]=g*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ki.crossVectors(n,Kn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ki.crossVectors(n,Kn)),Ki.normalize(),Ba.crossVectors(Kn,Ki),i[0]=Ki.x,i[4]=Ba.x,i[8]=Kn.x,i[1]=Ki.y,i[5]=Ba.y,i[9]=Kn.y,i[2]=Ki.z,i[6]=Ba.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],m=n[9],d=n[13],f=n[2],g=n[6],x=n[10],_=n[14],S=n[3],I=n[7],E=n[11],D=n[15],C=i[0],y=i[4],A=i[8],z=i[12],P=i[1],k=i[5],V=i[9],J=i[13],F=i[2],K=i[6],nt=i[10],tt=i[14],Mt=i[3],rt=i[7],_t=i[11],Tt=i[15];return r[0]=a*C+o*P+l*F+c*Mt,r[4]=a*y+o*k+l*K+c*rt,r[8]=a*A+o*V+l*nt+c*_t,r[12]=a*z+o*J+l*tt+c*Tt,r[1]=h*C+p*P+m*F+d*Mt,r[5]=h*y+p*k+m*K+d*rt,r[9]=h*A+p*V+m*nt+d*_t,r[13]=h*z+p*J+m*tt+d*Tt,r[2]=f*C+g*P+x*F+_*Mt,r[6]=f*y+g*k+x*K+_*rt,r[10]=f*A+g*V+x*nt+_*_t,r[14]=f*z+g*J+x*tt+_*Tt,r[3]=S*C+I*P+E*F+D*Mt,r[7]=S*y+I*k+E*K+D*rt,r[11]=S*A+I*V+E*nt+D*_t,r[15]=S*z+I*J+E*tt+D*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],m=t[10],d=t[14],f=t[3],g=t[7],x=t[11],_=t[15],S=l*d-c*m,I=o*d-c*p,E=o*m-l*p,D=a*d-c*h,C=a*m-l*h,y=a*p-o*h;return e*(g*S-x*I+_*E)-n*(f*S-x*D+_*C)+i*(f*I-g*D+_*y)-r*(f*E-g*C+x*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],m=t[10],d=t[11],f=t[12],g=t[13],x=t[14],_=t[15],S=e*o-n*a,I=e*l-i*a,E=e*c-r*a,D=n*l-i*o,C=n*c-r*o,y=i*c-r*l,A=h*g-p*f,z=h*x-m*f,P=h*_-d*f,k=p*x-m*g,V=p*_-d*g,J=m*_-d*x,F=S*J-I*V+E*k+D*P-C*z+y*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/F;return t[0]=(o*J-l*V+c*k)*K,t[1]=(i*V-n*J-r*k)*K,t[2]=(g*y-x*C+_*D)*K,t[3]=(m*C-p*y-d*D)*K,t[4]=(l*P-a*J-c*z)*K,t[5]=(e*J-i*P+r*z)*K,t[6]=(x*E-f*y-_*I)*K,t[7]=(h*y-m*E+d*I)*K,t[8]=(a*V-o*P+c*A)*K,t[9]=(n*P-e*V-r*A)*K,t[10]=(f*C-g*E+_*S)*K,t[11]=(p*E-h*C-d*S)*K,t[12]=(o*z-a*k-l*A)*K,t[13]=(e*k-n*z+i*A)*K,t[14]=(g*I-f*D-x*S)*K,t[15]=(h*D-p*I+m*S)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,m=r*c,d=r*h,f=r*p,g=a*h,x=a*p,_=o*p,S=l*c,I=l*h,E=l*p,D=n.x,C=n.y,y=n.z;return i[0]=(1-(g+_))*D,i[1]=(d+E)*D,i[2]=(f-I)*D,i[3]=0,i[4]=(d-E)*C,i[5]=(1-(m+_))*C,i[6]=(x+S)*C,i[7]=0,i[8]=(f+I)*y,i[9]=(x-S)*y,i[10]=(1-(m+g))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),l=Os.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,p=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-i),m=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(l)f=r/(a-r),g=a*r/(a-r);else if(o===ri)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-i),m=-(e+t)/(e-t),d=-(n+i)/(n-i),f,g;if(l)f=1/(a-r),g=a/(a-r);else if(o===ri)f=-2/(a-r),g=-(a+r)/(a-r);else if(o===nr)f=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var Ve=Yo,Os=new Y,ui=new Ve,zf=new Y(0,0,0),kf=new Y(1,1,1),Ki=new Y,Ba=new Y,Kn=new Y,Yh=new Ve,$h=new Si,wi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],p=i[2],m=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,Zh=new Y,Bs=new Si,Di=new Ve,za=new Y,Tr=new Y,Gf=new Y,Vf=new Si,Jh=new Y(1,0,0),Kh=new Y(0,1,0),Qh=new Y(0,0,1),jh={type:"added"},Wf={type:"removed"},zs={type:"childadded",child:null},pc={type:"childremoved",child:null},Ze=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Y,e=new wi,n=new Si,i=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new me}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Tr,za,this.up):Di.lookAt(za,Tr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(Di),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),zs.child=t,this.dispatchEvent(zs),zs.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new Y(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),_=this._getHandJoint(c,g);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=h.position.distanceTo(p.position),d=.02,f=.005;c.inputState.pinching&&m>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ka={h:0,s:0,l:0};function mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=Uf(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return De.workingToColorSpace(Ln.copy(this),t),Math.round(Le(Ln.r*255,0,255))*65536+Math.round(Le(Ln.g*255,0,255))*256+Math.round(Le(Ln.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,i=Ln.g,r=Ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Hn){De.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,i=Ln.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ka);let n=cc(Qi.h,ka.h,e),i=cc(Qi.s,ka.s,e),r=cc(Qi.l,ka.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new qt;qt.NAMES=hd;var Vr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new Y,Ni=new Y,gc=new Y,Ui=new Y,ks=new Y,Hs=new Y,tu=new Y,xc=new Y,_c=new Y,vc=new Y,yc=new sn,Mc=new sn,bc=new sn,Bi=class s{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Ni.subVectors(n,e),gc.subVectors(t,e);let a=di.dot(di),o=di.dot(Ni),l=di.dot(gc),c=Ni.dot(Ni),h=Ni.dot(gc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(c*l-o*h)*m,f=(a*h-o*l)*m;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return yc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Ni.subVectors(t,e),di.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),di.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ks.subVectors(i,n),Hs.subVectors(r,n),xc.subVectors(t,n);let l=ks.dot(xc),c=Hs.dot(xc);if(l<=0&&c<=0)return e.copy(n);_c.subVectors(t,i);let h=ks.dot(_c),p=Hs.dot(_c);if(h>=0&&p<=h)return e.copy(i);let m=l*p-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);vc.subVectors(t,r);let d=ks.dot(vc),f=Hs.dot(vc);if(f>=0&&d<=f)return e.copy(r);let g=d*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Hs,o);let x=h*f-d*p;if(x<=0&&p-h>=0&&d-f>=0)return tu.subVectors(r,i),o=(p-h)/(p-h+(d-f)),e.copy(i).addScaledVector(tu,o);let _=1/(x+g+m);return a=g*_,o=m*_,e.copy(n).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Ga.subVectors(this.max,Er),Gs.subVectors(t.a,Er),Vs.subVectors(t.b,Er),Ws.subVectors(t.c,Er),ji.subVectors(Vs,Gs),ts.subVectors(Ws,Vs),ms.subVectors(Gs,Ws);let e=[0,-ji.z,ji.y,0,-ts.z,ts.y,0,-ms.z,ms.y,ji.z,0,-ji.x,ts.z,0,-ts.x,ms.z,0,-ms.x,-ji.y,ji.x,0,-ts.y,ts.x,0,-ms.y,ms.x,0];return!Sc(e,Gs,Vs,Ws,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Gs,Vs,Ws,Ga))?!1:(Va.crossVectors(ji,ts),e=[Va.x,Va.y,Va.z],Sc(e,Gs,Vs,Ws,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],fi=new Y,Ha=new Ti,Gs=new Y,Vs=new Y,Ws=new Y,ji=new Y,ts=new Y,ms=new Y,Er=new Y,Ga=new Y,Va=new Y,gs=new Y;function Sc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gs.fromArray(s,r);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new Y,Wa=new Zt,qf=0,$e=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Ms=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bs=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new Ti,Ar=new Y,wc=new Y,Ei=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(wc)),this.expandByPoint(Ar.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$f=0,si=new Ve,Tc=new Ze,Xs=new Y,Qn=new Ti,Rr=new Ti,Sn=new Y,Xe=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?bs:Ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(Qn.min,Rr.min),Qn.expandByPoint(Sn),Sn.addVectors(Qn.max,Rr.max),Qn.expandByPoint(Sn)):(Qn.expandByPoint(Rr.min),Qn.expandByPoint(Rr.max))}Qn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),Sn.add(Xs)),i=Math.max(i,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new Y,l[z]=new Y;let h=new Y,p=new Y,m=new Y,d=new Zt,f=new Zt,g=new Zt,x=new Y,_=new Y;function S(z,P,k){c[z]=c[P]=c[k]=1,h.fromBufferAttribute(n,z),p.fromBufferAttribute(n,P),m.fromBufferAttribute(n,k),d.fromBufferAttribute(r,z),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,k),p.sub(h),m.sub(h),f.sub(d),g.sub(d);let V=1/(f.x*g.y-g.x*f.y);isFinite(V)&&(x.copy(p).multiplyScalar(g.y).addScaledVector(m,-f.y).multiplyScalar(V),_.copy(m).multiplyScalar(f.x).addScaledVector(p,-g.x).multiplyScalar(V),o[z].add(x),o[P].add(x),o[k].add(x),l[z].add(_),l[P].add(_),l[k].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let z=0,P=I.length;z<P;++z){let k=I[z],V=k.start,J=k.count;for(let F=V,K=V+J;F<K;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let E=new Y,D=new Y,C=new Y,y=new Y;function A(z){C.fromBufferAttribute(i,z),y.copy(C);let P=o[z];E.copy(P),E.sub(C.multiplyScalar(C.dot(P))).normalize(),D.crossVectors(y,P);let V=D.dot(l[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,V)}for(let z=0,P=n.count;z<P;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let i=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,p=new Y;if(t)for(let m=0,d=t.count;m<d;m+=3){let f=t.getX(m+0),g=t.getX(m+1),x=t.getX(m+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),p.subVectors(i,r),h.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),p.subVectors(i,r),h.cross(p),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,m=new c.constructor(l.length*h),d=0,f=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let _=0;_<h;_++)m[f++]=c[d++]}return new $e(m,h,p)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let m=c[h],d=t(m,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,m=c.length;p<m;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let m=0,d=p.length;m<d;m++)h.push(p[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ls()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var kn=new Y,ar=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.data.array)}},Ec=new Y,Zf=new Y,Jf=new me,pi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ec.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),i=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,ai=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=cs,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Cr=new Y,Ys=new Y,$s=new Y,Zs=new Zt,Pr=new Zt,ud=new Ve,Xa=new Y,Ir=new Y,qa=new Y,nu=new Zt,Ac=new Zt,iu=new Zt,Xr=class extends Ze{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new ar(n,3,0,!1)),qs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-$s.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ya(Xa.set(-.5,-.5,0),$s,a,Ys,i,r),Ya(Ir.set(.5,-.5,0),$s,a,Ys,i,r),Ya(qa.set(.5,.5,0),$s,a,Ys,i,r),nu.set(0,0),Ac.set(1,0),iu.set(1,1);let o=t.ray.intersectTriangle(Xa,Ir,qa,!1,Cr);if(o===null&&(Ya(Ir.set(-.5,.5,0),$s,a,Ys,i,r),Ac.set(0,1),o=t.ray.intersectTriangle(Xa,qa,Ir,!1,Cr),o===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Bi.getInterpolation(Cr,Xa,Ir,qa,nu,Ac,iu,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ya(s,t,e,n,i,r){Zs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*Zs.x-i*Zs.y,Pr.y=i*Zs.x+r*Zs.y):Pr.copy(Zs),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(ud)}var Oi=new Y,Rc=new Y,$a=new Y,Za=new Y,lr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-a*a),p,m,d,f;if(h>0)if(p=a*l-o,m=a*o-l,f=r*h,p>=0)if(m>=-f)if(m<=f){let g=1/h;p*=g,m*=g,d=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*l)+c;else m=-r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*l)+c;else m<=-f?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+m*(m+2*l)+c):m<=f?(p=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+m*(m+2*l)+c);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Rc).addScaledVector($a,m),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,i=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,i=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),p>=0?(o=(t.min.z-m.z)*p,l=(t.max.z-m.z)*p):(o=(t.max.z-m.z)*p,l=(t.min.z-m.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,f=e.x-a.x,g=e.y-a.y,x=e.z-a.z,_=n.x-a.x,S=n.y-a.y,I=n.z-a.z,E=Math.abs(l),D=Math.abs(c),C=Math.abs(h),y,A,z,P,k,V,J,F,K,nt,tt,Mt;if(E>=D&&E>=C?(z=l,V=p,K=f,Mt=_,l>=0?(y=c,A=h,P=m,k=d,J=g,F=x,nt=S,tt=I):(y=h,A=c,P=d,k=m,J=x,F=g,nt=I,tt=S)):D>=C?(z=c,V=m,K=g,Mt=S,c>=0?(y=h,A=l,P=d,k=p,J=x,F=f,nt=I,tt=_):(y=l,A=h,P=p,k=d,J=f,F=x,nt=_,tt=I)):(z=h,V=d,K=x,Mt=I,h>=0?(y=l,A=c,P=p,k=m,J=f,F=g,nt=_,tt=S):(y=c,A=l,P=m,k=p,J=g,F=f,nt=S,tt=_)),z===0)return null;let rt=y/z,_t=A/z,Tt=1/z,Dt=P-rt*V,dt=k-_t*V,et=J-rt*K,vt=F-_t*K,Rt=nt-rt*Mt,bt=tt-_t*Mt,St=Rt*vt-bt*et,Ht=Dt*bt-dt*Rt,fe=et*dt-vt*Dt;if(i){if(St<0||Ht<0||fe<0)return null}else if((St<0||Ht<0||fe<0)&&(St>0||Ht>0||fe>0))return null;let It=St+Ht+fe;if(It===0)return null;let Vt=Tt*(St*V+Ht*K+fe*Mt);return(It>0?Vt<0:Vt>0)?null:this.at(Vt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Ve,xs=new lr,Ja=new Ei,ru=new Y,Ka=new Y,Qa=new Y,ja=new Y,Cc=new Y,to=new Y,au=new Y,eo=new Y,ae=class extends Ze{constructor(t=new Xe,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Cc.fromBufferAttribute(p,t),a?to.addScaledVector(Cc,h):to.addScaledVector(Cc.sub(e),h))}e.add(to)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ja.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ja,ru)===null||xs.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),xs.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=m.length;f<g;f++){let x=m[f],_=a[x.materialIndex],S=Math.max(x.start,d.start),I=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let E=S,D=I;E<D;E+=3){let C=o.getX(E),y=o.getX(E+1),A=o.getX(E+2);i=no(this,_,t,n,c,h,p,C,y,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=f,_=g;x<_;x+=3){let S=o.getX(x),I=o.getX(x+1),E=o.getX(x+2);i=no(this,a,t,n,c,h,p,S,I,E),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=m.length;f<g;f++){let x=m[f],_=a[x.materialIndex],S=Math.max(x.start,d.start),I=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let E=S,D=I;E<D;E+=3){let C=E,y=E+1,A=E+2;i=no(this,_,t,n,c,h,p,C,y,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let f=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=f,_=g;x<_;x+=3){let S=x,I=x+1,E=x+2;i=no(this,a,t,n,c,h,p,S,I,E),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Qf(s,t,e,n,i,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ls,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ka),s.getVertexPosition(l,Qa),s.getVertexPosition(c,ja);let h=Qf(s,t,e,n,Ka,Qa,ja,au);if(h){let p=new Y;Bi.getBarycoord(au,Ka,Qa,ja,p),i&&(h.uv=Bi.getInterpolatedAttribute(i,o,l,c,p,new Zt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,p,new Zt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,p,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new Y,materialIndex:0};Bi.getNormal(Ka,Qa,ja,m.normal),h.face=m,h.barycoord=p}return h}var qr=class extends Vn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=wn,h=wn,p,m){super(null,a,o,l,c,h,i,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends $e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new Ve,ou=new Ve,io=[],lu=new Ti,jf=new Ve,Lr=new ae,Dr=new Ei,mi=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),lu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Dr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Js),ou.multiplyMatrices(n,Js),Lr.matrixWorld=ou,Lr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(i*this.count),i,this.count,el,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new Ei,tp=new Zt(.5,.5),so=new Y,is=class{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,a=new pi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],m=r[6],d=r[7],f=r[8],g=r[9],x=r[10],_=r[11],S=r[12],I=r[13],E=r[14],D=r[15];if(i[0].setComponents(c-a,d-h,_-f,D-S).normalize(),i[1].setComponents(c+a,d+h,_+f,D+S).normalize(),i[2].setComponents(c+o,d+p,_+g,D+I).normalize(),i[3].setComponents(c-o,d-p,_-g,D-I).normalize(),n)i[4].setComponents(l,m,x,E).normalize(),i[5].setComponents(c-l,d-m,_-x,D-E).normalize();else if(i[4].setComponents(c-l,d-m,_-x,D-E).normalize(),e===ri)i[5].setComponents(c+l,d+m,_+x,D+E).normalize();else if(e===nr)i[5].setComponents(l,m,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=tp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Ve,Ao=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new is),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ro=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new Y,Po=new Y,hu=new Ve,Nr=new lr,ro=new Ei,Pc=new Y,uu=new Y,Io=class extends Ze{constructor(t=new Xe,e=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Co.fromBufferAttribute(e,i-1),Po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new be(n,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;hu.copy(i).invert(),Nr.copy(t.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f-1;g<x;g+=c){let _=h.getX(g),S=h.getX(g+1),I=ao(this,t,Nr,l,_,S,g);I&&e.push(I)}if(this.isLineLoop){let g=h.getX(f-1),x=h.getX(d),_=ao(this,t,Nr,l,g,x,f-1);_&&e.push(_)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=d,x=f-1;g<x;g+=c){let _=ao(this,t,Nr,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=ao(this,t,Nr,l,f-1,d,f-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Co.fromBufferAttribute(o,i),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Pc,uu)>n)return;Pc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var du=new Y,fu=new Y,Yr=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)du.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+du.distanceTo(fu);t.setAttribute("lineDistance",new be(n,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lo=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Ve,zc=new lr,oo=new Ei,lo=new Y,$r=class extends Ze{constructor(t=new Xe,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;pu.copy(i).invert(),zc.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let f=m,g=d;f<g;f++){let x=c.getX(f);lo.fromBufferAttribute(p,x),mu(lo,x,l,i,t,e,this)}}else{let m=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let f=m,g=d;f<g;f++)lo.fromBufferAttribute(p,f),mu(lo,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,t,e,n,i,r,a){let o=zc.distanceSqToPoint(s);if(o<e){let l=new Y;zc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends Vn{constructor(t=[],e=Ps,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ss=class extends Vn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Vn{constructor(t,e,n=gi,i,r,a,o=wn,l=wn,c,h=ki,p=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Hi{constructor(t,e=gi,n=Ps,i,r,a=wn,o=wn,l,c=ki){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends Xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],m=0,d=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(p,2));function f(g,x,_,S,I,E,D,C,y,A,z){let P=E/y,k=D/A,V=E/2,J=D/2,F=C/2,K=y+1,nt=A+1,tt=0,Mt=0,rt=new Y;for(let _t=0;_t<nt;_t++){let Tt=_t*k-J;for(let Dt=0;Dt<K;Dt++){let dt=Dt*P-V;rt[g]=dt*S,rt[x]=Tt*I,rt[_]=F,c.push(rt.x,rt.y,rt.z),rt[g]=0,rt[x]=0,rt[_]=C>0?1:-1,h.push(rt.x,rt.y,rt.z),p.push(Dt/y),p.push(1-_t/A),tt+=1}}for(let _t=0;_t<A;_t++)for(let Tt=0;Tt<y;Tt++){let Dt=m+Tt+K*_t,dt=m+Tt+K*(_t+1),et=m+(Tt+1)+K*(_t+1),vt=m+(Tt+1)+K*_t;l.push(Dt,dt,vt),l.push(dt,et,vt),Mt+=6}o.addGroup(d,Mt,z),d+=Mt,m+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ws=class s extends Xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new Zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=e;p++,m+=3){let d=n+p/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class s extends Xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],p=[],m=[],d=[],f=0,g=[],x=n/2,_=0;S(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(m,3)),this.setAttribute("uv",new be(d,2));function S(){let E=new Y,D=new Y,C=0,y=(e-t)/n;for(let A=0;A<=r;A++){let z=[],P=A/r,k=P*(e-t)+t;for(let V=0;V<=i;V++){let J=V/i,F=J*l+o,K=Math.sin(F),nt=Math.cos(F);D.x=k*K,D.y=-P*n+x,D.z=k*nt,p.push(D.x,D.y,D.z),E.set(K,y,nt).normalize(),m.push(E.x,E.y,E.z),d.push(J,1-P),z.push(f++)}g.push(z)}for(let A=0;A<i;A++)for(let z=0;z<r;z++){let P=g[z][A],k=g[z+1][A],V=g[z+1][A+1],J=g[z][A+1];(t>0||z!==0)&&(h.push(P,k,J),C+=3),(e>0||z!==r-1)&&(h.push(k,V,J),C+=3)}c.addGroup(_,C,0),_+=C}function I(E){let D=f,C=new Zt,y=new Y,A=0,z=E===!0?t:e,P=E===!0?1:-1;for(let V=1;V<=i;V++)p.push(0,x*P,0),m.push(0,P,0),d.push(.5,.5),f++;let k=f;for(let V=0;V<=i;V++){let F=V/i*l+o,K=Math.cos(F),nt=Math.sin(F);y.x=z*nt,y.y=x*P,y.z=z*K,p.push(y.x,y.y,y.z),m.push(0,P,0),C.x=K*.5+.5,C.y=nt*.5*P+.5,d.push(C.x,C.y),f++}for(let V=0;V<i;V++){let J=D+V,F=k+V;E===!0?h.push(F,F+1,J):h.push(F+1,F,J),A+=3}c.addGroup(_,A,E===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Do=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],m=n[i+1]-h,d=(a-h)/m;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Zt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,i=[],r=[],a=[],o=new Y,l=new Ve;for(let d=0;d<=t;d++){let f=d/t;i[d]=this.getTangentAt(f,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),p=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Le(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Le(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],d*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function oh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;m*=h,d*=h,i(a,o,m,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var gu=new Y,xu=new Y,Ic=new oh,Lc=new oh,Dc=new oh,Qr=class extends Do{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Y){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xu.subVectors(i[0],i[1]).add(i[0]),c=xu);let p=i[o%r],m=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(m),d),x=Math.pow(m.distanceToSquared(h),d);g<1e-4&&(g=1),f<1e-4&&(f=g),x<1e-4&&(x=g),Ic.initNonuniformCatmullRom(c.x,p.x,m.x,h.x,f,g,x),Lc.initNonuniformCatmullRom(c.y,p.y,m.y,h.y,f,g,x),Dc.initNonuniformCatmullRom(c.z,p.z,m.z,h.z,f,g,x)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,p.x,m.x,h.x,this.tension),Lc.initCatmullRom(c.y,p.y,m.y,h.y,this.tension),Dc.initCatmullRom(c.z,p.z,m.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var jr=class s extends Xe{constructor(t=[new Zt(0,-.5),new Zt(.5,0),new Zt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Le(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new Y,m=new Zt,d=new Y,f=new Y,g=new Y,x=0,_=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,d.x=_*1,d.y=-x,d.z=_*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,d.x=_*1,d.y=-x,d.z=_*0,f.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(f)}for(let S=0;S<=e;S++){let I=n+S*h*i,E=Math.sin(I),D=Math.cos(I);for(let C=0;C<=t.length-1;C++){p.x=t[C].x*E,p.y=t[C].y,p.z=t[C].x*D,a.push(p.x,p.y,p.z),m.x=S/e,m.y=C/(t.length-1),o.push(m.x,m.y);let y=l[3*C+0]*E,A=l[3*C+1],z=l[3*C+0]*D;c.push(y,A,z)}}for(let S=0;S<e;S++)for(let I=0;I<t.length-1;I++){let E=I+S*t.length,D=E,C=E+t.length,y=E+t.length+1,A=E+1;r.push(D,C,A),r.push(y,A,C)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class s extends Xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,p=t/o,m=e/l,d=[],f=[],g=[],x=[];for(let _=0;_<h;_++){let S=_*m-a;for(let I=0;I<c;I++){let E=I*p-r;f.push(E,-S,0),g.push(0,0,1),x.push(I/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){let I=S+c*_,E=S+c*(_+1),D=S+1+c*(_+1),C=S+1+c*_;d.push(I,E,C),d.push(E,D,C)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ta=class s extends Xe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],p=t,m=(e-t)/i,d=new Y,f=new Zt;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let _=r+x/n*a;d.x=p*Math.cos(_),d.y=p*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,h.push(f.x,f.y)}p+=m}for(let g=0;g<i;g++){let x=g*(n+1);for(let _=0;_<n;_++){let S=_+x,I=S,E=S+n+1,D=S+n+2,C=S+1;o.push(I,E,C),o.push(E,D,C)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var hr=class s extends Xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new Y,m=new Y,d=[],f=[],g=[],x=[];for(let _=0;_<=n;_++){let S=[],I=_/n,E=a+I*o,D=t*Math.cos(E),C=Math.sqrt(t*t-D*D),y=0;_===0&&a===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let z=A/e,P=i+z*r;p.x=-C*Math.cos(P),p.y=D,p.z=C*Math.sin(P),f.push(p.x,p.y,p.z),m.copy(p).normalize(),g.push(m.x,m.y,m.z),x.push(z+y,1-I),S.push(c++)}h.push(S)}for(let _=0;_<n;_++)for(let S=0;S<e;S++){let I=h[_][S+1],E=h[_][S],D=h[_+1][S],C=h[_+1][S+1];(_!==0||a>0)&&d.push(I,E,C),(_!==n-1||l<Math.PI)&&d.push(E,D,C)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class s extends Xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],p=[],m=new Y,d=new Y,f=new Y;for(let g=0;g<=n;g++){let x=a+g/n*o;for(let _=0;_<=i;_++){let S=_/i*r;d.x=(t+e*Math.cos(x))*Math.cos(S),d.y=(t+e*Math.cos(x))*Math.sin(S),d.z=e*Math.sin(x),c.push(d.x,d.y,d.z),m.x=t*Math.cos(S),m.y=t*Math.sin(S),f.subVectors(d,m).normalize(),h.push(f.x,f.y,f.z),p.push(_/i),p.push(g/n)}}for(let g=1;g<=n;g++)for(let x=1;x<=i;x++){let _=(i+1)*g+x-1,S=(i+1)*(g-1)+x-1,I=(i+1)*(g-1)+x,E=(i+1)*g+x;l.push(_,S,E),l.push(S,I,E)}this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(_u(i))i.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_u(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Un(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function _u(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ep(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var qi={clone:Ds,merge:Un},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(i.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new me().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ur=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ss=class extends qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case Bc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case Bc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,f=(n-e)/(i-e),g=f*f,x=g*f,_=-m*x+2*m*g-m*f,S=(1+m)*x+(-1.5-2*m)*g+(-.5+m)*f+1,I=(-1-d)*x+(1.5+d)*g+.5*f,E=d*x-d*g;for(let D=0;D!==o;++D)r[D]=_*a[h+D]+S*a[c+D]+I*a[l+D]+E*a[p+D];return r}},Oo=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),p=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*h;return r}},Bo=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(n-e)/(i-e),g=1-f;for(let x=0;x!==o;++x)r[x]=a[c+x]*g+a[l+x]*f;return r}let m=o*2,d=t-1;for(let f=0;f!==o;++f){let g=a[c+f],x=a[l+f],_=d*m+f*2,S=p[_],I=p[_+1],E=t*m+f*2,D=h[E],C=h[E+1],y=rp(n,e,S,D,i);r[f]=dd(y,g,I,C,x)}return r}};function dd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function sp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function rp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=dd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=sp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),co(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;co(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;co(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){de("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Nf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let p=o*n,m=p-n,d=p+n;for(let f=0;f!==n;++f){let g=e[p+f];if(g!==e[m+f]||g!==e[d+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function vu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function yu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=So;var as=class extends ti{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ur;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="color";var Ho=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="number";var Go=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends ti{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ur;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Vo.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,m=c.length;p<m;p+=2){let d=c[p],f=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new Ve,Mu=new Y,bu=new Y,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new Y,uo=new Si,yi=new Y,ra=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ho,uo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new Y,Su=new Zt,wu=new Zt,Dn=class extends ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kc=class extends sa{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=kr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},aa=class extends dr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Es=class extends ra{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends sa{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,js=1,fr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(Qs,js,t,e);i.layers=this.layers,this.add(i);let r=new Dn(Qs,js,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Qs,js,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Qs,js,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Qs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,m,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},qo=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ap.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ap(){this._document.hidden===!1&&this.reset()}var ch="\\[\\]\\.:\\/",op=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",lp="[^"+ch.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",hh),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),fp=new RegExp("^"+cp+hp+up+dp+"$"),pp=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let i=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Gc;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var gh=class gh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};gh.prototype.isMatrix2=!0;var Vc=gh;function uh(s,t,e,n){let i=mp(n);switch(e){case th:return s*t;case el:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case eh:return s*t*3/i.components*i.byteLength;case xi:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(s,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ul:case ya:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ma:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(s){switch(s){case Zn:case Jc:return{byteLength:1,components:1};case gr:case Kc:case vn:return{byteLength:2,components:1};case jo:case tl:return{byteLength:2,components:4};case gi:case Qo:case oi:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ud(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,p=c.byteLength,m=s.createBuffer();s.bindBuffer(l,m),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(s.bindBuffer(c,o),p.length===0)s.bufferSubData(c,0,h);else{p.sort((d,f)=>d.start-f.start);let m=0;for(let d=1;d<p.length;d++){let f=p[m],g=p[d];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++m,p[m]=g)}p.length=m+1;for(let d=0,f=p.length;d<f;d++){let g=p[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var bp=`#ifdef USE_ALPHAHASH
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
}`,Ae={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:$p,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:$m,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:$0,points_vert:Z0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tg},Xt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ci={basic:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Un([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Un([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Un([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Un([Xt.points,Xt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Un([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Un([Xt.common,Xt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Un([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Un([Xt.sprite,Xt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Un([Xt.common,Xt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Un([Xt.lights,Xt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Ci.physical={uniforms:Un([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Fl={r:0,b:0,g:0},eg=new Ve,Fd=new me;Fd.set(-1,0,0,0,1,0,0,0,1);function ng(s,t,e,n,i,r){let a=new qt(0),o=i===!0?0:1,l,c,h=null,p=0,m=null;function d(S){let I=S.isScene===!0?S.background:null;if(I&&I.isTexture){let E=S.backgroundBlurriness>0;I=t.get(I,E)}return I}function f(S){let I=!1,E=d(S);E===null?x(a,o):E&&E.isColor&&(x(E,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,I){let E=d(I);E&&E.isCubeTexture?(c===void 0&&(c=new ae(new Gi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=De.getTransfer(E.colorSpace)!==He,(h!==E||p!==E.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,m=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ae(new Wn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=De.getTransfer(E.colorSpace)!==He,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,p=E.version,m=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,I){S.getRGB(Fl,lh(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,I,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,I=1){a.set(S),o=I,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,x(a,o)},render:f,addToRenderList:g,dispose:_}}function ig(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null),r=i,a=!1;function o(k,V,J,F,K){let nt=!1,tt=p(k,F,J,V);r!==tt&&(r=tt,c(r.object)),nt=d(k,F,J,K),nt&&f(k,F,J,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,E(k,V,J,F),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function p(k,V,J,F){let K=F.wireframe===!0,nt=n[V.id];nt===void 0&&(nt={},n[V.id]=nt);let tt=k.isInstancedMesh===!0?k.id:0,Mt=nt[tt];Mt===void 0&&(Mt={},nt[tt]=Mt);let rt=Mt[J.id];rt===void 0&&(rt={},Mt[J.id]=rt);let _t=rt[K];return _t===void 0&&(_t=m(l()),rt[K]=_t),_t}function m(k){let V=[],J=[],F=[];for(let K=0;K<e;K++)V[K]=0,J[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:F,object:k,attributes:{},index:null}}function d(k,V,J,F){let K=r.attributes,nt=V.attributes,tt=0,Mt=J.getAttributes();for(let rt in Mt)if(Mt[rt].location>=0){let Tt=K[rt],Dt=nt[rt];if(Dt===void 0&&(rt==="instanceMatrix"&&k.instanceMatrix&&(Dt=k.instanceMatrix),rt==="instanceColor"&&k.instanceColor&&(Dt=k.instanceColor)),Tt===void 0||Tt.attribute!==Dt||Dt&&Tt.data!==Dt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==F}function f(k,V,J,F){let K={},nt=V.attributes,tt=0,Mt=J.getAttributes();for(let rt in Mt)if(Mt[rt].location>=0){let Tt=nt[rt];Tt===void 0&&(rt==="instanceMatrix"&&k.instanceMatrix&&(Tt=k.instanceMatrix),rt==="instanceColor"&&k.instanceColor&&(Tt=k.instanceColor));let Dt={};Dt.attribute=Tt,Tt&&Tt.data&&(Dt.data=Tt.data),K[rt]=Dt,tt++}r.attributes=K,r.attributesNum=tt,r.index=F}function g(){let k=r.newAttributes;for(let V=0,J=k.length;V<J;V++)k[V]=0}function x(k){_(k,0)}function _(k,V){let J=r.newAttributes,F=r.enabledAttributes,K=r.attributeDivisors;J[k]=1,F[k]===0&&(s.enableVertexAttribArray(k),F[k]=1),K[k]!==V&&(s.vertexAttribDivisor(k,V),K[k]=V)}function S(){let k=r.newAttributes,V=r.enabledAttributes;for(let J=0,F=V.length;J<F;J++)V[J]!==k[J]&&(s.disableVertexAttribArray(J),V[J]=0)}function I(k,V,J,F,K,nt,tt){tt===!0?s.vertexAttribIPointer(k,V,J,K,nt):s.vertexAttribPointer(k,V,J,F,K,nt)}function E(k,V,J,F){g();let K=F.attributes,nt=J.getAttributes(),tt=V.defaultAttributeValues;for(let Mt in nt){let rt=nt[Mt];if(rt.location>=0){let _t=K[Mt];if(_t===void 0&&(Mt==="instanceMatrix"&&k.instanceMatrix&&(_t=k.instanceMatrix),Mt==="instanceColor"&&k.instanceColor&&(_t=k.instanceColor)),_t!==void 0){let Tt=_t.normalized,Dt=_t.itemSize,dt=t.get(_t);if(dt===void 0)continue;let et=dt.buffer,vt=dt.type,Rt=dt.bytesPerElement,bt=vt===s.INT||vt===s.UNSIGNED_INT||_t.gpuType===Qo;if(_t.isInterleavedBufferAttribute){let St=_t.data,Ht=St.isInterleavedBuffer===!0?St.stride:St.itemSize,fe=_t.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let It=0;It<rt.locationSize;It++)_(rt.location+It,St.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let It=0;It<rt.locationSize;It++)x(rt.location+It);s.bindBuffer(s.ARRAY_BUFFER,et);for(let It=0;It<rt.locationSize;It++)I(rt.location+It,Dt/rt.locationSize,vt,Tt,Ht*Rt,(fe+Dt/rt.locationSize*It)*Rt,bt)}else{if(_t.isInstancedBufferAttribute){for(let St=0;St<rt.locationSize;St++)_(rt.location+St,_t.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let St=0;St<rt.locationSize;St++)x(rt.location+St);s.bindBuffer(s.ARRAY_BUFFER,et);for(let St=0;St<rt.locationSize;St++)I(rt.location+St,Dt/rt.locationSize,vt,Tt,Dt*Rt,Dt/rt.locationSize*St*Rt,bt)}}else if(tt!==void 0){let Tt=tt[Mt];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv(rt.location,Tt);break;case 3:s.vertexAttrib3fv(rt.location,Tt);break;case 4:s.vertexAttrib4fv(rt.location,Tt);break;default:s.vertexAttrib1fv(rt.location,Tt)}}}}S()}function D(){z();for(let k in n){let V=n[k];for(let J in V){let F=V[J];for(let K in F){let nt=F[K];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete F[K]}}delete n[k]}}function C(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let J in V){let F=V[J];for(let K in F){let nt=F[K];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete F[K]}}delete n[k.id]}function y(k){for(let V in n){let J=n[V];for(let F in J){let K=J[F];if(K[k.id]===void 0)continue;let nt=K[k.id];for(let tt in nt)h(nt[tt].object),delete nt[tt];delete K[k.id]}}}function A(k){for(let V in n){let J=n[V],F=k.isInstancedMesh===!0?k.id:0,K=J[F];if(K!==void 0){for(let nt in K){let tt=K[nt];for(let Mt in tt)h(tt[Mt].object),delete tt[Mt];delete K[nt]}delete J[F],Object.keys(J).length===0&&delete n[V]}}}function z(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function sg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let d=0;d<h;d++)m+=c[d];e.update(m,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==xi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==oi&&!A&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:E,maxSamples:D,samples:C}}function ag(s){let t=this,e=null,n=0,i=!1,r=!1,a=new pi,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||i;return i=m,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=h(p,m,0)},this.setState=function(p,m,d){let f=p.clippingPlanes,g=p.clipIntersection,x=p.clipShadows,_=s.get(p);if(!i||f===null||f.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,I=S*4,E=_.clippingState||null;l.value=E,E=h(f,m,I,d);for(let D=0;D!==I;++D)E[D]=e[D];_.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,m,d,f){let g=p!==null?p.length:0,x=null;if(g!==0){if(x=l.value,f!==!0||x===null){let _=d+g*4,S=m.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,E=d;I!==g;++I,E+=4)a.copy(p[I]).applyMatrix4(S,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}var Ta=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Vi});r.uniforms.tEquirect.value=e;let a=new ae(i,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Gn),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},pd=256,og=3,lg=20,Od=256,Bd=16,cg=3,hg=new Y,ug=new qt,_r=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new ae(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=hg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,m=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(ug));let x=new fr(n,i,h);return x.position.copy(o),x.update(l,t),l.autoClear=p,l.autoClearColor=m,l.autoClearDepth=d,l.autoClearStencil=f,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,od(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===mr?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=md(t,!1,!1),n=Math.log2(t)-og;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-cg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Od*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function md(s,t,e){return new Ta(s,{minFilter:Wi,generateMipmaps:t,type:vn,colorSpace:Fr,depthBuffer:e})}function Ea(s,t,e){return new rn({name:s,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:_n,blending:Vi,depthTest:!1,depthWrite:!1})}function dg(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function mg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===Zo||d===Jo)if(t.has(m)){let f=t.get(m).texture;return o(f,m.mapping)}else{let f=m.image;if(f&&f.height>0){let g=new Ta(f.height);return g.fromEquirectangularTexture(s,m),t.set(m,g),m.addEventListener("dispose",c),o(g.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,f=d===Zo||d===Jo,g=d===Ps||d===mr;if(f||g){let x=e.get(m),_=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==_)return n===null&&(n=new _r(s)),x=f?n.fromEquirectangular(m,x):n.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),x.texture;if(x!==void 0)return x.texture;{let S=m.image;return f&&S&&S.height>0||g&&S&&l(S)?(n===null&&(n=new _r(s)),x=f?n.fromEquirectangular(m):n.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),m.addEventListener("dispose",h),x.texture):null}}}return m}function o(m,d){return d===Zo?m.mapping=Ps:d===Jo&&(m.mapping=mr),m}function l(m){let d=0,f=6;for(let g=0;g<f;g++)m[g]!==void 0&&d++;return d===f}function c(m){let d=m.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function h(m){let d=m.target;d.removeEventListener("dispose",h);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function gg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vs("WebGLRenderer: "+n+" extension not supported."),i}}}function xg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(f){let g=f.attributes;for(let x in g)t.update(g[x],s.ARRAY_BUFFER)}function p(f){let g=f.index,x=f.attributes.position,_=0;if(x===void 0)return;let S=g!==null?g.array.length:x.array.length/3-1,I=x.count>=65535?bs:Ms,E=new I(Math.ceil(S/3)*6,1),D=E.array;if(g!==null){let y=g.array;_=g.version;for(let A=0,z=0;A<S;A+=3){let P=y[A+0],k=y[A+1],V=y[A+2];D[z++]=P,D[z++]=k,D[z++]=k,D[z++]=V,D[z++]=V,D[z++]=P}}else{_=x.version;for(let y=0,A=0;y<S;y+=3){let z=y+0,P=y+1,k=y+2;D[A++]=z,D[A++]=P,D[A++]=P,D[A++]=k,D[A++]=k,D[A++]=z}}E.version=_;let C=r.get(f);C&&t.remove(C),r.set(f,E)}function m(f){let g=r.get(f);if(g){let x=f.index;x!==null&&g.version<x.version&&p(f)}else p(f);return r.get(f)}function d(){for(let f in i){let g=i[f].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:m,dispose:d}}function _g(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){s.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,d){d!==0&&(s.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function h(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let g=0;for(let x=0;x<d;x++)g+=m[x];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yg(s,t,e){let n=new WeakMap,i=new sn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==p){let z=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",z)};m!==void 0&&m.texture.dispose();let d=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;d===!0&&(I=1),f===!0&&(I=2),g===!0&&(I=3);let E=o.attributes.position.count*I,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let C=new Float32Array(E*D*4*p),y=new Hr(C,E,D,p);y.type=oi,y.needsUpdate=!0;let A=I*4;for(let P=0;P<p;P++){let k=x[P],V=_[P],J=S[P],F=E*D*4*P;for(let K=0;K<k.count;K++){let nt=K*A;d===!0&&(i.fromBufferAttribute(k,K),C[F+nt+0]=i.x,C[F+nt+1]=i.y,C[F+nt+2]=i.z,C[F+nt+3]=0),f===!0&&(i.fromBufferAttribute(V,K),C[F+nt+4]=i.x,C[F+nt+5]=i.y,C[F+nt+6]=i.z,C[F+nt+7]=0),g===!0&&(i.fromBufferAttribute(J,K),C[F+nt+8]=i.x,C[F+nt+9]=i.y,C[F+nt+10]=i.z,C[F+nt+11]=J.itemSize===4?i.w:1)}}m={count:p,texture:y,size:new Zt(E,D)},n.set(o,m),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let f=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function Mg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,p=c.geometry,m=t.get(c,p);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return m}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bg={[ca]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[da]:"CUSTOM_TONE_MAPPING"};function Sg(s,t,e,n,i,r){let a=new fn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xe;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let p=new ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ae(h,p),d=new Es(-1,1,1,-1,0,1),f=null,g=null,x=!1,_,S=null,I=[],E=!1;this.setSize=function(D,C){a.setSize(D,C),o!==null&&o.setSize(D,C),l!==null&&l.setSize(D,C);for(let y=0;y<I.length;y++){let A=I[y];A.setSize&&A.setSize(D,C)}},this.setEffects=function(D){I=D,E=I.length>0&&I[0].isRenderPass===!0;let C=a.width,y=a.height;I.length>0&&o===null&&(o=new fn(C,y,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(C,y,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&I.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Hi(C,y),r===!0&&(c.format=Xi,c.type=Is)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<I.length;z++){let P=I[z];P.setSize&&P.setSize(C,y),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(D,C){if(x||D.toneMapping===Ai&&I.length===0)return!1;if(S=C,C!==null){let y=C.width,A=C.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return E===!1&&D.setRenderTarget(a),_=D.toneMapping,D.toneMapping=Ai,!0},this.hasRenderPass=function(){return E},this.end=function(D,C){D.toneMapping=_,x=!0;let y=a,A=o;for(let z=0;z<I.length;z++){let P=I[z];P.enabled!==!1&&(P.render(D,A,y,C),P.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(f!==D.outputColorSpace||g!==D.toneMapping){f=D.outputColorSpace,g=D.toneMapping,p.defines={},De.getTransfer(f)===He&&(p.defines.SRGB_TRANSFER="");let z=bg[g];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(S),D.render(m,d),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var zd=new Vn,kd=new Hi(1,1),Hd=new Jr(1),Gd=new Hr,Vd=new Eo,Wd=new Zr,_d=[],vd=[],yd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function vr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=_d[i];if(r===void 0&&(r=new Float32Array(i),_d[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function yn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Mn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zl(s,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2fv(this.addr,t),Mn(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;s.uniform3fv(this.addr,t),Mn(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4fv(this.addr,t),Mn(e,t)}}function Rg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;bd.set(n),s.uniformMatrix2fv(this.addr,!1,bd),Mn(e,n)}}function Cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Md.set(n),s.uniformMatrix3fv(this.addr,!1,Md),Mn(e,n)}}function Pg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;yd.set(n),s.uniformMatrix4fv(this.addr,!1,yd),Mn(e,n)}}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2iv(this.addr,t),Mn(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3iv(this.addr,t),Mn(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4iv(this.addr,t),Mn(e,t)}}function Ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2uiv(this.addr,t),Mn(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3uiv(this.addr,t),Mn(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4uiv(this.addr,t),Mn(e,t)}}function kl(s){return s.version===0&&(s.compareFunction=sh,s.needsUpdate=!0),s}function zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kl(kd):r=zd,e.setTexture2D(t||r,i)}function kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vd,i)}function Hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kl(Hd):r=Wd,e.setTextureCube(t||r,i)}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gd,i)}function Vg(s){switch(s){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(s,t){s.uniform1fv(this.addr,t)}function Xg(s,t){let e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function qg(s,t){let e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Yg(s,t){let e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function $g(s,t){let e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zg(s,t){let e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jg(s,t){let e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kg(s,t){s.uniform1iv(this.addr,t)}function Qg(s,t){s.uniform2iv(this.addr,t)}function jg(s,t){s.uniform3iv(this.addr,t)}function tx(s,t){s.uniform4iv(this.addr,t)}function ex(s,t){s.uniform1uiv(this.addr,t)}function nx(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function sx(s,t){s.uniform4uiv(this.addr,t)}function rx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kl(kd):a=zd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ax(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vd,r[a])}function ox(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kl(Hd):a=Wd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function lx(s,t,e){let n=this.cache,i=t.length,r=zl(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function cx(s){switch(s){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Sd(s,t){s.seq.push(t),s.map[t.id]=t}function hx(s,t,e){let n=s.name,i=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sd(e,c===void 0?new vh(o,s,t):new yh(o,s,t));break}else{let p=e.map[o];p===void 0&&(p=new Mh(o),Sd(e,p)),e=p}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function wd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ux=37297,dx=0;function fx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Td=new me;function px(s){De._getMatrix(Td,De.workingColorSpace,s);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ed(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fx(s.getShaderSource(t),o)}else return r}function mx(s,t){let e=px(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[ca]:"Linear",[ha]:"Reinhard",[ua]:"Cineon",[Cs]:"ACESFilmic",[fa]:"AgX",[pa]:"Neutral",[da]:"Custom"};function xx(s,t){let e=gx[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new Y;function _x(){De.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function yx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wa(s){return s!==""}function Ad(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(s){return s.replace(bx,Sx)}function Sx(s,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(s){return s.replace(wx,Tx)}function Tx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[As]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return Ex[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[mr]:"ENVMAP_MODE_REFRACTION"};function Cx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[$o]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Ix(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Px[s.combine]||"ENVMAP_BLENDING_NONE"}function Lx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ax(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(e),p=Ix(e),m=vx(e),d=yx(r),f=i.createProgram(),g,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),x.length>0&&(x+=`
`)):(g=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),x=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ai?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=bh(a),a=Ad(a,e),a=Rd(a,e),o=bh(o),o=Ad(o,e),o=Rd(o,e),a=Cd(a),o=Cd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=_+g+a,I=_+x+o,E=wd(i,i.VERTEX_SHADER,S),D=wd(i,i.FRAGMENT_SHADER,I);i.attachShader(f,E),i.attachShader(f,D),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function C(P){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(f)||"",V=i.getShaderInfoLog(E)||"",J=i.getShaderInfoLog(D)||"",F=k.trim(),K=V.trim(),nt=J.trim(),tt=!0,Mt=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(tt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,E,D);else{let rt=Ed(i,E,"vertex"),_t=Ed(i,D,"fragment");de("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+rt+`
`+_t)}else F!==""?le("WebGLProgram: Program Info Log:",F):(K===""||nt==="")&&(Mt=!1);Mt&&(P.diagnostics={runnable:tt,programLog:F,vertexShader:{log:K,prefix:g},fragmentShader:{log:nt,prefix:x}})}i.deleteShader(E),i.deleteShader(D),y=new xr(i,f),A=Mx(i,f)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(f,ux)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=D,this}var Dx=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Nx(s){return s===hs||s===ya||s===Ma}function Ux(s,t,e,n,i,r){let a=new Gr,o=new Sh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,A,z,P,k,V){let J=P.fog,F=k.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,tt=t.get(y.envMap||K,nt),Mt=m[y.type],rt=n.precision;y.precision!==null&&(rt=n.getMaxPrecision(y.precision),rt!==y.precision&&le("WebGLProgram.getParameters:",y.precision,"not supported, using",rt,"instead."));let _t=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Tt=_t!==void 0?_t.length:0,Dt=0;F.morphAttributes.position!==void 0&&(Dt=1),F.morphAttributes.normal!==void 0&&(Dt=2),F.morphAttributes.color!==void 0&&(Dt=3);let dt,et,vt,Rt;if(Mt){let Ot=Ci[Mt];dt=Ot.vertexShader,et=Ot.fragmentShader}else{dt=y.vertexShader,et=y.fragmentShader;let Ot=o.getVertexShaderStage(y),Ne=o.getFragmentShaderStage(y);o.update(y,Ot,Ne),vt=Ot.id,Rt=Ne.id}let bt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,It=!!y.map,Vt=!!y.matcap,ee=!!tt,Kt=ee&&tt.isPMREMTexture===!0,Te=!!y.aoMap,ge=!!y.lightMap,_e=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,Ce=!!y.displacementMap,Se=!!y.emissiveMap,Bt=!!y.metalnessMap,we=!!y.roughnessMap,pe=y.anisotropy>0,$=y.clearcoat>0,gn=y.diffuseRoughness>0,ze=y.dispersion>0,Oe=y.retroreflectivity>0,at=y.iridescence>0,he=y.sheen>0,$t=y.transmission>0,Qt=pe&&!!y.anisotropyMap,L=$&&!!y.clearcoatMap,T=$&&!!y.clearcoatNormalMap,Q=$&&!!y.clearcoatRoughnessMap,Pt=gn&&!!y.diffuseRoughnessMap,xt=at&&!!y.iridescenceMap,Ft=at&&!!y.iridescenceThicknessMap,At=he&&!!y.sheenColorMap,X=he&&!!y.sheenRoughnessMap,ut=!!y.specularMap,Ct=!!y.specularColorMap,O=!!y.specularIntensityMap,gt=$t&&!!y.transmissionMap,ft=$t&&!!y.thicknessMap,kt=!!y.gradientMap,Nt=!!y.alphaMap,Gt=y.alphaTest>0,q=!!y.alphaHash,oe=!!y.extensions,Et=Ai;y.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Et=s.toneMapping);let jt=Kt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,ie={shaderID:Mt,shaderType:y.type,shaderName:y.name,vertexShader:dt,fragmentShader:et,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:rt,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:Vt,envMap:ee,envMapMode:ee&&tt.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?jt.length-1:null,envMapSize:Kt?jt[0].width:null,aoMap:Te,lightMap:ge,bumpMap:_e,normalMap:ve,displacementMap:Ce,emissiveMap:Se,normalMapObjectSpace:ve&&y.normalMapType===Ju,normalMapTangentSpace:ve&&y.normalMapType===ba,packedNormalMap:ve&&y.normalMapType===ba&&Nx(y.normalMap.format),metalnessMap:Bt,roughnessMap:we,anisotropy:pe,anisotropyMap:Qt,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:gn,diffuseRoughnessMap:Pt,dispersion:ze,retroreflection:Oe,iridescence:at,iridescenceMap:xt,iridescenceThicknessMap:Ft,sheen:he,sheenColorMap:At,sheenRoughnessMap:X,specularMap:ut,specularColorMap:Ct,specularIntensityMap:O,transmission:$t,transmissionMap:gt,thicknessMap:ft,gradientMap:kt,opaque:y.transparent===!1&&y.blending===cs&&y.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Gt,alphaHash:q,combine:y.combine,mapUv:It&&d(y.map.channel),aoMapUv:Te&&d(y.aoMap.channel),lightMapUv:ge&&d(y.lightMap.channel),bumpMapUv:_e&&d(y.bumpMap.channel),normalMapUv:ve&&d(y.normalMap.channel),displacementMapUv:Ce&&d(y.displacementMap.channel),emissiveMapUv:Se&&d(y.emissiveMap.channel),metalnessMapUv:Bt&&d(y.metalnessMap.channel),roughnessMapUv:we&&d(y.roughnessMap.channel),anisotropyMapUv:Qt&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(y.sheenRoughnessMap.channel),specularMapUv:ut&&d(y.specularMap.channel),specularColorMapUv:Ct&&d(y.specularColorMap.channel),specularIntensityMapUv:O&&d(y.specularIntensityMap.channel),transmissionMapUv:gt&&d(y.transmissionMap.channel),thicknessMapUv:ft&&d(y.thicknessMap.channel),alphaMapUv:Nt&&d(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||pe),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(It||Nt),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:St,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Dt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:V.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&De.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:Se&&y.emissiveMap.isVideoTexture===!0&&De.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:oe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&y.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)A.push(z),A.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(x(A,y),_(A,y),A.push(s.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function x(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function _(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let A=m[y.type],z;if(A){let P=Ci[A];z=qi.clone(P.uniforms)}else z=y.uniforms;return z}function I(y,A){let z=h.get(A);return z!==void 0?++z.usedTimes:(z=new Lx(s,A,y,i),c.push(z),h.set(A,z)),z}function E(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){o.remove(y)}function C(){o.dispose()}return{getParameters:f,getProgramCacheKey:g,getUniforms:S,acquireProgram:I,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:C}}function Fx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ox(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Id(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ld(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function o(m,d,f,g,x,_){let S=s[t];return S===void 0?(S={id:m.id,object:m,geometry:d,material:f,materialVariant:a(m),groupOrder:g,renderOrder:m.renderOrder,z:x,group:_},s[t]=S):(S.id=m.id,S.object=m,S.geometry=d,S.material=f,S.materialVariant=a(m),S.groupOrder=g,S.renderOrder=m.renderOrder,S.z=x,S.group=_),t++,S}function l(m,d,f,g,x,_,S){S.reversedDepth===!0&&(x=-x);let I=o(m,d,f,g,x,_);f.transmission>0?n.push(I):f.transparent===!0?i.push(I):e.push(I)}function c(m,d,f,g,x,_){let S=o(m,d,f,g,x,_);f.transmission>0?n.unshift(S):f.transparent===!0?i.unshift(S):e.unshift(S)}function h(m,d){e.length>1&&e.sort(m||Ox),n.length>1&&n.sort(d||Id),i.length>1&&i.sort(d||Id)}function p(){for(let m=t,d=s.length;m<d;m++){let f=s[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:p,sort:h}}function Bx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ld,s.set(n,[a])):i>=r.length?(a=new Ld,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function kx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Hx=0;function Gx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vx(s){let t=new zx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let i=new Y,r=new Ve,a=new Ve;function o(c){let h=0,p=0,m=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let d=0,f=0,g=0,x=0,_=0,S=0,I=0,E=0,D=0,C=0,y=0,A=0,z=0,P=0;c.sort(Gx);for(let V=0,J=c.length;V<J;V++){let F=c[V],K=F.color,nt=F.intensity,tt=F.distance,Mt=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===hs?Mt=F.shadow.map.texture:Mt=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=K.r*nt,p+=K.g*nt,m+=K.b*nt;else if(F.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(F.sh.coefficients[rt],nt);P++}else if(F.isSunLight){let rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let _t=F.shadow,Tt=e.get(F);Tt.shadowIntensity=_t.intensity,Tt.shadowBias=_t.bias,Tt.shadowNormalBias=_t.normalBias,Tt.shadowRadius=_t.radius,Tt.shadowMapSize.copy(_t.mapSize).multiply(_t.getFrameExtents()),n.sunShadow[f]=Tt,n.sunShadowMap[f]=Mt;let Dt=_t.getViewportCount();for(let dt=0;dt<Dt;dt++)n.sunShadowMatrix[g+dt]=_t.getMatrix(dt),n.sunShadowCascade[g+dt]=_t._cascadeData[dt];g+=Dt,f++}n.sun[d]=rt,d++}else if(F.isDirectionalLight){let rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let _t=F.shadow,Tt=e.get(F);Tt.shadowIntensity=_t.intensity,Tt.shadowBias=_t.bias,Tt.shadowNormalBias=_t.normalBias,Tt.shadowRadius=_t.radius,Tt.shadowMapSize=_t.mapSize,n.directionalShadow[x]=Tt,n.directionalShadowMap[x]=Mt,n.directionalShadowMatrix[x]=F.shadow.matrix,D++}n.directional[x]=rt,x++}else if(F.isSpotLight){let rt=t.get(F);rt.position.setFromMatrixPosition(F.matrixWorld),rt.color.copy(K).multiplyScalar(nt),rt.distance=tt,rt.coneCos=Math.cos(F.angle),rt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),rt.decay=F.decay,n.spot[S]=rt;let _t=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,_t.updateMatrices(F),F.castShadow&&z++),n.spotLightMatrix[S]=_t.matrix,F.castShadow){let Tt=e.get(F);Tt.shadowIntensity=_t.intensity,Tt.shadowBias=_t.bias,Tt.shadowNormalBias=_t.normalBias,Tt.shadowRadius=_t.radius,Tt.shadowMapSize=_t.mapSize,n.spotShadow[S]=Tt,n.spotShadowMap[S]=Mt,y++}S++}else if(F.isRectAreaLight){let rt=t.get(F);rt.color.copy(K).multiplyScalar(nt),rt.halfWidth.set(F.width*.5,0,0),rt.halfHeight.set(0,F.height*.5,0),n.rectArea[I]=rt,I++}else if(F.isPointLight){let rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),rt.distance=F.distance,rt.decay=F.decay,F.castShadow){let _t=F.shadow,Tt=e.get(F);Tt.shadowIntensity=_t.intensity,Tt.shadowBias=_t.bias,Tt.shadowNormalBias=_t.normalBias,Tt.shadowRadius=_t.radius,Tt.shadowMapSize=_t.mapSize,Tt.shadowCameraNear=_t.camera.near,Tt.shadowCameraFar=_t.camera.far,n.pointShadow[_]=Tt,n.pointShadowMap[_]=Mt,n.pointShadowMatrix[_]=F.shadow.matrix,C++}n.point[_]=rt,_++}else if(F.isHemisphereLight){let rt=t.get(F);rt.skyColor.copy(F.color).multiplyScalar(nt),rt.groundColor.copy(F.groundColor).multiplyScalar(nt),n.hemi[E]=rt,E++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=m;let k=n.hash;(k.sunLength!==d||k.directionalLength!==x||k.pointLength!==_||k.spotLength!==S||k.rectAreaLength!==I||k.hemiLength!==E||k.numSunShadows!==f||k.numDirectionalShadows!==D||k.numPointShadows!==C||k.numSpotShadows!==y||k.numSpotMaps!==A||k.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=x,n.spot.length=S,n.rectArea.length=I,n.point.length=_,n.hemi.length=E,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=P,k.sunLength=d,k.directionalLength=x,k.pointLength=_,k.spotLength=S,k.rectAreaLength=I,k.hemiLength=E,k.numSunShadows=f,k.numDirectionalShadows=D,k.numPointShadows=C,k.numSpotShadows=y,k.numSpotMaps=A,k.numLightProbes=P,n.version=Hx++)}function l(c,h){let p=0,m=0,d=0,f=0,g=0,x=0,_=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let E=c[S];if(E.isSunLight){let D=n.sun[p];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(_),p++}else if(E.isDirectionalLight){let D=n.directional[m];D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(_),m++}else if(E.isSpotLight){let D=n.spot[f];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(_),f++}else if(E.isRectAreaLight){let D=n.rectArea[g];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(_),d++}else if(E.isHemisphereLight){let D=n.hemi[x];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function Dd(s){let t=new Vx(s),e=[],n=[],i=[];function r(p){h.camera=p,e.length=0,n.length=0,i.length=0}function a(p){p.isLightProbeGrid?i.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),i.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Dd(s),t.set(i,[o])):r>=a.length?(o=new Dd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xx=`void main() {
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
}`,Yx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],$x=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Nd=new Ve,Sa=new Y,_h=new Y;function Zx(s,t,e){let n=new is,i=new Zt,r=new Zt,a=new sn,o=new No,l=new Uo,c={},h=e.maxTextureSize,p={[ls]:_n,[_n]:ls,[Tn]:Tn},m=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let f=new Xe;f.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ae(f,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let _=this.type;this.render=function(C,y,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Au&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let z=s.getRenderTarget(),P=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Vi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=_!==this.type;J&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=C.length;F<K;F++){let nt=C[F],tt=nt.shadow;if(tt===void 0){le("WebGLShadowMap:",nt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;i.copy(tt.mapSize);let Mt=tt.getFrameExtents();i.multiply(Mt),r.copy(tt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Mt.x),i.x=r.x*Mt.x,tt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Mt.y),i.y=r.y*Mt.y,tt.mapSize.y=r.y));let rt=s.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=rt,tt.map===null||J===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===pr){if(nt.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new fn(i.x,i.y,{format:hs,type:vn,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),tt.map.texture.name=nt.name+".shadowMap",tt.map.depthTexture=new Hi(i.x,i.y,oi),tt.map.depthTexture.name=nt.name+".shadowMapDepth",tt.map.depthTexture.format=ki,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=wn,tt.map.depthTexture.magFilter=wn}else nt.isPointLight?(tt.map=new Ta(i.x),tt.map.depthTexture=new Jr(i.x,gi)):(tt.map=new fn(i.x,i.y),tt.map.depthTexture=new Hi(i.x,i.y,gi)),tt.map.depthTexture.name=nt.name+".shadowMap",tt.map.depthTexture.format=ki,this.type===As?(tt.map.depthTexture.compareFunction=rt?ih:nh,tt.map.depthTexture.minFilter=Gn,tt.map.depthTexture.magFilter=Gn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=wn,tt.map.depthTexture.magFilter=wn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==i.x||tt.map.height!==i.y)&&tt.map.setSize(i.x,i.y);let _t=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();nt.isPointLight!==!0&&tt.updateMatrices(nt,A);let Tt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:A.layers;for(let Dt=0;Dt<_t;Dt++){let dt=tt.getCamera(Dt);if(nt.isPointLight){let et=tt.camera,vt=tt.matrix,Rt=nt.distance||et.far;Rt!==et.far&&(et.far=Rt,et.updateProjectionMatrix()),Sa.setFromMatrixPosition(nt.matrixWorld),et.position.copy(Sa),_h.copy(et.position),_h.add(Yx[Dt]),et.up.copy($x[Dt]),et.lookAt(_h),et.updateMatrixWorld(),vt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Nd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Nd,et.coordinateSystem,et.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)s.setRenderTarget(tt.map,Dt),s.clear();else{Dt===0&&(s.setRenderTarget(tt.map),s.clear());let et=tt.getViewport(Dt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a)}n=tt.getFrustum(Dt),E(y,A,dt,nt,Tt,this.type)}tt.isPointLightShadow!==!0&&this.type===pr&&S(tt,A),tt.needsUpdate=!1}_=this.type,x.needsUpdate=!1,s.setRenderTarget(z,P,k)};function S(C,y){let A=t.update(g);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new fn(i.x,i.y,{format:hs,type:vn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),m.uniforms.shadow_pass.value=C.map.depthTexture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(y,null,A,m,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(y,null,A,d,g,null)}function I(C,y,A,z){let P=null,k=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)P=k;else if(P=A.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=P.uuid,J=y.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let K=F[J];K===void 0&&(K=P.clone(),F[J]=K,y.addEventListener("dispose",D)),P=K}if(P.visible=y.visible,P.wireframe=y.wireframe,z===pr?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:p[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=s.properties.get(P);V.light=A}return P}function E(C,y,A,z,P,k){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&k===pr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let F=t.update(C),K=C.material;if(Array.isArray(K)){let nt=F.groups;for(let tt=0,Mt=nt.length;tt<Mt;tt++){let rt=nt[tt],_t=K[rt.materialIndex];if(_t&&_t.visible){let Tt=I(C,_t,z,k);C.onBeforeShadow(s,C,y,A,F,Tt,rt),s.renderBufferDirect(A,null,F,Tt,C,rt),C.onAfterShadow(s,C,y,A,F,Tt,rt)}}}else if(K.visible){let nt=I(C,K,z,k);C.onBeforeShadow(s,C,y,A,F,nt,null),s.renderBufferDirect(A,null,F,nt,C,null),C.onAfterShadow(s,C,y,A,F,nt,null)}}let J=C.children;for(let F=0,K=J.length;F<K;F++)E(J[F],y,A,z,P,k)}function D(C){C.target.removeEventListener("dispose",D);for(let A in c){let z=c[A],P=C.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function Jx(s,t){function e(){let O=!1,gt=new sn,ft=null,kt=new sn(0,0,0,0);return{setMask:function(Nt){ft!==Nt&&!O&&(s.colorMask(Nt,Nt,Nt,Nt),ft=Nt)},setLocked:function(Nt){O=Nt},setClear:function(Nt,Gt,q,oe,Et){Et===!0&&(Nt*=oe,Gt*=oe,q*=oe),gt.set(Nt,Gt,q,oe),kt.equals(gt)===!1&&(s.clearColor(Nt,Gt,q,oe),kt.copy(gt))},reset:function(){O=!1,ft=null,kt.set(-1,0,0,0)}}}function n(){let O=!1,gt=!1,ft=null,kt=null,Nt=null;return{setReversed:function(Gt){if(gt!==Gt){let q=t.get("EXT_clip_control");Gt?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),gt=Gt;let oe=Nt;Nt=null,this.setClear(oe)}},getReversed:function(){return gt},setTest:function(Gt){Gt?St(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Gt){ft!==Gt&&!O&&(s.depthMask(Gt),ft=Gt)},setFunc:function(Gt){if(gt&&(Gt=ad[Gt]),kt!==Gt){switch(Gt){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=Gt}},setLocked:function(Gt){O=Gt},setClear:function(Gt){Nt!==Gt&&(Nt=Gt,gt&&(Gt=1-Gt),s.clearDepth(Gt))},reset:function(){O=!1,ft=null,kt=null,Nt=null,gt=!1}}}function i(){let O=!1,gt=null,ft=null,kt=null,Nt=null,Gt=null,q=null,oe=null,Et=null;return{setTest:function(jt){O||(jt?St(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!O&&(s.stencilMask(jt),gt=jt)},setFunc:function(jt,ie,Ot){(ft!==jt||kt!==ie||Nt!==Ot)&&(s.stencilFunc(jt,ie,Ot),ft=jt,kt=ie,Nt=Ot)},setOp:function(jt,ie,Ot){(Gt!==jt||q!==ie||oe!==Ot)&&(s.stencilOp(jt,ie,Ot),Gt=jt,q=ie,oe=Ot)},setLocked:function(jt){O=jt},setClear:function(jt){Et!==jt&&(s.clearStencil(jt),Et=jt)},reset:function(){O=!1,gt=null,ft=null,kt=null,Nt=null,Gt=null,q=null,oe=null,Et=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},p={},m={},d=new WeakMap,f=[],g=null,x=!1,_=null,S=null,I=null,E=null,D=null,C=null,y=null,A=new qt(0,0,0),z=0,P=!1,k=null,V=null,J=null,F=null,K=null,nt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,Mt=0,rt=s.getParameter(s.VERSION);rt.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),tt=Mt>=1):rt.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),tt=Mt>=2);let _t=null,Tt={},Dt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),et=new sn().fromArray(Dt),vt=new sn().fromArray(dt);function Rt(O,gt,ft,kt){let Nt=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(O,Gt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let q=0;q<ft;q++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(gt+q,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return Gt}let bt={};bt[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(er),_e(!1),ve(Wc),St(s.CULL_FACE),Te(Vi);function St(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ht(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function fe(O,gt){return m[O]!==gt?(s.bindFramebuffer(O,gt),m[O]=gt,O===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=gt),O===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(O,gt){let ft=f,kt=!1;if(O){ft=d.get(gt),ft===void 0&&(ft=[],d.set(gt,ft));let Nt=O.textures;if(ft.length!==Nt.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,q=Nt.length;Gt<q;Gt++)ft[Gt]=s.COLOR_ATTACHMENT0+Gt;ft.length=Nt.length,kt=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,kt=!0);kt&&s.drawBuffers(ft)}function Vt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let ee={[Rs]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};ee[Iu]=s.MIN,ee[Lu]=s.MAX;let Kt={[Du]:s.ZERO,[Nu]:s.ONE,[Uu]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[$c]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Bu]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(O,gt,ft,kt,Nt,Gt,q,oe,Et,jt){if(O===Vi){x===!0&&(Ht(s.BLEND),x=!1);return}if(x===!1&&(St(s.BLEND),x=!0),O!==Ru){if(O!==_||jt!==P){if((S!==Rs||D!==Rs)&&(s.blendEquation(s.FUNC_ADD),S=Rs,D=Rs),jt)switch(O){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:de("WebGLState: Invalid blending: ",O);break}else switch(O){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",O);break}I=null,E=null,C=null,y=null,A.set(0,0,0),z=0,_=O,P=jt}return}Nt=Nt||gt,Gt=Gt||ft,q=q||kt,(gt!==S||Nt!==D)&&(s.blendEquationSeparate(ee[gt],ee[Nt]),S=gt,D=Nt),(ft!==I||kt!==E||Gt!==C||q!==y)&&(s.blendFuncSeparate(Kt[ft],Kt[kt],Kt[Gt],Kt[q]),I=ft,E=kt,C=Gt,y=q),(oe.equals(A)===!1||Et!==z)&&(s.blendColor(oe.r,oe.g,oe.b,Et),A.copy(oe),z=Et),_=O,P=!1}function ge(O,gt){O.side===Tn?Ht(s.CULL_FACE):St(s.CULL_FACE);let ft=O.side===_n;gt&&(ft=!ft),_e(ft),O.blending===cs&&O.transparent===!1?Te(Vi):Te(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let kt=O.stencilWrite;o.setTest(kt),kt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(O){k!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),k=O)}function ve(O){O!==Tu?(St(s.CULL_FACE),O!==V&&(O===Wc?s.cullFace(s.BACK):O===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),V=O}function Ce(O){O!==J&&(tt&&s.lineWidth(O),J=O)}function Se(O,gt,ft){O?(St(s.POLYGON_OFFSET_FILL),(F!==gt||K!==ft)&&(F=gt,K=ft,a.getReversed()&&(gt=-gt,ft=-ft),s.polygonOffset(gt,ft))):Ht(s.POLYGON_OFFSET_FILL)}function Bt(O){O?St(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function we(O){O===void 0&&(O=s.TEXTURE0+nt-1),_t!==O&&(s.activeTexture(O),_t=O)}function pe(O,gt,ft){ft===void 0&&(_t===null?ft=s.TEXTURE0+nt-1:ft=_t);let kt=Tt[ft];kt===void 0&&(kt={type:void 0,texture:void 0},Tt[ft]=kt),(kt.type!==O||kt.texture!==gt)&&(_t!==ft&&(s.activeTexture(ft),_t=ft),s.bindTexture(O,gt||bt[O]),kt.type=O,kt.texture=gt)}function $(){let O=Tt[_t];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function gn(){try{s.compressedTexImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function ze(){try{s.compressedTexImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Oe(){try{s.texSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function at(){try{s.texSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function he(){try{s.compressedTexSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Qt(){try{s.texStorage2D(...arguments)}catch(O){de("WebGLState:",O)}}function L(){try{s.texStorage3D(...arguments)}catch(O){de("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function Q(){try{s.texImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Pt(O){return p[O]!==void 0?p[O]:s.getParameter(O)}function xt(O,gt){p[O]!==gt&&(s.pixelStorei(O,gt),p[O]=gt)}function Ft(O){et.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function At(O){vt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),vt.copy(O))}function X(O,gt){let ft=c.get(gt);ft===void 0&&(ft=new WeakMap,c.set(gt,ft));let kt=ft.get(O);kt===void 0&&(kt=s.getUniformBlockIndex(gt,O.name),s.uniformBlockBinding(gt,kt,kt),ft.set(O,kt))}function ut(O,gt,ft){let Nt=c.get(gt).get(O);l[Nt]!==ft&&(s.bindBufferBase(s.UNIFORM_BUFFER,Nt,ft),l[Nt]=ft)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},p={},_t=null,Tt={},m={},l={},d=new WeakMap,f=[],g=null,x=!1,_=null,S=null,I=null,E=null,D=null,C=null,y=null,A=new qt(0,0,0),z=0,P=!1,k=null,V=null,J=null,F=null,K=null,et.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ht,bindFramebuffer:fe,drawBuffers:It,useProgram:Vt,setBlending:Te,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:Ce,setPolygonOffset:Se,setScissorTest:Bt,activeTexture:we,bindTexture:pe,unbindTexture:$,compressedTexImage2D:gn,compressedTexImage3D:ze,texImage2D:T,texImage3D:Q,pixelStorei:xt,getParameter:Pt,updateUBOMapping:X,uniformBlockBinding:ut,texStorage2D:Qt,texStorage3D:L,texSubImage2D:Oe,texSubImage3D:at,compressedTexSubImage2D:he,compressedTexSubImage3D:$t,scissor:Ft,viewport:At,reset:Ct}}function Kx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,p=new Set,m,d=new WeakMap,f=new Set,g=new FinalizationRegistry(L=>f.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,T){return x?new OffscreenCanvas(L,T):Br("canvas")}function S(L,T,Q){let Pt=1,xt=Qt(L);if((xt.width>Q||xt.height>Q)&&(Pt=Q/Math.max(xt.width,xt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ft=Math.floor(Pt*xt.width),At=Math.floor(Pt*xt.height);m===void 0&&(m=_(Ft,At));let X=T?_(Ft,At):m;return X.width=Ft,X.height=At,X.getContext("2d").drawImage(L,0,0,Ft,At),le("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Ft+"x"+At+")."),X}else return"data"in L&&le("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function I(L){return L.generateMipmaps}function E(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,Q,Pt,xt,Ft=!1){if(L!==null){if(s[L]!==void 0)return s[L];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;Pt&&(At=t.get("EXT_texture_norm16"),At||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===s.RED&&(Q===s.FLOAT&&(X=s.R32F),Q===s.HALF_FLOAT&&(X=s.R16F),Q===s.UNSIGNED_BYTE&&(X=s.R8),Q===s.UNSIGNED_SHORT&&At&&(X=At.R16_EXT),Q===s.SHORT&&At&&(X=At.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(X=s.R8UI),Q===s.UNSIGNED_SHORT&&(X=s.R16UI),Q===s.UNSIGNED_INT&&(X=s.R32UI),Q===s.BYTE&&(X=s.R8I),Q===s.SHORT&&(X=s.R16I),Q===s.INT&&(X=s.R32I)),T===s.RG&&(Q===s.FLOAT&&(X=s.RG32F),Q===s.HALF_FLOAT&&(X=s.RG16F),Q===s.UNSIGNED_BYTE&&(X=s.RG8),Q===s.UNSIGNED_SHORT&&At&&(X=At.RG16_EXT),Q===s.SHORT&&At&&(X=At.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(X=s.RG8UI),Q===s.UNSIGNED_SHORT&&(X=s.RG16UI),Q===s.UNSIGNED_INT&&(X=s.RG32UI),Q===s.BYTE&&(X=s.RG8I),Q===s.SHORT&&(X=s.RG16I),Q===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(X=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(X=s.RGB16UI),Q===s.UNSIGNED_INT&&(X=s.RGB32UI),Q===s.BYTE&&(X=s.RGB8I),Q===s.SHORT&&(X=s.RGB16I),Q===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),Q===s.UNSIGNED_INT&&(X=s.RGBA32UI),Q===s.BYTE&&(X=s.RGBA8I),Q===s.SHORT&&(X=s.RGBA16I),Q===s.INT&&(X=s.RGBA32I)),T===s.RGB&&(Q===s.UNSIGNED_SHORT&&At&&(X=At.RGB16_EXT),Q===s.SHORT&&At&&(X=At.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),T===s.RGBA){let ut=Ft?Or:De.getTransfer(xt);Q===s.FLOAT&&(X=s.RGBA32F),Q===s.HALF_FLOAT&&(X=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(X=ut===He?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&At&&(X=At.RGBA16_EXT),Q===s.SHORT&&At&&(X=At.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(L,T){let Q;return L?T===null||T===gi||T===Is?Q=s.DEPTH24_STENCIL8:T===oi?Q=s.DEPTH32F_STENCIL8:T===gr&&(Q=s.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===Is?Q=s.DEPTH_COMPONENT24:T===oi?Q=s.DEPTH_COMPONENT32F:T===gr&&(Q=s.DEPTH_COMPONENT16),Q}function A(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==Gn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function z(L){let T=new WeakRef(L);n.get(L).__ref=T,f.add(T),g.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(f.delete(T),g.unregister(T))}function k(L){J(L.target)}function V(L){F(L.target)}function J(L){L.removeEventListener("dispose",k),P(L),nt(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&p.delete(L)}function F(L){L.removeEventListener("dispose",V),P(L),Mt(L)}function K(){for(let L of f){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):J(T))}f.clear(),p.clear()}function nt(L){let T=n.get(L);if(T.__webglInit===void 0)return;let Q=L.source,Pt=d.get(Q);if(Pt){let xt=Pt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&tt(L),Object.keys(Pt).length===0&&d.delete(Q)}n.remove(L)}function tt(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let Q=L.source,Pt=d.get(Q);delete Pt[T.__cacheKey],a.memory.textures--}function Mt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&J(Q),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Ft=0;Ft<T.__webglFramebuffer[xt].length;Ft++)s.deleteFramebuffer(T.__webglFramebuffer[xt][Ft]);else s.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)s.deleteFramebuffer(T.__webglFramebuffer[xt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Pt=L.textures;for(let xt=0,Ft=Pt.length;xt<Ft;xt++){let At=n.get(Pt[xt]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(Pt[xt])}n.remove(L)}let rt=0;function _t(){rt=0}function Tt(){return rt}function Dt(L){rt=L}function dt(){let L=rt;return L>=i.maxTextures&&le("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),rt+=1,L}function et(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function vt(L,T){let Q=n.get(L);if(L.isVideoTexture&&he(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let Pt=L.image;if(Pt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Q,L,T);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+T)}function Rt(L,T){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ge(Q,L,T);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+T)}function bt(L,T){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ge(Q,L,T);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+T)}function St(L,T){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){_e(Q,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+T)}let Ht={[ns]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[bo]:s.MIRRORED_REPEAT},fe={[wn]:s.NEAREST,[$u]:s.NEAREST_MIPMAP_NEAREST,[ma]:s.NEAREST_MIPMAP_LINEAR,[Gn]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},It={[Qu]:s.NEVER,[sh]:s.ALWAYS,[ju]:s.LESS,[nh]:s.LEQUAL,[td]:s.EQUAL,[ih]:s.GEQUAL,[ed]:s.GREATER,[nd]:s.NOTEQUAL};function Vt(L,T){if(T.type===oi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Gn||T.magFilter===Ko||T.magFilter===ma||T.magFilter===Wi||T.minFilter===Gn||T.minFilter===Ko||T.minFilter===ma||T.minFilter===Wi)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,fe[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==ma&&T.minFilter!==Wi||T.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ee(L,T){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",k),z(T));let Pt=T.source,xt=d.get(Pt);xt===void 0&&(xt={},d.set(Pt,xt));let Ft=et(T);if(Ft!==L.__cacheKey){xt[Ft]===void 0&&(xt[Ft]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),xt[Ft].usedTimes++;let At=xt[L.__cacheKey];At!==void 0&&(xt[L.__cacheKey].usedTimes--,At.usedTimes===0&&tt(T)),L.__cacheKey=Ft,L.__webglTexture=xt[Ft].texture}return Q}function Kt(L,T,Q){return Math.floor(Math.floor(L/Q)/T)}function Te(L,T,Q,Pt){let Ft=L.updateRanges;if(Ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Q,Pt,T.data);else{Ft.sort((O,gt)=>O.start-gt.start);let At=0;for(let O=1;O<Ft.length;O++){let gt=Ft[At],ft=Ft[O],kt=gt.start+gt.count,Nt=Kt(ft.start,T.width,4),Gt=Kt(gt.start,T.width,4);ft.start<=kt+1&&Nt===Gt&&Kt(ft.start+ft.count-1,T.width,4)===Nt?gt.count=Math.max(gt.count,ft.start+ft.count-gt.start):(++At,Ft[At]=ft)}Ft.length=At+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,gt=Ft.length;O<gt;O++){let ft=Ft[O],kt=Math.floor(ft.start/4),Nt=Math.ceil(ft.count/4),Gt=kt%T.width,q=Math.floor(kt/T.width),oe=Nt,Et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,Gt,q,oe,Et,Q,Pt,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function ge(L,T,Q){let Pt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Pt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Pt=s.TEXTURE_3D);let xt=ee(L,T),Ft=T.source;e.bindTexture(Pt,L.__webglTexture,s.TEXTURE0+Q);let At=n.get(Ft);if(Ft.version!==At.__version||xt===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=De.getPrimaries(De.workingColorSpace),jt=T.colorSpace===_i?null:De.getPrimaries(T.colorSpace),ie=T.colorSpace===_i||Et===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=S(T.image,!1,i.maxTextureSize);ut=$t(T,ut);let Ct=r.convert(T.format,T.colorSpace),O=r.convert(T.type),gt=C(T.internalFormat,Ct,O,T.normalized,T.colorSpace,T.isVideoTexture);Vt(Pt,T);let ft,kt=T.mipmaps,Nt=T.isVideoTexture!==!0,Gt=At.__version===void 0||xt===!0,q=Ft.dataReady,oe=A(T,ut);if(T.isDepthTexture)gt=y(T.format===Xi,T.type),Gt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,gt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,gt,ut.width,ut.height,0,Ct,O,null));else if(T.isDataTexture)if(kt.length>0){Nt&&Gt&&e.texStorage2D(s.TEXTURE_2D,oe,gt,kt[0].width,kt[0].height);for(let Et=0,jt=kt.length;Et<jt;Et++)ft=kt[Et],Nt?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Ct,O,ft.data):e.texImage2D(s.TEXTURE_2D,Et,gt,ft.width,ft.height,0,Ct,O,ft.data);T.generateMipmaps=!1}else Nt?(Gt&&e.texStorage2D(s.TEXTURE_2D,oe,gt,ut.width,ut.height),q&&Te(T,ut,Ct,O)):e.texImage2D(s.TEXTURE_2D,0,gt,ut.width,ut.height,0,Ct,O,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Nt&&Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,gt,kt[0].width,kt[0].height,ut.depth);for(let Et=0,jt=kt.length;Et<jt;Et++)if(ft=kt[Et],T.format!==xi)if(Ct!==null)if(Nt){if(q)if(T.layerUpdates.size>0){let ie=uh(ft.width,ft.height,T.format,T.type);for(let Ot of T.layerUpdates){let Ne=ft.data.subarray(Ot*ie/ft.data.BYTES_PER_ELEMENT,(Ot+1)*ie/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,Ot,ft.width,ft.height,1,Ct,Ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Ct,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,gt,ft.width,ft.height,ut.depth,0,ft.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Ct,O,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,gt,ft.width,ft.height,ut.depth,0,Ct,O,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Nt&&Gt&&e.texStorage2D(s.TEXTURE_2D,oe,gt,kt[0].width,kt[0].height);for(let Et=0,jt=kt.length;Et<jt;Et++)ft=kt[Et],T.format!==xi?Ct!==null?Nt?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Ct,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,gt,ft.width,ft.height,0,ft.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Ct,O,ft.data):e.texImage2D(s.TEXTURE_2D,Et,gt,ft.width,ft.height,0,Ct,O,ft.data)}else if(T.isDataArrayTexture)if(Nt){if(Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,gt,ut.width,ut.height,ut.depth),q)if(T.layerUpdates.size>0){let Et=uh(ut.width,ut.height,T.format,T.type);for(let jt of T.layerUpdates){let ie=ut.data.subarray(jt*Et/ut.data.BYTES_PER_ELEMENT,(jt+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,ut.width,ut.height,1,Ct,O,ie)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,O,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,ut.width,ut.height,ut.depth,0,Ct,O,ut.data);else if(T.isData3DTexture)Nt?(Gt&&e.texStorage3D(s.TEXTURE_3D,oe,gt,ut.width,ut.height,ut.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,O,ut.data)):e.texImage3D(s.TEXTURE_3D,0,gt,ut.width,ut.height,ut.depth,0,Ct,O,ut.data);else if(T.isFramebufferTexture){if(Gt)if(Nt)e.texStorage2D(s.TEXTURE_2D,oe,gt,ut.width,ut.height);else{let Et=ut.width,jt=ut.height;for(let ie=0;ie<oe;ie++)e.texImage2D(s.TEXTURE_2D,ie,gt,Et,jt,0,Ct,O,null),Et>>=1,jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Et=s.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ut.parentNode!==Et){Et.appendChild(ut),p.add(T),Et.onpaint=jt=>{let ie=jt.changedElements;for(let Ot of p)ie.includes(Ot.image)&&(Ot.needsUpdate=!0)},Et.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ut);else{let ie=s.RGBA,Ot=s.RGBA,Ne=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ie,Ot,Ne,ut)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Nt&&Gt){let Et=Qt(kt[0]);e.texStorage2D(s.TEXTURE_2D,oe,gt,Et.width,Et.height)}for(let Et=0,jt=kt.length;Et<jt;Et++)ft=kt[Et],Nt?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ct,O,ft):e.texImage2D(s.TEXTURE_2D,Et,gt,Ct,O,ft);T.generateMipmaps=!1}else if(Nt){if(Gt){let Et=Qt(ut);e.texStorage2D(s.TEXTURE_2D,oe,gt,Et.width,Et.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,O,ut)}else e.texImage2D(s.TEXTURE_2D,0,gt,Ct,O,ut);I(T)&&T.mipmapsAutoUpdate===!0&&E(Pt),At.__version=Ft.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _e(L,T,Q){if(T.image.length!==6)return;let Pt=ee(L,T),xt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Q);let Ft=n.get(xt);if(xt.version!==Ft.__version||Pt===!0){e.activeTexture(s.TEXTURE0+Q);let At=De.getPrimaries(De.workingColorSpace),X=T.colorSpace===_i?null:De.getPrimaries(T.colorSpace),ut=T.colorSpace===_i||At===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let Ot=0;Ot<6;Ot++)!Ct&&!O?gt[Ot]=S(T.image[Ot],!0,i.maxCubemapSize):gt[Ot]=O?T.image[Ot].image:T.image[Ot],gt[Ot]=$t(T,gt[Ot]);let ft=gt[0],kt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Gt=C(T.internalFormat,kt,Nt,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,oe=Ft.__version===void 0||Pt===!0,Et=xt.dataReady,jt=A(T,ft);Vt(s.TEXTURE_CUBE_MAP,T);let ie;if(T.isDepthTexture){if(Gt=y(T.format===Xi,T.type),oe)if(q)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Gt,ft.width,ft.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Gt,ft.width,ft.height,0,kt,Nt,null)}else if(Ct){q&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Gt,ft.width,ft.height);for(let Ot=0;Ot<6;Ot++){ie=gt[Ot].mipmaps;for(let Ne=0;Ne<ie.length;Ne++){let un=ie[Ne];T.format!==xi?kt!==null?q?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne,0,0,un.width,un.height,kt,un.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne,Gt,un.width,un.height,0,un.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne,0,0,un.width,un.height,kt,Nt,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne,Gt,un.width,un.height,0,kt,Nt,un.data)}}}else{if(ie=T.mipmaps,q&&oe){ie.length>0&&jt++;let Ot=Qt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Gt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(O){q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,gt[Ot].width,gt[Ot].height,kt,Nt,gt[Ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Gt,gt[Ot].width,gt[Ot].height,0,kt,Nt,gt[Ot].data);for(let Ne=0;Ne<ie.length;Ne++){let En=ie[Ne].image[Ot].image;q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne+1,0,0,En.width,En.height,kt,Nt,En.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne+1,Gt,En.width,En.height,0,kt,Nt,En.data)}}else{q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,kt,Nt,gt[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Gt,kt,Nt,gt[Ot]);for(let Ne=0;Ne<ie.length;Ne++){let un=ie[Ne];q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne+1,0,0,kt,Nt,un.image[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ne+1,Gt,kt,Nt,un.image[Ot])}}}I(T)&&T.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),Ft.__version=xt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ve(L,T,Q,Pt,xt,Ft){let At=r.convert(Q.format,Q.colorSpace),X=r.convert(Q.type),ut=C(Q.internalFormat,At,X,Q.normalized,Q.colorSpace),Ct=n.get(T),O=n.get(Q);if(O.__renderTarget=T,!Ct.__hasExternalTextures){let gt=Math.max(1,T.width>>Ft),ft=Math.max(1,T.height>>Ft);xt===s.TEXTURE_3D||xt===s.TEXTURE_2D_ARRAY?e.texImage3D(xt,Ft,ut,gt,ft,T.depth,0,At,X,null):e.texImage2D(xt,Ft,ut,gt,ft,0,At,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,xt,O.__webglTexture,0,Oe(T)):(xt===s.TEXTURE_2D||xt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Pt,xt,O.__webglTexture,Ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(L,T,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let Pt=T.depthTexture,xt=Pt&&Pt.isDepthTexture?Pt.type:null,Ft=y(T.stencilBuffer,xt),At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(T),Ft,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(T),Ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ft,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,L)}else{let Pt=T.textures;for(let xt=0;xt<Pt.length;xt++){let Ft=Pt[xt],At=r.convert(Ft.format,Ft.colorSpace),X=r.convert(Ft.type),ut=C(Ft.internalFormat,At,X,Ft.normalized,Ft.colorSpace);at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(T),ut,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(L,T,Q){let Pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(T.depthTexture);xt.__renderTarget=T;let Ft=Pt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Ft.width!==T.width||Ft.height!==T.height)&&(Ft.width=T.width,Ft.height=T.height,T.depthTexture.needsUpdate=!0),Pt?St(T.depthTexture,0):vt(T.depthTexture,0);let At=xt.__webglTexture,X=Oe(T),ut=Pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Ct=T.depthTexture.format===Xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,At,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,At,0);else if(T.depthTexture.format===Xi)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,At,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(L){let T=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Pt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Pt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Pt.removeEventListener("dispose",xt)};Pt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=Pt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let Pt=0;Pt<6;Pt++)Se(T.__webglFramebuffer[Pt],L,Pt);else L.texture.mipmaps.length>0?Se(T.__webglFramebuffer[0],L,0):Se(T.__webglFramebuffer,L,0);else if(Q){T.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Pt]),T.__webglDepthbuffer[Pt]===void 0)T.__webglDepthbuffer[Pt]=s.createRenderbuffer(),Ce(T.__webglDepthbuffer[Pt],L,!1);else{let xt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=T.__webglDepthbuffer[Pt];s.bindRenderbuffer(s.RENDERBUFFER,Ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,Ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ce(T.__webglDepthbuffer,L,!1);else{let xt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,Ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function we(L,T,Q){let Pt=n.get(L);T!==void 0&&ve(Pt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Bt(L)}function pe(L){let T=L.texture,Q=n.get(L),Pt=n.get(T);L.addEventListener("dispose",V),z(L);let xt=L.textures,Ft=L.isWebGLCubeRenderTarget===!0,At=xt.length>1;if(At||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture()),Pt.__version=T.version,a.memory.textures++),Ft){Q.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){Q.__webglFramebuffer[X]=[];for(let ut=0;ut<T.mipmaps.length;ut++)Q.__webglFramebuffer[X][ut]=s.createFramebuffer()}else Q.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)Q.__webglFramebuffer[X]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(At)for(let X=0,ut=xt.length;X<ut;X++){let Ct=n.get(xt[X]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&at(L)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let X=0;X<xt.length;X++){let ut=xt[X];Q.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[X]);let Ct=r.convert(ut.format,ut.colorSpace),O=r.convert(ut.type),gt=C(ut.internalFormat,Ct,O,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),ft=Oe(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,gt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,Q.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ce(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(s.TEXTURE_CUBE_MAP,Pt.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)ve(Q.__webglFramebuffer[X][ut],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut);else ve(Q.__webglFramebuffer[X],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);I(T)?E(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let X=0,ut=xt.length;X<ut;X++){let Ct=xt[X],O=n.get(Ct),gt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,O.__webglTexture),Vt(gt,Ct),ve(Q.__webglFramebuffer,L,Ct,s.COLOR_ATTACHMENT0+X,gt,0),I(Ct)&&E(gt)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(X=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,Pt.__webglTexture),Vt(X,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)ve(Q.__webglFramebuffer[ut],L,T,s.COLOR_ATTACHMENT0,X,ut);else ve(Q.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,X,0);I(T)?E(X):T.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Bt(L)}function $(L){let T=L.textures;for(let Q=0,Pt=T.length;Q<Pt;Q++){let xt=T[Q];if(I(xt)&&xt.mipmapsAutoUpdate===!0){let Ft=D(L),At=n.get(xt).__webglTexture;e.bindTexture(Ft,At),E(Ft),e.unbindTexture()}}}let gn=[];function ze(L){if(L.samples>0){if(at(L)===!1){let T=L.textures,Q=L.width,Pt=L.height,xt=s.COLOR_BUFFER_BIT,Ft=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(L),X=T.length>1;if(X)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let O=n.get(T[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,Q,Pt,0,0,Q,Pt,xt,s.NEAREST),l===!0&&(gn.length=0,gn.push(s.COLOR_ATTACHMENT0+Ct),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&gn.push(Ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let O=n.get(T[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Oe(L){return Math.min(i.maxSamples,L.samples)}function at(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function $t(L,T){let Q=L.colorSpace,Pt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Fr&&Q!==_i&&(De.getTransfer(Q)===He?(Pt!==xi||xt!==Zn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",Q)),T}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=_t,this.getTextureUnits=Tt,this.setTextureUnits=Dt,this.setTexture2D=vt,this.setTexture2DArray=Rt,this.setTexture3D=bt,this.setTextureCube=St,this.rebindTextures=we,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=at,this.dispose=K}function Qx(s,t){function e(n,i=_i){let r,a=De.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return s.BYTE;if(n===Kc)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Qo)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===oi)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===th)return s.ALPHA;if(n===eh)return s.RGB;if(n===xi)return s.RGBA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===el)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===ya||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Ma||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var jx=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:jx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,m=null,d=null,f=null,g=typeof XRWebGLBinding<"u",x=new Th,_={},S=e.getContextAttributes(),I=null,E=null,D=[],C=[],y=new Zt,A=null,z=null,P=new Dn;P.viewport=new sn;let k=new Dn;k.viewport=new sn;let V=[P,k],J=new qo,F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let vt=D[et];return vt===void 0&&(vt=new rr,D[et]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(et){let vt=D[et];return vt===void 0&&(vt=new rr,D[et]=vt),vt.getGripSpace()},this.getHand=function(et){let vt=D[et];return vt===void 0&&(vt=new rr,D[et]=vt),vt.getHandSpace()};function nt(et){let vt=C.indexOf(et.inputSource);if(vt===-1)return;let Rt=D[vt];Rt!==void 0&&(Rt.update(et.inputSource,et.frame,c||a),Rt.dispatchEvent({type:et.type,data:et.inputSource}))}function tt(){i.removeEventListener("select",nt),i.removeEventListener("selectstart",nt),i.removeEventListener("selectend",nt),i.removeEventListener("squeeze",nt),i.removeEventListener("squeezestart",nt),i.removeEventListener("squeezeend",nt),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",Mt);for(let et=0;et<D.length;et++){let vt=C[et];vt!==null&&(C[et]=null,D[et].disconnect(vt))}F=null,K=null,x.reset();for(let et in _)delete _[et];if(t.setRenderTarget(I),d=null,m=null,p=null,i=null,E=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),z!==null){let et=z.camera;et.fov=z.fov,et.zoom=z.zoom,et.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(i,e)),p},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",nt),i.addEventListener("selectstart",nt),i.addEventListener("selectend",nt),i.addEventListener("squeeze",nt),i.addEventListener("squeezestart",nt),i.addEventListener("squeezeend",nt),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",Mt),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,bt=null,St=null;S.depth&&(St=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?Xi:ki,bt=S.stencil?Is:gi);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(Ht),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),E=new fn(m.textureWidth,m.textureHeight,{format:xi,type:Zn,depthTexture:new Hi(m.textureWidth,m.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new fn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Mt(et){for(let vt=0;vt<et.removed.length;vt++){let Rt=et.removed[vt],bt=C.indexOf(Rt);bt>=0&&(C[bt]=null,D[bt].disconnect(Rt))}for(let vt=0;vt<et.added.length;vt++){let Rt=et.added[vt],bt=C.indexOf(Rt);if(bt===-1){for(let Ht=0;Ht<D.length;Ht++)if(Ht>=C.length){C.push(Rt),bt=Ht;break}else if(C[Ht]===null){C[Ht]=Rt,bt=Ht;break}if(bt===-1)break}let St=D[bt];St&&St.connect(Rt)}}function rt(et,vt){vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let vt=et.near,Rt=et.far;x.texture!==null&&(x.depthNear>0&&(vt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),J.near=k.near=P.near=vt,J.far=k.far=P.far=Rt,(F!==J.near||K!==J.far)&&(i.updateRenderState({depthNear:J.near,depthFar:J.far}),F=J.near,K=J.far),J.layers.mask=et.layers.mask|6,P.layers.mask=J.layers.mask&-5,k.layers.mask=J.layers.mask&-3;let bt=et.parent,St=J.cameras;rt(J,bt);for(let Ht=0;Ht<St.length;Ht++)rt(St[Ht],bt);J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&et.isPerspectiveCamera&&(z={camera:et,fov:et.fov,zoom:et.zoom}),_t(et,J,bt)};function _t(et,vt,Rt){Rt===null?et.matrix.copy(vt.matrixWorld):(et.matrix.copy(Rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=kr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(et){l=et,m!==null&&(m.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(et){return _[et]};let Tt=null;function Dt(et,vt){if(h=vt.getViewerPose(c||a),f=vt,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let bt=!1;Rt.length!==J.cameras.length&&(J.cameras.length=0,bt=!0);for(let It=0;It<Rt.length;It++){let Vt=Rt[It],ee=null;if(d!==null)ee=d.getViewport(Vt);else{let Te=p.getViewSubImage(m,Vt);ee=Te.viewport,It===0&&(t.setRenderTargetTextures(E,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(E))}let Kt=V[It];Kt===void 0&&(Kt=new Dn,Kt.layers.enable(It),Kt.viewport=new sn,V[It]=Kt),Kt.matrix.fromArray(Vt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Vt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ee.x,ee.y,ee.width,ee.height),It===0&&(J.matrix.copy(Kt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),bt===!0&&J.cameras.push(Kt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let It=p.getDepthInformation(Rt[0]);It&&It.isValid&&It.texture&&x.init(It,i.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let It=0;It<Rt.length;It++){let Vt=Rt[It].camera;if(Vt){let ee=_[Vt];ee||(ee=new Kr,_[Vt]=ee);let Kt=p.getCameraImage(Vt);ee.sourceTexture=Kt}}}}for(let Rt=0;Rt<D.length;Rt++){let bt=C[Rt],St=D[Rt];bt!==null&&St!==void 0&&St.update(bt,vt,c||a)}Tt&&Tt(et,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),f=null}let dt=new Ud;dt.setAnimationLoop(Dt),this.setAnimationLoop=function(et){Tt=et},this.dispose=function(){}}},e_=new Ve,Xd=new me;Xd.set(-1,0,0,0,1,0,0,0,1);function n_(s,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,lh(s)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function i(x,_,S,I,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),p(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),m(x,_),_.isMeshPhysicalMaterial&&d(x,_,E)):_.isMeshMatcapMaterial?(r(x,_),f(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),g(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,S,I):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===_n&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===_n&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let S=t.get(_),I=S.envMap,E=S.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xd),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,S,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*S,x.scale.value=I*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function p(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function m(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function d(x,_,S){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===_n&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,_){_.matcap&&(x.matcap.value=_.matcap)}function g(x,_){let S=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i_(s,t,e,n){let i={},r={};function a(S,I){let E=I.program;n.uniformBlockBinding(S,E,i[S.id])}function o(S,I){let E=i[S.id];E===void 0&&(f(S),E=l(S),i[S.id]=E,S.addEventListener("dispose",x));let D=I.program;n.updateUBOMapping(S,D);let C=t.render.frame;r[S.id]!==C&&(c(S),r[S.id]=C)}function l(S){let I=s.createBuffer(),E=S.__size,D=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,E,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(S){let I=i[S.id],E=S.uniforms,D=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let C=0,y=E.length;C<y;C++){let A=E[C];if(Array.isArray(A))for(let z=0,P=A.length;z<P;z++)h(A[z],C,z,D);else h(A,C,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,I,E,D){if(m(S,I,E,D)===!0){let C=S.__offset,y=S.value;if(Array.isArray(y)){let A=0;for(let z=0;z<y.length;z++){let P=y[z],k=g(P,!0);p(P,S.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,S.__data)}}function p(S,I,E){typeof S=="number"||typeof S=="boolean"?I[E]=S:S.isMatrix3?(I[E]=S.elements[0],I[E+1]=S.elements[1],I[E+2]=S.elements[2],I[E+3]=0,I[E+4]=S.elements[3],I[E+5]=S.elements[4],I[E+6]=S.elements[5],I[E+7]=0,I[E+8]=S.elements[6],I[E+9]=S.elements[7],I[E+10]=S.elements[8],I[E+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-E),E):S.toArray(I,E)}function m(S,I,E,D){let C=S.value,y=I+"_"+E;if(Array.isArray(C)){D[y]===void 0&&(D[y]=[]);let A=D[y],z=!1;for(let P=0;P<C.length;P++)d(C[P],A,P)===!0&&(z=!0);return z}return d(C,D,y)}function d(S,I,E){if(I[E]===void 0)return typeof S=="number"||typeof S=="boolean"?I[E]=S:ArrayBuffer.isView(S)?I[E]=S.slice():I[E]=S.clone(),!0;{let D=I[E];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return I[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function f(S){let I=S.uniforms,E=0,D=16;for(let y=0,A=I.length;y<A;y++){let z=Array.isArray(I[y])?I[y]:[I[y]];for(let P=0,k=z.length;P<k;P++){let V=z[P],J=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(I[y])||Array.isArray(V.value),K=E;for(let tt=0,Mt=J.length;tt<Mt;tt++){let rt=J[tt],_t=g(rt,F),Tt=E%D,Dt=Tt%_t.boundary,dt=Tt+Dt;E+=Dt,dt!==0&&D-dt<_t.storage&&(E+=D-dt),tt===0&&(K=E),E+=_t.storage}let nt=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new nt((E-K)/Float32Array.BYTES_PER_ELEMENT),V.__offset=K}}let C=E%D;return C>0&&(E+=D-C),S.__size=E,S.__cache={},this}function g(S,I){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):le("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(S){let I=S.target;I.removeEventListener("dispose",x),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:_}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function r_(){return Ri===null&&(Ri=new qr(s_,16,16,hs,vn),Ri.name="DFG_LUT",Ri.minFilter=Gn,Ri.magFilter=Gn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Bl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=d,x=new Set([sl,il,nl]),_=new Set([Zn,gi,gr,Is,jo,tl]),S=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,C=null,y=[],A=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,V=null,J=null,F=null,K=null;this._outputColorSpace=Hn;let nt=0,tt=0,Mt=null,rt=-1,_t=null,Tt=new sn,Dt=new sn,dt=null,et=new qt(0),vt=0,Rt=e.width,bt=e.height,St=1,Ht=null,fe=null,It=new sn(0,0,Rt,bt),Vt=new sn(0,0,Rt,bt),ee=!1,Kt=new is,Te=new Ao,ge=!1,_e=!1,ve=new Ve,Ce=new Y,Se=new sn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function pe(){return Mt===null?St:1}let $=n;function gn(u,v){return e.getContext(u,v)}let ze,Oe,at,he,$t,Qt,L,T,Q,Pt,xt,Ft,At,X,ut,Ct,O,gt,ft,kt,Nt,Gt,q;try{let u={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),$===null){let v="webgl2";if($=gn(v,u),$===null)throw gn(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(u){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),de("WebGLRenderer: "+u.message),u}function oe(){ze=new gg($),ze.init(),Nt=new Qx($,ze),Oe=new rg($,ze,t,Nt),at=new Jx($,ze),Oe.reversedDepthBuffer&&m&&at.buffers.depth.setReversed(!0),J=$.createFramebuffer(),F=$.createFramebuffer(),K=$.createFramebuffer(),he=new vg($),$t=new Fx,Qt=new Kx($,ze,at,$t,Oe,Nt,he),L=new mg(P),T=new Mp($),Gt=new ig($,T),Q=new xg($,T,he,Gt),Pt=new Mg($,Q,T,Gt,he),gt=new yg($,Oe,Qt),ut=new ag($t),xt=new Ux(P,L,ze,Oe,Gt,ut),Ft=new n_(P,$t),At=new Bx,X=new Wx(ze),O=new ng(P,L,at,Pt,f,l),Ct=new Zx(P,Pt,Oe),q=new i_($,he,Oe,at),ft=new sg($,ze,he),kt=new _g($,ze,he),he.programs=xt.programs,P.capabilities=Oe,P.extensions=ze,P.properties=$t,P.renderLists=At,P.shadowMap=Ct,P.state=at,P.info=he}g!==Zn&&(z=new Sg(g,e.width,e.height,o,i,r));let Et=new Eh(P,$);this.xr=Et,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let u=ze.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){let u=ze.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(u){u!==void 0&&(St=u,this.setSize(Rt,bt,!1))},this.getSize=function(u){return u.set(Rt,bt)},this.setSize=function(u,v,w=!0){if(Et.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=u,bt=v,e.width=Math.floor(u*St),e.height=Math.floor(v*St),w===!0&&(e.style.width=u+"px",e.style.height=v+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,u,v)},this.getDrawingBufferSize=function(u){return u.set(Rt*St,bt*St).floor()},this.setDrawingBufferSize=function(u,v,w){Rt=u,bt=v,St=w,e.width=Math.floor(u*w),e.height=Math.floor(v*w),this.setViewport(0,0,u,v)},this.setEffects=function(u){if(g===Zn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let v=0;v<u.length;v++)if(u[v].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(Tt)},this.getViewport=function(u){return u.copy(It)},this.setViewport=function(u,v,w,M){u.isVector4?It.set(u.x,u.y,u.z,u.w):It.set(u,v,w,M),at.viewport(Tt.copy(It).multiplyScalar(pe()).round())},this.getScissor=function(u){return u.copy(Vt)},this.setScissor=function(u,v,w,M){u.isVector4?Vt.set(u.x,u.y,u.z,u.w):Vt.set(u,v,w,M),at.scissor(Dt.copy(Vt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(u){at.setScissorTest(ee=u)},this.setOpaqueSort=function(u){Ht=u},this.setTransparentSort=function(u){fe=u},this.getClearColor=function(u){return u.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(u=!0,v=!0,w=!0){let M=0;if(u){let R=!1;if(Mt!==null){let N=Mt.texture.format;R=x.has(N)}if(R){let N=Mt.texture.type,H=_.has(N),B=O.getClearColor(),G=O.getClearAlpha(),W=B.r,it=B.g,pt=B.b;H?(S[0]=W,S[1]=it,S[2]=pt,S[3]=G,$.clearBufferuiv($.COLOR,0,S)):(I[0]=W,I[1]=it,I[2]=pt,I[3]=G,$.clearBufferiv($.COLOR,0,I))}else M|=$.COLOR_BUFFER_BIT}v&&(M|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),w&&(M|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M!==0&&$.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),V=u},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),O.dispose(),At.dispose(),X.dispose(),Qt.dispose(),$t.dispose(),L.dispose(),Pt.dispose(),Q.dispose(),Gt.dispose(),q.dispose(),xt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",fs),Et.removeEventListener("sessionend",vi),zn.stop()};function jt(u){u.preventDefault(),zr("WebGLRenderer: Context Lost."),k=!0}function ie(){zr("WebGLRenderer: Context Restored."),k=!1;let u=he.autoReset,v=Ct.enabled,w=Ct.autoUpdate,M=Ct.needsUpdate,R=Ct.type;oe(),he.autoReset=u,Ct.enabled=v,Ct.autoUpdate=w,Ct.needsUpdate=M,Ct.type=R}function Ot(u){de("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Ne(u){let v=u.target;v.removeEventListener("dispose",Ne),un(v)}function un(u){En(u),$t.remove(u)}function En(u){let v=$t.get(u).programs;v!==void 0&&(v.forEach(function(w){xt.releaseProgram(w)}),u.isShaderMaterial&&xt.releaseShaderCache(u))}this.renderBufferDirect=function(u,v,w,M,R,N){v===null&&(v=Bt);let H=R.isMesh&&R.matrixWorld.determinantAffine()<0,B=ps(u,v,w,M,R);at.setMaterial(M,H);let G=w.index,W=1;if(M.wireframe===!0){if(G=Q.getWireframeAttribute(w),G===void 0)return;W=2}let it=w.drawRange,pt=w.attributes.position,st=it.start*W,lt=(it.start+it.count)*W;N!==null&&(st=Math.max(st,N.start*W),lt=Math.min(lt,(N.start+N.count)*W)),G!==null?(st=Math.max(st,0),lt=Math.min(lt,G.count)):pt!=null&&(st=Math.max(st,0),lt=Math.min(lt,pt.count));let ot=lt-st;if(ot<0||ot===1/0)return;Gt.setup(R,M,B,w,G);let wt,yt=ft;if(G!==null&&(wt=T.get(G),yt=kt,yt.setIndex(wt)),R.isMesh)M.wireframe===!0?(at.setLineWidth(M.wireframeLinewidth*pe()),yt.setMode($.LINES)):yt.setMode($.TRIANGLES);else if(R.isLine){let zt=M.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*pe()),R.isLineSegments?yt.setMode($.LINES):R.isLineLoop?yt.setMode($.LINE_LOOP):yt.setMode($.LINE_STRIP)}else R.isPoints?yt.setMode($.POINTS):R.isSprite&&yt.setMode($.TRIANGLES);if(R.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))yt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let zt=R._multiDrawStarts,mt=R._multiDrawCounts,ne=R._multiDrawCount,Jt=G?T.get(G).bytesPerElement:1,Ee=$t.get(M).currentProgram.getUniforms();for(let te=0;te<ne;te++)Ee.setValue($,"_gl_DrawID",te),yt.render(zt[te]/Jt,mt[te])}else if(R.isInstancedMesh)yt.renderInstances(st,ot,R.count);else if(w.isInstancedBufferGeometry){let zt=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,mt=Math.min(w.instanceCount,zt);yt.renderInstances(st,ot,mt)}else yt.render(st,ot)};function li(u,v,w,M){V!==null&&u.isNodeMaterial&&V.setObject(M,u),ge===!0&&ut.setState(u,w,!1),u.transparent===!0&&u.side===Tn&&u.forceSinglePass===!1?(u.side=_n,u.needsUpdate=!0,ke(u,v,M),u.side=ls,u.needsUpdate=!0,ke(u,v,M),u.side=Tn):ke(u,v,M)}this.compile=function(u,v,w=null){w===null&&(w=u),V!==null&&V.renderStart(u,v,w),C=X.get(w),C.init(v),A.push(C),w.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(C.pushLight(R),R.castShadow&&C.pushShadow(R))}),u!==w&&u.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(C.pushLight(R),R.castShadow&&C.pushShadow(R))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),_e=this.localClippingEnabled,ge=ut.init(this.clippingPlanes,_e),ge===!0&&ut.setGlobalState(this.clippingPlanes,v),V!==null&&Ct.render(C.state.shadowsArray,w,v);let M=new Set;return u.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let N=R.material;if(N)if(Array.isArray(N))for(let H=0;H<N.length;H++){let B=N[H];li(B,w,v,R),M.add(B)}else li(N,w,v,R),M.add(N)}),C=A.pop(),V!==null&&V.renderEnd(),M},this.compileAsync=function(u,v,w=null){let M=this.compile(u,v,w);return new Promise(R=>{function N(){if(M.forEach(function(H){let G=$t.get(H).currentProgram;(G===void 0||G.isReady())&&M.delete(H)}),M.size===0){R(u);return}setTimeout(N,10)}ze.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let bn=null;function Bn(u){bn&&bn(u)}function fs(){zn.stop()}function vi(){zn.start()}let zn=new Ud;zn.setAnimationLoop(Bn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(u){bn=u,Et.setAnimationLoop(u),u===null?zn.stop():zn.start()},Et.addEventListener("sessionstart",fs),Et.addEventListener("sessionend",vi),this.render=function(u,v){if(v!==void 0&&v.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(u,v);let w=Et.enabled===!0&&Et.isPresenting===!0,M=z!==null&&(Mt===null||w)&&z.begin(P,Mt);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(v),v=Et.getCamera()),u.isScene===!0&&u.onBeforeRender(P,u,v,Mt),C=X.get(u,A.length),C.init(v),C.state.textureUnits=Qt.getTextureUnits(),A.push(C),ve.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?Te.setFromArrayCamera(v):Kt.setFromProjectionMatrix(ve,ri,v.reversedDepth),_e=this.localClippingEnabled,ge=ut.init(this.clippingPlanes,_e),D=At.get(u,y.length),D.init(),y.push(D),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let H=P.xr.getDepthSensingMesh();H!==null&&Pi(H,v,-1/0,P.sortObjects)}Pi(u,v,0,P.sortObjects),D.finish(),V!==null&&V.updateLights(C.state.lightsArray),P.sortObjects===!0&&D.sort(Ht,fe),we=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,we&&O.addToRenderList(D,u),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ut.beginShadows();let R=C.state.shadowsArray;if(Ct.render(R,u,v),ge===!0&&ut.endShadows(),(M&&z.hasRenderPass())===!1){let H=D.opaque,B=D.transmissive;if(C.setupLights(),v.isArrayCamera){let G=v.cameras;if(B.length>0)for(let W=0,it=G.length;W<it;W++){let pt=G[W];Rn(H,B,u,pt)}we&&O.render(u);for(let W=0,it=G.length;W<it;W++){let pt=G[W];nn(D,u,pt,pt.viewport)}}else B.length>0&&Rn(H,B,u,v),we&&O.render(u),nn(D,u,v)}Mt!==null&&tt===0&&(Qt.updateMultisampleRenderTarget(Mt),Qt.updateRenderTargetMipmap(Mt)),M&&z.end(P),u.isScene===!0&&u.onAfterRender(P,u,v),Gt.resetDefaultState(),rt=-1,_t=null,A.pop(),A.length>0?(C=A[A.length-1],Qt.setTextureUnits(C.state.textureUnits),ge===!0&&ut.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,V!==null&&V.renderEnd()};function Pi(u,v,w,M){if(u.visible===!1)return;if(u.layers.test(v.layers)){if(u.isGroup)w=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(v);else if(u.isLight)C.pushLight(u),u.castShadow&&C.pushShadow(u);else if(u.isSprite){let H=v.isArrayCamera?Te:Kt;if(!u.frustumCulled||u.intersectsFrustum(H)){M&&Se.setFromMatrixPosition(u.matrixWorld).applyMatrix4(ve);let B=Pt.update(u),G=u.material;G.visible&&D.push(u,B,G,w,Se.z,null,v)}}else if(u.isMesh||u.isLine||u.isPoints){let H=v.isArrayCamera?Te:Kt;if(!u.frustumCulled||u.intersectsFrustum(H)){let B=Pt.update(u),G=u.material;if(M&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Se.copy(u.boundingSphere.center)):(B.boundingSphere===null&&B.computeBoundingSphere(),Se.copy(B.boundingSphere.center)),Se.applyMatrix4(u.matrixWorld).applyMatrix4(ve)),Array.isArray(G)){let W=B.groups;for(let it=0,pt=W.length;it<pt;it++){let st=W[it],lt=G[st.materialIndex];lt&&lt.visible&&D.push(u,B,lt,w,Se.z,st,v)}}else G.visible&&D.push(u,B,G,w,Se.z,null,v)}}}let N=u.children;for(let H=0,B=N.length;H<B;H++)Pi(N[H],v,w,M)}function nn(u,v,w,M){let{opaque:R,transmissive:N,transparent:H}=u;C.setupLightsView(w),ge===!0&&ut.setGlobalState(P.clippingPlanes,w),M&&at.viewport(Tt.copy(M)),R.length>0&&We(R,v,w),N.length>0&&We(N,v,w),H.length>0&&We(H,v,w),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Rn(u,v,w,M){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[M.id]===void 0){let st=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[M.id]=new fn(1,1,{generateMipmaps:!0,type:st?vn:Zn,minFilter:Wi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let N=C.state.transmissionRenderTarget[M.id],H=M.viewport||Tt;N.setSize(H.z*P.transmissionResolutionScale,H.w*P.transmissionResolutionScale);let B=P.getRenderTarget(),G=P.getActiveCubeFace(),W=P.getActiveMipmapLevel();P.setRenderTarget(N),P.getClearColor(et),vt=P.getClearAlpha(),vt<1&&P.setClearColor(16777215,.5),P.clear(),we&&O.render(w);let it=P.toneMapping;P.toneMapping=Ai;let pt=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),C.setupLightsView(M),ge===!0&&ut.setGlobalState(P.clippingPlanes,M),We(u,w,M),Qt.updateMultisampleRenderTarget(N),Qt.updateRenderTargetMipmap(N),ze.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let lt=0,ot=v.length;lt<ot;lt++){let wt=v[lt],{object:yt,geometry:zt,material:mt,group:ne}=wt;if(mt.side===Tn&&yt.layers.test(M.layers)){let Jt=mt.side;mt.side=_n,mt.needsUpdate=!0,ci(yt,w,M,zt,mt,ne),mt.side=Jt,mt.needsUpdate=!0,st=!0}}st===!0&&(Qt.updateMultisampleRenderTarget(N),Qt.updateRenderTargetMipmap(N))}P.setRenderTarget(B,G,W),P.setClearColor(et,vt),pt!==void 0&&(M.viewport=pt),P.toneMapping=it}function We(u,v,w){let M=v.isScene===!0?v.overrideMaterial:null;for(let R=0,N=u.length;R<N;R++){let H=u[R],{object:B,geometry:G,group:W}=H,it=H.material;it.allowOverride===!0&&M!==null&&(it=M),B.layers.test(w.layers)&&ci(B,v,w,G,it,W)}}function ci(u,v,w,M,R,N){V!==null&&R.isNodeMaterial&&V.setObject(u,R),u.onBeforeRender(P,v,w,M,R,N),u.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),R.onBeforeRender(P,v,w,M,u,N),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,P.renderBufferDirect(w,v,M,R,u,N),R.side=ls,R.needsUpdate=!0,P.renderBufferDirect(w,v,M,R,u,N),R.side=Tn):P.renderBufferDirect(w,v,M,R,u,N),u.onAfterRender(P,v,w,M,R,N)}function Ii(u){let v=0;for(let w of u)w.texture!==null&&v++;return v}function ke(u,v,w){v.isScene!==!0&&(v=Bt);let M=$t.get(u),R=C.state.lights,N=C.state.shadowsArray,H=R.state.version,B=xt.getParameters(u,R.state,N,v,w,C.state.lightProbeGridArray),G=xt.getProgramCacheKey(B),W=M.programs;M.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?v.environment:null,M.fog=v.fog;let it=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;M.envMap=L.get(u.envMap||M.environment,it),M.envMapRotation=M.environment!==null&&u.envMap===null?v.environmentRotation:u.envMapRotation,W===void 0&&(u.addEventListener("dispose",Ne),W=new Map,M.programs=W,M.programVariants=new Map);let pt=W.get(G);if(pt!==void 0){if(M.currentProgram===pt&&M.lightsStateVersion===H)return Li(u,B),pt}else B.uniforms=xt.getUniforms(u),V!==null&&u.isNodeMaterial&&V.build(u,w,B),u.onBeforeCompile(B,P),pt=xt.acquireProgram(B,G),W.set(G,pt),M.uniforms=B.uniforms;let st=M.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(st.clippingPlanes=ut.uniform),Li(u,B),M.needsLights=Yn(u),M.lightsStateVersion=H,M.needsLights&&(st.ambientLightColor.value=R.state.ambient,st.lightProbe.value=R.state.probe,st.sunLights.value=R.state.sun,st.sunLightShadows.value=R.state.sunShadow,st.directionalLights.value=R.state.directional,st.directionalLightShadows.value=R.state.directionalShadow,st.spotLights.value=R.state.spot,st.spotLightShadows.value=R.state.spotShadow,st.rectAreaLights.value=R.state.rectArea,st.ltc_1.value=R.state.rectAreaLTC1,st.ltc_2.value=R.state.rectAreaLTC2,st.pointLights.value=R.state.point,st.pointLightShadows.value=R.state.pointShadow,st.hemisphereLights.value=R.state.hemi,st.sunShadowMatrix.value=R.state.sunShadowMatrix,st.sunShadowCascade.value=R.state.sunShadowCascade,st.directionalShadowMatrix.value=R.state.directionalShadowMatrix,st.spotLightMatrix.value=R.state.spotLightMatrix,st.spotLightMap.value=R.state.spotLightMap,st.pointShadowMatrix.value=R.state.pointShadowMatrix),M.numLightProbeGrids=Ii(C.state.lightProbeGridArray),M.currentProgram=pt,M.uniformsList=null,pt}function Jn(u,v,w,M,R){let N=$t.get(u),H=N.currentProgram.id+","+M+","+R,B=N.programVariants.get(H);return B===void 0?(B=ke(u,v,w),N.programVariants.set(H,B)):(N.currentProgram=B,N.uniformsList=null,N.outputColorSpace=M,N.toneMapping=R),B}function $i(u){if(u.uniformsList===null){let v=u.currentProgram.getUniforms();u.uniformsList=xr.seqWithValue(v.seq,u.uniforms)}return u.uniformsList}function Li(u,v){let w=$t.get(u);w.outputColorSpace=v.outputColorSpace,w.batching=v.batching,w.batchingColor=v.batchingColor,w.instancing=v.instancing,w.instancingColor=v.instancingColor,w.instancingMorph=v.instancingMorph,w.skinning=v.skinning,w.morphTargets=v.morphTargets,w.morphNormals=v.morphNormals,w.morphColors=v.morphColors,w.morphTargetsCount=v.morphTargetsCount,w.numClippingPlanes=v.numClippingPlanes,w.numIntersection=v.numClipIntersection,w.vertexAlphas=v.vertexAlphas,w.vertexTangents=v.vertexTangents,w.toneMapping=v.toneMapping}function ps(u,v,w,M,R){v.isScene!==!0&&(v=Bt),Qt.resetTextureUnits();let N=v.fog,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?v.environment:null,B=Mt===null?P.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:De.workingColorSpace,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=L.get(M.envMap||H,G),it=M.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pt=!!w.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),st=!!w.morphAttributes.position,lt=!!w.morphAttributes.normal,ot=!!w.morphAttributes.color,wt=Ai;M.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(wt=P.toneMapping);let yt=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,zt=yt!==void 0?yt.length:0,mt=$t.get(M),ne=C.state.lights;if(ge===!0&&(_e===!0||u!==_t)){let Je=u===_t&&M.id===rt;ut.setState(M,u,Je)}let Jt=!1,Ee=!1;M.version===mt.__version?mt.needsLights&&mt.lightsStateVersion!==ne.state.version||R.isBatchedMesh&&mt.batching===!1||!R.isBatchedMesh&&mt.batching===!0||R.isBatchedMesh&&mt.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&mt.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&mt.instancing===!1||!R.isInstancedMesh&&mt.instancing===!0||R.isSkinnedMesh&&mt.skinning===!1||!R.isSkinnedMesh&&mt.skinning===!0||R.isInstancedMesh&&mt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&mt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&mt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&mt.instancingMorph===!1&&R.morphTexture!==null||mt.envMap!==W||M.fog===!0&&mt.fog!==N||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==ut.numPlanes||mt.numIntersection!==ut.numIntersection)||mt.vertexAlphas!==it||mt.vertexTangents!==pt||mt.morphTargets!==st||mt.morphNormals!==lt||mt.morphColors!==ot||mt.morphTargetsCount!==zt||mt.numLightProbeGrids!==Ii(C.state.lightProbeGridArray)?Jt=!0:(mt.outputColorSpace!==B||mt.toneMapping!==wt)&&(Ee=!0):(Jt=!0,mt.__version=M.version);let te=mt.currentProgram;(Jt===!0||Ee===!0)&&(te=Ee===!0?Jn(M,v,R,B,wt):ke(M,v,R),V&&M.isNodeMaterial&&V.onUpdateProgram(M,te,mt));let Ue=!1,je=!1,Cn=!1,ye=te.getUniforms(),xn=mt.uniforms;if(at.useProgram(te.program)&&(Ue=!0,je=!0,Cn=!0),M.id!==rt&&(rt=M.id,je=!0),Ue||_t!==u){at.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),ye.setValue($,"projectionMatrix",u.projectionMatrix),ye.setValue($,"viewMatrix",u.matrixWorldInverse);let dn=ye.map.cameraPosition;dn!==void 0&&dn.setValue($,Ce.setFromMatrixPosition(u.matrixWorld)),Oe.logarithmicDepthBuffer&&ye.setValue($,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&ye.setValue($,"isOrthographic",u.isOrthographicCamera===!0),_t!==u&&(_t=u,je=!0,Cn=!0)}if(mt.needsLights&&(ne.state.sunShadowMap.length>0&&ye.setValue($,"sunShadowMap",ne.state.sunShadowMap,Qt),ne.state.directionalShadowMap.length>0&&ye.setValue($,"directionalShadowMap",ne.state.directionalShadowMap,Qt),ne.state.spotShadowMap.length>0&&ye.setValue($,"spotShadowMap",ne.state.spotShadowMap,Qt),ne.state.pointShadowMap.length>0&&ye.setValue($,"pointShadowMap",ne.state.pointShadowMap,Qt)),R.isSkinnedMesh){ye.setOptional($,R,"bindMatrix"),ye.setOptional($,R,"bindMatrixInverse");let Je=R.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ye.setValue($,"boneTexture",Je.boneTexture,Qt))}R.isBatchedMesh&&(ye.setOptional($,R,"batchingTexture"),ye.setValue($,"batchingTexture",R._matricesTexture,Qt),ye.setOptional($,R,"batchingIdTexture"),ye.setValue($,"batchingIdTexture",R._indirectTexture,Qt),ye.setOptional($,R,"batchingColorTexture"),R._colorsTexture!==null&&ye.setValue($,"batchingColorTexture",R._colorsTexture,Qt));let $n=w.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&gt.update(R,w,te),(je||mt.receiveShadow!==R.receiveShadow)&&(mt.receiveShadow=R.receiveShadow,ye.setValue($,"receiveShadow",R.receiveShadow)),(M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial)&&M.envMap===null&&v.environment!==null&&(xn.envMapIntensity.value=v.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=r_()),je){if(ye.setValue($,"toneMappingExposure",P.toneMappingExposure),mt.needsLights&&Zi(xn,Cn),N&&M.fog===!0&&Ft.refreshFogUniforms(xn,N),Ft.refreshMaterialUniforms(xn,M,St,bt,C.state.transmissionRenderTarget[u.id]),mt.needsLights&&mt.numLightProbeGrids>0){let Je=E,dn=0;for(let Pn of C.state.lightProbeGridArray)Pn.texture!==null&&(Je.textures[dn]=Pn.texture,Je.min[dn]=Pn.boundingBox.min,Je.max[dn]=Pn.boundingBox.max,Je.resolution[dn]=Pn.resolution,dn++);for(let Pn in Je)Je[Pn].length=dn;xn.probesSH.value=Je.textures,xn.probesMin.value=Je.min,xn.probesMax.value=Je.max,xn.probesResolution.value=Je.resolution}xr.upload($,$i(mt),xn,Qt)}if(M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(xr.upload($,$i(mt),xn,Qt),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&ye.setValue($,"center",R.center),ye.setValue($,"modelViewMatrix",R.modelViewMatrix),ye.setValue($,"normalMatrix",R.normalMatrix),ye.setValue($,"modelMatrix",R.matrixWorld),M.uniformsGroups!==void 0){let Je=M.uniformsGroups;for(let dn=0,Pn=Je.length;dn<Pn;dn++){let La=Je[dn];q.update(La,te),q.bind(La,te)}}return te}function Zi(u,v){u.ambientLightColor.needsUpdate=v,u.lightProbe.needsUpdate=v,u.sunLights.needsUpdate=v,u.sunLightShadows.needsUpdate=v,u.directionalLights.needsUpdate=v,u.directionalLightShadows.needsUpdate=v,u.pointLights.needsUpdate=v,u.pointLightShadows.needsUpdate=v,u.spotLights.needsUpdate=v,u.spotLightShadows.needsUpdate=v,u.rectAreaLights.needsUpdate=v,u.hemisphereLights.needsUpdate=v}function Yn(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(u,v,w){let M=$t.get(u);M.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,M.__autoAllocateDepthBuffer===!1&&(M.__useRenderToTexture=!1),$t.get(u.texture).__webglTexture=v,$t.get(u.depthTexture).__webglTexture=M.__autoAllocateDepthBuffer?void 0:w,M.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,v){let w=$t.get(u);w.__webglFramebuffer=v,w.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(u,v=0,w=0){Mt=u,nt=v,tt=w;let M=null,R=!1,N=!1;if(u){let B=$t.get(u);if(B.__useDefaultFramebuffer!==void 0){at.bindFramebuffer($.FRAMEBUFFER,B.__webglFramebuffer),Tt.copy(u.viewport),Dt.copy(u.scissor),dt=u.scissorTest,at.viewport(Tt),at.scissor(Dt),at.setScissorTest(dt),rt=-1;return}else if(B.__webglFramebuffer===void 0)Qt.setupRenderTarget(u);else if(B.__hasExternalTextures)Qt.rebindTextures(u,$t.get(u.texture).__webglTexture,$t.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let it=u.depthTexture;if(B.__boundDepthTexture!==it){if(it!==null&&$t.has(it)&&(u.width!==it.image.width||u.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(u)}}let G=u.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(N=!0);let W=$t.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(W[v])?M=W[v][w]:M=W[v],R=!0):u.samples>0&&Qt.useMultisampledRTT(u)===!1?M=$t.get(u).__webglMultisampledFramebuffer:Array.isArray(W)?M=W[w]:M=W,Tt.copy(u.viewport),Dt.copy(u.scissor),dt=u.scissorTest}else Tt.copy(It).multiplyScalar(St).floor(),Dt.copy(Vt).multiplyScalar(St).floor(),dt=ee;if(w!==0&&(M=J),at.bindFramebuffer($.FRAMEBUFFER,M)&&at.drawBuffers(u,M),at.viewport(Tt),at.scissor(Dt),at.setScissorTest(dt),R){let B=$t.get(u.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+v,B.__webglTexture,w)}else if(N){let B=v;for(let G=0;G<u.textures.length;G++){let W=$t.get(u.textures[G]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+G,W.__webglTexture,w,B)}}else if(u!==null&&w!==0){let B=$t.get(u.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,B.__webglTexture,w)}rt=-1};function hi(u){let v=$t.get(u);return(v.__readFormat!==u.format||v.__readType!==u.type)&&(v.__readFormat=u.format,v.__readType=u.type,v.__formatReadable=Oe.textureFormatReadable(u.format),v.__typeReadable=Oe.textureTypeReadable(u.type)),v}this.readRenderTargetPixels=function(u,v,w,M,R,N,H,B=0){if(!(u&&u.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let G=$t.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&H!==void 0&&(G=G[H],Array.isArray(G)&&(G=G[0])),G){at.bindFramebuffer($.FRAMEBUFFER,G);try{let W=u.textures[B],it=W.format,pt=W.type;u.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+B);let st=hi(W);if(st.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=u.width-M&&w>=0&&w<=u.height-R&&$.readPixels(v,w,M,R,Nt.convert(it),Nt.convert(pt),N)}finally{let W=Mt!==null?$t.get(Mt).__webglFramebuffer:null;at.bindFramebuffer($.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(u,v,w,M,R,N,H,B=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let G=$t.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&H!==void 0&&(G=G[H],Array.isArray(G)&&(G=G[0])),G)if(v>=0&&v<=u.width-M&&w>=0&&w<=u.height-R){at.bindFramebuffer($.FRAMEBUFFER,G);let W=u.textures[B],it=W.format,pt=W.type;u.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+B);let st=hi(W);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.bufferData($.PIXEL_PACK_BUFFER,N.byteLength,$.STREAM_READ),$.readPixels(v,w,M,R,Nt.convert(it),Nt.convert(pt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let ot=Mt!==null?$t.get(Mt).__webglFramebuffer:null;at.bindFramebuffer($.FRAMEBUFFER,ot);let wt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await rd($,wt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,N),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(lt),$.deleteSync(wt),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,v=null,w=0){let M=Math.pow(2,-w),R=Math.floor(u.image.width*M),N=Math.floor(u.image.height*M),H=v!==null?v.x:0,B=v!==null?v.y:0;Qt.setTexture2D(u,0),$.copyTexSubImage2D($.TEXTURE_2D,w,0,0,H,B,R,N),at.unbindTexture()},this.copyTextureToTexture=function(u,v,w=null,M=null,R=0,N=0){let H,B,G,W,it,pt,st,lt,ot,wt=u.isCompressedTexture?u.mipmaps[N]:u.image;if(w!==null)H=w.max.x-w.min.x,B=w.max.y-w.min.y,G=w.isBox3?w.max.z-w.min.z:1,W=w.min.x,it=w.min.y,pt=w.isBox3?w.min.z:0;else{let ye=Math.pow(2,-R);H=Math.floor(wt.width*ye),B=Math.floor(wt.height*ye),u.isDataArrayTexture?G=wt.depth:u.isData3DTexture?G=Math.floor(wt.depth*ye):G=1,W=0,it=0,pt=0}M!==null?(st=M.x,lt=M.y,ot=M.z):(st=0,lt=0,ot=0);let yt=Nt.convert(v.format),zt=Nt.convert(v.type),mt;v.isData3DTexture?(Qt.setTexture3D(v,0),mt=$.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Qt.setTexture2DArray(v,0),mt=$.TEXTURE_2D_ARRAY):(Qt.setTexture2D(v,0),mt=$.TEXTURE_2D),at.activeTexture($.TEXTURE0),at.pixelStorei($.UNPACK_FLIP_Y_WEBGL,v.flipY),at.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),at.pixelStorei($.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=at.getParameter($.UNPACK_ROW_LENGTH),Jt=at.getParameter($.UNPACK_IMAGE_HEIGHT),Ee=at.getParameter($.UNPACK_SKIP_PIXELS),te=at.getParameter($.UNPACK_SKIP_ROWS),Ue=at.getParameter($.UNPACK_SKIP_IMAGES);at.pixelStorei($.UNPACK_ROW_LENGTH,wt.width),at.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt.height),at.pixelStorei($.UNPACK_SKIP_PIXELS,W),at.pixelStorei($.UNPACK_SKIP_ROWS,it),at.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let je=u.isDataArrayTexture||u.isData3DTexture,Cn=v.isDataArrayTexture||v.isData3DTexture;if(u.isDepthTexture){let ye=$t.get(u),xn=$t.get(v),$n=$t.get(ye.__renderTarget),Je=$t.get(xn.__renderTarget);at.bindFramebuffer($.READ_FRAMEBUFFER,$n.__webglFramebuffer),at.bindFramebuffer($.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let dn=0;dn<G;dn++)je&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$t.get(u).__webglTexture,R,pt+dn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$t.get(v).__webglTexture,N,ot+dn)),$.blitFramebuffer(W,it,W+H,it+B,st,lt,st+H,lt+B,$.DEPTH_BUFFER_BIT,$.NEAREST);at.bindFramebuffer($.READ_FRAMEBUFFER,null),at.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(R!==0||u.isRenderTargetTexture||$t.has(u)){let ye=$t.get(u),xn=$t.get(v);at.bindFramebuffer($.READ_FRAMEBUFFER,F),at.bindFramebuffer($.DRAW_FRAMEBUFFER,K);for(let $n=0;$n<G;$n++)je?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ye.__webglTexture,R,pt+$n):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ye.__webglTexture,R),Cn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,xn.__webglTexture,N,ot+$n):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,xn.__webglTexture,N),R!==0?$.blitFramebuffer(W,it,W+H,it+B,st,lt,st+H,lt+B,$.COLOR_BUFFER_BIT,$.NEAREST):Cn?$.copyTexSubImage3D(mt,N,st,lt,ot+$n,W,it,H,B):$.copyTexSubImage2D(mt,N,st,lt,W,it,H,B);at.bindFramebuffer($.READ_FRAMEBUFFER,null),at.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Cn?u.isDataTexture||u.isData3DTexture?$.texSubImage3D(mt,N,st,lt,ot,H,B,G,yt,zt,wt.data):v.isCompressedArrayTexture?$.compressedTexSubImage3D(mt,N,st,lt,ot,H,B,G,yt,wt.data):$.texSubImage3D(mt,N,st,lt,ot,H,B,G,yt,zt,wt):u.isDataTexture?$.texSubImage2D($.TEXTURE_2D,N,st,lt,H,B,yt,zt,wt.data):u.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,N,st,lt,wt.width,wt.height,yt,wt.data):$.texSubImage2D($.TEXTURE_2D,N,st,lt,H,B,yt,zt,wt);at.pixelStorei($.UNPACK_ROW_LENGTH,ne),at.pixelStorei($.UNPACK_IMAGE_HEIGHT,Jt),at.pixelStorei($.UNPACK_SKIP_PIXELS,Ee),at.pixelStorei($.UNPACK_SKIP_ROWS,te),at.pixelStorei($.UNPACK_SKIP_IMAGES,Ue),N===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&$.generateMipmap(mt),at.unbindTexture()},this.initRenderTarget=function(u){$t.get(u).__webglFramebuffer===void 0&&Qt.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?Qt.setTextureCube(u,0):u.isData3DTexture?Qt.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?Qt.setTexture2DArray(u,0):Qt.setTexture2D(u,0),at.unbindTexture()},this.resetState=function(){nt=0,tt=0,Mt=null,at.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a_=new Es(-1,1,1,-1,0,1),Ah=class extends Xe{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}},o_=new Ah,ds=class{constructor(t){this._mesh=new ae(o_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,a_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hl=class extends ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ra=class extends ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Zt);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hl(yr),this.copyPass.material.blending=Vi,this.timer=new la}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends ei{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class s extends ei{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Zt(t.x,t.y):new Zt(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new fn(r,a,{type:vn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let m=new fn(r,a,{type:vn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=qd;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Zt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(yr.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader,premultipliedAlpha:!0,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Zt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new rn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Zt(.5,.5)},direction:{value:new Zt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new rn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Mr.BlurDirectionX=new Zt(1,0);Mr.BlurDirectionY=new Zt(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xl=class extends ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(Ca.uniforms),this.material=new ur({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ca?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce=(s,t,e)=>s<t?t:s>e?e:s,Fe=(s,t,e)=>s+(t-s)*e,on=(s,t,e)=>{let n=ce((e-s)/(t-s),0,1);return n*n*(3-2*n)},Re=Math.PI*2,br=(s,t)=>{let e=(t-s)%Re;return e>Math.PI&&(e-=Re),e<-Math.PI&&(e+=Re),e},Yi=Math.hypot;function ni(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yl(s){let t=ni(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),p=o-c,m=l-h,d=c&255,f=h&255,g=n[e[e[d]+f]],x=n[e[e[d+1]+f]],_=n[e[e[d]+f+1]],S=n[e[e[d+1]+f+1]],I=i(p),E=i(m);return Fe(Fe(g,x,I),Fe(_,S,I),E)}function a(o,l,c=4,h=2.03,p=.5){let m=0,d=1,f=1,g=0;for(let x=0;x<c;x++)m+=r(o*f+x*17.3,l*f-x*9.1)*d,g+=d,d*=p,f*=h;return m/g}return{n2:r,fbm:a}}var ql=new qt;function an(s){return ql.set(s),[ql.r,ql.g,ql.b]}var Ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?an(l):l,p=Math.cos(o),m=Math.sin(o),d=i/2,f=r/2,g=a/2,x=(I,E,D)=>[t+I*p+D*m,e+E,n-I*m+D*p],_=(I,E,D)=>[I*p+D*m,E,-I*m+D*p],S=[[[d,-f,-g],[d,-f,g],[d,f,g],[d,f,-g],[1,0,0],a,r],[[-d,-f,g],[-d,-f,-g],[-d,f,-g],[-d,f,g],[-1,0,0],a,r],[[-d,f,-g],[d,f,-g],[d,f,g],[-d,f,g],[0,1,0],i,a],[[-d,-f,g],[d,-f,g],[d,-f,-g],[-d,-f,-g],[0,-1,0],i,a],[[d,-f,g],[-d,-f,g],[-d,f,g],[d,f,g],[0,0,1],i,r],[[-d,-f,-g],[d,-f,-g],[d,f,-g],[-d,f,-g],[0,0,-1],i,r]];for(let[I,E,D,C,y,A,z]of S){let P=_(...y),k=c?1/c:0,V=[I,E,D,C].map((J,F)=>{let K=x(...J);return this.vert(K[0],K[1],K[2],P[0],P[1],P[2],h,[0,A*k,A*k,0][F],[0,0,z*k,z*k][F])});this.quad(V[0],V[3],V[2],V[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?an(l):l,p=this.vc,m=(i-r)/a,d=1/Math.hypot(1,m);for(let f=0;f<=o;f++){let g=f/o*Re,x=Math.cos(g),_=Math.sin(g);this.vert(t+x*i,e,n+_*i,x*d,m*d,_*d,h,f/o,0),this.vert(t+x*r,e+a,n+_*r,x*d,m*d,_*d,h,f/o,1)}for(let f=0;f<o;f++){let g=p+f*2;this.quad(g,g+2,g+3,g+1)}if(c&&r>.001){let f=this.vert(t,e+a,n,0,1,0,h);for(let g=0;g<o;g++){let x=g/o*Re,_=(g+1)/o*Re,S=this.vert(t+Math.cos(x)*r,e+a,n+Math.sin(x)*r,0,1,0,h),I=this.vert(t+Math.cos(_)*r,e+a,n+Math.sin(_)*r,0,1,0,h);this.tri(f,I,S)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let p=typeof o=="string"?an(o):o,m=ni(l*977+13),d=Math.max(3,c-2),f=this.vc,g=[];for(let x=0;x<=d;x++)for(let _=0;_<c;_++){let S=x/d*Math.PI,I=_/c*Re,E=1+(m()-.5)*h*(x===0||x===d?0:1);g.push([t+Math.sin(S)*Math.cos(I)*i*E,e+Math.cos(S)*r*E,n+Math.sin(S)*Math.sin(I)*a*E])}for(let x=0;x<d;x++)for(let _=0;_<c;_++){let S=x*c+_,I=x*c+(_+1)%c,E=(x+1)*c+(_+1)%c,D=(x+1)*c+_,C=[g[S],g[I],g[E],g[D]],y=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],A=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],z=y[1]*A[2]-y[2]*A[1],P=y[2]*A[0]-y[0]*A[2],k=y[0]*A[1]-y[1]*A[0],V=Math.hypot(z,P,k)||1;z/=V,P/=V,k/=V;let J=(g[S][0]-t)*z+(g[S][1]-e)*P+(g[S][2]-n)*k;J<0&&(z=-z,P=-P,k=-k);let F=C.map(K=>this.vert(K[0],K[1],K[2],z,P,k,p));J<0?this.quad(F[3],F[2],F[1],F[0]):this.quad(F[0],F[1],F[2],F[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?an(l):l,p=Math.cos(o),m=Math.sin(o),d=i/2+c,f=r/2+c,g=i>=r,x=(z,P,k)=>[t+z*p+k*m,e+P,n-z*m+k*p],_=g?[-d,a,0]:[0,a,-f],S=g?[d,a,0]:[0,a,f],I=[-d,0,-f],E=[d,0,-f],D=[d,0,f],C=[-d,0,f],y=[t,e+a/3,n],A=(z,P,k)=>{let V=x(...z),J=x(...P),F=x(...k),K=(J[1]-V[1])*(F[2]-V[2])-(J[2]-V[2])*(F[1]-V[1]),nt=(J[2]-V[2])*(F[0]-V[0])-(J[0]-V[0])*(F[2]-V[2]),tt=(J[0]-V[0])*(F[1]-V[1])-(J[1]-V[1])*(F[0]-V[0]);if(K*(V[0]-y[0])+nt*(V[1]-y[1])+tt*(V[2]-y[2])<0){let rt=J;J=F,F=rt,K=-K,nt=-nt,tt=-tt}let Mt=Math.hypot(K,nt,tt)||1;K/=Mt,nt/=Mt,tt/=Mt,this.tri(this.vert(V[0],V[1],V[2],K,nt,tt,h),this.vert(J[0],J[1],J[2],K,nt,tt,h),this.vert(F[0],F[1],F[2],K,nt,tt,h))};g?(A(I,E,S),A(I,S,_),A(C,_,S),A(C,S,D),A(I,_,C),A(E,D,S)):(A(I,_,S),A(I,S,C),A(E,S,_),A(E,D,S),A(I,E,_),A(C,S,D))}build(t={}){let e=new Xe;return e.setAttribute("position",new be(this.p,3)),e.setAttribute("normal",new be(this.n,3)),e.setAttribute("color",new be(this.c,3)),e.setAttribute("uv",new be(this.uv,2)),e.setIndex(this.vc>65535?new bs(this.i,1):new Ms(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Xn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Ss(i);return a.colorSpace=n.linear?_i:Hn,n.repeat!==!1&&(a.wrapS=a.wrapT=ns),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var $l=0,l_=1500,Sr=()=>new Promise(s=>setTimeout(s,0));async function Yd(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=Yl(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new An,mats:{},items:{},loops:{}};function r(u,v){let w=Yi(u,v)/l_,M=Math.atan2(v,u),R=1+.16*n.n2(Math.cos(M)*1.7+3,Math.sin(M)*1.7)+.07*n.n2(Math.cos(M)*5,Math.sin(M)*5+9),N=w*R,H=on(1.02,.72,N),B=Math.pow(on(.62,.04,N),1.25),G=n.fbm(u*.0016+10,v*.0016+4,4)*.5+.5,W=n.fbm(u*.008,v*.008,3)*.5+.5,it=1-Math.abs(n.fbm(u*.0021+3,v*.0021,4)),pt=H*(13+G*40+W*9)+B*(110+230*it*it);return pt-=(1-H)*46,pt}i.baseH=r;let a=(u,v,w,M)=>{let R=Math.max(6,r(u,v)*.7+4);return i.plateaus.push({x:u,z:v,r:w,fade:M,y:R}),R},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,330,190);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(u,v)=>{let w=r(u,v);for(let M of i.plateaus){let R=Yi(u-M.x,v-M.z);R<M.r+M.fade&&(w=Fe(w,M.y,1-on(M.r,M.r+M.fade,R)))}return w};function h(u,v,w={}){let M=!!w.closed,R=new Qr(v.map(lt=>new Y(lt[0],0,lt[1])),M,"centripetal"),N=R.getLength(),H=Math.max(12,Math.round(N/4)),B=R.getSpacedPoints(H);M&&B.pop();let G=B.length,W=new Float32Array(G),it=w.flat!=null?G:Math.max(2,Math.round((w.smoothLen||90)/4));for(let lt=0;lt<G;lt++){if(w.flat!=null){W[lt]=w.flat;continue}let ot=0,wt=0;for(let yt=-it;yt<=it;yt++){let zt=lt+yt;M?zt=(zt%G+G)%G:zt=ce(zt,0,G-1),ot+=c(B[zt].x,B[zt].z),wt++}W[lt]=Math.max(w.minY!=null?w.minY:3,ot/wt)}let pt=(w.grade||.16)*4;for(let lt=0;lt<3;lt++){for(let ot=1;ot<G;ot++)W[ot]=ce(W[ot],W[ot-1]-pt,W[ot-1]+pt);for(let ot=G-2;ot>=0;ot--)W[ot]=ce(W[ot],W[ot+1]-pt,W[ot+1]+pt);M&&(W[0]=(W[0]+W[G-1])/2,W[G-1]=W[0])}if(w.flat==null){let ot=Float32Array.from(W),wt=!M;for(let yt=0;yt<8;yt++){let zt=Float32Array.from(W);for(let mt=0;mt<G;mt++){if(wt&&(mt<2||mt>G-3))continue;let ne=0;for(let Jt=-5;Jt<=5;Jt++){let Ee=mt+Jt;Ee=M?(Ee%G+G)%G:ce(Ee,0,G-1),ne+=zt[Ee]}W[mt]=ne/11}}}if(w.pin){let lt=Math.min(40,G>>1);for(let ot=0;ot<lt;ot++){let wt=1-ot/lt,yt=wt*wt;w.pin[0]!=null&&(W[ot]=Fe(W[ot],w.pin[0],yt)),w.pin[1]!=null&&(W[G-1-ot]=Fe(W[G-1-ot],w.pin[1],yt))}}let st={id:u,name:w.name||u,closed:M,width:w.width||12,shoulder:w.shoulder||26,surface:w.surface||"asphalt",pts:B,ys:W,m:G,len:N,kerbs:!!w.kerbs,lines:w.lines!==!1,idx:i.roads.length,s:new Float32Array(G)};for(let lt=1;lt<G;lt++)st.s[lt]=st.s[lt-1]+Math.hypot(B[lt].x-B[lt-1].x,B[lt].z-B[lt-1].z);return i.roads.push(st),st}function p(u){for(let v=1700;v>300;v-=5)if(r(Math.cos(u)*v,Math.sin(u)*v)>=18)return v;return 900}let m=84,d=Array.from({length:m},(u,v)=>p(v/m*Re)-55);for(let u=0;u<4;u++)d=d.map((v,w)=>(d[(w+m-1)%m]+v*2+d[(w+1)%m])/4);let f=h("hwy",d.map((u,v)=>{let w=v/m*Re,M=28*n.n2(v*.33,7.7);return[Math.cos(w)*(u+M),Math.sin(w)*(u+M)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),g=[];for(let u=0;u<=46;u++){let v=u/46,w=230+(d[0]-200)*Math.pow(Math.abs(2*v-1),1.15),M=(214+161*v+13*Math.sin(v*Math.PI*9)*(.4+.6*Math.sin(v*Math.PI)))*Math.PI/180;g.push([Math.cos(M)*w,Math.sin(M)*w])}let x=(u,v)=>{let w=1e9,M=0;for(let R=0;R<f.m;R++){let N=(f.pts[R].x-u)**2+(f.pts[R].z-v)**2;N<w&&(w=N,M=R)}return M};{let u=x(g[0][0],g[0][1]),v=x(g[g.length-1][0],g[g.length-1][1]);g.unshift([f.pts[u].x,f.pts[u].z]),g.push([f.pts[v].x,f.pts[v].z])}let _=h("pass",g,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[f.ys[x(g[0][0],g[0][1])],f.ys[x(g[g.length-1][0],g[g.length-1][1])]]}),S=(u,v,w,M)=>M.map(([R,N])=>[u+R*Math.cos(w)-N*Math.sin(w),v+R*Math.sin(w)+N*Math.cos(w)]),I=[];for(let u=0;u<40;u++){let v=u/40*Re,w=1+.3*Math.sin(2*v+.6)+.17*Math.sin(3*v+2.1)+.09*Math.sin(5*v+.3)+.05*Math.sin(7*v);I.push([Math.cos(v)*250*w*1.55,Math.sin(v)*250*w*.95])}let E=h("auto",S(o.x,o.z,o.rot,I),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,C=210,y=55,A=[[-D+y,-C],[D-y,-C],[D,-C+y],[D,C-y],[D-y,C],[-D+y,C],[-D,C-y],[-D,-C+y]],z=h("town",S(l.x,l.z,l.rot,A),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),P=[h("townH",S(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",S(l.x,l.z,l.rot,[[-60,-C],[-60,0],[-60,C]]),{width:12,flat:l.y,shoulder:20}),h("townV2",S(l.x,l.z,l.rot,[[170,-C],[170,0],[170,C]]),{width:11,flat:l.y,shoulder:20})],k={x:-560,z:-150},V=[];for(let u=0;u<28;u++){let v=u/28*Re,w=1+.32*Math.sin(2*v+1)+.2*Math.sin(3*v+.4)+.12*Math.sin(6*v);V.push([k.x+Math.cos(v)*185*w*1.2,k.z+Math.sin(v)*185*w])}let J=h("rally",V,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),F=(u,v,w)=>{let M=1e18,R=0,N=0;for(let H=0;H<u.m;H+=3)for(let B=0;B<v.m;B+=3){if(w&&Math.hypot(v.pts[B].x-w[0],v.pts[B].z-w[1])<500)continue;let G=(u.pts[H].x-v.pts[B].x)**2+(u.pts[H].z-v.pts[B].z)**2;G<M&&(M=G,R=H,N=B)}return[R,N]};function K(u,v,w,M={}){let[R,N]=F(v,w,M.avoid),H=v.pts[R],B=w.pts[N],G=B.x-H.x,W=B.z-H.z,it=Math.hypot(G,W)||1,pt=-W/it,st=G/it,lt=[[H.x,H.z],[H.x+G*.33+pt*it*.06,H.z+W*.33+st*it*.06],[H.x+G*.66-pt*it*.05,H.z+W*.66-st*it*.05],[B.x,B.z]];return h(u,lt,{width:11,name:M.name||u,smoothLen:60,pin:[v.ys[R],w.ys[N]],shoulder:22})}K("spurAuto",E,f,{name:"Via dell'Autodromo"}),K("spurTown",z,f,{name:"Via del Centro"}),K("spurRally",J,f,{name:"Via del Bosco"}),K("spurTown2",z,f,{name:"Via del Porto",avoid:[f.pts[F(z,f)[1]].x,f.pts[F(z,f)[1]].z]}),i.loops={hwy:f,pass:_,auto:E,town:z,rally:J};let nt=i.roads.reduce((u,v)=>u+v.m,0),tt=new Float32Array(nt),Mt=new Float32Array(nt),rt=new Float32Array(nt),_t=new Float32Array(nt),Tt=new Float32Array(nt),Dt=new Uint8Array(nt),dt=new Int32Array(nt),et=new Float32Array(nt);{let u=0;for(let v of i.roads){v.base=u;for(let w=0;w<v.m;w++,u++)tt[u]=v.pts[w].x,Mt[u]=v.pts[w].z,rt[u]=v.ys[w],_t[u]=v.width/2,Tt[u]=v.shoulder,Dt[u]=v.idx,et[u]=v.s[w],dt[u]=w<v.m-1?u+1:v.closed?v.base:-1}}let vt=48,Rt=new Map,bt=(u,v)=>u*4096+v;for(let u=0;u<nt;u++){let v=Math.floor(tt[u]/vt),w=Math.floor(Mt[u]/vt);for(let M=-1;M<=1;M++)for(let R=-1;R<=1;R++){let N=bt(v+M,w+R),H=Rt.get(N);H||Rt.set(N,H=[]),H.push(u)}}let St={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function Ht(u,v){let w=Rt.get(bt(Math.floor(u/vt),Math.floor(v/vt)));if(!w)return St.d=1e9,St.road=-1,St;let M=1e18,R=-1,N=0;for(let G=0;G<w.length;G++){let W=w[G],it=dt[W],pt=tt[W],st=Mt[W],lt=0,ot=pt,wt=st;if(it>=0){let zt=tt[it]-pt,mt=Mt[it]-st,ne=zt*zt+mt*mt||1;lt=ce(((u-pt)*zt+(v-st)*mt)/ne,0,1),ot=pt+zt*lt,wt=st+mt*lt}let yt=(ot-u)**2+(wt-v)**2;yt<M&&(M=yt,R=W,N=lt)}let H=dt[R],B=H>=0?Fe(rt[R],rt[H],N):rt[R];if(St.d=Math.sqrt(M),St.y=B,St.hw=_t[R],St.sh=Tt[R],St.road=Dt[R],St.s=et[R]+(H>=0?(et[H]>et[R]?et[H]-et[R]:4)*N:0),H>=0){let G=tt[H]-tt[R],W=Mt[H]-Mt[R],it=Math.hypot(G,W)||1;St.tx=G/it,St.tz=W/it}else St.tx=0,St.tz=1;return St}i.near=Ht;function fe(u,v){let w=0;for(let M of i.ramps){let R=u-M.x,N=v-M.z,H=R*M.fx+N*M.fz,B=-R*M.fz+N*M.fx;H<0||H>M.len||Math.abs(B)>M.w||(w=Math.max(w,M.h*Math.pow(H/M.len,1.25)*on(M.w,M.w*.78,Math.abs(B))))}return w}i.ramps.length=0,i.rampH=fe;function It(u,v){let w=r(u,v);for(let R of i.plateaus){let N=Yi(u-R.x,v-R.z);N<R.r+R.fade&&(w=Fe(w,R.y,1-on(R.r,R.r+R.fade,N)))}let M=Ht(u,v);return M.road>=0&&M.d<M.hw+M.sh&&(w=Fe(w,M.y,1-on(M.hw+.6,M.hw+M.sh,M.d))),i.ramps.length&&!i.skipRamps&&(w+=fe(u,v)),w}i.H=It,i.roadAt=Ht;function Vt(u,v,w=2.6,M=16,R=5.5){let N=Math.floor(v*u.m)%u.m,H=u.pts[N],B=u.pts[(N+2)%u.m],G=B.x-H.x,W=B.z-H.z,it=Math.hypot(G,W),pt={x:H.x,z:H.z,fx:G/it,fz:W/it,len:M,h:w,w:R,y:u.ys[N],road:u.id,i:N};return i.ramps.push(pt),pt}Vt(f,.08),Vt(f,.52,3,18),Vt(E,.02,2.4,14),Vt(_,.5,2.4,14),i.items.jumps=i.ramps.map((u,v)=>({id:"j"+v,x:u.x,z:u.z,fx:u.fx,fz:u.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][v]})),t(.08,"Shaping the island"),await Sr(),i.skipRamps=!0;let ee=e==="low"?300:e==="med"?360:420,Kt=3300,Te=Kt/ee,ge=new Wn(Kt,Kt,ee,ee);ge.rotateX(-Math.PI/2);let _e=ge.attributes.position,ve=new Float32Array(_e.count*3),Ce=new Float32Array(_e.count),Se=Yl(99),Bt={sand:an("#dccb97"),wet:an("#b8a374"),g1:an("#6a9a3a"),g2:an("#527f30"),g3:an("#7aa044"),dry:an("#a3a352"),rock:an("#837c72"),rock2:an("#6a645c"),snow:an("#eef3f6"),grav:an("#8b8374"),shallow:an("#2fa7a8"),deep:an("#0a3d5e"),dirt:an("#7d6446"),plaza:an("#a39b8e")},we=(u,v,w,M)=>(M[0]=Fe(u[0],v[0],w),M[1]=Fe(u[1],v[1],w),M[2]=Fe(u[2],v[2],w),M),pe=[0,0,0],$=[0,0,0];for(let u=0;u<_e.count;u++){let v=_e.getX(u),w=_e.getZ(u),M=It(v,w),R=St.road>=0?St:null,N=0;R&&R.d<R.hw+9&&(N=1-on(R.hw+1,R.hw+9,R.d)),Ce[u]=M,_e.setY(u,M-.5*N*(M>$l+1?1:0))}ge.computeVertexNormals();let gn=ge.attributes.normal;for(let u=0;u<_e.count;u++){let v=_e.getX(u),w=_e.getZ(u),M=Ce[u],R=1-gn.getY(u),N=Se.fbm(v*.012,w*.012,3)*.5+.5,H=Se.n2(v*.05,w*.05)*.5+.5,B;M<$l-14?B=Bt.deep:M<$l?B=we(Bt.shallow,Bt.deep,on(0,-14,M)*1,pe):M<4.5?B=we(Bt.wet,Bt.sand,on(0,2.2,M),pe):(B=we(Bt.g1,Bt.g2,N,pe),we(B,Bt.g3,H*.5,pe),B=pe,M>30&&we(pe,Bt.dry,on(30,120,M)*.8,pe),we(pe,Bt.sand,(1-on(4.5,11,M))*.7,pe),(R>.12||M>150)&&we(pe,N>.5?Bt.rock:Bt.rock2,Math.max(on(.1,.32,R),on(140,220,M)),pe),M>250&&we(pe,Bt.snow,on(250,290,M)*(1-on(.2,.5,R)*.6),pe));let G=i.near(v,w);if(G.road>=0){let pt=1-on(G.hw+.5,G.hw+5,G.d);pt>0&&(we(B,G.road===i.loops.rally.idx?Bt.dirt:Bt.grav,pt*.85,$),B=$)}let W=i.plateaus[1];if(W&&Yi(v-W.x,w-W.z)<300){let pt=1-on(230,320,Yi(v-W.x,w-W.z));we(B,Bt.plaza,pt*.5,$),B=$}let it=.93+H*.14;ve[u*3]=B[0]*it,ve[u*3+1]=B[1]*it,ve[u*3+2]=B[2]*it}ge.setAttribute("color",new $e(ve,3));let ze=ge.attributes.uv;for(let u=0;u<ze.count;u++)ze.setXY(u,_e.getX(u)/14,_e.getZ(u)/14);let Oe=Xn(256,256,(u,v,w)=>{u.fillStyle="#fff",u.fillRect(0,0,v,w);let M=ni(5);for(let R=0;R<4200;R++){let N=200+M()*55|0,H=M()*v,B=M()*w;u.fillStyle=`rgba(${N-40},${N-20},${N-60},.35)`,u.fillRect(H,B,1+M()*2,2+M()*4)}for(let R=0;R<1500;R++)u.fillStyle=`rgba(255,255,255,${M()*.4})`,u.fillRect(M()*v,M()*w,1+M()*3,1+M()*3)}),at=new qe({vertexColors:!0,map:Oe,roughness:.96,metalness:0}),he=new ae(ge,at);he.receiveShadow=!0,he.name="terrain",i.group.add(he),i.mats.terrain=at,i.skipRamps=!1,t(.3,"Paving the roads"),await Sr();let $t=Xn(256,512,(u,v,w)=>{u.fillStyle="#3b3b40",u.fillRect(0,0,v,w);let M=ni(11);for(let R=0;R<9e3;R++){let N=40+M()*40|0;u.fillStyle=`rgb(${N},${N},${N+3})`,u.fillRect(M()*v,M()*w,1+M()*2,1+M()*2)}u.fillStyle="rgba(0,0,0,.18)",u.fillRect(v*.28,0,v*.12,w),u.fillRect(v*.6,0,v*.12,w),u.fillStyle="#e8e8e2",u.fillRect(v*.03,0,v*.022,w),u.fillRect(v*.948,0,v*.022,w),u.fillStyle="#e8e8e2";for(let R=0;R<2;R++)u.fillRect(v*.494,R*w/2,v*.014,w*.24)}),Qt=Xn(256,512,(u,v,w)=>{u.fillStyle="#3b3b40",u.fillRect(0,0,v,w);let M=ni(12);for(let R=0;R<9e3;R++){let N=40+M()*40|0;u.fillStyle=`rgb(${N},${N},${N+3})`,u.fillRect(M()*v,M()*w,1+M()*2,1+M()*2)}u.fillStyle="rgba(0,0,0,.16)",u.fillRect(v*.28,0,v*.12,w),u.fillRect(v*.6,0,v*.12,w)}),L=Xn(256,512,(u,v,w)=>{u.fillStyle="#7a5f42",u.fillRect(0,0,v,w);let M=ni(13);for(let R=0;R<9e3;R++){let N=90+M()*60|0;u.fillStyle=`rgba(${N+20},${N},${N-30},.55)`,u.fillRect(M()*v,M()*w,1+M()*3,1+M()*3)}u.fillStyle="rgba(40,25,10,.35)",u.fillRect(v*.26,0,v*.13,w),u.fillRect(v*.61,0,v*.13,w),u.fillStyle="rgba(110,130,60,.25)",u.fillRect(v*.46,0,v*.08,w)}),T=Xn(16,64,(u,v,w)=>{u.fillStyle="#d8232a",u.fillRect(0,0,v,w/2),u.fillStyle="#f4f4f0",u.fillRect(0,w/2,v,w/2)});for(let u of[$t,Qt,L])u.anisotropy=8;let Q={asphalt:new qe({map:$t,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new qe({map:Qt,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new qe({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new qe({map:T,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=Q;function Pt(u,v,w,M,R,N){let H=u.m,B=u.closed?H+1:H,G=new Float32Array(B*6),W=new Float32Array(B*4),it=[];for(let ot=0;ot<B;ot++){let wt=ot%H,yt=u.pts[wt],zt=u.pts[(wt+1)%H],mt=u.pts[(wt-1+H)%H],ne=zt.x-mt.x,Jt=zt.z-mt.z;!u.closed&&wt===0&&(ne=zt.x-yt.x,Jt=zt.z-yt.z),!u.closed&&wt===H-1&&(ne=yt.x-mt.x,Jt=yt.z-mt.z);let Ee=Math.hypot(ne,Jt)||1;ne/=Ee,Jt/=Ee;let te=-Jt,Ue=ne,je=u.ys[wt]+M;G.set([yt.x+te*v,je,yt.z+Ue*v,yt.x+te*w,je,yt.z+Ue*w],ot*6);let Cn=ot<H?u.s[ot]:u.s[H-1]+Math.hypot(u.pts[0].x-u.pts[H-1].x,u.pts[0].z-u.pts[H-1].z);if(W.set([0,Cn/N,1,Cn/N],ot*4),ot<B-1){let ye=ot*2;it.push(ye,ye+1,ye+2,ye+1,ye+3,ye+2)}}let pt=new Xe;pt.setAttribute("position",new $e(G,3)),pt.setAttribute("uv",new $e(W,2)),pt.setIndex(it),pt.computeVertexNormals();let st=pt.attributes.normal;for(let ot=0;ot<st.count;ot++)st.getY(ot)<0&&st.setXYZ(ot,-st.getX(ot),-st.getY(ot),-st.getZ(ot));let lt=new ae(pt,R);return lt.receiveShadow=!0,lt}i.roadMeshes=[];for(let u of i.roads){let v=u.width/2,w=u.surface==="dirt"?Q.dirt:u.lines?Q.asphalt:Q.plain,M=Pt(u,-v,v,.06+u.idx*.004,w,12);i.group.add(M),i.roadMeshes.push(M),u.kerbs&&(i.group.add(Pt(u,-v-1.5,-v,.07,Q.kerb,3)),i.group.add(Pt(u,v,v+1.5,.07,Q.kerb,3)))}{let u=new Ye;for(let v of i.ramps){let w=Math.atan2(v.fx,v.fz),M=v.fx,R=v.fz,N=-v.fz,H=v.fx,B=v.w*.78,G=v.y+.06,W=8,it=(lt,ot,wt)=>[v.x+M*lt+N*ot,G+wt,v.z+R*lt+H*ot],pt=lt=>v.h*Math.pow(lt/v.len,1.25),st=(lt,ot,wt,yt,zt)=>{let mt=[ot[0]-lt[0],ot[1]-lt[1],ot[2]-lt[2]],ne=[yt[0]-lt[0],yt[1]-lt[1],yt[2]-lt[2]],Jt=[mt[1]*ne[2]-mt[2]*ne[1],mt[2]*ne[0]-mt[0]*ne[2],mt[0]*ne[1]-mt[1]*ne[0]],Ee=Math.hypot(...Jt)||1;Jt=Jt.map(Ue=>Ue/Ee);let te=[lt,ot,wt,yt].map(Ue=>u.vert(Ue[0],Ue[1],Ue[2],Jt[0],Jt[1],Jt[2],zt));u.quad(te[0],te[1],te[2],te[3])};for(let lt=0;lt<W;lt++){let ot=v.len*lt/W,wt=v.len*(lt+1)/W,yt=lt%2?an("#1c1c20"):an("#ffc21a");st(it(ot,-B,pt(ot)),it(ot,B,pt(ot)),it(wt,B,pt(wt)),it(wt,-B,pt(wt)),yt),st(it(ot,B,0),it(wt,B,0),it(wt,B,pt(wt)),it(ot,B,pt(ot)),an("#2a2a30")),st(it(wt,-B,0),it(ot,-B,0),it(ot,-B,pt(ot)),it(wt,-B,pt(wt)),an("#2a2a30"))}st(it(v.len,B,0),it(v.len,-B,0),it(v.len,-B,v.h),it(v.len,B,v.h),an("#c9252b"))}if(u.vc){let v=new ae(u.build(),new qe({vertexColors:!0,roughness:.6}));v.castShadow=!0,v.receiveShadow=!0,i.group.add(v)}}{let u=new Ye;u.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),u.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let v=new Ye;v.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),v.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),v.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let w=[],M=[];for(let H of i.roads){if(H.surface==="dirt")continue;let B=H.width/2+1.2;for(let G=0;G<H.m;G+=6){let W=H.pts[G],it=H.pts[(G+1)%H.m],pt=it.x-W.x,st=it.z-W.z,lt=Math.hypot(pt,st)||1,ot=-st/lt,wt=pt/lt;for(let yt of[-1,1])w.push([W.x+ot*B*yt,H.ys[G],W.z+wt*B*yt,Math.atan2(-wt*yt,ot*yt)]);G%24===0&&(H.id.startsWith("town")||H.id==="auto"||H.id==="hwy"&&G%48===0)&&M.push([W.x+ot*(B+.8),H.ys[G],W.z+wt*(B+.8),Math.atan2(wt,-ot)])}}let R=(H,B,G,W)=>{let it=new mi(H.build(),G,B.length),pt=new Ze;return B.forEach((st,lt)=>{pt.position.set(st[0],st[1],st[2]),pt.rotation.set(0,st[3],0),pt.updateMatrix(),it.setMatrixAt(lt,pt.matrix)}),it.castShadow=W,it.frustumCulled=!1,i.group.add(it),it},N=new qe({vertexColors:!0,roughness:.7,metalness:.2});R(u,w,N,!1),i.lampMesh=R(v,M,N,!1),i.lamps=M}t(.45,"Planting trees"),await Sr();let xt=24,Ft=(u,v)=>Math.floor(u/xt)*8192+Math.floor(v/xt);function At(u,v,w,M){let R=Ft(u,v),N=i.colliders.get(R);N||i.colliders.set(R,N=[]),N.push([u,v,w,M?1:0])}i.collide=function(u,v,w,M){M.n=0;for(let R=-1;R<=1;R++)for(let N=-1;N<=1;N++){let H=i.colliders.get(Ft(u+R*xt,v+N*xt));if(H)for(let B of H){let G=u-B[0],W=v-B[1],it=Math.hypot(G,W),pt=B[2]+w;if(it<pt&&it>.001)return M.n++,M.x=G/it,M.z=W/it,M.pen=pt-it,M.tree=B[3],!0}}return!1};let X=ni(777),ut=new Ye,Ct=new Ye,O=new Ye,gt=new Ye,ft=new Ye,kt=new Ye;ut.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let u=0;u<4;u++)ut.cyl(0,1.6+u*1.9,0,2.5-u*.5,.15,3.6,7,u%2?"#2e5a34":"#386840");Ct.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Ct.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Ct.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Ct.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),O.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let u=0;u<7;u++){let v=u/7*Re;for(let w=0;w<3;w++){let M=.8+w*.9,R=7.4-w*.45;O.box(Math.cos(v)*M,R,Math.sin(v)*M,1.8,.07,.5,-v,"#3f8a3f")}}kt.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),kt.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),gt.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),gt.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),ft.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),ft.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Nt=new qe({vertexColors:!0,roughness:.92,metalness:0}),Gt={value:0};i.treeTime=Gt,Nt.onBeforeCompile=u=>{u.uniforms.uTime=Gt,u.vertexShader=`uniform float uTime;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Nt;let q={pine:[ut,1],broad:[Ct,.9],palm:[O,1],cyp:[kt,1],bush:[gt,1],rock:[ft,1]},oe=400,Et=new Map,jt=e==="low"?.45:e==="med"?.75:1;function ie(u,v,w,M,R,N){let H=Math.floor((v+1650)/oe),B=Math.floor((w+1650)/oe),G=H*100+B,W=Et.get(G);W||Et.set(G,W={}),(W[u]=W[u]||[]).push([v,w,M,R,N])}let Ot=(u,v,w)=>{let M=Ht(u,v);return M.road>=0&&M.d<M.hw+w},Ne=Math.round(14e3*jt),un=0;for(let u=0;u<Ne;u++){let v=(X()*2-1)*1550,w=(X()*2-1)*1550,M=It(v,w);if(M<1.6||Ot(v,w,8))continue;let R=!0;for(let pt of i.plateaus)if(Yi(v-pt.x,w-pt.z)<pt.r*.8&&X()<.96){R=!1;break}if(!R)continue;let N=It(v+3,w);if(Math.abs(N-M)/3>.7){X()<.5&&M>20&&ie("rock",v,w,.8+X()*1.6,X()*Re,.8+X()*.4);continue}let B=n.fbm(v*.004+40,w*.004,3)*.5+.5,G=X(),W=null;if(M<11)G<.08*(1.2-M/11)?W="palm":G<.2&&(W="bush");else if(M<120){let pt=on(.42,.62,B);G<.62*pt+.03?W=B>.55&&G<.18?"cyp":X()<.45?"pine":"broad":G<.62*pt+.12?W="bush":G>.995&&(W="rock")}else M<230&&(G<.22*on(230,120,M)+.02?W="pine":G>.97&&(W="rock"));if(!W)continue;let it=W==="bush"?.7+X()*.9:W==="rock"?.7+X()*1.8:.85+X()*.65;ie(W,v,w,it,X()*Re,.82+X()*.3),un++,W==="pine"||W==="broad"||W==="palm"||W==="cyp"?At(v,w,.55*it,!0):W==="rock"&&At(v,w,1.2*it,!1)}function En(){let u=new Ze,v=new qt,w={};for(let[M,R]of Et)for(let N in R){let H=R[N],[B]=q[N],G=new mi(w[N]||(w[N]=B.build()),Nt,H.length);H.forEach((W,it)=>{let[pt,st,lt,ot,wt]=W;u.position.set(pt,It(pt,st)-.15,st),u.rotation.set(0,ot,0),u.scale.set(lt,lt*(.9+(wt-.8)*.5),lt),u.updateMatrix(),G.setMatrixAt(it,u.matrix),v.setRGB(wt,wt*(.95+ot%1*.1),wt*.95),G.setColorAt(it,v)}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),G.computeBoundingSphere(),G.castShadow=N!=="bush",G.receiveShadow=!1,i.group.add(G)}}i.treeCount=un,t(.62,"Building the town"),await Sr();let li=Xn(128,128,(u,v,w)=>{u.fillStyle="#fff",u.fillRect(0,0,v,w);for(let M=0;M<2;M++)for(let R=0;R<2;R++)u.fillStyle="#34445a",u.fillRect(14+M*56,22+R*56,34,34),u.fillStyle="#4a6080",u.fillRect(16+M*56,24+R*56,30,14),u.fillStyle="#e8e4da",u.fillRect(12+M*56,56+R*56-1,38,4)}),bn=Xn(128,128,(u,v,w)=>{u.fillStyle="#000",u.fillRect(0,0,v,w);let M=ni(3);for(let R=0;R<2;R++)for(let N=0;N<2;N++)M()<.55&&(u.fillStyle="#ffd68a",u.fillRect(16+R*56,24+N*56,30,30))}),Bn=new qe({vertexColors:!0,map:li,emissiveMap:bn,emissive:new qt("#ffcf88"),emissiveIntensity:0,roughness:.85}),fs=new qe({vertexColors:!0,roughness:.8});i.mats.windows=Bn;let vi=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],zn=["#b4533a","#a64a34","#c0603f","#8c4030"];i.items.land=[];let Pi=new Ye,nn=new Ye,Rn=[];function We(u,v,w,M,R,N){{let pt=Math.cos(N),st=Math.sin(N),lt=4;for(let ot=-1;ot<=1;ot+=.5)for(let wt=-1;wt<=1;wt+=.5){let yt=ot*(w/2+lt),zt=wt*(M/2+lt),mt=i.near(u+yt*pt+zt*st,v-yt*st+zt*pt);if(mt.road>=0&&mt.d<mt.hw+2.5)return!1}}let H=It(u,v),B=R*3.3+.6,G=vi[X()*vi.length|0],W=zn[X()*zn.length|0];Pi.box(u,H+B/2-.3,v,w,B,M,N,G,6.6),nn.roof(u,H+B-.35,v,w,M,2+X()*1.4,N,W,.45),Rn.push([u,v,w,M,N]);{let pt=Math.cos(N),st=Math.sin(N),lt=(zt,mt)=>[u+zt*pt+mt*st,v-zt*st+mt*pt],ot=["#c9252b","#2f6fb0","#2e8b57","#e0a21b","#8a3cff"],wt=ot[X()*ot.length|0];if(w>11&&R>=1)for(let zt of[-1,1]){let[mt,ne]=lt(0,zt*(M/2+.9));nn.box(mt,H+3.3,ne,w*.8,.22,1.9,N,wt)}let yt=lt(w*.22,M*.12);if(nn.box(yt[0],H+B+.9,yt[1],1.1,3.2,1.1,N,"#6b5a50"),R>=3){let zt=lt(-w*.2,-M*.15);nn.box(zt[0],H+B+.7,zt[1],2.6,1.6,2.6,N,"#7d7f86"),nn.cyl(zt[0]+2.4,H+B,zt[1],1.1,1.1,2.2,10,"#9a7a52")}}let it=Math.max(1,Math.round(Math.max(w,M)/8));for(let pt=0;pt<it;pt++){let st=(pt+.5)/it-.5,lt=Math.cos(N)*(w>=M?st*w:0)+Math.sin(N)*(w>=M?0:st*M),ot=-Math.sin(N)*(w>=M?st*w:0)+Math.cos(N)*(w>=M?0:st*M);At(u+lt,v+ot,Math.min(w,M)*.5+1.5,!1)}}{let u=Math.cos(l.rot),v=Math.sin(l.rot),w=(G,W)=>[l.x+G*u-W*v,l.z+G*v+W*u],M=[-D,-60,170,D],R=[-C,0,C];for(let G=0;G<M.length-1;G++)for(let W=0;W<R.length-1;W++){let it=M[G]+15,pt=M[G+1]-15,st=R[W]+15,lt=R[W+1]-15;for(let ot=it;ot<pt-14;ot+=24+X()*8)for(let wt of[st+8,lt-8]){if(X()<.12)continue;let[yt,zt]=w(ot+11,wt);We(yt,zt,16+X()*6,12+X()*5,1+(X()*4|0),-l.rot)}for(let ot=st+28;ot<lt-30;ot+=24+X()*8)for(let wt of[it+8,pt-8]){if(X()<.15)continue;let[yt,zt]=w(wt,ot+11);We(yt,zt,12+X()*4,16+X()*6,1+(X()*4|0),-l.rot)}if(X()<.7){let[ot,wt]=w((it+pt)/2,(st+lt)/2);for(let yt=0;yt<5;yt++){let zt=ot+(X()-.5)*30,mt=wt+(X()-.5)*20;ie("broad",zt,mt,.8+X()*.4,X()*Re,.9),At(zt,mt,.6,!0)}}}let[N,H]=w(55,108),B=It(N,H);Pi.box(N,B+17,H,8,34,8,0,"#e4d4b2",8),nn.roof(N,B+34,H,8,8,7,0,"#9a3f2c",.6),nn.box(N,B+30.5,H,5,3,5,0,"#b8a888"),At(N,H,6,!1),i.items.tower=[N,H]}for(let u=0;u<26;u++)for(let v=0;v<30;v++){let w=X()*Re,M=300+X()*950,R=Math.cos(w)*M,N=Math.sin(w)*M,H=It(R,N);if(!(H<9||H>90||Ot(R,N,20))&&!i.plateaus.some(B=>Yi(R-B.x,N-B.z)<B.r+40)&&!(Math.abs(It(R+6,N)-H)>2||Math.abs(It(R,N+6)-H)>2)){We(R,N,11+X()*4,8+X()*3,1+(X()<.3?1:0),X()*Re);for(let B=0;B<4;B++)ie("cyp",R+12+B*4,N+12,1,0,1);break}}{let u=Math.cos(l.rot),v=Math.sin(l.rot),w=(N,H)=>[l.x+N*u-H*v,l.z+N*v+H*u],M=[-D,-60,170,D],R=[-C,0,C];for(let N=0;N<3;N++)for(let H=0;H<2;H++){let B=M[N]+50,G=M[N+1]-50,W=R[H]+55,it=R[H+1]-55,pt=N===1?1:0;for(let st=B;st<G-10;st+=34+X()*8)for(let lt=W;lt<it-10;lt+=36+X()*8){if(X()<.15)continue;let[ot,wt]=w(st+8,lt+8);Math.hypot(ot-i.items.tower[0],wt-i.items.tower[1])<26||We(ot,wt,15+X()*8,14+X()*8,pt?3+(X()*6|0):1+(X()*4|0),-l.rot)}}{let[N,H]=w(55,-108),B=It(N,H);nn.cyl(N,B,H,7.5,7.5,.9,24,"#bdb6a6"),nn.cyl(N,B+.9,H,6.4,6.4,.2,24,"#4a9bd0"),nn.cyl(N,B,H,1.6,1,3.6,12,"#cfc8b8"),nn.cyl(N,B+3.4,H,3.2,3.2,.4,16,"#cfc8b8"),nn.cyl(N,B+3.8,H,.5,.2,1.6,8,"#cfc8b8"),At(N,H,8.5,!1),i.items.land.push({id:"fountain",name:"Piazza della Fontana",x:N,z:H})}for(let N of i.roads)if(N.id.startsWith("town"))for(let H=4;H<N.m-2;H+=6){let B=N.pts[H],G=N.pts[(H+1)%N.m],W=G.x-B.x,it=G.z-B.z,pt=Math.hypot(W,it)||1,st=-it/pt,lt=W/pt,ot=N.width/2+4.2;for(let wt of[-1,1]){let yt=B.x+st*ot*wt,zt=B.z+lt*ot*wt;Rn.some(mt=>Math.abs(mt[0]-yt)<14&&Math.abs(mt[1]-zt)<14&&(()=>{let ne=yt-mt[0],Jt=zt-mt[1],Ee=Math.cos(mt[4]),te=Math.sin(mt[4]);return Math.abs(ne*Ee-Jt*te)<mt[2]/2+1.5&&Math.abs(ne*te+Jt*Ee)<mt[3]/2+1.5})())||(X()<.7?(ie("broad",yt,zt,.65+X()*.25,X()*Re,.9),At(yt,zt,.5,!0)):nn.box(yt,It(yt,zt)+.5,zt,.5,.9,2.2,Math.atan2(st,lt),"#6b4a2e"))}}}{let u=[.07,.19,.31,.46,.62,.78,.9];for(let v of u){let w=Math.floor(v*f.m),M=f.pts[w],R=f.pts[(w+3)%f.m],N=R.x-M.x,H=R.z-M.z,B=Math.hypot(N,H)||1,G=N/B,W=H/B,it=-M.x,pt=-M.z,st=Math.hypot(it,pt)||1,lt=-W,ot=G;lt*it+ot*pt<0&&(lt=-lt,ot=-ot);let wt=Math.atan2(G,W),yt=0;for(let zt=-4;zt<=4&&yt<12;zt++)for(let mt of[0,1]){let ne=24+mt*22+X()*6,Jt=M.x+G*zt*17+lt*ne,Ee=M.z+W*zt*17+ot*ne,te=It(Jt,Ee);if(te<4||te>95||i.plateaus.some(je=>Yi(Jt-je.x,Ee-je.z)<je.r+30)||Math.abs(It(Jt+7,Ee)-te)>2.4||Math.abs(It(Jt,Ee+7)-te)>2.4||X()<.18)continue;let Ue=Rn.length;We(Jt,Ee,8+X()*5,8+X()*4,1+(X()<.35?1:0),wt+(X()-.5)*.25),Rn.length>Ue&&(yt++,X()<.6&&ie("cyp",Jt+6,Ee+6,.9,0,1))}yt>2&&i.items.land.push({id:"vil"+v,name:["Borgo Rosa","San Dueck","Porto Vecchio","Casa Mare","Le Dune","Villa Sole","Monte Alto"][u.indexOf(v)],x:M.x+lt*40,z:M.z+ot*40})}}{let u=new Ye;for(let M of[.14,.4,.68,.86]){let R=Math.floor(M*f.m),N=f.pts[R],H=f.pts[(R+3)%f.m],B=H.x-N.x,G=H.z-N.z,W=Math.hypot(B,G)||1,it=B/W,pt=G/W,st=Math.atan2(it,pt),lt=-pt,ot=it;lt*-N.x+ot*-N.z<0&&(lt=-lt,ot=-ot);let wt=f.width/2+16,yt=N.x+lt*wt,zt=N.z+ot*wt,mt=It(yt,zt);if(mt<4||Math.abs(It(yt+8,zt)-mt)>2||Math.abs(It(yt,zt+8)-mt)>2)continue;let ne=Math.cos(st),Jt=Math.sin(st),Ee=(te,Ue)=>[yt+te*ne+Ue*Jt,zt-te*Jt+Ue*ne];{let te=f.width/2,Ue=te+(wt-te)/2+4,je=N.x+lt*Ue,Cn=N.z+ot*Ue;u.box(je,mt+.1,Cn,wt-te+8,.34,24,st,"#4a4c52")}for(let[te,Ue]of[[-7,-3],[7,-3],[-7,3],[7,3]]){let[je,Cn]=Ee(te,Ue);u.box(je,mt+2.6,Cn,.5,5.2,.5,st,"#e8e8e8")}u.box(yt,mt+5.4,zt,17,.5,9,st,"#e8e8e8"),u.box(yt,mt+5.75,zt,17.2,.3,9.2,st,"#c9252b");for(let te of[-3.5,3.5]){let[Ue,je]=Ee(te,0);u.box(Ue,mt+.6,je,.9,1.2,1.8,st,"#d8d8d8"),u.box(Ue,mt+1,je,.95,.5,1.4,st,"#e0a21b")}{let[te,Ue]=Ee(0,11);u.box(te,mt+2,Ue,14,4,6,st,"#e9e1cc"),u.box(te,mt+4.2,Ue,14.6,.5,6.6,st,"#c9252b"),u.box(te,mt+1.4,Ue-0,12,1.6,.2+6.05,st,"#4a6a88"),At(te,Ue,6,!1)}{let[te,Ue]=Ee(-12,0);u.box(te,mt+5,Ue,.5,10,.5,st,"#555"),u.box(te,mt+10,Ue,3,3.4,.5,st,"#c9252b")}i.items.land.push({id:"gas"+M,name:"Stazione di servizio",x:yt,z:zt})}let v=["#f2c230","#2f6fb0","#c9252b","#2e8b57","#ff7a1a","#8a3cff"];for(let M=0;M<18;M++){let R=(M+.37)/18,N=Math.floor(R*f.m),H=f.pts[N],B=f.pts[(N+3)%f.m],G=B.x-H.x,W=B.z-H.z,it=Math.hypot(G,W)||1,pt=G/it,st=W/it,lt=Math.atan2(pt,st),ot=-st,wt=pt;X()<.5&&(ot=-ot,wt=-wt);let yt=f.width/2+7+X()*3,zt=H.x+ot*yt,mt=H.z+wt*yt,ne=It(zt,mt);if(ne<3||Ot(zt,mt,3.5))continue;let Jt=v[X()*v.length|0],Ee=lt+Math.PI/2;u.box(zt,ne+3,mt,.4,6,.4,0,"#444"),u.box(zt,ne+7.2,mt,9,4.2,.35,lt+(ot*st-wt*pt>0,0),"#2a2d34"),u.box(zt,ne+7.2,mt,8.4,3.6,.4,lt,Jt),u.box(zt,ne+7.2,mt,5,.5,.45,lt,"#fff")}{let M=Math.PI*.55,R=1700;for(;R>300&&!(r(Math.cos(M)*R,Math.sin(M)*R)>=1);R-=3);let N=Math.cos(M)*(R-60),H=Math.sin(M)*(R-60),B=M+Math.PI/2,G=["#c9252b","#2f6fb0","#e0a21b","#2e8b57","#d8d8d0","#8a3cff"],W=Math.cos(B),it=Math.sin(B),pt=(lt,ot)=>[N+lt*W+ot*it,H-lt*it+ot*W],st=It(N,H);if(st>1&&!Ot(N,H,40)){for(let wt=0;wt<6;wt++)for(let yt=0;yt<3;yt++){let zt=(X()*3|0)+1;for(let mt=0;mt<zt;mt++){let[ne,Jt]=pt(wt*6.4-16,yt*2.9-8);u.box(ne,st+1.4+mt*2.7,Jt,6.1,2.6,2.5,B,G[X()*G.length|0])}}At(...pt(0,-6),14,!1);for(let wt of[-1,1]){let[yt,zt]=pt(-22,wt*9);u.box(yt,st+9,zt,1,18,1,B,"#f2c230")}let[lt,ot]=pt(-22,0);u.box(lt,st+18,ot,1.2,1.2,28,B+Math.PI/2,"#f2c230"),i.items.land.push({id:"harbour",name:"Porto Container",x:N,z:H})}}let w=new ae(u.build(),new qe({vertexColors:!0,roughness:.7}));w.castShadow=!0,w.receiveShadow=!0,i.group.add(w)}let ci=new ae(Pi.build(),Bn);ci.castShadow=!0,ci.receiveShadow=!0,i.group.add(ci),fs.side=Tn;let Ii=new ae(nn.build(),fs);Ii.castShadow=!0,i.group.add(Ii),En(),t(.75,"Raising landmarks"),await Sr();let ke=new Ye,Jn=[];{let v=1700;for(;v>300&&!(r(Math.cos(.25)*v,Math.sin(.25)*v)>=5);v-=3);let w=Math.cos(.25)*(v-6),M=Math.sin(.25)*(v-6),R=Math.max(It(w,M),3);for(let N=0;N<6;N++)ke.cyl(w,R+N*6.5,M,5.2-N*.42,4.8-N*.42,6.5,12,N%2?"#f4f4f0":"#c9252b");ke.cyl(w,R+39,M,4.2,4.2,1,12,"#2a2a30"),ke.cyl(w,R+40,M,2.6,2.6,4,12,"#ffe9a0"),ke.cyl(w,R+44,M,4,.2,2.4,12,"#c9252b"),At(w,M,5.5,!1),i.items.lighthouse=[w,R+42,M],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:w,z:M})}{let u=0,v=0,w=-1;for(let R=0;R<4e3;R++){let N=(X()-.5)*700,H=(X()-.5)*700,B=r(N,H);B>w&&(w=B,u=N,v=H)}let M=w;for(let R=0;R<10;R++){let N=6-R*.45;ke.box(u,M+R*5+2.5,v,N,5,N,0,R%2?"#dcdcdc":"#c9252b")}ke.cyl(u,M+50,v,.4,.1,14,6,"#aaaaaa"),ke.box(u+6,M+1.5,v,7,3,7,.3,"#8a8478"),At(u,v,4,!1),i.items.tower2=[u,M+62,v],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:u,z:v}),i.items.summit=[u,M,v]}for(let u=0;u<400;u++){let v=X()*Re,w=500+X()*600,M=Math.cos(v)*w,R=Math.sin(v)*w,N=It(M,R);if(!(N<25||N>80||Ot(M,R,25)||Math.abs(It(M+8,R)-N)>3)){ke.cyl(M,N,R,4.2,2.6,11,10,"#efe6d2"),ke.cyl(M,N+11,R,3.2,.1,3.2,10,"#8c4030"),At(M,R,4.5,!1),i.items.windmill=[M,N+9,R],i.items.land.push({id:"windmill",name:"Il Mulino",x:M,z:R});break}}{for(let N=0;N<600;N++){let H=X()*Re,B=700+X()*400,G=Math.cos(H)*B,W=Math.sin(H)*B,it=It(G,W);if(!(it<30||it>70||Ot(G,W,30)||Math.abs(It(G+14,W)-it)>2||Math.abs(It(G,W+14)-it)>2)){We(G,W,26,14,3,.4),ke.box(G+17,it+1,W+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:G,z:W});break}}let u=Math.PI*.55,v=1700;for(;v>300&&!(r(Math.cos(u)*v,Math.sin(u)*v)>=1);v-=3);let w=Math.cos(u)*v,M=Math.sin(u)*v,R=Math.atan2(Math.sin(u),Math.cos(u));for(let N=0;N<14;N++)ke.box(w+Math.cos(u)*N*3,1,M+Math.sin(u)*N*3,3,.4,5,-R+Math.PI/2,"#8a6a46"),N%3===0&&ke.cyl(w+Math.cos(u)*N*3+2,-1,M+Math.sin(u)*N*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:w,z:M})}let $i=new ae(ke.build(),new qe({vertexColors:!0,roughness:.75}));if($i.castShadow=!0,$i.receiveShadow=!0,i.group.add($i),i.items.windmill){let u=new Ye;for(let N=0;N<4;N++){let H=N*Math.PI/2;u.box(Math.cos(H)*5,Math.sin(H)*5,0,1.2,9,.15,0,"#f3ecd8")}let v=new ae(u.build(),new qe({vertexColors:!0})),[w,M,R]=i.items.windmill;v.position.set(w,M,R+3.4),i.group.add(v),i.windmillBlades=v}{let u=new Ye,v=E.pts[0],w=E.pts[3],M=w.x-v.x,R=w.z-v.z,N=Math.atan2(M,R),H=E.ys[0],B=Math.cos(N),G=-Math.sin(N),W=E.width/2+3;for(let yt of[-1,1])u.box(v.x+B*W*yt,H+4.5,v.z+G*W*yt,1.2,9,1.2,N,"#2a2d34");u.box(v.x,H+9.2,v.z,W*2+1.2,1.8,1.4,N,"#c9252b"),u.box(v.x,H+8.2,v.z,W*2+1,.4,1.2,N,"#f4f4f0");for(let yt=0;yt<3;yt++){let zt=E.pts[12+yt*9].x,mt=E.pts[12+yt*9].z}let it=E.pts[10],pt=E.pts[11],st=Math.atan2(pt.x-it.x,pt.z-it.z),lt=Math.cos(st),ot=-Math.sin(st);for(let yt=0;yt<6;yt++)u.box(it.x+lt*(-W-12-yt*2.2),H+1+yt*1.3,it.z+ot*(-W-12-yt*2.2),2.2,2+yt*1.3,46,st,yt%2?"#2f5fa8":"#c9252b");let wt=new ae(u.build(),new qe({vertexColors:!0,roughness:.6}));wt.castShadow=!0,i.group.add(wt),i.startGantry=[v.x,H,v.z];for(let yt=0;yt<6;yt++)for(let zt=0;zt<46;zt+=2);At(it.x+lt*(-W-16),it.z+ot*(-W-16),6,!1)}let Li=(()=>{let v=new Float32Array(65536),w=Yl(31);for(let B=0;B<256;B++)for(let G=0;G<256;G++){let W=G/256*Re,it=B/256*Re;v[B*256+G]=w.fbm(Math.cos(W)*2.2+5,Math.sin(W)*2.2+Math.cos(it)*2.2,4)+w.fbm(Math.sin(it)*2.6,Math.cos(it)*2.6+Math.sin(W)*1.7,3)*.6}let M=document.createElement("canvas");M.width=M.height=256;let R=M.getContext("2d"),N=R.createImageData(256,256);for(let B=0;B<256;B++)for(let G=0;G<256;G++){let W=v[B*256+(G+1)%256]-v[B*256+(G+256-1)%256],it=v[(B+1)%256*256+G]-v[(B+256-1)%256*256+G],pt=Math.hypot(W*6,it*6,1),st=(B*256+G)*4;N.data[st]=(W*6/pt*.5+.5)*255,N.data[st+1]=(it*6/pt*.5+.5)*255,N.data[st+2]=(1/pt*.5+.5)*255,N.data[st+3]=255}R.putImageData(N,0,0);let H=new Ss(M);return H.wrapS=H.wrapT=ns,H.repeat.set(220,220),H.anisotropy=8,H})(),ps=Li.clone();ps.repeat.set(70,70),ps.needsUpdate=!0;let Zi=new ss({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:Li,normalScale:new Zt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Yn=new ae(new Wn(14e3,14e3),Zi);Yn.rotation.x=-Math.PI/2,Yn.position.y=$l,Yn.receiveShadow=!0,i.group.add(Yn),i.sea=Yn,i.mats.sea=Zi,i.seaTex=[Li,ps];let hi=new ae(new Wn(14e3,14e3),new Qe({color:535360}));hi.rotation.x=-Math.PI/2,hi.position.y=-60,i.group.add(hi),t(.9,"Placing the events"),await Sr();{let u=Math.floor(f.m*.285),v=f.pts[u],w=f.pts[u+3];i.spawn={x:v.x,z:v.z,yaw:Math.atan2(w.x-v.x,w.z-v.z)}}i.size=Kt,i.near=Ht;{let u={};for(let[v,w]of i.colliders){let M=w.filter(R=>{let N=i.near(R[0],R[1]);return!(N.road>=0&&N.d<N.hw+R[2]+2.2)});M.length?u[v]=M:i.colliders.delete(v),M.length&&i.colliders.set(v,M)}}return i.addCollider=At,i}var ln=s=>new qt(s),c_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",h_=`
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
}`;function $d(s,t){let e={uSun:{value:new Y(0,1,0)},uMoon:{value:new Y(0,-1,0)},uZen:{value:ln("#2f6fc4")},uHor:{value:ln("#9cc7ee")},uCloudLit:{value:ln("#ffffff")},uCloudDark:{value:ln("#8a94a8")},uSunCol:{value:ln("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new rn({uniforms:e,vertexShader:c_,fragmentShader:h_,side:_n,depthWrite:!1,depthTest:!1,fog:!1}),i=new ae(new hr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new ys,a=new ae(new hr(100,32,16),n);r.add(a);let o=new _r(t),l=null,c="",h={night:[ln("#03050d"),ln("#080d1c")],dusk:[ln("#27386a"),ln("#ff8a52")],day:[ln("#2a68c0"),ln("#a6cdf0")]};function p(m,d,f,g,x,_){e.uTime.value+=g;let S=(m-6)/24*Re,I=Math.cos(S),E=Math.sin(S),D=new Y(I*.82,E,I*.57).normalize(),C=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let y=on(-.06,.32,C),A=ce(1-Math.abs(C-.02)/.2,0,1),z=1-on(-.22,.02,C),P=new qt().copy(h.night[0]).lerp(h.dusk[0],1-z).lerp(h.day[0],y),k=new qt().copy(h.night[1]).lerp(h.dusk[1],ce(1-z,0,1)*(1-y*.55)).lerp(h.day[1],y);k.lerp(ln("#ff7f45"),A*.45*(1-f*.7));let V=ln("#7d8794").multiplyScalar(.25+.75*y);P.lerp(V,f*.75),k.lerp(V.clone().multiplyScalar(1.15),f*.8),e.uZen.value.copy(P),e.uHor.value.copy(k),e.uNight.value=z,e.uCloud.value=d,e.uRain.value=f,e.uSunCol.value.copy(ln("#ffe6b8")).lerp(ln("#ff9a55"),ce(1-C*3.2,0,1)),e.uCloudLit.value.copy(ln("#ffffff")).lerp(ln("#ffb27a"),A*.8).multiplyScalar(.15+.85*y+.12*z),e.uCloudDark.value.copy(ln("#7e889c")).lerp(ln("#6a4a5a"),A*.5).multiplyScalar(.12+.88*y+.05*z),i.position.copy(x);let J=Math.round(m*3)+"|"+Math.round(f*4)+"|"+Math.round(d*3);if(_||J!==c){c=J;let F=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,F&&F.dispose()}return{sun:D,e:C,day:y,dusk:A,night:z,zen:P,hor:k}}return{update:p,uniforms:e,dome:i}}function Zd(s,t,e){let n=new oa(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new ia(11192575,4866096,.35);s.add(a),s.fog=new Vr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=As;let o=150/i,l=new Y;function c(h,p,m){let d=h.e>-.1,f=d?h.sun:h.sun.clone().multiplyScalar(-1),g=3.4*on(-.04,.3,h.e)*(1-p*.65),x=.95*h.night*(1-p*.4);n.intensity=Math.max(g,x)+1e-4,n.color.copy(ln("#fff0d6")).lerp(ln("#ff9d5c"),ce(1-h.e*3.4,0,1)*(d?1:0)).lerp(ln("#9db6ff"),h.night*.8),l.copy(m),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(f,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-p*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(ln("#ffffff"),.45),a.groundColor.copy(ln("#4a4030")).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-p*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=Fe(150,40,p),s.fog.far=Fe(2600,700,p)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var u_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,d_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",Pa=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new Xe;i.setAttribute("position",new $e(this.pos,3).setUsage(us)),i.setAttribute("aSize",new $e(this.size,1).setUsage(us)),i.setAttribute("aAlpha",new $e(this.alpha,1).setUsage(us)),i.setAttribute("aColor",new $e(this.color,3).setUsage(us)),this.uniforms={uScale:{value:600}},this.mat=new rn({uniforms:this.uniforms,vertexShader:u_,fragmentShader:d_,transparent:!0,depthWrite:!1,blending:n?Nn:cs}),this.pts=new $r(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,p,m=0,d=1){let f=this.head;this.head=(this.head+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=n,this.vel[f*3]=i,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.life[f]=o,this.max_[f]=o,this.s0[f]=l,this.s1[f]=c,this.a0[f]=p,this.grav[f]=m,this.drag[f]=d,this.color[f*3]=h[0],this.color[f*3+1]=h[1],this.color[f*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Fe(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},Zl=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new Xe;i.setAttribute("position",new $e(this.p,3).setUsage(us)),i.setAttribute("color",new $e(this.c,4).setUsage(us)),i.setIndex(n),this.geo=i,this.mesh=new ae(i,new Qe({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,p=h*12,m=h*16;this.head=(h+1)%this.max;let d=-c.hz*o,f=c.hx*o,g=-a*o,x=r*o;this.p.set([c.x-d,c.y+.04,c.z-f,c.x+d,c.y+.04,c.z+f,e-g,n+.04,i-x,e+g,n+.04,i+x],p);for(let _=0;_<4;_++)this.c[m+_*4]=.02,this.c[m+_*4+1]=.02,this.c[m+_*4+2]=.03,this.c[m+_*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function Jd(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=ni(5);for(let c=0;c<t;c++){let h=i()*44,p=i()*44,m=i()*44;e.set([h,p,m,h,p,m],c*6),n[c*2]=0,n[c*2+1]=1}let r=new Xe;r.setAttribute("position",new $e(e,3)),r.setAttribute("aEnd",new $e(n,1));let a={uTime:{value:0},uCam:{value:new Y},uRain:{value:0},uVel:{value:new Y}},o=new rn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new Yr(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,p,m){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=p,a.uVel.value.copy(m),l.visible=p>.03}}}function Qd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let p=s[h],m=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,p=[];for(let m=0;m<s.length;++m){let d=s[m].index;for(let f=0;f<d.count;++f)p.push(d.getX(f)+h);h+=s[m].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Kd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<p;++m){let d=[];for(let g=0;g<a[h].length;++g)d.push(a[h][g][m]);let f=Kd(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Kd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $e(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let m=0,d=h.count;m<d;m++)for(let f=0;f<e;f++){let g=h.getComponent(m,f);o.setComponent(m+p,f,g)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Fn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],tf=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],ef=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],Ia=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),Ch=(s,t)=>s.speed*Ia(t||[]).eng;var cn={};function f_(){if(cn.ok)return cn;let s=(e,n)=>{let i=new jn(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};cn.tireM=new qe({color:1381655,roughness:.92,metalness:0}),cn.rimM=new qe({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),cn.discM=new qe({color:526346,roughness:.5,metalness:.4}),cn.glassM=new ss({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),cn.trimM=new ea({vertexColors:!0}),cn.headM=new Qe({color:new qt(1.6,1.55,1.3),toneMapped:!1}),cn.arch=new Qe({color:328966}),cn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new Zt(o,l*n));n<0&&r.reverse();let a=new jr(r,i);return a.rotateZ(-Math.PI/2),a};return cn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(cn.wg[a])return cn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),p=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],m=r?5:6;for(let x=0;x<m;x++){let _=new Gi(l*.34,o*.82,o*(r?.2:.14));_.translate(i*l*.72,o*.5,0),_.rotateX(x/m*Re),p.push(_)}let d=new jn(o*.2,o*.2,l*.3,14);d.rotateZ(Math.PI/2),d.translate(i*l*.9,0,0),p.push(d);let f=Qd(p.map(x=>{let _=x.index?x.toNonIndexed():x;return _.deleteAttribute("uv"),_})),g=new jn(o*.82,o*.82,.035,26);return g.rotateZ(Math.PI/2),g.translate(-i*l*.1,0,0),cn.wg[a]={tire:c,rim:f,disc:g},cn.wg[a]},cn.rubber=new qe({color:1710620,roughness:.9,metalness:0}),cn.alloy=new qe({color:12173514,roughness:.22,metalness:.95,side:Tn}),cn.caliper=new qe({color:14163996,roughness:.5,metalness:.2}),cn.discM=new qe({color:5593182,roughness:.45,metalness:.8}),cn.archIn=new Qe({color:328966,side:_n}),cn.glow=Xn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),cn.beam=Xn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),cn.ok=!0,cn}function Kl(s,t,e={}){let n=f_(),i=new An,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,p=!!e.ghost,m=p?new Qe({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new ss({color:new qt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),d=c*.86,f=l*.56,g=s.spoiler>=3,x=(Vt,ee,Kt)=>{let Te=(ge,_e,ve,Ce)=>{let Se=ee[ge],Bt=ee[_e],we=ee[ve],pe=ee[Ce],$=Bt[0]-Se[0],gn=Bt[1]-Se[1],ze=Bt[2]-Se[2],Oe=pe[0]-Se[0],at=pe[1]-Se[1],he=pe[2]-Se[2],$t=gn*he-ze*at,Qt=ze*Oe-$*he,L=$*at-gn*Oe,T=Math.hypot($t,Qt,L)||1;$t/=T,Qt/=T,L/=T;let Q=(Se[0]+we[0])/2,Pt=(Se[1]+we[1])/2,xt=(Se[2]+we[2])/2,Ft=ee.reduce((Ct,O)=>Ct+O[0],0)/8,At=ee.reduce((Ct,O)=>Ct+O[1],0)/8,X=ee.reduce((Ct,O)=>Ct+O[2],0)/8;(Q-Ft)*$t+(Pt-At)*Qt+(xt-X)*L<0&&($t=-$t,Qt=-Qt,L=-L,[_e,Ce]=[Ce,_e]);let ut=[ge,_e,ve,Ce].map(Ct=>Vt.vert(ee[Ct][0],ee[Ct][1],ee[Ct][2],$t,Qt,L,Kt));Vt.quad(ut[0],ut[1],ut[2],ut[3])};Te(0,1,2,3),Te(4,5,6,7),Te(0,1,5,4),Te(1,2,6,5),Te(2,3,7,6),Te(3,0,4,7)},_=(Vt,ee,Kt,Te,ge,_e,ve,Ce,Se=0)=>[[-Kt,ve,Vt],[Kt,ve,Vt],[Kt,ve,ee],[-Kt,ve,ee],[-_e,Ce,Te],[_e,Ce,Te],[_e,Ce,ge],[-_e,Ce,ge]],S=new Ye,I="#ffffff";x(S,_(-a,a,o*.98,-a,a-.07,o*.94,d,f),I),x(S,_(a*.35,a,o*.97,a*.35,a-.05,o*.9,f-.02,f+.05-(g?.12:.03)),I);let E=-a*.08-(g?.1:0),D=s.cabLen/2,C=l,y=f+.04,A=new Ye;x(A,_(E-D-.18,E+D+.42,o*.9,E-D+.12,E+D-.28-(g?.25:0),o*.74,y,C),"#0d1118");let P=new Ye;P.box(0,C+.025,E-.05-(g?.05:0),o*1.42,.06,E+D-.28-(g?.25:0)-(E-D+.12)+.28,0,I);let k=new ae(S.build(),m);k.geometry.deleteAttribute("color"),k.castShadow=!p,i.add(k);let V=new ae(A.build(),p?m:n.glassM);V.geometry.deleteAttribute("color"),V.castShadow=!p,i.add(V);let J=new ae(P.build(),m);J.geometry.deleteAttribute("color"),J.castShadow=!p,i.add(J);let F=p?m:n.trimM,K=new Ye,nt="#0e0f12",tt="#2a2d33",Mt="#b8bec8",rt=f;K.box(0,d+.05,a-.06,o*1.96,.13,.16,0,nt),K.box(0,d+.08,-a+.06,o*1.96,.16,.16,0,nt),K.box(0,d-.02,a+.02,o*1.9,.05,.3,0,tt),K.box(0,d+.04,0,o*2,.1,r*.78,0,nt),K.box(0,f-.17,a+.005,o*.8,.16,.04,0,tt);for(let Vt=0;Vt<3;Vt++)K.box(0,f-.2+Vt*.05,a+.025,o*.7,.012,.01,0,Mt);for(let Vt of[-1,1])K.box(Vt*o*.7,d+.05,-a-.05,.12,.12,.2,0,Mt),K.box(Vt*(o*.88+.06),y+.02,E+D*.82,.13,.1,.17,0,nt);if(s.spoiler>=1){let Vt=s.spoiler===1?.12:.34+.04*s.spoiler,ee=o*(s.spoiler===1?1.5:1.9);for(let Kt of[-1,1])K.box(Kt*o*.62,f+Vt*.45,-a+.3,.07,Vt,.18,0,nt);K.box(0,f+Vt*.9,-a+.3,ee,.05,.3,0,nt)}let _t=new ae(K.build(),F);i.add(_t);let Tt=new Ye;for(let Vt of[-1,1])Tt.box(Vt*o*.66,f-.07,a+.012,o*.5,.075,.05,0,I),Tt.box(Vt*o*.66,f-.17,a+.01,o*.34,.03,.05,0,I);g&&Tt.box(0,f-.07,a+.015,o*.5,.025,.04,0,I);let Dt=new ae(Tt.build(),p?m:n.headM);i.add(Dt);let dt=p?m:new Qe({color:new qt(.7,.02,.02),toneMapped:!1}),et=new Ye;et.box(0,f-.05,-a-.012,o*1.7,.06,.04,0,I);for(let Vt of[-1,1])et.box(Vt*o*.72,f-.12,-a-.012,o*.46,.1,.04,0,I);let vt=new ae(et.build(),dt);i.add(vt);let Rt=new Ye;Rt.box(0,d+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new ae(Rt.build(),F));let bt=[];if(!p){let Vt=(Kt,Te,ge,_e,ve,Ce,Se,Bt)=>{let we=new ae(new Wn(ge,_e),new Qe({map:Kt,color:Te,transparent:!0,opacity:0,depthWrite:!1,blending:Nn,toneMapped:!1,side:Tn,fog:!1}));return we.position.set(ve,Ce,Se),we.rotation.set(Bt,0,0),we.renderOrder=3,i.add(we),we},ee=new qt(t).multiplyScalar(1.6);bt.push([Vt(n.glow,ee,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let Kt of[-1,1])bt.push([Vt(n.beam,new qt(1,.96,.82),2.6,15,Kt*o*.58,.55,a+7.2,-Math.PI/2),.5]),bt.push([Vt(n.glow,new qt(1,.95,.8),1.2,1.2,Kt*o*.62,rt-.36,a+.2,0),.8]),bt.push([Vt(n.glow,new qt(1,.08,.05),1.4,.9,Kt*o*.7,rt-.15,-a-.15,0),.9,1])}let St=[],Ht=r*.34,fe=o*.99-h*.5+.09;for(let Vt of[1,-1])for(let ee of[1,-1]){let Kt=ee*Ht*(ee>0?1.04:1),Te=new An,ge=new An;Te.position.set(Vt*fe,c,Kt),Te.add(ge);let _e=n.getWheel(c,h,Vt,s.spoiler>=2),ve=new ae(_e.tire,p?m:n.rubber),Ce=new ae(_e.rim,p?m:n.alloy);if(ve.castShadow=!p,ge.add(ve,Ce),!p){ge.add(new ae(_e.disc,n.discM));let Se=new ae(new Gi(.07,c*.55,c*.5),n.caliper);Se.position.set(-Vt*h*.1,0,c*.42),Te.add(Se);let Bt=new ae(new ws(c*1.2,28),n.arch);Bt.rotation.y=Vt*Math.PI/2,Bt.position.set(Vt*(o*.99+.012),c,Kt),i.add(Bt)}i.add(Te),St.push({pivot:Te,spin:ge,front:ee>0,x:Vt*fe,z:Kt,r:c})}return{group:i,wheels:St,wr:c,body:m,tail:dt,def:s,setBrake(Vt){p||dt.color.setRGB(.55+Vt*2.4,.02+Vt*.05,.02+Vt*.05)},setLights(Vt){p||n.headM.color.setScalar(Vt?2.6:.9)},setNight(Vt,ee){for(let[Kt,Te,ge]of bt)Kt.material.opacity=Vt*Te*(ge?.5+ee:1)},setColor(Vt){p||m.color.set(Vt).multiplyScalar(.92)},dispose(){}}}var jd={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},Rh=26,Jl=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=Ia(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),p=this.vx*c+this.vz*h,m=this.vx*h-this.vz*c,d=Math.hypot(p,m),f=n.near(this.x,this.z),g=f.road>=0&&f.d<f.hw+1.3;this.onRoad=g;let x="grass";g?x=n.roads[f.road].surface:this.y<2.3&&this.grounded&&(x="sand"),this.surf=x;let _=jd[x]||jd.grass,S=_[0]*r.grip*a.tyr;(x==="asphalt"||x==="dirt")&&i.rain&&(S*=1-.3*i.rain),this.grounded||(S=.04);let I=!!e.hand,E=e.thr||0,D=e.brk||0,C=E-D,y=r.gk*a.tyr*_[0]*(this.grounded?1:.05)*((x==="asphalt"||x==="dirt")&&i.rain?1-.28*i.rain:1),A=o*(this.boost?1.18:1)*(x==="grass"?.9:x==="sand"?.8:1);this.boost=!1;let z=Math.sin(this.yaw),P=Math.cos(this.yaw),k=r.L*.36,V=r.W*.45,J=n.H(this.x+z*k,this.z+P*k),F=n.H(this.x-z*k,this.z-P*k),K=n.H(this.x+P*V,this.z-z*V),nt=n.H(this.x-P*V,this.z+z*V),tt=(J-F)/(2*k),Mt=(K-nt)/(2*V),rt=Math.hypot(p,m),_t=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,_t=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&p>9&&Math.abs(e.steer)>.2&&(x==="asphalt"||x==="dirt")&&(I||E>0&&Math.abs(e.steer)>.9&&rt>A*.6)){this.drift=!0,this.dT=0;let bt=Math.atan2(this.vx,this.vz);this.slipA=br(bt,this.yaw)-e.steer*.18}let Tt=ce(y/r.gk*1.1+.1,.3,1);if(this.drift){let bt=rt,St=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let Ht=-this.steer*1.25*ce(bt/10,0,1);St+=Ht*t;let fe=-this.steer*.7;this.slipA+=(fe-this.slipA)*Math.min(1,t*(Math.abs(fe)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=St+this.slipA,this.yr=Ht,C>0?bt+=(r.acc*.6+_t*8)*C*Math.max(0,1-bt/A)*t:C<0&&(bt-=14*-C*t),bt-=(1+Math.abs(this.slipA)*2)*t,I&&(bt-=2.5*t),bt=Math.max(0,bt),this.vx=Math.sin(St)*bt,this.vz=Math.cos(St)*bt,(bt<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),z=Math.sin(this.yaw),P=Math.cos(this.yaw),p=this.vx*z+this.vz*P,m=this.vx*P-this.vz*z,this.driftAng=Math.abs(this.slipA)}else{C>0?p<-.5?p+=22*C*t:p+=r.acc*(this.boost?1.5:1)*Tt*C*t*Math.max(0,1-p/A)*(1.3-.3*ce(p/A,0,1))+_t*10*t*ce(1-p/A,0,1):C<0?p>.5?p+=r.brake*.8*C*t*ce(Tt+.3,.5,1):p=Math.max(-10,p+6*C*t):p*=Math.max(0,1-.5*t),I&&(p*=Math.max(0,1-1.4*t)),p-=p*(.04+_[1]*.12)*t,p-=Math.sign(p)*Math.min(Math.abs(p),(this.grounded?tt*Rh*.5:0)*t*Math.sign(p||1))*0,this.grounded&&(p-=tt*Rh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let bt=Math.abs(p),St=-this.steer*ce(p/6,-1,1)*2.1*(1-.5*ce(bt/A,0,1))*(I?1.35:1);this.grounded?(this.yr=St,this.yaw+=St*t):this.yaw+=this.yr*t*.6,z=Math.sin(this.yaw),P=Math.cos(this.yaw),this.grounded&&(m*=Math.exp(-(I?1.1:r.gk*a.tyr*_[0]*(i.rain&&x!=="grass"?1-.28*i.rain:1))*t)),this.vx=p*z+m*P,this.vz=p*P-m*z}let Dt=z*tt+P*Mt,dt=P*tt-z*Mt,et=Math.hypot(Dt,dt);if(et>.85&&this.grounded){let bt=(et-.85)*40*t/et;this.vx-=Dt*bt,this.vz-=dt*bt}this.accel=C>0?r.acc*C*Math.max(0,1-p/A):C<0?-20:0,this.slip=m,this.latG=m,this.x+=this.vx*t,this.z+=this.vz*t;let vt=this.rq;this.impact=0;for(let bt=0;bt<2;bt++)if(n.collide(this.x,this.z,r.W*.5+.05,vt)){this.x+=vt.x*vt.pen,this.z+=vt.z*vt.pen;let St=this.vx*vt.x+this.vz*vt.z;if(St<0){let Ht=vt.tree?.12:.28;this.vx-=(1+Ht)*St*vt.x,this.vz-=(1+Ht)*St*vt.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-St),this.yr+=(Math.random()-.5)*Math.min(2,-St*.08)}}let Rt=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=Rh*t,this.y+=this.vy*t,this.y<=Rt){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let bt=(Rt-this.gPrev)/t||0;isFinite(bt)||(bt=0),this.y=Rt,this.vy=bt>4&&this.rampT>0?Math.min(bt*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>Rt+.5||this.y>Rt+.2&&this.vy>4:this.y>Rt+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=Rt,this.vy=0):this.grounded=!0;if(this.gPrev=Rt,this.wh[0]=J,this.wh[1]=F,this.wh[2]=K,this.wh[3]=nt,this.sl=tt,this.sw=Mt,Rt<-.35&&this.y<.2&&(this.water=!0),g&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let bt=Math.atan2(f.tx,f.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-bt)<0?bt+Math.PI:bt,y:Rt}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(x==="asphalt"||x==="dirt"),this.rpm=ce(Math.abs(p)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=ce(-this.yr*this.fwd*.004,-.05,.05),c=ce(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let p=this.fwd,m=p/this.model.wr;this.wspin=(this.wspin+m*t)%Re;for(let d of this.model.wheels)d.spin.rotation.x=this.wspin,d.front&&(d.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var nf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],nc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Ph(s,t){let e=s.roads.find(g=>g.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let g=Math.floor(t.f0*n);for(let x=0;x<n;x++)r.push((g+x)%n);r.push(r[0])}else{let g=Math.floor(t.f0*n),x=Math.min(n-1,Math.floor(t.f1*n));for(let _=g;_<=x;_++)r.push(_)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),p=new Float32Array(a),m=new Float32Array(a);for(let g=0;g<a;g++){let x=e.pts[r[g]];o[g]=x.x,l[g]=x.z,c[g]=e.ys[r[g]],g&&(h[g]=h[g-1]+Math.hypot(o[g]-o[g-1],l[g]-l[g-1]))}for(let g=0;g<a;g++){let x=Math.max(0,g-1),_=Math.min(a-1,g+1),S=o[_]-o[x],I=l[_]-l[x];i&&(g===0||g===a-1)&&(S=o[1]-o[a-2],I=l[1]-l[a-2]);let E=Math.hypot(S,I)||1;p[g]=S/E,m[g]=I/E}let d={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:p,TZ:m,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},f=Math.max(4,Math.round(d.len/(t.type==="circuit"?260:340)));d.K=f,d.cps=[];for(let g=0;g<f;g++){let x=(g+1)/f*d.len,_=qn(d,x,0);d.cps.push({x:_.x,z:_.z,y:_.y,yaw:_.yaw,tx:Math.sin(_.yaw),tz:Math.cos(_.yaw)})}if(d.total=f*d.laps,d.s0=0,d.endS=d.len*d.laps,!i){d.s0=45,d.endS=d.len;let g=(d.len-d.s0)/f;d.cps=[];for(let x=0;x<f;x++){let _=qn(d,d.s0+(x+1)*g,0);d.cps.push({x:_.x,z:_.z,y:_.y,yaw:_.yaw,tx:Math.sin(_.yaw),tz:Math.cos(_.yaw)})}}return d.seg=(d.endS-d.s0)/d.total,d}function qn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=ce(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let d=0,f=s.n-1;for(;f-d>1;){let g=d+f>>1;s.S[g]<=t?d=g:f=g}i=d}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=ce((t-s.S[i])/a,0,1),l=Fe(s.TX[i],s.TX[r],o),c=Fe(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,p=-c/h,m=l/h;return{x:Fe(s.X[i],s.X[r],o)+p*e,z:Fe(s.Z[i],s.Z[r],o)+m*e,y:Fe(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Ih(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let p=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),m=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),d=Math.atan2(s.TX[p],s.TZ[p]),f=Math.atan2(s.TX[m],s.TZ[m]),g=Math.abs(f-d);g>Math.PI&&(g=Re-g);let x=s.S[m]-s.S[p];x<0&&(x+=s.len),x=x||1,o[h]=g/x}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let p=r-2;p>=0;p--){let m=s.S[p+1]-s.S[p];a[p]=Math.min(a[p],Math.sqrt(a[p+1]*a[p+1]+2*i*m))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let p=1;p<r;p++){let m=s.S[p]-s.S[p-1];a[p]=Math.min(a[p],Math.sqrt(a[p-1]*a[p-1]+2*n*m))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let p=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*p))}}return s.v=a,a}function p_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function sf(s,t){let e=Ph(s,t),n=e.road.surface==="dirt",i=Ih(e,n?42:66,n?22:38,17,30),r=p_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var Ql=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=qn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%Re-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=qn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=qn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,p=28;this.v+=ce(c-this.v,-p*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%Re;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},jl=8,tc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/jl;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:jl,ms:t,car:e,color:n,p:this.a.slice()}}},ec=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||jl,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=Fe(n[c],n[h],l)/10,e.z=Fe(n[c+1],n[h+1],l)/10;let p=n[c+2]/100,d=n[h+2]/100-p;return d=(d+Math.PI*3)%Re-Math.PI,e.yaw=p+d*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%Re;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function rf(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||jl,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function af(s){let t=ni(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(g,x,_)=>{let S=s.near(g,x);return!(S.d<S.hw+_)},i=s.roads.find(g=>g.id==="hwy"),r=s.roads.find(g=>g.id==="pass"),a=s.roads.find(g=>g.id==="auto"),o=s.roads.find(g=>g.id==="town"),l=s.roads.find(g=>g.id==="rally"),c=(g,x,_=0)=>{let S=Math.floor(x*g.m)%g.m,I=g.pts[S],E=g.pts[(S+1)%g.m],D=E.x-I.x,C=E.z-I.z,y=Math.hypot(D,C)||1;return[I.x-C/y*_,I.z+D/y*_]},h=(g,x,_)=>e.coins.push({x:g,z:x,y:s.H(g,x)+1.3,tag:_});for(let g=0;g<8;g++){let[x,_]=c(i,.03+g*.12,g%2?2:-2);h(x,_,"coast")}for(let g=0;g<5;g++){let[x,_]=c(r,.1+g*.19,0);h(x,_,"pass")}for(let g=0;g<3;g++){let[x,_]=c(l,.1+g*.3,0);h(x,_,"rally")}for(let g=0;g<3;g++){let[x,_]=c(a,.15+g*.3,0);h(x,_,"auto")}for(let g=0;g<3;g++){let[x,_]=c(o,.12+g*.3,0);h(x,_,"town")}let p=0;for(;e.coins.length<36&&p++<3e3;){let g=t()*Re,x=250+t()*1300,_=Math.cos(g)*x,S=Math.sin(g)*x,I=s.H(_,S);I<3||I>120||!n(_,S,14)||h(_,S,"wild")}let m=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[g,x,_]of m){let S=Math.floor(x*g.m),I=g.pts[S],E=g.pts[S+1],D=E.x-I.x,C=E.z-I.z,y=Math.hypot(D,C);e.traps.push({id:"t"+e.traps.length,name:_,x:I.x,z:I.z,y:g.ys[S],tx:D/y,tz:C/y,hw:g.width/2})}let d=(g,x,_,S)=>{let I=null,E=-1;for(let D=0;D<400;D++){let C=t()*Re,y=Math.sqrt(t())*_,A=g+Math.cos(C)*y,z=x+Math.sin(C)*y,P=s.H(A,z),k=!0,V=1e9;for(let F=0;F<8;F++){let K=s.H(A+Math.cos(F*.785)*S,z+Math.sin(F*.785)*S);Math.abs(K-P)>1.3&&(k=!1);let nt=s.near(A+Math.cos(F*.785)*S,z+Math.sin(F*.785)*S);V=Math.min(V,nt.d-nt.hw)}if(!k)continue;let J=V;J>E&&P>3&&(E=J,I=[A,z])}return I},f=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[g,x,_,S,I]of f){let E=d(g,x,_,S);E&&e.zones.push({id:"z"+e.zones.length,name:I,x:E[0],z:E[1],r:S,y:s.H(E[0],E[1])})}for(let g of s.items.land||[])e.marks.push({id:g.id,name:g.name,x:g.x,z:g.z});return e}function of(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let dt=0;dt<o.length;dt++)o[dt]=Math.random()*2-1;let l=()=>{let dt=t.createBufferSource();return dt.buffer=a,dt.loop=!0,dt.start(),dt},c=t.createOscillator(),h=t.createOscillator(),p=t.createOscillator(),m=t.createBiquadFilter(),d=t.createGain();c.type="sawtooth",h.type="square",p.type="triangle",m.type="lowpass",m.frequency.value=600,m.Q.value=2,d.gain.value=0;let f=t.createGain(),g=t.createGain(),x=t.createGain();f.gain.value=.5,g.gain.value=.22,x.gain.value=.5,c.connect(f).connect(m),h.connect(g).connect(m),p.connect(x).connect(m),m.connect(d).connect(n),c.start(),h.start(),p.start();let _=l(),S=t.createBiquadFilter(),I=t.createGain();S.type="bandpass",S.frequency.value=1500,S.Q.value=3,I.gain.value=0,_.connect(S).connect(I).connect(n);let E=l(),D=t.createBiquadFilter(),C=t.createGain();D.type="lowpass",D.frequency.value=400,C.gain.value=0,E.connect(D).connect(C).connect(n);let y=l(),A=t.createBiquadFilter(),z=t.createGain();A.type="highpass",A.frequency.value=1800,z.gain.value=0,y.connect(A).connect(z).connect(n);let P=l(),k=t.createBiquadFilter(),V=t.createGain();k.type="lowpass",k.frequency.value=220,V.gain.value=0,P.connect(k).connect(V).connect(n);let J={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(dt){J.muted=dt,e.gain.setTargetAtTime(dt?0:.8,t.currentTime,.05)},setMusic(dt){i.gain.setTargetAtTime(dt*.6,t.currentTime,.1)},setSfx(dt){n.gain.setTargetAtTime(dt,t.currentTime,.1)},update(dt,et,vt,Rt,bt,St,Ht,fe){let It=t.currentTime,Vt=(46+dt*150)*(fe||1);c.frequency.setTargetAtTime(Vt,It,.03),h.frequency.setTargetAtTime(Vt*.5,It,.03),p.frequency.setTargetAtTime(Vt*1.5,It,.03),m.frequency.setTargetAtTime(380+dt*1300+et*900,It,.05),d.gain.setTargetAtTime(Ht?.13+et*.1:0,It,.06),I.gain.setTargetAtTime(Ht?Math.min(.22,Rt*.25):0,It,.04),S.frequency.setTargetAtTime(1100+Rt*900,It,.1),C.gain.setTargetAtTime(Ht?Math.min(.2,vt*vt*45e-6):0,It,.1),D.frequency.setTargetAtTime(300+vt*18,It,.1),z.gain.setTargetAtTime(bt?.12:0,It,.05),V.gain.setTargetAtTime(Ht&&St!=="asphalt"?Math.min(.25,vt*.005):Ht?Math.min(.06,vt*.0012):0,It,.1),k.frequency.setTargetAtTime(St==="asphalt"?160:420,It,.2)},tone(dt,et=.15,vt="sine",Rt=.25,bt=0,St=0){let Ht=t.currentTime+St,fe=t.createOscillator(),It=t.createGain();fe.type=vt,fe.frequency.setValueAtTime(dt,Ht),bt&&fe.frequency.exponentialRampToValueAtTime(Math.max(30,dt+bt),Ht+et),It.gain.setValueAtTime(Rt,Ht),It.gain.exponentialRampToValueAtTime(.001,Ht+et),fe.connect(It).connect(n),fe.start(Ht),fe.stop(Ht+et+.05)},hit(dt){let et=t.currentTime,vt=t.createBufferSource(),Rt=t.createBiquadFilter(),bt=t.createGain();vt.buffer=a,Rt.type="lowpass",Rt.frequency.value=600+dt*60,bt.gain.setValueAtTime(Math.min(.7,.1+dt*.04),et),bt.gain.exponentialRampToValueAtTime(.001,et+.35),vt.connect(Rt).connect(bt).connect(n),vt.start(et,Math.random()),vt.stop(et+.4),J.tone(90,.25,"sine",Math.min(.5,.1+dt*.03),-50)},coin(){J.tone(1318,.09,"square",.12),J.tone(1760,.22,"square",.12,0,.08)},cp(){J.tone(880,.12,"triangle",.22),J.tone(1320,.18,"triangle",.18,0,.07)},beep(dt){J.tone(dt?1100:600,dt?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((dt,et)=>J.tone(dt,.25,"triangle",.2,0,et*.11))},splash(){let dt=t.currentTime,et=t.createBufferSource(),vt=t.createBiquadFilter(),Rt=t.createGain();et.buffer=a,vt.type="bandpass",vt.frequency.value=900,Rt.gain.setValueAtTime(.4,dt),Rt.gain.exponentialRampToValueAtTime(.001,dt+.8),et.connect(vt).connect(Rt).connect(n),et.start(dt,Math.random()),et.stop(dt+.9)},land(dt){J.tone(70,.3,"sine",Math.min(.5,dt*.03),-30)}},F=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],K=-1,nt=0,tt=0,Mt=0,rt=dt=>440*Math.pow(2,(dt-69)/12);function _t(dt,et,vt,Rt,bt,St){let Ht=t.createOscillator(),fe=t.createGain(),It=t.createBiquadFilter();Ht.type=Rt,Ht.frequency.value=dt,It.type="lowpass",It.frequency.value=2200,fe.gain.setValueAtTime(1e-4,et),fe.gain.linearRampToValueAtTime(bt,et+.01),fe.gain.exponentialRampToValueAtTime(1e-4,et+vt),Ht.connect(It).connect(fe).connect(St),Ht.start(et),Ht.stop(et+vt+.05)}function Tt(dt,et){let vt=t.createBufferSource(),Rt=t.createBiquadFilter(),bt=t.createGain();vt.buffer=a,et==="k"?(Rt.type="lowpass",Rt.frequency.value=140,bt.gain.setValueAtTime(.8,dt),bt.gain.exponentialRampToValueAtTime(.001,dt+.18),_t(60,dt,.16,"sine",.6,i)):(Rt.type="highpass",Rt.frequency.value=7e3,bt.gain.setValueAtTime(.15,dt),bt.gain.exponentialRampToValueAtTime(.001,dt+.05)),vt.connect(Rt).connect(bt).connect(i),vt.start(dt,Math.random()),vt.stop(dt+.25)}function Dt(){if(K<0)return;let dt=F[K],et=60/dt.bpm/4;for(;tt<t.currentTime+.2;){let vt=Math.floor(nt/16)%4,Rt=dt.prog[vt],bt=nt%16,St=dt.root+Rt;dt.kick&&bt%4===0&&Tt(tt,"k"),(bt%2===1||dt.bpm>100&&bt%2===0)&&Tt(tt,"h"),(bt%4===0||bt%8===6)&&_t(rt(St-12),tt,et*3,"sawtooth",.22,i);let Ht=[0,2,1,3,2,4,3,1][bt%8]%dt.scale.length;if(bt%2===0&&_t(rt(St+12+dt.scale[Ht]),tt,et*1.8,dt.wave,.07,i),bt===0)for(let fe of[0,7,12])_t(rt(St+fe),tt,et*15,"triangle",.05,i);tt+=et,nt++}}return J.station=()=>K,J.stations=F.map(dt=>dt.name),J.tune=dt=>{K=dt,nt=0,tt=t.currentTime+.1,clearInterval(Mt),dt>=0&&(Mt=setInterval(Dt,40))},J.dispose=()=>{clearInterval(Mt);try{t.close().catch(()=>{})}catch{}},J}var m_=`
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
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var On=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},hf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),hn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),g_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function uf(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let p=e.createLinearGradient(r-o,a,r+o,a);p.addColorStop(0,"#ffcc33"),p.addColorStop(.7,"#ff8a1f"),p.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":p,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let m=0;m<=20;m++){let d=l+(c-l)*m/20;e.beginPath(),e.moveTo(r+Math.cos(d)*(o-20),a+Math.sin(d)*(o-20)),e.lineTo(r+Math.cos(d)*(o-(m%5?27:34)),a+Math.sin(d)*(o-(m%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function df(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${hn(s.line)}</div></div>`}function ff(s,t){let e=s.map(n=>`<div class="card"><div class="t">${hn(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${g_(n.medal)}</span><span>Best ${On(n.best)}</span></div><p>${hn(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${hn(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function pf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${hn(i.name)}</td><td>${hn(i.car)}</td><td>${On(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${hn(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${On(s.par.gold)} &nbsp; <span class="medal m2"></span>${On(s.par.silver)} &nbsp; <span class="medal m1"></span>${On(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${On(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+On(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function mf(s){let t=Fn.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(p,m)=>`<div class="bar"><i style="width:${Math.round(100*p/m)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${hn(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${hn(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=Fn.find(a=>a.id===s.car),n=s.lv,i=ef.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=tf.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${hn(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function gf(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function wr(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function xf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${hn(e.name)}</td><td>${e.ms==null?"DNF":On(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${hn(s.title)}</h2><div class="tag">${hn(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(hn).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function _f(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${hn(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+hn(t.note):""}</div></div>`).join("")}</div></div>`}var x_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},__=[.3,.6,1.2],v_=[1,.55,.32,.18,.1,.05],vf="dueckDriveGhosts1",yf=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Db(s,t){lf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=cf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Fn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},x_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(U,b)=>{n.lb.style.width=Math.round(U*100)+"%",b&&(n.lt.textContent=b)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,p=1,m=new Bl({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});m.toneMapping=Cs,m.setClearColor(10274798);let d=new ys,f=new Dn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(U=>setTimeout(U,30));let g=await Yd({quality:h,progress:(U,b)=>o(.05+U*.6,b)});d.add(g.group),o(.7,"Painting the sky\u2026"),await new Promise(U=>setTimeout(U,10));let x=$d(d,m),_=Zd(d,m,h),S=new Vl(m,new fn(4,4,{type:vn,samples:h==="high"?4:h==="med"?2:0})),I=new Wl(d,f),E=new Mr(new Zt(256,256),.5,.55,.88),D=new Xl;S.addPass(I),S.addPass(E),S.addPass(D);let C=h!=="low",y=0,A=()=>{let U=e.clientWidth||innerWidth,b=e.clientHeight||innerHeight,Z=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*p;m.setPixelRatio(Z),m.setSize(U,b,!1),S.setPixelRatio(Z),S.setSize(U,b),f.aspect=U/b,f.updateProjectionMatrix()};A(),addEventListener("resize",A),o(.78,"Wheeling out the cars\u2026");let z=U=>Fn.find(b=>b.id===U)||Fn[0],P=null,k=null,V=()=>{k&&d.remove(k.group);let U=z(i.car),b=i.cars[U.id]||i.cars.pico;k=Kl(U,b.color||U.color),d.add(k.group);let Z=P;return P=new Jl(U,k,b.lv),Z&&P.reset(g,Z.x,Z.z,Z.yaw),P};V(),P.reset(g,g.spawn.x,g.spawn.z,g.spawn.yaw);let J=new aa(16773328,0,120,.5,.65,1.4);J.position.set(0,.8,1.5),d.add(J),d.add(J.target);let F=Xn(128,128,(U,b,Z)=>{let ct=U.createRadialGradient(b/2,Z/2,0,b/2,Z/2,b/2);ct.addColorStop(0,"rgba(255,230,170,0.9)"),ct.addColorStop(.35,"rgba(255,200,120,0.28)"),ct.addColorStop(1,"rgba(255,190,100,0)"),U.fillStyle=ct,U.fillRect(0,0,b,Z)},{repeat:!1}),K=(g.lamps||[]).length,nt=null,tt=null;if(K){let U=new mi(new Wn(1.2,.7).rotateX(Math.PI/2),new Qe({color:new qt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),K),b=new mi(new Wn(1,1).rotateX(-Math.PI/2),new Qe({map:F,transparent:!0,depthWrite:!1,blending:Nn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),K),Z=new Ze;g.lamps.forEach((ct,Yt)=>{let Ut=ct[0]+Math.cos(ct[3])*1.7,j=ct[2]-Math.sin(ct[3])*1.7;Z.position.set(Ut,ct[1]+6.9,j),Z.rotation.set(0,ct[3],0),Z.scale.set(1,1,1),Z.updateMatrix(),U.setMatrixAt(Yt,Z.matrix),Z.position.set(Ut,ct[1]+.1,j),Z.scale.set(26,1,26),Z.rotation.set(0,0,0),Z.updateMatrix(),b.setMatrixAt(Yt,Z.matrix)}),U.frustumCulled=!1,b.frustumCulled=!1,U.visible=!1,b.visible=!1,d.add(U,b),nt=U,tt=b}let Mt=new Pa(d,700,!1),rt=new Pa(d,500,!0),_t=new Zl(d,2200),Tt=Jd(d,h==="low"?1200:2600),Dt={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let dt=af(g),et=new jn(.62,.62,.13,20).rotateX(Math.PI/2),vt=new mi(et,new qe({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),dt.coins.length);vt.frustumCulled=!1,d.add(vt);let Rt=new mi(new jn(.1,.1,40,6,1,!0),new Qe({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:Nn}),dt.coins.length);Rt.frustumCulled=!1,d.add(Rt);let bt=(U,b=.5)=>new rn({transparent:!0,depthWrite:!1,blending:Nn,side:Tn,uniforms:{uC:{value:new qt(U)},uO:{value:b},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let U=new Ye;for(let Z of dt.traps){let ct=-Z.tz,Yt=Z.tx,Ut=Math.atan2(Z.tx,Z.tz);for(let j of[-1,1])U.box(Z.x+ct*j*(Z.hw+1.6),Z.y+3.6,Z.z+Yt*j*(Z.hw+1.6),.5,7.2,.5,Ut,"#3b4252");U.box(Z.x,Z.y+7.1,Z.z,(Z.hw+1.6)*2+.6,.9,.7,Ut,"#2b303c"),U.box(Z.x,Z.y+7.1,Z.z,(Z.hw+1.6)*2-1,.5,.78,Ut,"#ffb020")}let b=new ae(U.build(),new qe({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));b.castShadow=!0,d.add(b)}let St=new Qe({color:16742938,transparent:!0,opacity:.8,blending:Nn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let U of dt.zones){let b=new ae(new ta(U.r-.7,U.r,72).rotateX(-Math.PI/2),St);b.position.set(U.x,U.y+.1,U.z),d.add(b);let Z=new ae(new ws(U.r-.7,48).rotateX(-Math.PI/2),new Qe({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:Nn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Z.position.set(U.x,U.y+.08,U.z),d.add(Z);let ct=bt(16742938,.35);for(let Yt=0;Yt<4;Yt++){let Ut=Yt*Math.PI/2,j=new ae(new jn(.5,.5,60,8,1,!0).translate(0,30,0),ct);j.position.set(U.x+Math.cos(Ut)*U.r,U.y,U.z+Math.sin(Ut)*U.r),d.add(j)}}o(.9,"Laying out the events\u2026");let Ht=nf.map(U=>{let b=Ph(g,U),Z=sf(g,U),ct=qn(b,b.closed?0:b.s0,0);return{def:U,P:b,par:Z,start:ct,km:(b.closed?b.len*b.laps:b.len-b.s0)/1e3,laps:b.closed?U.laps:1,type:U.type}}),fe=(U,b)=>{let Z=Xn(512,128,(Yt,Ut,j)=>{Yt.clearRect(0,0,Ut,j),Yt.fillStyle="rgba(8,12,22,.78)",Yt.fillRect(0,20,Ut,88),Yt.fillStyle=b,Yt.fillRect(0,20,10,88),Yt.font="italic 900 40px Segoe UI,system-ui,sans-serif",Yt.fillStyle="#fff",Yt.textAlign="center",Yt.fillText(U,Ut/2+6,76)},{repeat:!1}),ct=new Xr(new or({map:Z,depthTest:!1,transparent:!0,fog:!1}));return ct.scale.set(26,6.5,1),ct.renderOrder=20,ct},It=Ht.map(U=>{let b=new An,Z=U.def.tier===3?16734778:U.def.tier===2?16753194:3790591,ct=bt(Z,.6),Yt=new ae(new jn(1.3,1.3,220,18,1,!0).translate(0,110,0),ct);b.add(Yt);let Ut=new ae(new Ts(U.P.hw+1.5,.45,8,48),new Qe({color:Z,toneMapped:!1}));Ut.rotation.y=U.start.yaw,Ut.position.y=0,b.add(Ut);let j=fe(U.def.name,"#"+new qt(Z).getHexString());return j.position.y=24,b.add(j),b.position.set(U.start.x,U.start.y,U.start.z),d.add(b),{g:b,bm:ct,ring:Ut,lb:j,e:U}}),Vt=U=>{let b=new An,Z=bt(U,.7);b.add(new ae(new jn(1.2,1.2,150,12,1,!0).translate(0,75,0),Z));let ct=new ae(new Ts(8,.5,8,48),new Qe({color:U,toneMapped:!1}));return b.add(ct),b.visible=!1,d.add(b),{g:b,ring:ct,bm:Z,c:U}},ee=Xn(128,128,(U,b,Z)=>{U.clearRect(0,0,b,Z),U.lineJoin="miter";for(let[ct,Yt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])U.strokeStyle=Yt,U.lineWidth=ct,U.beginPath(),U.moveTo(34,18),U.lineTo(88,64),U.lineTo(34,110),U.stroke()}),Kt=Array.from({length:8},()=>new Qe({map:ee,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1,side:Tn,opacity:0})),Te=new Wn(6.4,6.4),ge=[0,1].map(()=>{let U=new An;U.visible=!1;let b=[];for(let Z=0;Z<8;Z++){let ct=new ae(Te,Kt[Z]);ct.frustumCulled=!1,U.add(ct),b.push(ct)}return d.add(U),{g:U,arr:b}});function _e(U){let b=[],Yt=Math.floor(U.len/6),Ut=null,j=ht=>qn(U,ht,0).yaw;for(let ht=0;ht<=Yt;ht++){let Lt=ht*6,Wt=br(j(Lt-28),j(Lt+28)),se=Math.abs(Wt);se>.34?((!Ut||Math.sign(Wt)!==Ut.sg)&&(Ut&&b.push(Ut),Ut={sg:Math.sign(Wt),best:0,s:Lt}),se>Ut.best&&(Ut.best=se,Ut.s=Lt)):Ut&&(b.push(Ut),Ut=null)}return Ut&&b.push(Ut),b.map(ht=>{let Lt=qn(U,ht.s,0),Wt=qn(U,ht.s-24,0),se=[Math.sin(Wt.yaw),Math.cos(Wt.yaw)];return{s:ht.s,x:Lt.x,z:Lt.z,din:se,left:ht.sg>0,mag:ht.best}})}function ve(){if(!q||q.state==="done"||!q.P){for(let Ut of ge)Ut.g.visible=!1;return}let U=q.P;U.corners||(U.corners=_e(U));let b=U.s0+q.prog,Z=U.closed?(b%U.len+U.len)%U.len:b,ct=[];for(let Ut of U.corners){let j=Ut.s-Z;U.closed&&j<-20&&(j+=U.len),j>-12&&j<230&&ct.push([j,Ut])}ct.sort((Ut,j)=>Ut[0]-j[0]);let Yt=At*1.3;for(let Ut=0;Ut<2;Ut++){let j=ge[Ut],ht=ct[Ut];if(!ht){j.g.visible=!1;continue}let Lt=ht[1],Wt=ht[0],se=U.hw,re=Lt.left,Me=Lt.din[0],Pe=Lt.din[1],Ie=re?Pe:-Pe,xe=re?-Me:Me,ue=Math.min(8,Math.ceil((se*2+8)/6.4)),Ge=(Ut===0?1:.6)*ce((230-Wt)/80,0,1)*ce((Wt+12)/14,0,1);j.g.visible=!0;for(let Ke=0;Ke<8;Ke++){let tn=j.arr[Ke];if(Ke>=ue){tn.visible=!1;continue}tn.visible=!0;let Be=-se+1.6+Ke*6.4,pn=Lt.x+Me*(se+3)+Ie*Be,ii=Lt.z+Pe*(se+3)+xe*Be,Fa=g.H(pn,ii)+4.2;tn.position.set(pn,Fa,ii),tn.rotation.set(0,Math.atan2(-Me,-Pe),0),tn.scale.set(re?-1:1,1,1);let Oa=((Yt-Ke*.15)%1+1)%1;Kt[Ke].opacity=Ge*(.55+.7*Math.pow(1-Oa,2.5))}}}let Ce=[Vt(16765754),Vt(3790591),Vt(3790591),Vt(16777215)],Se=(U,b,Z,ct)=>{if(!b){U.g.visible=!1;return}U.g.visible=!0,U.g.position.set(b.x,b.y,b.z),U.ring.rotation.y=b.yaw+Math.PI/2*0,U.ring.geometry.dispose(),U.ring.geometry=new Ts(Z+1.5,.45,8,48),ct!=null&&(U.ring.material.color.set(ct),U.bm.uniforms.uC.value.set(ct))},Bt=null,we=()=>{Bt?Bt.resume():(Bt=of(),Bt&&(Bt.setMusic(a().music),Bt.setSfx(a().sfx),Bt.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(U=>setTimeout(U,10));let pe=512,$=document.createElement("canvas");$.width=$.height=pe;{let U=$.getContext("2d"),b=U.createImageData(pe,pe),Z=g.size,ct=b.data;for(let Ut=0;Ut<pe;Ut++)for(let j=0;j<pe;j++){let ht=(j/pe-.5)*Z,Lt=(Ut/pe-.5)*Z,Wt=g.H(ht,Lt),se=g.H(ht+14,Lt)-g.H(ht-14,Lt),re=ce(1+se*.05,.6,1.4),Me,Pe,Ie;if(Wt<0){let ue=ce(-Wt/40,0,1);Me=Fe(40,10,ue),Pe=Fe(110,40,ue),Ie=Fe(150,80,ue)}else if(Wt<3)Me=206,Pe=190,Ie=140;else if(Wt<140){let ue=Wt/140;Me=Fe(80,60,ue)*re,Pe=Fe(130,96,ue)*re,Ie=Fe(70,62,ue)*re}else{let ue=ce((Wt-140)/200,0,1);Me=Fe(110,235,ue)*re,Pe=Fe(105,235,ue)*re,Ie=Fe(98,240,ue)*re}let xe=(Ut*pe+j)*4;ct[xe]=Me,ct[xe+1]=Pe,ct[xe+2]=Ie,ct[xe+3]=255}U.putImageData(b,0,0);let Yt=(Ut,j)=>[(Ut/Z+.5)*pe,(j/Z+.5)*pe];for(let Ut of g.roads)U.beginPath(),Ut.pts.forEach((j,ht)=>{let[Lt,Wt]=Yt(j.x,j.z);ht?U.lineTo(Lt,Wt):U.moveTo(Lt,Wt)}),Ut.closed&&U.closePath(),U.lineWidth=Ut.id==="hwy"?3.2:2.2,U.strokeStyle=Ut.surface==="dirt"?"#b58a50":Ut.id==="hwy"?"#ffffff":"#e8e8e8",U.lineJoin="round",U.stroke()}let gn=n.mini.getContext("2d"),ze=n.mini.width,Oe=(U,b)=>[(U/g.size+.5)*pe,(b/g.size+.5)*pe],at="menu",he="home",$t="roam",Qt=!1,L=null,T=a().tod==="auto"?17.2:+a().tod,Q=0,Pt=a().weather==="auto"?0:+a().weather,xt=120,Ft=0,At=0,X=0,ut=P.yaw,Ct=62,O=new Y,gt=new Y,ft=.8,kt={thr:0,brk:0,steer:0,hand:0,nitro:0},Nt={},Gt={on:!1},q=null,oe={rows:[],state:"load"},Et={diff:"norm",ghost:"none",ttEvent:null},jt=null,ie=null,Ot=0,Ne=0,un=0,En=0,li=null,bn=0,Bn=null,fs=0,vi=0,zn=14,Pi=0,nn=new Set(i.found),Rn=new Set(i.coins),We=(U,b="")=>{let Z=document.createElement("div");for(Z.className="tt "+b,Z.innerHTML=U,n.toasts.appendChild(Z),setTimeout(()=>Z.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},ci=(U,b,Z,ct=1400)=>{n.center.innerHTML=`<div class="big ${Z?"sm":""}">${U}</div>${b?`<div class="sub">${b}</div>`:""}`,vi=ct/1e3},Ii=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],ke=U=>s.fmt(U),Jn=()=>{i.coins=[...Rn],i.found=[...nn],s.save()},$i=(U,b)=>{b>(i[U]||0)&&(i[U]=b)},Li=()=>{try{return JSON.parse(localStorage.getItem(vf)||"{}")}catch{return{}}},ps=(U,b)=>{try{let Z=Li();Z[U]=b,localStorage.setItem(vf,JSON.stringify(Z))}catch{}},Zi=U=>Li()[U]||null,Yn=s.net,hi=()=>!!(Yn&&Yn.ready&&Yn.ready());async function u(U){if(oe={rows:[],state:hi()?"load":"off"},!hi())return oe;try{oe={rows:((await Yn.call("GET","/api/drive/board?track="+encodeURIComponent(U))).rows||[]).map(Z=>({pid:Z.pid,name:Z.name,car:Z.car,ms:Z.ms,me:!!Z.me})),state:"ok"}}catch{oe={rows:[],state:"err"}}return oe}let v=n.menu;function w(U,b,Z){at=at==="menu"||at==="paused"?at:"menu",he=U,v.className="menu on"+(Z?" clear":""),v.innerHTML=b}function M(){v.className="menu",v.innerHTML="",he=""}let R=()=>`Cash ${ke(s.money())} \xB7 ${i.coins.length}/${dt.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,N=()=>{at="menu",wt(!1),w("home",df({line:R()}),!0)},H=()=>{let U=Ht.map(b=>({id:b.def.id,name:b.def.name,blurb:b.def.blurb,km:b.km,laps:b.laps,type:b.type,medal:i.medals[b.def.id]||0,best:i.best[b.def.id+":tt"]}));w("events",ff(U,{diff:Et.diff,diffs:nc,diffName:nc.find(b=>b.id===Et.diff).name,carName:z(i.car).name}))},B=async U=>{let b=Ht.find(ct=>ct.def.id===U);Et.ttEvent=U;let Z=()=>w("tt",pf({id:U,name:b.def.name,par:b.par,best:i.best[U+":tt"],hasLocal:!!Zi(U)},oe,Et));oe={rows:[],state:hi()?"load":"off"},Z(),await u(U),he==="tt"&&Z()},G=()=>{let U=z(i.car),b=i.cars[U.id];return{owned:Object.fromEntries(Fn.map(Z=>[Z.id,!!i.cars[Z.id]])),car:i.car,money:s.money(),prices:Fn.map(Z=>s.price(Z.price)),fmt:ke,lv:b.lv,upPrice:[0,1,2].map(Z=>s.price([3e3*(1+U.price[1]/400),60+180*(b.lv[Z]+1)**1.6*(1+U.price[1]/800)])),color:b.color}},W=()=>w("garage",mf(G()),!1),it=()=>w("settings",gf(a())),pt=()=>{let U=Object.values(i.medals).reduce((Z,ct)=>Z+ct,0),b=[{name:"Event medals",n:U,of:Ht.length*3},{name:"Coins",n:i.coins.length,of:dt.coins.length},{name:"Landmarks found",n:nn.size,of:dt.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:dt.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:dt.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:g.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Fn.length},{name:"Races won",n:Object.values(i.wins).reduce((Z,ct)=>Z+ct,0),of:Math.max(Ht.length,1),note:i.races+" started"}];b.forEach(Z=>{Z.of=Math.max(Z.of,Z.n,1)}),w("progress",_f({items:b,total:b.reduce((Z,ct)=>Z+ct.n,0),max:b.reduce((Z,ct)=>Z+ct.of,0)}))},st=()=>{at="paused",w("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let U=v.querySelector("canvas"),b=U.getContext("2d"),Z=720/pe;b.drawImage($,0,0,720,720);let ct=(j,ht)=>{let[Lt,Wt]=Oe(j,ht);return[Lt*Z,Wt*Z]};b.font="700 13px Segoe UI",b.textAlign="center";for(let j of Ht){let[ht,Lt]=ct(j.start.x,j.start.z);b.fillStyle=j.def.tier===3?"#ff5a3a":j.def.tier===2?"#ffa22a":"#39d6ff",b.beginPath(),b.arc(ht,Lt,7,0,Re),b.fill(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke(),b.fillStyle="#fff",b.strokeStyle="#000",b.lineWidth=3,b.strokeText(j.def.name,ht,Lt-12),b.fillText(j.def.name,ht,Lt-12)}for(let j of dt.marks){let[ht,Lt]=ct(j.x,j.z);b.fillStyle=nn.has(j.id)?"#9cff9c":"#ffffff55",b.fillRect(ht-4,Lt-4,8,8),nn.has(j.id)&&(b.fillStyle="#fff",b.strokeStyle="#000",b.strokeText(j.name,ht,Lt-8),b.fillText(j.name,ht,Lt-8))}for(let j of dt.zones){let[ht,Lt]=ct(j.x,j.z);b.fillStyle="#ff7a1a",b.beginPath(),b.arc(ht,Lt,5,0,Re),b.fill()}dt.coins.forEach((j,ht)=>{if(Rn.has(ht))return;let[Lt,Wt]=ct(j.x,j.z);b.fillStyle="#ffd24a",b.fillRect(Lt-2,Wt-2,4,4)});let[Yt,Ut]=ct(P.x,P.z);b.save(),b.translate(Yt,Ut),b.rotate(-P.yaw+Math.PI),b.fillStyle="#ff2d55",b.strokeStyle="#fff",b.lineWidth=2,b.beginPath(),b.moveTo(0,-11),b.lineTo(8,9),b.lineTo(0,5),b.lineTo(-8,9),b.closePath(),b.fill(),b.stroke(),b.restore()},lt=()=>{at==="menu"||at==="paused"||($t=at,at="paused",w("pause",wr(at==="paused"&&!!q),!0),v.classList.remove("clear"),v.innerHTML=wr(!!q))},ot=()=>{M(),at=$t||"roam",wt(!0)},wt=U=>{n.hud.classList.toggle("off",!U||Qt)};function yt(U){n.fade.style.opacity=1,setTimeout(()=>{U(),n.fade.style.opacity=0},380)}function zt(){we(),M(),yt(()=>{ne(),at="roam",wt(!0),zn=14})}function mt(U){we();let b=Ht.find(Z=>Z.def.id===U);M(),yt(()=>{ne();let Z=qn(b.P,b.P.closed?-14:b.P.s0-14,0);P.reset(g,Z.x,Z.z,Z.yaw),Ee(),at="roam",wt(!0)})}function ne(){if(q){for(let U of q.bots)d.remove(U.model.group);q.gh&&d.remove(q.gh.model.group),q=null}for(let U of Ce)U.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function Jt(){}let Ee=()=>{ut=P.yaw,O.set(P.x-Math.sin(ut)*7,P.y+3,P.z-Math.cos(ut)*7)};async function te(U,b){we();let Z=Ht.find(Be=>Be.def.id===U),ct=Z.P,Yt=nc.find(Be=>Be.id===Et.diff),Ut=Z.def;M();let j=null;if(b==="tt"&&Et.ghost!=="none"){if(Et.ghost==="mine")j=Zi(U);else if(Et.ghost==="world"||/^pid:/.test(Et.ghost))try{let Be=Et.ghost==="world"?(oe.rows[0]||{}).pid:Et.ghost.slice(4);Be!=null&&(j=(await Yn.call("GET","/api/drive/ghost?track="+encodeURIComponent(U)+"&pid="+encodeURIComponent(Be))).data||null)}catch{We("Couldn't fetch that ghost","red")}j&&!(j.p&&j.p.length>12)&&(j=null)}n.fade.style.opacity=1,await new Promise(Be=>setTimeout(Be,380)),ne(),i.races++,Ut.tod!=null&&a().tod==="auto"&&(T=Ut.tod),a().weather==="auto"&&(Pt=0);let ht=Ch(z(i.car),P.lv),Lt=ct.road.surface==="dirt",Wt=b==="race"?5:0,se=[];q={def:Ut,e:Z,P:ct,kind:b,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:se,gh:null,rec:new tc,lapT:0,laps:[],splits:[],diff:Yt,prog:0,rank:1,over:0,ghT:null,ghData:j};let re=Lt?22:38,Me=Ih(ct,ht*.97*(Lt?.8:1),re,z(i.car).acc*.9,30),Pe=Fn.filter(Be=>Be.speed<=Ch(z(i.car),P.lv)*1.2),Ie=6,xe=3,ue=0,Ge=Be=>{let pn=Be>>1,ii=Be&1?2.7:-2.7;return{s:ct.s0-8-pn*9.5,off:ii}};for(let Be=0;Be<Ie;Be++){if(Be===xe)continue;if(se.length>=Wt)break;let pn=Ge(Be),ii=Pe[Math.floor(Math.random()*Pe.length)]||Fn[0],Fa=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Oa=Fa[(ue*3+1)%Fa.length],Gh=Kl(ii,Oa);d.add(Gh.group);let Lf=new Ql(ct,Gh,{name:yf[ue%yf.length],skill:Yt.pace*(1-ue*.012)*(.985+Math.random()*.02),lane:pn.off,s0:pn.s,color:Oa,def:ii});se.push(Lf),ue++}q.bots=se;let Ke=Ge(xe),tn=qn(ct,Ke.s,Ke.off);if(P.reset(g,tn.x,tn.z,tn.yaw),P.nitro=1,Ee(),j){let Be=Kl(z(Fn[j.car]?Fn[j.car].id:i.car),"#66f0ff",{ghost:!0});d.add(Be.group),q.gh=new ec(j,Be),q.ghT=Ue(j,ct),Be.group.visible=!0}Se(Ce[3],qn(ct,ct.closed?0:ct.s0,0),ct.hw,16777215),at="event",wt(!0),n.fade.style.opacity=0,ie={id:U,kind:b},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',je(),Bt&&Bt.beep(!1)}function Ue(U,b){let Z=[],ct=U.p.length/3,Yt=U.hz||8,Ut=0;for(let j=0;j<b.total;j++){let ht=b.cps[j%b.K],Lt=b.hw+9,Wt=-1;for(let se=Ut;se<ct;se++)if(Math.hypot(U.p[se*3]/10-ht.x,U.p[se*3+1]/10-ht.z)<Lt){Wt=se;break}Wt<0?Z.push(null):(Z.push(Wt/Yt),Ut=Wt+1)}return Z}function je(){if(!q)return;let U=q.P,b=U.hw,Z=q.cp<U.total?U.cps[q.cp%U.K]:null,ct=q.cp+1<U.total?U.cps[(q.cp+1)%U.K]:null;Se(Ce[0],Z,b,q.cp===U.total-1?16777215:16765754),Se(Ce[1],ct,b,q.cp+1===U.total-1?16777215:3790591),Ce[2].g.visible=!1,q.state!=="count"&&(Ce[3].g.visible=!1),Z&&Ce[0].ring.scale.setScalar(1)}function Cn(U){let b=q.P;if(q.state==="count"){let Z=Math.ceil(q.cd);q.cd-=U;let ct=Math.ceil(q.cd);q.cd<=0?(q.state="go",q.t=0,q.rec.start(),Ce[3].g.visible=!1,ci("GO!",""),Bt&&Bt.beep(!0)):ct!==Z&&ct<=3&&ct>0&&(ci(String(ct),q.def.name,!1,900),Bt&&Bt.beep(!1));for(let Yt of q.bots)Yt.step(U,g,1,!1);return q.gh&&q.gh.update(0,U,g),!1}if(q.state==="go"||q.state==="done"){q.state==="go"&&(q.t+=U);let Z=q.prog;for(let ct of q.bots){let Yt=ct.s-b.s0,Ut=Yt-Z,j=q.diff.id==="hard"?1:ce(1-Ut/700,.94,1.07);ct.step(U,g,q.kind==="race"?j:1,q.state==="go"||!0)}if(q.state==="go"){q.rec.tick(U,P.x,P.z,P.yaw),q.gh&&q.gh.update(q.t,U,g);for(let re of q.bots){let Me=P.x-re.x,Pe=P.z-re.z,Ie=Math.hypot(Me,Pe);if(Ie<3.1&&Ie>.01&&Math.abs(P.y-re.y)<2){let xe=Me/Ie,ue=Pe/Ie,Ge=3.1-Ie;P.x+=xe*Ge*.75,P.z+=ue*Ge*.75;let Ke=(P.vx-Math.sin(re.yaw)*re.v)*xe+(P.vz-Math.cos(re.yaw)*re.v)*ue;if(Ke<0){P.vx-=1.25*Ke*xe*.55,P.vz-=1.25*Ke*ue*.55,re.hit=.7,Ke<-3&&Bt&&Bt.hit(-Ke),X=Math.max(X,Math.min(.6,-Ke*.05));for(let tn=0;tn<6;tn++)rt.emit(re.x+xe*1.5,re.y+.6,re.z+ue*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ct=b.cps[q.cp%b.K],Yt=b.hw+9;if(Math.hypot(P.x-ct.x,P.z-ct.z)<Yt){q.cp++;let re=q.t;Bt&&Bt.cp();let Me=null;if(q.ghT&&q.ghT[q.cp-1]!=null&&(Me=(re-q.ghT[q.cp-1])*1e3),q.splits.push(re),q.cp%b.K===0&&b.closed&&q.cp<b.total){let Pe=re-q.lapT;q.lapT=re,q.laps.push(Pe),We(`Lap ${q.cp/b.K} \xB7 ${On(Pe*1e3)}`,"cyan")}else q.cp<b.total&&ci(Me!=null?`<span class="${Me<=0?"good":"bad"}">${hf(Me)}</span>`:"Checkpoint","",!0,1e3);if(q.cp>=b.total)return ye(),!0;je()}let j=b.cps[q.cp%b.K],ht=q.cp?b.cps[(q.cp-1)%b.K]:{x:qn(b,b.closed?0:b.s0,0).x,z:qn(b,b.closed?0:b.s0,0).z},Lt=Math.hypot(j.x-ht.x,j.z-ht.z)||1,Wt=Math.hypot(P.x-j.x,P.z-j.z);q.prog=q.cp*b.seg+ce(1-Wt/Lt,0,1)*b.seg;let se=1;for(let re of q.bots)(!re.done&&re.s-b.s0>q.prog||re.done)&&se++;q.rank=se}}return!1}function ye(){let U=q.P,b=q.def,Z=Math.round(q.t*1e3);q.state="done",q.finalMs=Z,Ce[0].g.visible=Ce[1].g.visible=!1;let ct=[],Yt,Ut=b.name,j=q.kind==="race"?"Race \xB7 "+q.diff.name:"Time trial",ht=b.id+":"+q.kind,Lt=i.best[ht],Wt=Lt==null||Z<Lt;Wt&&(i.best[ht]=Z);let se=null,re=0;if(q.kind==="race"){let Me=q.bots.map(xe=>({name:xe.name,ms:xe.done?Math.round(xe.finish*1e3):null,est:Math.round((q.t+Math.max(0,U.endS-xe.s)/Math.max(12,xe.v||20))*1e3)})),Pe=[{name:"You",ms:Z,me:!0},...Me.map(xe=>({name:xe.name,ms:xe.ms!=null&&xe.ms<Z?xe.ms:xe.est>Z?xe.est:xe.est+Z}))].sort((xe,ue)=>xe.ms-ue.ms),Ie=Pe.findIndex(xe=>xe.me)+1;se=Pe.map(xe=>({name:xe.name,ms:xe.ms,me:xe.me})),Yt=["1st","2nd","3rd","4th","5th","6th"][Ie-1]+(Ie===1?" \u{1F3C6}":""),re=s.pay(b.pay*(v_[Ie-1]||.03)*q.diff.mult),ct.push(`Time ${On(Z)}${Wt&&Lt!=null?" \xB7 personal best!":""}`,`Prize ${ke(re)}`),Ie===1&&(i.wins[b.id]=(i.wins[b.id]||0)+1)}else{let Me=q.e.par,Pe=Z<=Me.gold?3:Z<=Me.silver?2:Z<=Me.bronze?1:0,Ie=i.medals[b.id]||0;Yt=On(Z),ct.push(Pe?["Bronze","Silver","Gold"][Pe-1]+" medal"+(Wt&&Lt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+On(Me.bronze));let xe=0;for(let ue=Ie+1;ue<=Pe;ue++)xe+=__[ue-1]*b.pay;if(Pe>Ie&&(i.medals[b.id]=Pe),re=s.pay(b.pay*.12+xe),ct.push(`Reward ${ke(re)}${Pe>Ie?" (medal bonus!)":""}`),Pe>Ie&&Bt&&Bt.medal(),Wt){let ue=q.rec.data(Z,Math.max(0,Fn.findIndex(Ge=>Ge.id===i.car)),i.cars[i.car].color);rf(ue,Z)&&(ps(b.id,ue),xn(b.id,Z,ue))}if(q.ghT&&q.gh){let ue=q.gh.d.ms;ct.push(Z<ue?`Beat the ghost by ${((ue-Z)/1e3).toFixed(2)}s`:`Ghost won by ${((Z-ue)/1e3).toFixed(2)}s`)}}s.save(),Jn(),jt={title:Ut,sub:j,big:Yt,lines:ct,rows:se},setTimeout(()=>{at==="event"&&q&&q.state==="done"&&(at="paused",$t="roam",w("results",xf(Object.assign({next:null},jt)),!1))},1800),ci(q.kind==="race"?"FINISH!":On(Z),"")}async function xn(U,b,Z){if(hi())try{let ct=await Yn.call("POST","/api/drive/ghost",{track:U,ms:b,car:z(i.car).name,data:Z});ct&&ct.improved&&We(`\u{1F30D} World rank #${ct.rank} on ${hn(Ht.find(Yt=>Yt.def.id===U).def.name)}`,"gold")}catch{}}let $n=U=>{if(["INPUT","SELECT","TEXTAREA"].includes(U.target.tagName))return;let b=U.key.toLowerCase();Nt[b]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(b)&&U.preventDefault(),!U.repeat&&Pn(b)},Je=U=>{Nt[U.key.toLowerCase()]=!1};addEventListener("keydown",$n,!0),addEventListener("keyup",Je,!0);let dn=()=>{for(let U in Nt)Nt[U]=!1;(at==="roam"||at==="event")&&lt()};addEventListener("blur",dn);function Pn(U){if(we(),U==="escape"){at==="menu"?he!=="home"&&N():at==="paused"?he==="pause"||he==="results"?he==="pause"&&ot():(he==="map"||he==="settings"||he==="events"||he==="garage"||he==="progress"||he==="tt")&&(q||at==="paused")&&(w("pause",wr(!!q),!0),v.classList.remove("clear")):at==="roam"||at==="event"?lt():at==="photo"&&Lh();return}if(at==="roam"||at==="event")if(U==="c")Ft=(Ft+1)%3,We(["Chase camera","Close camera","Hood camera"][Ft]);else if(U==="m")$t=at,at="paused",st();else if(U==="h")Qt=!Qt,wt(!0);else if(U==="p")La();else if(U==="n"){if(Bt){let b=(Bt.station()+2)%4-1;Bt.tune(b),a().station=b,We(b<0?"Radio off":"\u{1F4FB} "+Bt.stations[b],"cyan")}}else if(U==="r"){if(at==="event"&&q&&q.state==="count")return;P.respawn(g),P.vx=P.vz=0,Ee()}else U==="enter"&&at==="roam"&&Nh()&&($t="roam",at="paused",H());else at==="photo"?U==="p"&&Lh():at==="paused"&&U==="m"&&he==="map"&&w("pause",wr(!!q),!0)}function La(){L={a:ut+Math.PI,e:.18,d:7},$t=at,at="photo",wt(!1),We("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function Lh(){L=null,at=$t==="event"&&q?"event":"roam",wt(!0)}let Ns=null;n.canvas.addEventListener("mousedown",U=>{Ns=[U.clientX,U.clientY]}),addEventListener("mouseup",()=>{Ns=null}),addEventListener("mousemove",U=>{Ns&&L&&(L.a-=(U.clientX-Ns[0])*.005,L.e=ce(L.e+(U.clientY-Ns[1])*.004,-.05,1.3),Ns=[U.clientX,U.clientY])}),n.canvas.addEventListener("wheel",U=>{L&&(L.d=ce(L.d+U.deltaY*.01,3,24),U.preventDefault())},{passive:!1});let Dh={};function Mf(U){let b=Nt,Z=b.w||b.arrowup?1:0,ct=b.s||b.arrowdown?1:0,Yt=(b.a||b.arrowleft?-1:0)+(b.d||b.arrowright?1:0),Ut=b[" "]?1:0,j=b.shift?1:0,ht=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Lt=>Lt&&Lt.connected);if(ht){let Lt=ht.axes[0]||0;Math.abs(Lt)>.12&&(Yt=ce(Lt*1.15,-1,1));let Wt=ht.buttons[7]?ht.buttons[7].value:0,se=ht.buttons[6]?ht.buttons[6].value:0;Wt>.05&&(Z=Wt),se>.05&&(ct=se),ht.buttons[0]&&ht.buttons[0].pressed&&(Ut=1),(ht.buttons[2]&&ht.buttons[2].pressed||ht.buttons[5]&&ht.buttons[5].pressed)&&(j=1);let re=(Me,Pe)=>{let Ie=ht.buttons[Me]&&ht.buttons[Me].pressed;Ie&&!Dh[Me]&&Pe(),Dh[Me]=Ie};re(9,()=>Pn("escape")),re(3,()=>Pn("r")),re(4,()=>Pn("c")),re(8,()=>Pn("m"))}if(a().assist==="1"&&!ht){let Lt=P.speed;Yt*=1/(1+Lt*.006)}kt.thr=Z,kt.brk=ct,kt.steer=Yt,kt.hand=Ut,kt.nitro=j}let Nh=()=>{for(let U of It)if(Math.hypot(P.x-U.e.start.x,P.z-U.e.start.z)<16)return U;return null},Uh=(U,b,Z)=>{switch(U){case"roam":zt();break;case"events":we(),H();break;case"garage":we(),W();break;case"settings":it();break;case"progress":pt();break;case"quit":Hh(),s.close();break;case"back":at==="paused"&&($t==="roam"||$t==="event")&&he!=="home"?(w("pause",wr(!!q),!0),v.classList.remove("clear")):N();break;case"diff":Et.diff=b.id,H();break;case"race":te(b.id,"race");break;case"tt":Et.ghost=Zi(b.id)?"mine":"none",B(b.id);break;case"ghostsel":Et.ghost=b.id,B(Et.ttEvent);break;case"ghost":Et.ghost="pid:"+b.pid,We("Ghost selected","cyan"),te(Et.ttEvent,"tt");break;case"ttgo":te(b.id,"tt");break;case"travel":mt(b.id);break;case"resume":ot();break;case"restart":ie&&te(ie.id,ie.kind);break;case"retry":ie&&te(ie.id,ie.kind);break;case"abandon":M(),ne(),at="roam",wt(!0);break;case"map":st();break;case"drive":{i.car=b.id;let ct=i.cars[b.id];V(),P.setUpgrades(ct.lv),Jn(),W();break}case"buy":{let ct=Fn.find(Ut=>Ut.id===b.id),Yt=s.price(ct.price);s.spend(Yt)&&(i.cars[ct.id]={lv:[0,0,0],color:ct.color},i.car=ct.id,V(),Jn(),Bt&&Bt.medal(),We("\u{1F697} "+ct.name+" is yours!","gold")),W();break}case"upgrade":{let ct=+b.id,Yt=G(),Ut=i.cars[i.car];Ut.lv[ct]<3&&s.spend(Yt.upPrice[ct])&&(Ut.lv[ct]++,P.setUpgrades(Ut.lv),Jn(),Bt&&Bt.cp()),W();break}case"paint":{i.cars[i.car].color=b.id,k.setColor(b.id),Jn(),W();break}}};v.addEventListener("click",U=>{let b=U.target.closest("[data-act]");b&&(we(),Uh(b.dataset.act,b.dataset,b))}),v.addEventListener("input",Fh),v.addEventListener("change",Fh);function Fh(U){let b=U.target.dataset&&U.target.dataset.set;if(!b)return;let Z=U.target.value;(b==="music"||b==="sfx")&&(Z=+Z),a()[b]=Z,b==="music"&&Bt&&Bt.setMusic(Z),b==="sfx"&&Bt&&Bt.setSfx(Z),b==="station"&&(a().station=+Z,Bt&&Bt.tune(+Z)),b==="tod"&&(T=Z==="auto"?T:+Z),b==="weather"&&(Pt=Z==="auto"?0:+Z),b==="q"&&bf(Z),s.save()}function bf(U){h=U==="auto"?c<=4?"med":"high":U,C=h!=="low"&&ic,p=1,A(),m.shadowMap.enabled=h!=="low",_.sun.castShadow=h!=="low",d.traverse(b=>{b.material&&(Array.isArray(b.material)?b.material:[b.material]).forEach(ct=>ct.needsUpdate=!0)})}let ic=!0,sc=new Y,y_=new Y(0,1,0),Da=0,rc=0,Na=0,Ua=0;function Sf(U){if(P.boost)for(let b of[-1,1]){P.pt(b*P.def.W*.36,.3,-P.def.L/2-.1,Dt);let Z=-1,ct=Math.sin(P.yaw),Yt=Math.cos(P.yaw);rt.emit(Dt.x,Dt.y,Dt.z,ct*Z*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,Yt*Z*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function wf(U){let b=P,Z=Math.sin(b.yaw),ct=Math.cos(b.yaw),Yt=b.speed,Ut=b.def.W*.46,j=-b.def.L*.3,ht=Math.abs(b.slip),Lt=b.grounded&&b.surf!=="asphalt"&&Yt>6;for(let Wt=0;Wt<2;Wt++){let se=Wt?1:-1;b.pt(se*Ut,.05,j,Dt);let re="r"+Wt;if(b.grounded&&ht>2.6&&Yt>8&&(b.surf==="asphalt"||b.surf==="dirt")?_t.mark(re,Dt.x,Dt.y,Dt.z,Z,ct,.17,b.surf==="dirt"?.35:ce(ht*.1,.25,.7)):_t.release(re),b.grounded&&(ht>3&&Yt>8&&b.surf==="asphalt"||ac&&Yt>10)&&Math.random()<U*60*ce(ht*.12,.2,.8)&&Mt.emit(Dt.x,Dt.y+.2,Dt.z,(Math.random()-.5)*2-b.vx*.05,.8+Math.random(),(Math.random()-.5)*2-b.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Lt&&Math.random()<U*60*ce(Yt/40,.2,1)){let Me=b.surf==="sand"?[.85,.75,.55]:b.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];Mt.emit(Dt.x,Dt.y+.2,Dt.z,(Math.random()-.5)*3-b.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-b.vz*.08,1.1,.7,2.8,Me,.4,-.2,.96)}Q>.3&&b.grounded&&Yt>12&&b.surf==="asphalt"&&Math.random()<U*40&&Mt.emit(Dt.x,Dt.y+.1,Dt.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(b.impact>5){for(let Wt=0;Wt<10;Wt++)rt.emit(b.x,b.y+.7,b.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);Bt&&Bt.hit(b.impact),X=Math.max(X,Math.min(.9,b.impact*.07))}if(b.landed>6){Bt&&Bt.land(b.landed),X=Math.max(X,Math.min(.7,b.landed*.03));for(let Wt=0;Wt<8;Wt++)Mt.emit(b.x+(Math.random()-.5)*3,b.y+.2,b.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);b.landed=0}Sf(U)}let ac=!1;function Tf(U){let b=P,Z=At,ct=Ef,Yt=0;for(let j=0;j<dt.coins.length;j++){let ht=dt.coins[j];if(Rn.has(j))ct.position.set(0,-999,0),ct.scale.setScalar(1e-4);else{ct.position.set(ht.x,ht.y+Math.sin(Z*2+j)*.15,ht.z),ct.rotation.set(0,Z*2.4+j,0),ct.scale.setScalar(1);let Wt=b.x-ht.x,se=b.z-ht.z;if(Wt*Wt+se*se<16&&Math.abs(b.y+1-ht.y)<4){Rn.add(j);let re=s.pay(1.5);if(Pi=1,Bt&&Bt.coin(),We(`\u{1FA99} Coin ${Rn.size}/${dt.coins.length} \xB7 +${ke(re)}`,"gold"),Rn.size===dt.coins.length){let Me=s.pay(120);We(`\u{1F3C6} All coins found! +${ke(Me)}`,"gold"),Bt&&Bt.medal()}Jn()}}ct.updateMatrix(),vt.setMatrixAt(j,ct.matrix);let Lt=ct.scale.x;ct.rotation.set(0,0,0),ct.position.y+=20,ct.scale.set(Lt,Lt,Lt),ct.updateMatrix(),Rt.setMatrixAt(j,ct.matrix),Yt++}vt.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0;for(let j of dt.marks)if(!nn.has(j.id)&&Math.hypot(b.x-j.x,b.z-j.z)<75){nn.add(j.id);let ht=s.pay(14);Bt&&Bt.medal(),We(`\u{1F4CD} Discovered ${hn(j.name)} \xB7 +${ke(ht)}`,"gold"),Jn()}fs-=U;for(let j of dt.traps){let ht=b.x-j.x,Lt=b.z-j.z,Wt=ht*j.tx+Lt*j.tz;if(Math.abs(-ht*j.tz+Lt*j.tx)<j.hw+1&&Math.abs(Wt)<2.2&&b.grounded&&!j.hit){j.hit=!0;let re=b.speed,Me=i.traps[j.id]||0,Pe=re*3.6,Ie=Pe>=230?3:Pe>=190?2:Pe>=150?1:0,xe=Me*3.6>=230?3:Me*3.6>=190?2:Me*3.6>=150?1:0;n.nfx.style.opacity=0,Af();let ue=0;Ie>xe&&(ue=s.pay(10*(Ie-xe))),re>Me&&(i.traps[j.id]=re),We(`\u{1F4F8} ${hn(j.name)}: ${Math.round(re*Ii()[1])} ${Ii()[0]} ${"\u2605".repeat(Ie)}${"\u2606".repeat(3-Ie)}${ue?" \xB7 +"+ke(ue):""}`,"cyan"),Bt&&Bt.cp(),Jn()}Math.abs(Wt)>12&&(j.hit=!1)}if(b.drifting)Ne+=U,Ot+=U*Math.abs(b.slip)*Math.min(b.speed,40)*(1+Ne*.3)*.9,En=0,b.nitro=Math.min(1,b.nitro+U*.06);else if(Ot>0){if(En+=U,b.impact>4||!b.grounded&&En>.4)Ot=0,Ne=0,En=0;else if(En>1.1){if(Ot>250){if(un+=Ot,li)bn+=Ot;else{let j=s.pay(Ot/500);We(`\u{1F300} Drift ${Math.round(Ot)} pts \xB7 +${ke(j)}`,"cyan")}$i("driftBest",Math.round(Ot))}Ot=0,Ne=0,En=0}}let Ut=null;for(let j of dt.zones)Math.hypot(b.x-j.x,b.z-j.z)<j.r&&(Ut=j);if(Ut&&!li)li=Ut,bn=0,We(`\u{1F300} ${hn(Ut.name)} \u2014 drift for points! Best ${Math.round(i.zones[Ut.id]||0)}`,"cyan");else if(!Ut&&li){let j=li;li=null,Ot>250&&(bn+=Ot,Ot=0);let ht=i.zones[j.id]||0;if(bn>300){let Lt=bn>=16e3?3:bn>=8e3?2:bn>=3e3?1:0,Wt=ht>=16e3?3:ht>=8e3?2:ht>=3e3?1:0,se=s.pay(bn/600+20*Math.max(0,Lt-Wt));bn>ht&&(i.zones[j.id]=Math.round(bn)),We(`\u{1F300} ${hn(j.name)}: ${Math.round(bn)} pts ${"\u2605".repeat(Lt)}${"\u2606".repeat(3-Lt)} \xB7 +${ke(se)}`,"gold"),Jn()}bn=0}if(!b.grounded&&!Bn&&b.airT>.12&&(Bn={x:b.x,z:b.z,t:0}),Bn&&(Bn.t+=U,b.grounded)){let j=Math.hypot(b.x-Bn.x,b.z-Bn.z);if(Bn.t>.7&&j>22){let ht=null,Lt=60;for(let Wt of g.items.jumps){let se=Math.hypot(Bn.x-Wt.x,Bn.z-Wt.z);se<Lt&&(Lt=se,ht=Wt)}if(ht){let Wt=i.jumps[ht.id]||0,se=0;j>Wt+3&&(i.jumps[ht.id]=j,se=s.pay(6+j/8)),We(`\u{1F680} ${hn(ht.name)}: ${Math.round(j)} m air${se?" \xB7 +"+ke(se):""}`,"gold"),Jn()}else We(`\u{1F680} ${Math.round(j)} m air`,"cyan")}Bn=null}}let Ef=new Ze,Us=document.createElement("div");Us.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(Us);let Af=()=>{Us.style.transition="none",Us.style.opacity=.7,requestAnimationFrame(()=>{Us.style.transition="opacity .45s",Us.style.opacity=0})},Ji=new Y;function Rf(U){let b=P,Z=b.speed;if(at==="menu"||at==="paused"&&(he==="garage"||he==="home"||he==="events"||he==="tt"||he==="results"&&!1)){ft+=U*.28;let Lt=7.2+(he==="garage"?.6:.8),Wt=ft+(he==="garage"?.9:0);Ji.set(b.x+Math.sin(Wt)*Lt,b.y+1.9+Math.sin(ft*.5)*.35,b.z+Math.cos(Wt)*Lt),O.lerp(Ji,Math.min(1,U*3)),gt.set(b.x,b.y+.7,b.z),f.position.copy(O),f.lookAt(gt),Ct+=(48-Ct)*Math.min(1,U*4),f.fov=Ct,f.updateProjectionMatrix();return}if(at==="photo"&&L){Ji.set(b.x+Math.sin(L.a)*Math.cos(L.e)*L.d,b.y+1+Math.sin(L.e)*L.d,b.z+Math.cos(L.a)*Math.cos(L.e)*L.d),O.lerp(Ji,Math.min(1,U*8)),f.position.copy(O),f.lookAt(b.x,b.y+.8,b.z),Ct+=(45-Ct)*Math.min(1,U*5),f.fov=Ct,f.updateProjectionMatrix();return}let ct=Z>4?Math.atan2(b.vx,b.vz):b.yaw,Yt=b.yaw+br(b.yaw,ct)*(b.fwd>0?.5:0);ut+=br(ut,Yt)*Math.min(1,U*(Z>5?4.2:2));let Ut=b.boost?1:0,j=(Ft===2?74:60)+ce(Z,0,90)*.26+Ut*11;Ct+=(j-Ct)*Math.min(1,U*3);let ht=0;if(a().shake==="1"&&(ht=X*.35+(b.grounded?ce(Z/80,0,1)*(b.surf==="asphalt"?.008:.05):0)+Ut*.02),X=Math.max(0,X-U*2.2),Ft===2){b.pt(0,b.def.H*.95,b.def.L*.12,Dt),f.position.set(Dt.x,Dt.y,Dt.z);let Lt=sc.set(Math.sin(b.yaw)*30,0,Math.cos(b.yaw)*30).add(f.position);Lt.y+=-b.pitch*14,f.lookAt(Lt),f.rotateZ(-b.roll*.6),k.group.visible=!1}else{k.group.visible=!0;let Lt=(Ft===1?5:6.6)+ce(Z*.018,0,1.6)+Ut*.6,Wt=(Ft===1?1.7:2.3)+ce(Z*.004,0,.5);Ji.set(b.x-Math.sin(ut)*Lt,b.y+Wt,b.z-Math.cos(ut)*Lt),O.x+=(Ji.x-O.x)*Math.min(1,U*14),O.z+=(Ji.z-O.z)*Math.min(1,U*14),O.y+=(Ji.y-O.y)*Math.min(1,U*6);let se=g.H(O.x,O.z)+.9;O.y<se&&(O.y=se),f.position.copy(O),gt.set(b.x+Math.sin(ut)*3.5,b.y+1.1+(Ft===1?.2:.5),b.z+Math.cos(ut)*3.5),f.lookAt(gt)}ht>.001&&(f.position.x+=(Math.random()-.5)*ht,f.position.y+=(Math.random()-.5)*ht,f.position.z+=(Math.random()-.5)*ht),f.fov=Ct,f.updateProjectionMatrix()}function Cf(U){let b=P,[Z,ct]=Ii(),Yt=ce(b.speed/(b.def.speed*Ia(b.lv).eng),0,1.1)*5.4,Ut=Math.min(6,1+Math.floor(Yt));uf(n.speedo,{speed:b.speed*ct,unit:Z,rpm:Yt%1*.8+.2+(b.boost?.1:0),nitro:b.nitro,boost:b.boost,gear:b.fwd<-.6?"R":b.speed<.6?"N":String(Ut),drift:Ot>60?Math.round(Ot):0}),n.nfx.style.opacity=b.boost?1:0,n.vig.style.opacity=.3+ce(b.speed/90,0,.5);let j=gn,ht=ze,Lt=ht/2/330*(pe/g.size)*(g.size/1)/1;j.setTransform(1,0,0,1,0,0),j.clearRect(0,0,ht,ht),j.save(),j.translate(ht/2,ht/2),j.rotate(b.yaw+Math.PI);let Wt=ht/2/330,se=pe/g.size;j.scale(Wt/se,Wt/se);let[re,Me]=Oe(b.x,b.z);j.translate(-re,-Me),j.drawImage($,0,0);let Pe=1/(Wt/se),Ie=(Ge,Ke,tn,Be)=>{let[pn,ii]=Oe(Ge,Ke);j.fillStyle=Be,j.beginPath(),j.arc(pn,ii,tn*Pe*1,0,Re),j.fill()};if(q&&q.state!=="done"){let Ge=q.P;j.beginPath();for(let tn=0;tn<Ge.n;tn+=2){let[Be,pn]=Oe(Ge.X[tn],Ge.Z[tn]);tn?j.lineTo(Be,pn):j.moveTo(Be,pn)}j.lineWidth=6*Pe,j.strokeStyle="rgba(255,214,58,.9)",j.stroke();let Ke=Ge.cps[q.cp%Ge.K];q.cp<Ge.total&&Ie(Ke.x,Ke.z,8,"#fff");for(let tn of q.bots)Ie(tn.x,tn.z,6,"#ff4d4d");q.gh&&q.gh._o&&Ie(q.gh._o.x,q.gh._o.z,6,"#66f0ff")}else{for(let Ge of It)Ie(Ge.e.start.x,Ge.e.start.z,9,Ge.e.def.tier===3?"#ff5a3a":Ge.e.def.tier===2?"#ffa22a":"#39d6ff");dt.coins.forEach((Ge,Ke)=>{!Rn.has(Ke)&&Math.hypot(Ge.x-b.x,Ge.z-b.z)<330&&Ie(Ge.x,Ge.z,4,"#ffd24a")})}if(j.restore(),j.fillStyle="#ff2d55",j.strokeStyle="#fff",j.lineWidth=2,j.beginPath(),j.moveTo(ht/2,ht/2-14),j.lineTo(ht/2+10,ht/2+11),j.lineTo(ht/2,ht/2+6),j.lineTo(ht/2-10,ht/2+11),j.closePath(),j.fill(),j.stroke(),q&&q.state!=="count"||q&&q.state==="count"){let Ge=n.topl.querySelector(".pos b"),Ke=n.topl.querySelector(".lap b"),tn=n.topl.querySelector(".tim b"),Be=n.topl.querySelector(".tim .d");if(Ge){let pn=q.P;Ge.textContent=q.kind==="race"?q.rank+" / "+(q.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=q.kind==="race"?"Position":"Time trial",Ke.textContent=pn.closed?Math.min(pn.laps,Math.floor(q.cp/pn.K)+1)+" / "+pn.laps:"CP "+Math.min(q.cp+1,pn.total)+"/"+pn.total,tn.textContent=On(q.state==="done"?q.finalMs:q.t*1e3);let ii=i.best[q.def.id+":"+q.kind];Be.innerHTML=ii!=null?"Best "+On(ii):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${ke(s.money())}</div><div class="chip">\u{1FA99} ${Rn.size}/${dt.coins.length}</div>`+(Bt&&Bt.station()>=0?`<div class="chip">\u{1F4FB} ${Bt.stations[Bt.station()]}</div>`:"");let xe=at==="roam"?Nh():null,ue="";xe?ue=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${hn(xe.e.def.name)}\u201D</div>`:zn>0&&at==="roam"&&(ue="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==ue&&(n.botl.dataset.h=ue,n.botl.innerHTML=ue),n.botl.style.opacity=ue?1:0}function Oh(U){a().tod==="auto"?T=(T+U*(24/900))%24:T=+a().tod,a().weather==="auto"?(xt-=U,xt<=0&&(xt=80+Math.random()*160,Pt=Math.random()<.3?.4+Math.random()*.6:0)):Pt=+a().weather,Q+=(Pt-Q)*Math.min(1,U*.25)}let Bh=performance.now(),zh=!0,oc=0,Pf=0;function kh(U){if(!zh)return;oc=requestAnimationFrame(kh);let b=Math.min(.05,(U-Bh)/1e3);if(Bh=U,At+=b,Pf++,Da+=b,rc++,Da>4){let ht=rc/Da;Da=0,rc=0,a().q==="auto"&&at!=="menu"&&(ht<30?(Na++,Na>=2&&(Na=0,p>.65?(p=Math.max(.6,p-.15),A()):C?C=!1:m.shadowMap.enabled&&(m.shadowMap.enabled=!1,_.sun.castShadow=!1,d.traverse(Lt=>{Lt.material&&(Array.isArray(Lt.material)?Lt.material:[Lt.material]).forEach(se=>se.needsUpdate=!0)})))):Na=0)}let Z=at==="roam"||at==="event";Mf(b);let ct=at==="event"&&q&&(q.state==="count"||q.state==="done");if(Oh(b),Z||at==="menu"||at==="paused"||at==="photo"){if(Z){let ht=ct?q.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:kt;if(P.brakeOn=ht.brk>0&&P.fwd>1||ht.hand?1:0,ac=ht.brk>.8&&P.fwd>20&&P.grounded,at==="event"&&q&&q.state==="count")P.sync(b);else{let Lt=P.x,Wt=P.z;P.step(b,ht,g,{rain:Q,noNitro:!1}),i.odo+=Math.hypot(P.x-Lt,P.z-Wt)}if(P.water){Bt&&Bt.splash();for(let Wt=0;Wt<24;Wt++)rt.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);We("\u{1F30A} Splash! Back on the road","cyan");let Lt=P.lastSafe;P.reset(g,Lt.x,Lt.z,Lt.yaw),Ee()}if(at==="event"&&q&&Cn(b),Tf(b),wf(b),zn>0&&(zn-=b*(P.speed>5?1:.2)),vi>0&&(vi-=b,vi<=0&&(n.center.innerHTML="")),Ua+=b,Ua>.033&&(Ua=0,Qt||Cf(b)),Bt){let Lt=ce(P.speed/(P.def.speed*Ia(P.lv).eng),0,1.1)*5.4;Bt.update(Lt%1*.8+.2+(P.boost?.12:0),kt.thr,P.speed,P.grounded?ce((Math.abs(P.slip)-2)/8,0,1)+(ac?.4:0):0,P.boost,P.surf,!ct||!0,1)}}else if(at==="paused"||at==="menu"){if(P.sync(b),Bt&&Bt.update(.2,0,0,0,!1,"asphalt",!1),at==="paused"&&q&&q.state==="done")for(let ht of q.bots)ht.step(b,g,1,!0);at==="menu"&&Ua++}at==="photo"&&P.sync(b)}let Yt=.28+Q*.55,Ut=x.update(T,Yt,Q,b,f.position,!1);_.update(Ut,Q,sc.set(P.x,P.y,P.z));let j=Ut.night;g.mats.windows&&"emissiveIntensity"in g.mats.windows&&(g.mats.windows.emissiveIntensity=j*1.4),nt&&(nt.visible=tt.visible=j>.25,tt.material.opacity=ce((j-.2)*.9,0,.7));{let ht=ce((j-.15)*1.5+(Q>.5?.4:0),0,1);if(k.setLights(ht>.3),k.setNight(ht,P.brakeOn),q)for(let Lt of q.bots)Lt.model.setLights(ht>.3),Lt.model.setNight(ht,0)}J.intensity=ce((j-.2)*1.4,0,1)*1800,J.intensity>0&&(P.pt(0,.7,2,Dt),J.position.set(Dt.x,Dt.y,Dt.z),P.pt(0,.2,40,Dt),J.target.position.set(Dt.x,Dt.y,Dt.z),J.target.updateMatrixWorld()),g.seaTex&&g.seaTex.forEach((ht,Lt)=>{ht.offset.x=At*(Lt?-.004:.003),ht.offset.y=At*(Lt?.002:.004)}),g.treeTime.value=At,g.windmillBlades&&(g.windmillBlades.rotation.z=At*.6);for(let ht of It)ht.bm.uniforms.uT.value=At,ht.ring.rotation.z=At*.5,ht.g.visible=(at!=="event"||!q)&&at!=="menu",ht.lb.visible=Math.hypot(P.x-ht.e.start.x,P.z-ht.e.start.z)<1400,ht.lb.scale.setScalar(Math.max(1,Math.hypot(f.position.x-ht.e.start.x,f.position.z-ht.e.start.z)/160));for(let ht of Ce)ht.bm.uniforms.uT.value=At;if(ve(),Rf(b),Mt.update(b,f.fov,m.domElement.height),rt.update(b,f.fov,m.domElement.height),Tt.update(At,f.position,Q,sc.set(P.vx,P.vy,P.vz)),C&&ic){if(S.render(),y<4&&(y++,y===4)){let ht=m.getContext(),Lt=new Uint8Array(8);ht.readPixels(Math.floor(ht.drawingBufferWidth/2),Math.floor(ht.drawingBufferHeight/2),1,1,ht.RGBA,ht.UNSIGNED_BYTE,Lt),Lt[3]===0&&(ic=!1,C=!1)}}else m.render(d,f)}let If=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),N(),at="menu"};Oh(0),x.update(T,.3,0,0,f.position,!0),Ee(),f.position.copy(O);try{m.compile(d,f)}catch{}oc=requestAnimationFrame(kh),If();function Hh(){zh=!1,cancelAnimationFrame(oc),removeEventListener("keydown",$n,!0),removeEventListener("keyup",Je,!0),removeEventListener("resize",A),removeEventListener("blur",dn),Bt&&Bt.dispose();try{m.dispose(),S.dispose()}catch{}e.remove(),s.save()}return{destroy:Hh,debug:{W:g,scene:d,camera:f,player:P,renderer:m,comp:S,get ev(){return q},startEvent:te,startRoam:zt,act:Uh,EV:Ht,COL:dt,setTod:U=>{T=U,a().tod=String(U)},get mode(){return at},keys:Nt,openGarage:W,openEvents:H,sky:x,lights:_,onKey:Pn,get photo(){return L}}}}export{Db as boot};
