var cu=0,Nc=1,hu=2;var Ms=1,uu=2,lr=3,is=0,Tn=1,Un=2,Oi=0,cr=1,oi=2,Uc=3,Fc=4,fu=5;var bs=100,du=101,pu=102,mu=103,gu=104,xu=200,_u=201,vu=202,yu=203,Oc=204,Bc=205,Mu=206,bu=207,Su=208,Tu=209,Eu=210,wu=211,Au=212,Ru=213,Cu=214,ho=0,uo=1,fo=2,Ys=3,po=4,mo=5,go=6,xo=7,zc=0,Pu=1,Iu=2,Mi=0,la=1,ca=2,ha=3,Ss=4,ua=5,fa=6,da=7;var kc=300,Ts=301,hr=302,Xo=303,qo=304,$s=1e3,In=1001,_o=1002,vn=1003,Lu=1004;var pa=1005;var Ln=1006,Yo=1007;var Bi=1008;var Fn=1009,Hc=1010,Gc=1011,ur=1012,$o=1013,li=1014,Qn=1015,pn=1016,Zo=1017,Ko=1018,Es=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,ci=1023,Li=1026,zi=1027,Jo=1028,Qo=1029,ss=1030,jo=1031;var el=1033,ma=33776,ga=33777,xa=33778,_a=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,va=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,vl=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,Tl=37821,El=36492,wl=36494,Al=36495,Rl=36283,Cl=36284,ya=36285,Pl=36286;var Dr=2300,vo=2301,lo=2302,bc=2303,Sc=2400,Tc=2401,Ec=2402;var Du=3200,Yc=3201;var Il=0,Nu=1,ki="",un="srgb",Nr="srgb-linear",Ur="linear",Nt="srgb";var co=7680;var Uu=519,Fu=512,Ou=513,Bu=514,$c=515,zu=516,ku=517,Zc=518,Kc=519,Jc=35044;var Qc="300 es",Kn=2e3,Zs=2001;function Sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=Fr("canvas");return i.style.display="block",i}var Ch={},Ks=null;function Or(...i){let e="THREE."+i.shift();Ks?Ks("log",e,...i):console.log(e,...i)}function Gu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Gu(i);let e="THREE."+i.shift();if(Ks)Ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Gu(i);let e="THREE."+i.shift();if(Ks)Ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ds(...i){let e=i.join(" ");e in Ch||(Ch[e]=!0,ot(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wu={[ho]:ho,[fo]:go,[po]:po,[Ys]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:Ys},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,yo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Ed(i,e){return(i%e+e)%e}function Jl(i,e,t){return(1-t)*i+t*e}function Xu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,e){if(e.constructor===Float32Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yu(i,e){if(e.constructor===Float32Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var sh=class sh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;var ye=sh,fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],d=r[a+1],f=r[a+2],y=r[a+3];if(p!==y||c!==u||l!==d||h!==f){let m=c*u+l*d+h*f+p*y;m<0&&(u=-u,d=-d,f=-f,y=-y,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),I=Math.sin(M);g=Math.sin(g*M)/I,o=Math.sin(o*M)/I,c=c*g+u*o,l=l*g+d*o,h=h*g+f*o,p=p*g+y*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+f*o,p=p*g+y*o;let M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return e[t]=o*f+h*p+c*d-l*u,e[t+1]=c*f+h*u+l*p-o*d,e[t+2]=l*f+h*d+o*u-c*p,e[t+3]=h*f-o*p-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),d=c(s/2),f=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p-u*d*f;break;case"YXZ":this._x=u*h*p+l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p+u*d*f;break;case"ZXY":this._x=u*h*p-l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p-u*d*f;break;case"ZYX":this._x=u*h*p-l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p+u*d*f;break;case"YZX":this._x=u*h*p+l*d*f,this._y=l*d*p+u*h*f,this._z=l*h*f-u*d*p,this._w=l*h*p-u*d*f;break;case"XZY":this._x=u*h*p-l*d*f,this._y=l*d*p-u*h*f,this._z=l*h*f+u*d*p,this._w=l*h*p+u*d*f;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;var G=rh,Ql=new G,Ph=new fn,ah=class ah{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],f=n[8],y=s[0],m=s[3],g=s[6],M=s[1],I=s[4],b=s[7],T=s[2],N=s[5],v=s[8];return r[0]=a*y+o*M+c*T,r[3]=a*m+o*I+c*N,r[6]=a*g+o*b+c*v,r[1]=l*y+h*M+p*T,r[4]=l*m+h*I+p*N,r[7]=l*g+h*b+p*v,r[2]=u*y+d*M+f*T,r[5]=u*m+d*I+f*N,r[8]=u*g+d*b+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,u=o*c-h*r,d=l*r-a*c,f=t*p+n*u+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=p*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var pt=ah,jl=new pt,Ih=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var Et=wd();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Fr("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var Rd=0,tc=new G,Dn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=Ln,a=Bi,o=ci,c=Fn,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=rs(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=kc;Dn.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],f=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(l+1)/2,b=(d+1)/2,T=(g+1)/2,N=(h+u)/4,v=(p+y)/4,P=(f+m)/4;return I>b&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=N/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=N/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(p-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var qt=oh,bo=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wo=class Wo{constructor(e,t,n,s,r,a,o,c,l,h,p,u,d,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,p,u,d,f,y,m)}set(e,t,n,s,r,a,o,c,l,h,p,u,d,f,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=f,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*p,f=o*h,y=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=d+f*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=f+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*p,f=l*h,y=l*p;t[0]=u+y*o,t[4]=f*o-d,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*p,f=l*h,y=l*p;t[0]=u-y*o,t[4]=-a*p,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*p,f=o*h,y=o*p;t[0]=c*h,t[4]=f*l-d,t[8]=u*l+y,t[1]=c*p,t[5]=y*l+u,t[9]=d*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=y-u*p,t[8]=f*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*p+f,t[10]=u-y*p}else if(e.order==="XZY"){let u=a*c,d=a*l,f=o*c,y=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+y,t[5]=a*h,t[9]=d*p-f,t[2]=f*p-d,t[6]=o*h,t[10]=y*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Vi.crossVectors(n,kn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Vi.crossVectors(n,kn)),Vi.normalize(),Fa.crossVectors(kn,Vi),s[0]=Vi.x,s[4]=Fa.x,s[8]=kn.x,s[1]=Vi.y,s[5]=Fa.y,s[9]=kn.y,s[2]=Vi.z,s[6]=Fa.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],f=n[2],y=n[6],m=n[10],g=n[14],M=n[3],I=n[7],b=n[11],T=n[15],N=s[0],v=s[4],P=s[8],_=s[12],A=s[1],B=s[5],E=s[9],q=s[13],k=s[2],z=s[6],H=s[10],X=s[14],J=s[3],W=s[7],Q=s[11],ae=s[15];return r[0]=a*N+o*A+c*k+l*J,r[4]=a*v+o*B+c*z+l*W,r[8]=a*P+o*E+c*H+l*Q,r[12]=a*_+o*q+c*X+l*ae,r[1]=h*N+p*A+u*k+d*J,r[5]=h*v+p*B+u*z+d*W,r[9]=h*P+p*E+u*H+d*Q,r[13]=h*_+p*q+u*X+d*ae,r[2]=f*N+y*A+m*k+g*J,r[6]=f*v+y*B+m*z+g*W,r[10]=f*P+y*E+m*H+g*Q,r[14]=f*_+y*q+m*X+g*ae,r[3]=M*N+I*A+b*k+T*J,r[7]=M*v+I*B+b*z+T*W,r[11]=M*P+I*E+b*H+T*Q,r[15]=M*_+I*q+b*X+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],d=e[14],f=e[3],y=e[7],m=e[11],g=e[15],M=c*d-l*u,I=o*d-l*p,b=o*u-c*p,T=a*d-l*h,N=a*u-c*h,v=a*p-o*h;return t*(y*M-m*I+g*b)-n*(f*M-m*T+g*N)+s*(f*I-y*T+g*v)-r*(f*b-y*N+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],d=e[11],f=e[12],y=e[13],m=e[14],g=e[15],M=t*o-n*a,I=t*c-s*a,b=t*l-r*a,T=n*c-s*o,N=n*l-r*o,v=s*l-r*c,P=h*y-p*f,_=h*m-u*f,A=h*g-d*f,B=p*m-u*y,E=p*g-d*y,q=u*g-d*m,k=M*q-I*E+b*B+T*A-N*_+v*P;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(o*q-c*E+l*B)*z,e[1]=(s*E-n*q-r*B)*z,e[2]=(y*v-m*N+g*T)*z,e[3]=(u*N-p*v-d*T)*z,e[4]=(c*A-a*q-l*_)*z,e[5]=(t*q-s*A+r*_)*z,e[6]=(m*b-f*v-g*I)*z,e[7]=(h*v-u*b+d*I)*z,e[8]=(a*E-o*A+l*P)*z,e[9]=(n*A-t*E-r*P)*z,e[10]=(f*N-y*b+g*M)*z,e[11]=(p*b-h*N-d*M)*z,e[12]=(o*_-a*B-c*P)*z,e[13]=(t*B-n*_+s*P)*z,e[14]=(y*I-f*T-m*M)*z,e[15]=(h*T-p*I+u*M)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,p=o+o,u=r*l,d=r*h,f=r*p,y=a*h,m=a*p,g=o*p,M=c*l,I=c*h,b=c*p,T=n.x,N=n.y,v=n.z;return s[0]=(1-(y+g))*T,s[1]=(d+b)*T,s[2]=(f-I)*T,s[3]=0,s[4]=(d-b)*N,s[5]=(1-(u+g))*N,s[6]=(m+M)*N,s[7]=0,s[8]=(f+I)*v,s[9]=(m-M)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let l=1/a,h=1/o,p=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,y;if(c)f=r/(a-r),y=a*r/(a-r);else if(o===Kn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zs)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),f,y;if(c)f=1/(a-r),y=a/(a-r);else if(o===Kn)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zs)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wo.prototype.isMatrix4=!0;var At=Wo,Cs=new G,ti=new At,Cd=new G(0,0,0),Pd=new G(1,1,1),Vi=new G,Fa=new G,kn=new G,Dh=new At,Nh=new fn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Id=0,Uh=new G,Ps=new fn,Ei=new At,Oa=new G,Mr=new G,Ld=new G,Dd=new fn,Fh=new G(1,0,0),Oh=new G(0,1,0),Bh=new G(0,0,1),zh={type:"added"},Nd={type:"removed"},Is={type:"childadded",child:null},nc={type:"childremoved",child:null},dn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new yn,n=new fn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new pt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Mr,Oa,this.up):Ei.lookAt(Oa,Mr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),Is.child=e,this.dispatchEvent(Is),Is.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new G(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Ed(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=$u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Et.workingToColorSpace(wn.copy(this),e),Math.round(wt(wn.r*255,0,255))*65536+Math.round(wt(wn.g*255,0,255))*256+Math.round(wt(wn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=un){Et.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ba);let n=Jl(Wi.h,Ba.h,t),s=Jl(Wi.s,Ba.s,t),r=Jl(Wi.l,Ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new tt;tt.NAMES=$u;var kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new G,wi=new G,sc=new G,Ai=new G,Ls=new G,Ds=new G,kh=new G,rc=new G,ac=new G,oc=new G,lc=new qt,cc=new qt,hc=new qt,Pi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),wi.subVectors(n,t),sc.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(wi),c=ni.dot(sc),l=wi.dot(wi),h=wi.dot(sc),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-o*h)*u,f=(a*h-o*c)*u;return r.set(1-d-f,f,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),wi.subVectors(e,t),ni.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),rc.subVectors(e,n);let c=Ls.dot(rc),l=Ds.dot(rc);if(c<=0&&l<=0)return t.copy(n);ac.subVectors(e,s);let h=Ls.dot(ac),p=Ds.dot(ac);if(h>=0&&p<=h)return t.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ls,a);oc.subVectors(e,r);let d=Ls.dot(oc),f=Ds.dot(oc);if(f>=0&&d<=f)return t.copy(r);let y=d*l-c*f;if(y<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Ds,o);let m=h*f-d*p;if(m<=0&&p-h>=0&&d-f>=0)return kh.subVectors(r,s),o=(p-h)/(p-h+(d-f)),t.copy(s).addScaledVector(kh,o);let g=1/(m+y+u);return a=y*g,o=u*g,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),ka.subVectors(this.max,br),Ns.subVectors(e.a,br),Us.subVectors(e.b,br),Fs.subVectors(e.c,br),Xi.subVectors(Us,Ns),qi.subVectors(Fs,Us),cs.subVectors(Ns,Fs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-cs.z,cs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,cs.z,0,-cs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-cs.y,cs.x,0];return!uc(t,Ns,Us,Fs,ka)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Ns,Us,Fs,ka))?!1:(Ha.crossVectors(Xi,qi),t=[Ha.x,Ha.y,Ha.z],uc(t,Ns,Us,Fs,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new G,new G,new G,new G,new G,new G,new G,new G],ii=new G,za=new yi,Ns=new G,Us=new G,Fs=new G,Xi=new G,qi=new G,cs=new G,br=new G,ka=new G,Ha=new G,hs=new G;function uc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var an=new G,Ga=new ye,Fd=0,en=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var Hr=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=new yi,Sr=new G,fc=new G,$i=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(fc)),this.expandByPoint(Sr.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bd=0,Zn=new At,dc=new dn,Os=new G,Hn=new yi,Tr=new yi,_n=new G,sn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?Gr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Hn.min,Tr.min),Hn.expandByPoint(_n),_n.addVectors(Hn.max,Tr.max),Hn.expandByPoint(_n)):(Hn.expandByPoint(Tr.min),Hn.expandByPoint(Tr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)_n.fromBufferAttribute(o,l),c&&(Os.fromBufferAttribute(e,l),_n.add(Os)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new G,c[_]=new G;let h=new G,p=new G,u=new G,d=new ye,f=new ye,y=new ye,m=new G,g=new G;function M(_,A,B){l[_]=l[A]=l[B]=1,h.fromBufferAttribute(n,_),p.fromBufferAttribute(n,A),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,_),f.fromBufferAttribute(r,A),y.fromBufferAttribute(r,B),p.sub(h),u.sub(h),f.sub(d),y.sub(d);let E=1/(f.x*y.y-y.x*f.y);isFinite(E)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(E),o[_].add(m),o[A].add(m),o[B].add(m),c[_].add(g),c[A].add(g),c[B].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let _=0,A=I.length;_<A;++_){let B=I[_],E=B.start,q=B.count;for(let k=E,z=E+q;k<z;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new G,T=new G,N=new G,v=new G;function P(_){N.fromBufferAttribute(s,_),v.copy(N);let A=o[_];b.copy(A),b.sub(N.multiplyScalar(N.dot(A))).normalize(),T.crossVectors(v,A);let E=T.dot(c[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,E)}for(let _=0,A=n.count;_<A;++_)l[_]&&P(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,p=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),d=0,f=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let g=0;g<h;g++)u[f++]=l[d++]}return new en(u,h,p)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new G,js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},pc=new G,zd=new G,kd=new pt,si=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kd.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hd=0,Di=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=cr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,Er=new G,zs=new G,ks=new G,Hs=new ye,wr=new ye,Zu=new At,Va=new G,Ar=new G,Wa=new G,Gh=new ye,mc=new ye,Vh=new ye,Zi=class extends dn{constructor(e=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new js(n,3,0,!1)),Bs.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Zu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xa(Va.set(-.5,-.5,0),ks,a,zs,s,r),Xa(Ar.set(.5,-.5,0),ks,a,zs,s,r),Xa(Wa.set(.5,.5,0),ks,a,zs,s,r),Gh.set(0,0),mc.set(1,0),Vh.set(1,1);let o=e.ray.intersectTriangle(Va,Ar,Wa,!1,Er);if(o===null&&(Xa(Ar.set(-.5,.5,0),ks,a,zs,s,r),mc.set(0,1),o=e.ray.intersectTriangle(Va,Wa,Ar,!1,Er),o===null))return;let c=e.ray.origin.distanceTo(Er);c<e.near||c>e.far||t.push({distance:c,point:Er.clone(),uv:Pi.getInterpolation(Er,Va,Ar,Wa,Gh,mc,Vh,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xa(i,e,t,n,s,r){Hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Hs.x-s*Hs.y,wr.y=s*Hs.x+r*Hs.y):wr.copy(Hs),i.copy(e),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Zu)}var Ci=new G,gc=new G,qa=new G,Ya=new G,To=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),c=-Ya.dot(qa),l=Ya.lengthSq(),h=Math.abs(1-a*a),p,u,d,f;if(h>0)if(p=a*c-o,u=a*o-c,f=r*h,p>=0)if(u>=-f)if(u<=f){let y=1/h;p*=y,u*=y,d=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u<=-f?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=f?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gc).addScaledVector(qa,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,f=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,I=n.z-a.z,b=Math.abs(c),T=Math.abs(l),N=Math.abs(h),v,P,_,A,B,E,q,k,z,H,X,J;if(b>=T&&b>=N?(_=c,E=p,z=f,J=g,c>=0?(v=l,P=h,A=u,B=d,q=y,k=m,H=M,X=I):(v=h,P=l,A=d,B=u,q=m,k=y,H=I,X=M)):T>=N?(_=l,E=u,z=y,J=M,l>=0?(v=h,P=c,A=d,B=p,q=m,k=f,H=I,X=g):(v=c,P=h,A=p,B=d,q=f,k=m,H=g,X=I)):(_=h,E=d,z=m,J=I,h>=0?(v=c,P=l,A=p,B=u,q=f,k=y,H=g,X=M):(v=l,P=c,A=u,B=p,q=y,k=f,H=M,X=g)),_===0)return null;let W=v/_,Q=P/_,ae=1/_,Se=A-W*E,Pe=B-Q*E,re=q-W*z,Me=k-Q*z,De=H-W*J,$e=X-Q*J,Le=De*Me-$e*re,Xe=Se*$e-Pe*De,Be=re*Pe-Me*Se;if(s){if(Le<0||Xe<0||Be<0)return null}else if((Le<0||Xe<0||Be<0)&&(Le>0||Xe>0||Be>0))return null;let He=Le+Xe+Be;if(He===0)return null;let rt=ae*(Le*E+Xe*z+Be*J);return(He>0?rt<0:rt>0)?null:this.at(rt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wh=new At,us=new To,$a=new $i,Xh=new G,Za=new G,Ka=new G,Ja=new G,xc=new G,Qa=new G,qh=new G,ja=new G,ht=class extends dn{constructor(e=new sn,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],p=r[c];h!==0&&(xc.fromBufferAttribute(p,e),a?Qa.addScaledVector(xc,h):Qa.addScaledVector(xc.sub(t),h))}t.add(Qa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),us.copy(e.ray).recast(e.near),!($a.containsPoint(us.origin)===!1&&(us.intersectSphere($a,Xh)===null||us.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),us.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let m=u[f],g=a[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,T=I;b<T;b+=3){let N=o.getX(b),v=o.getX(b+1),P=o.getX(b+2);s=eo(this,g,e,n,l,h,p,N,v,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=f,g=y;m<g;m+=3){let M=o.getX(m),I=o.getX(m+1),b=o.getX(m+2);s=eo(this,a,e,n,l,h,p,M,I,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let m=u[f],g=a[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,T=I;b<T;b+=3){let N=b,v=b+1,P=b+2;s=eo(this,g,e,n,l,h,p,N,v,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=f,g=y;m<g;m+=3){let M=m,I=m+1,b=m+2;s=eo(this,a,e,n,l,h,p,M,I,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gd(i,e,t,n,s,r,a,o){let c;if(e.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===is,o),c===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ja);return l<t.near||l>t.far?null:{distance:l,point:ja.clone(),object:i}}function eo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Za),i.getVertexPosition(c,Ka),i.getVertexPosition(l,Ja);let h=Gd(i,e,t,n,Za,Ka,Ja,qh);if(h){let p=new G;Pi.getBarycoord(qh,Za,Ka,Ja,p),s&&(h.uv=Pi.getInterpolatedAttribute(s,o,c,l,p,new ye)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,o,c,l,p,new ye)),a&&(h.normal=Pi.getInterpolatedAttribute(a,o,c,l,p,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};Pi.getNormal(Za,Ka,Ja,u.normal),h.face=u,h.barycoord=p}return h}var Wr=class extends Dn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=vn,h=vn,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new At,Yh=new At,to=[],$h=new yi,Vd=new At,Rr=new ht,Cr=new $i,Ui=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),$h.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Cr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Yh.multiplyMatrices(n,Gs),Rr.matrixWorld=Yh,Rr.raycast(e,to);for(let a=0,o=to.length;a<o;a++){let c=to[a];c.instanceId=r,c.object=this,t.push(c)}to.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,Jo,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new $i,Wd=new ye(.5,.5),no=new G,Ji=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],d=r[7],f=r[8],y=r[9],m=r[10],g=r[11],M=r[12],I=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,g-f,T-M).normalize(),s[1].setComponents(l+a,d+h,g+f,T+M).normalize(),s[2].setComponents(l+o,d+p,g+y,T+I).normalize(),s[3].setComponents(l-o,d-p,g-y,T-I).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,d-u,g-m,T-b).normalize();else if(s[4].setComponents(l-c,d-u,g-m,T-b).normalize(),t===Kn)s[5].setComponents(l+c,d+u,g+m,T+b).normalize();else if(t===Zs)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Wd.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new At,Eo=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xr=class extends Dn{constructor(e=[],t=Ts,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ms=class extends Dn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Dn{constructor(e,t,n=li,s,r,a,o=vn,c=vn,l,h=Li,p=1){if(h!==Li&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qr=class extends Fi{constructor(e,t=li,n=Ts,s,r,a=vn,o=vn,c,l=Li){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jt=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2));function f(y,m,g,M,I,b,T,N,v,P,_){let A=b/v,B=T/P,E=b/2,q=T/2,k=N/2,z=v+1,H=P+1,X=0,J=0,W=new G;for(let Q=0;Q<H;Q++){let ae=Q*B-q;for(let Se=0;Se<z;Se++){let Pe=Se*A-E;W[y]=Pe*M,W[m]=ae*I,W[g]=k,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=N>0?1:-1,h.push(W.x,W.y,W.z),p.push(Se/v),p.push(1-Q/P),X+=1}}for(let Q=0;Q<P;Q++)for(let ae=0;ae<v;ae++){let Se=u+ae+z*Q,Pe=u+ae+z*(Q+1),re=u+(ae+1)+z*(Q+1),Me=u+(ae+1)+z*Q;c.push(Se,Pe,Me),c.push(Pe,re,Me),J+=6}o.addGroup(d,J,_),d+=J,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qi=class i extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,f=n*2+r,y=s+1,m=new G,g=new G;for(let M=0;M<=f;M++){let I=0,b=0,T=0,N=0;if(M<=n){let _=M/n,A=_*Math.PI/2;b=-h-e*Math.cos(A),T=e*Math.sin(A),N=-e*Math.cos(A),I=_*p}else if(M<=n+r){let _=(M-n)/r;b=-h+_*t,T=e,N=0,I=p+_*u}else{let _=(M-n-r)/n,A=_*Math.PI/2;b=h+e*Math.sin(A),T=e*Math.cos(A),N=e*Math.sin(A),I=p+u+_*p}let v=Math.max(0,Math.min(1,I/d)),P=0;M===0?P=.5/s:M===f&&(P=-.5/s);for(let _=0;_<=s;_++){let A=_/s,B=A*Math.PI*2,E=Math.sin(B),q=Math.cos(B);g.x=-T*q,g.y=b,g.z=T*E,o.push(g.x,g.y,g.z),m.set(-T*q,N,T*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+P,v)}if(M>0){let _=(M-1)*y;for(let A=0;A<s;A++){let B=_+A,E=_+A+1,q=M*y+A,k=M*y+A+1;a.push(B,E,q),a.push(E,k,q)}}}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$r=class i extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=n+p/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class i extends sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],f=0,y=[],m=n/2,g=0;M(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function M(){let b=new G,T=new G,N=0,v=(t-e)/n;for(let P=0;P<=r;P++){let _=[],A=P/r,B=A*(t-e)+e;for(let E=0;E<=s;E++){let q=E/s,k=q*c+o,z=Math.sin(k),H=Math.cos(k);T.x=B*z,T.y=-A*n+m,T.z=B*H,p.push(T.x,T.y,T.z),b.set(z,v,H).normalize(),u.push(b.x,b.y,b.z),d.push(q,1-A),_.push(f++)}y.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let A=y[_][P],B=y[_+1][P],E=y[_+1][P+1],q=y[_][P+1];(e>0||_!==0)&&(h.push(A,B,q),N+=3),(t>0||_!==r-1)&&(h.push(B,E,q),N+=3)}l.addGroup(g,N,0),g+=N}function I(b){let T=f,N=new ye,v=new G,P=0,_=b===!0?e:t,A=b===!0?1:-1;for(let E=1;E<=s;E++)p.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),f++;let B=f;for(let E=0;E<=s;E++){let k=E/s*c+o,z=Math.cos(k),H=Math.sin(k);v.x=_*H,v.y=m*A,v.z=_*z,p.push(v.x,v.y,v.z),u.push(0,A,0),N.x=z*.5+.5,N.y=H*.5*A+.5,d.push(N.x,N.y),f++}for(let E=0;E<s;E++){let q=T+E,k=B+E;b===!0?h.push(k,k+1,q):h.push(k+1,k,q),P+=3}l.addGroup(g,P,b===!0?1:2),g+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gs=class i extends ri{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new At;for(let d=0;d<=e;d++){let f=d/e;s[d]=this.getTangentAt(f,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(wt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,f))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(wt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],d*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wo=class extends er{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,p){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+p)+(c-o)/p;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Kh=new G,Jh=new G,_c=new jc,vc=new jc,yc=new jc,Ao=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),l=Jh);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),_c.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,f,y,m),vc.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,f,y,m),yc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),vc.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),yc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(_c.calc(c),vc.calc(c),yc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Xd(i,e){let t=1-i;return t*t*e}function qd(i,e){return 2*(1-i)*i*e}function Yd(i,e){return i*i*e}function Ir(i,e,t,n){return Xd(i,e)+qd(i,t)+Yd(i,n)}function $d(i,e){let t=1-i;return t*t*t*e}function Zd(i,e){let t=1-i;return 3*t*t*i*e}function Kd(i,e){return 3*(1-i)*i*i*e}function Jd(i,e){return i*i*i*e}function Lr(i,e,t,n,s){return $d(i,e)+Zd(i,t)+Kd(i,n)+Jd(i,s)}var Zr=class extends Gn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends Gn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y),Lr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends Gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Gn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Gn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Gn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y),Ir(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Qh(o,c.x,l.x,h.x,p.x),Qh(o,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:Ao,CubicBezierCurve:Zr,CubicBezierCurve3:Ro,EllipseCurve:er,LineCurve:Kr,LineCurve3:Co,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Po,SplineCurve:Qr}),Io=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends Io{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jr(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new er(e,t,n,s,r,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class extends jr{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function Qd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ku(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ip(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,p=c;for(let u=t;u<s;u+=t){let d=i[u],f=i[u+1];d<o&&(o=d),f<c&&(c=f),d>h&&(h=d),f>p&&(p=f)}l=Math.max(h-o,p-c),l=l!==0?32767/l:0}return ea(r,a,t,o,c,l,0),a}function Ku(i,e,t,n,s){let r;if(s===pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jh(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(na(r),r=r.next),r}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Kt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ea(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ep(i,n,s,r):jd(i)){e.push(c.i,i.i,l.i),na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=tp(xs(i),e),ea(i,e,t,n,s,r,2)):a===2&&np(i,e,t,n,s,r):ea(xs(i),e,t,n,s,r,1);break}}}function jd(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),p=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=p&&f.y<=d&&Pr(s,o,r,c,a,l,f.x,f.y)&&Kt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,p=r.y,u=a.y,d=Math.min(o,c,l),f=Math.min(h,p,u),y=Math.max(o,c,l),m=Math.max(h,p,u),g=Ac(d,f,e,t,n),M=Ac(y,m,e,t,n),I=i.prevZ,b=i.nextZ;for(;I&&I.z>=g&&b&&b.z<=M;){if(I.x>=d&&I.x<=y&&I.y>=f&&I.y<=m&&I!==s&&I!==a&&Pr(o,h,c,p,l,u,I.x,I.y)&&Kt(I.prev,I,I.next)>=0||(I=I.prevZ,b.x>=d&&b.x<=y&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&Pr(o,h,c,p,l,u,b.x,b.y)&&Kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;I&&I.z>=g;){if(I.x>=d&&I.x<=y&&I.y>=f&&I.y<=m&&I!==s&&I!==a&&Pr(o,h,c,p,l,u,I.x,I.y)&&Kt(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=y&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&Pr(o,h,c,p,l,u,b.x,b.y)&&Kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Qu(n,t,t.next,s)&&ta(n,s)&&ta(s,n)&&(e.push(n.i,t.i,s.i),na(t),na(t.next),t=i=s),t=t.next}while(t!==i);return xs(t)}function np(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&up(a,o)){let c=ju(a,o);a=xs(a,a.next),c=xs(c,c.next),ea(a,e,t,n,s,r,0),ea(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Ku(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hp(l))}s.sort(sp);for(let r=0;r<s.length;r++)t=rp(s[r],t);return t}function sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rp(i,e){let t=ap(i,e);if(!t)return e;let n=ju(t,i);return xs(n,n.next),xs(t,t.next)}function ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ju(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);ta(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function op(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function lp(i,e,t,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ju(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ju(i,e,t,n,s,r,a,o)}function up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fp(i,e)&&(ta(i,e)&&ta(e,i)&&dp(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||tr(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Qu(i,e,t,n){let s=so(Kt(i,e,t)),r=so(Kt(i,e,n)),a=so(Kt(t,n,i)),o=so(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&io(i,t,e)||r===0&&io(i,n,e)||a===0&&io(t,i,n)||o===0&&io(t,e,n))}function io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function so(i){return i>0?1:i<0?-1:0}function fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ta(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function dp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ju(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jh(i,e,t,n){let s=Rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cc=class{static triangulate(e,t,n=2){return Qd(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,tu(n,t[c]);let o=Cc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ji=class i extends sn{constructor(e=new ai([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:mp,I,b=!1,T,N,v,P;if(g){I=g.getSpacedPoints(h),b=!0,u=!1;let me=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,me),N=new G,v=new G,P=new G}u||(m=0,d=0,f=0,y=0);let _=o.extractPoints(l),A=_.shape,B=_.holes;if(!_i.isClockWise(A)){A=A.reverse();for(let me=0,Ie=B.length;me<Ie;me++){let Te=B[me];_i.isClockWise(Te)&&(B[me]=Te.reverse())}}function q(me){let Te=10000000000000001e-36,Ae=me[0];for(let Fe=1;Fe<=me.length;Fe++){let ct=Fe%me.length,Ge=me[ct],st=Ge.x-Ae.x,ft=Ge.y-Ae.y,mt=st*st+ft*ft,$=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ae.x),Math.abs(Ae.y)),zt=Te*$*$;if(mt<=zt){me.splice(ct,1),Fe--;continue}Ae=Ge}}q(A),B.forEach(q);let k=B.length,z=A;for(let me=0;me<k;me++){let Ie=B[me];A=A.concat(Ie)}function H(me,Ie,Te){return Ie||lt("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(Ie,Te)}let X=A.length;function J(me,Ie,Te){let Ae,Fe,ct,Ge=me.x-Ie.x,st=me.y-Ie.y,ft=Te.x-me.x,mt=Te.y-me.y,$=Ge*Ge+st*st,zt=Ge*mt-st*ft;if(Math.abs(zt)>Number.EPSILON){let xt=Math.sqrt($),Dt=Math.sqrt(ft*ft+mt*mt),Ne=Ie.x-st/xt,Lt=Ie.y+Ge/xt,Qe=Te.x-mt/Dt,et=Te.y+ft/Dt,O=((Qe-Ne)*mt-(et-Lt)*ft)/(Ge*mt-st*ft);Ae=Ne+Ge*O-me.x,Fe=Lt+st*O-me.y;let S=Ae*Ae+Fe*Fe;if(S<=2)return new ye(Ae,Fe);ct=Math.sqrt(S/2)}else{let xt=!1;Ge>Number.EPSILON?ft>Number.EPSILON&&(xt=!0):Ge<-Number.EPSILON?ft<-Number.EPSILON&&(xt=!0):Math.sign(st)===Math.sign(mt)&&(xt=!0),xt?(Ae=-st,Fe=Ge,ct=Math.sqrt($)):(Ae=Ge,Fe=st,ct=Math.sqrt($/2))}return new ye(Ae/ct,Fe/ct)}let W=[];for(let me=0,Ie=z.length,Te=Ie-1,Ae=me+1;me<Ie;me++,Te++,Ae++)Te===Ie&&(Te=0),Ae===Ie&&(Ae=0),W[me]=J(z[me],z[Te],z[Ae]);let Q=[],ae,Se=W.concat();for(let me=0,Ie=k;me<Ie;me++){let Te=B[me];ae=[];for(let Ae=0,Fe=Te.length,ct=Fe-1,Ge=Ae+1;Ae<Fe;Ae++,ct++,Ge++)ct===Fe&&(ct=0),Ge===Fe&&(Ge=0),ae[Ae]=J(Te[Ae],Te[ct],Te[Ge]);Q.push(ae),Se=Se.concat(ae)}let Pe;if(m===0)Pe=_i.triangulateShape(z,B);else{let me=[],Ie=[];for(let Te=0;Te<m;Te++){let Ae=Te/m,Fe=d*Math.cos(Ae*Math.PI/2),ct=f*Math.sin(Ae*Math.PI/2)+y;for(let Ge=0,st=z.length;Ge<st;Ge++){let ft=H(z[Ge],W[Ge],ct);Xe(ft.x,ft.y,-Fe),Ae===0&&me.push(ft)}for(let Ge=0,st=k;Ge<st;Ge++){let ft=B[Ge];ae=Q[Ge];let mt=[];for(let $=0,zt=ft.length;$<zt;$++){let xt=H(ft[$],ae[$],ct);Xe(xt.x,xt.y,-Fe),Ae===0&&mt.push(xt)}Ae===0&&Ie.push(mt)}}Pe=_i.triangulateShape(me,Ie)}let re=Pe.length,Me=f+y;for(let me=0;me<X;me++){let Ie=u?H(A[me],Se[me],Me):A[me];b?(v.copy(T.normals[0]).multiplyScalar(Ie.x),N.copy(T.binormals[0]).multiplyScalar(Ie.y),P.copy(I[0]).add(v).add(N),Xe(P.x,P.y,P.z)):Xe(Ie.x,Ie.y,0)}for(let me=1;me<=h;me++)for(let Ie=0;Ie<X;Ie++){let Te=u?H(A[Ie],Se[Ie],Me):A[Ie];b?(v.copy(T.normals[me]).multiplyScalar(Te.x),N.copy(T.binormals[me]).multiplyScalar(Te.y),P.copy(I[me]).add(v).add(N),Xe(P.x,P.y,P.z)):Xe(Te.x,Te.y,p/h*me)}for(let me=m-1;me>=0;me--){let Ie=me/m,Te=d*Math.cos(Ie*Math.PI/2),Ae=f*Math.sin(Ie*Math.PI/2)+y;for(let Fe=0,ct=z.length;Fe<ct;Fe++){let Ge=H(z[Fe],W[Fe],Ae);Xe(Ge.x,Ge.y,p+Te)}for(let Fe=0,ct=B.length;Fe<ct;Fe++){let Ge=B[Fe];ae=Q[Fe];for(let st=0,ft=Ge.length;st<ft;st++){let mt=H(Ge[st],ae[st],Ae);b?Xe(mt.x,mt.y+I[h-1].y,I[h-1].x+Te):Xe(mt.x,mt.y,p+Te)}}}De(),$e();function De(){let me=s.length/3;if(u){let Ie=0,Te=X*Ie;for(let Ae=0;Ae<re;Ae++){let Fe=Pe[Ae];Be(Fe[2]+Te,Fe[1]+Te,Fe[0]+Te)}Ie=h+m*2,Te=X*Ie;for(let Ae=0;Ae<re;Ae++){let Fe=Pe[Ae];Be(Fe[0]+Te,Fe[1]+Te,Fe[2]+Te)}}else{for(let Ie=0;Ie<re;Ie++){let Te=Pe[Ie];Be(Te[2],Te[1],Te[0])}for(let Ie=0;Ie<re;Ie++){let Te=Pe[Ie];Be(Te[0]+X*h,Te[1]+X*h,Te[2]+X*h)}}n.addGroup(me,s.length/3-me,0)}function $e(){let me=s.length/3,Ie=0;Le(z,Ie),Ie+=z.length;for(let Te=0,Ae=B.length;Te<Ae;Te++){let Fe=B[Te];Le(Fe,Ie),Ie+=Fe.length}n.addGroup(me,s.length/3-me,1)}function Le(me,Ie){let Te=me.length;for(;--Te>=0;){let Ae=Te,Fe=Te-1;Fe<0&&(Fe=me.length-1);for(let ct=0,Ge=h+m*2;ct<Ge;ct++){let st=X*ct,ft=X*(ct+1),mt=Ie+Ae+st,$=Ie+Fe+st,zt=Ie+Fe+ft,xt=Ie+Ae+ft;He(mt,$,zt,xt)}}}function Xe(me,Ie,Te){c.push(me),c.push(Ie),c.push(Te)}function Be(me,Ie,Te){rt(me),rt(Ie),rt(Te);let Ae=s.length/3,Fe=M.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);nt(Fe[0]),nt(Fe[1]),nt(Fe[2])}function He(me,Ie,Te,Ae){rt(me),rt(Ie),rt(Ae),rt(Ie),rt(Te),rt(Ae);let Fe=s.length/3,ct=M.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);nt(ct[0]),nt(ct[1]),nt(ct[3]),nt(ct[1]),nt(ct[2]),nt(ct[3])}function rt(me){s.push(c[me*3+0]),s.push(c[me*3+1]),s.push(c[me*3+2])}function nt(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wc[s.type]().fromJSON(s)),new i(n,e.options)}},mp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[s*3],d=e[s*3+1],f=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-p),new ye(u,1-f),new ye(y,1-g)]:[new ye(o,1-c),new ye(h,1-p),new ye(d,1-f),new ye(m,1-g)]}};function gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=e/o,u=t/c,d=[],f=[],y=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let I=0;I<l;I++){let b=I*p-r;f.push(b,-M,0),y.push(0,0,1),m.push(I/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){let I=M+l*g,b=M+l*(g+1),T=M+1+l*(g+1),N=M+1+l*g;d.push(I,b,N),d.push(b,T,N)}this.setIndex(d),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ia=class i extends sn{constructor(e=new ai([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function l(h){let p=s.length/3,u=h.extractPoints(t),d=u.shape,f=u.holes;_i.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let M=f[m];_i.isClockWise(M)===!0&&(f[m]=M.reverse())}let y=_i.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let M=f[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=y.length;m<g;m++){let M=y[m],I=M[0]+p,b=M[1]+p,T=M[2]+p;n.push(I,b,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function xp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var An=class i extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new G,u=new G,d=[],f=[],y=[],m=[];for(let g=0;g<=n;g++){let M=[],I=g/n,b=a+I*o,T=e*Math.cos(b),N=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let _=P/t,A=s+_*r;p.x=-N*Math.cos(A),p.y=T,p.z=N*Math.sin(A),f.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),m.push(_+v,1-I),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let I=h[g][M+1],b=h[g][M],T=h[g+1][M],N=h[g+1][M+1];(g!==0||a>0)&&d.push(I,b,N),(g!==n-1||c<Math.PI)&&d.push(b,T,N)}this.setIndex(d),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nu(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=ws(i[t]);for(let s in n)e[s]=n[s]}return e}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var hi={clone:ws,merge:Rn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nr=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_s=class extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ir=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:r=e,o=2*t-n;break;case Ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,c=2*n-t;break;case Ec:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(s-t),y=f*f,m=y*f,g=-u*m+2*u*y-u*f,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*f+1,I=(-1-d)*m+(1.5+d)*y+.5*f,b=d*m-d*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+M*a[l+T]+I*a[c+T]+b*a[p+T];return r}},No=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*h;return r}},Uo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(n-t)/(s-t),y=1-f;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*f;return r}let u=o*2,d=e-1;for(let f=0;f!==o;++f){let y=a[l+f],m=a[c+f],g=d*u+f*2,M=p[g],I=p[g+1],b=e*u+f*2,T=h[b],N=h[b+1],v=bp(n,t,M,T,s);r[f]=ef(v,y,I,N,m)}return r}};function ef(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ef(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Mp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ro(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ro(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ro(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){lt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Td(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*n,u=p-n,d=p+n;for(let f=0;f!==n;++f){let y=t[p+f];if(y!==t[u+f]||y!==t[d+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=vo;var ts=class extends Vn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Dr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="number";var zo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},sa=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Vn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Dr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="vector";var Ho=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],f=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Ho,Go=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rr=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mc=new At,ru=new G,au=new G,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ao=new G,oo=new fn,xi=new G,aa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,oo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ao,oo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new G,ou=new ye,lu=new ye,Sn=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pc=class extends ra{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},vs=class extends sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ys=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends ra{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=-90,Xs=1,or=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let c=new Sn(Ws,Xs,e,t);c.layers=this.layers,this.add(c);let l=new Sn(Ws,Xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Vo=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sp(){this._document.hidden===!1&&this.reset()}var th="\\[\\]\\.:\\/",Tp=new RegExp("["+th+"]","g"),nh="[^"+th+"]",Ep="[^"+th.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",nh),Ap=/(WCOD+)?/.source.replace("WCOD",Ep),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Pp=new RegExp("^"+wp+Ap+Rp+Cp+"$"),Ip=["material","materials","bones","map"],Lc=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Pp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Lc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var lh=class lh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};lh.prototype.isMatrix2=!0;var Dc=lh;function ih(i,e,t,n){let s=Lp(n);switch(t){case Xc:return i*e;case Jo:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case al:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case va:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case wl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(i){switch(i){case Fn:case Hc:return{byteLength:1,components:1};case ur:case Gc:case pn:return{byteLength:2,components:1};case Zo:case Ko:return{byteLength:2,components:4};case li:case $o:case Qn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,f)=>d.start-f.start);let u=0;for(let d=1;d<p.length;d++){let f=p[u],y=p[d];y.start<=f.start+f.count+1?f.count=Math.max(f.count,y.start+y.count-f.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,f=p.length;d<f;d++){let y=p[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,og=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,fg=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Hp,alphamap_pars_fragment:Gp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:$p,begin_vertex:Zp,beginnormal_vertex:Kp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:a0,color_vertex:o0,common:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:P0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:T0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:w0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:U0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:Y0,map_particle_pars_fragment:$0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:K0,morphinstance_vertex:J0,morphcolor_vertex:Q0,morphnormal_vertex:j0,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:xm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Mm,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:zm,backgroundCube_vert:km,backgroundCube_frag:Hm,cube_vert:Gm,cube_frag:Vm,depth_vert:Wm,depth_frag:Xm,distance_vert:qm,distance_frag:Ym,equirect_vert:$m,equirect_frag:Zm,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:Qm,meshbasic_frag:jm,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:ag,meshphong_frag:og,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},ke={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Si={basic:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Rn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Rn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new tt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Rn([ke.points,ke.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Rn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Rn([ke.common,ke.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Rn([ke.sprite,ke.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Rn([ke.common,ke.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Rn([ke.lights,ke.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Si.physical={uniforms:Rn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Dl={r:0,b:0,g:0},_g=new At,Ef=new pt;Ef.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new tt(0),o=s===!0?0:1,c,l,h=null,p=0,u=null;function d(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture){let b=M.backgroundBlurriness>0;I=e.get(I,b)}return I}function f(M){let I=!1,b=d(M);b===null?m(a,o):b&&b.isColor&&(m(b,1),I=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,I){let b=d(I);b&&b.isCubeTexture?(l===void 0&&(l=new ht(new Jt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ws(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,N,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(I.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ef),l.material.toneMapped=Et.getTransfer(b.colorSpace)!==Nt,(h!==b||p!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ht(new tn(2,2),new on({name:"BackgroundMaterial",uniforms:ws(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=Et.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,I){M.getRGB(Dl,eh(i)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,I,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,I=1){a.set(M),o=I,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:f,addToRenderList:y,dispose:g}}function yg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,E,q,k,z){let H=!1,X=p(B,k,q,E);r!==X&&(r=X,l(r.object)),H=d(B,k,q,z),H&&f(B,k,q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(B,E,q,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,E,q,k){let z=k.wireframe===!0,H=n[E.id];H===void 0&&(H={},n[E.id]=H);let X=B.isInstancedMesh===!0?B.id:0,J=H[X];J===void 0&&(J={},H[X]=J);let W=J[q.id];W===void 0&&(W={},J[q.id]=W);let Q=W[z];return Q===void 0&&(Q=u(c()),W[z]=Q),Q}function u(B){let E=[],q=[],k=[];for(let z=0;z<t;z++)E[z]=0,q[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:q,attributeDivisors:k,object:B,attributes:{},index:null}}function d(B,E,q,k){let z=r.attributes,H=E.attributes,X=0,J=q.getAttributes();for(let W in J)if(J[W].location>=0){let ae=z[W],Se=H[W];if(Se===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(Se=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(Se=B.instanceColor)),ae===void 0||ae.attribute!==Se||Se&&ae.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function f(B,E,q,k){let z={},H=E.attributes,X=0,J=q.getAttributes();for(let W in J)if(J[W].location>=0){let ae=H[W];ae===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor));let Se={};Se.attribute=ae,ae&&ae.data&&(Se.data=ae.data),z[W]=Se,X++}r.attributes=z,r.attributesNum=X,r.index=k}function y(){let B=r.newAttributes;for(let E=0,q=B.length;E<q;E++)B[E]=0}function m(B){g(B,0)}function g(B,E){let q=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;q[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),z[B]!==E&&(i.vertexAttribDivisor(B,E),z[B]=E)}function M(){let B=r.newAttributes,E=r.enabledAttributes;for(let q=0,k=E.length;q<k;q++)E[q]!==B[q]&&(i.disableVertexAttribArray(q),E[q]=0)}function I(B,E,q,k,z,H,X){X===!0?i.vertexAttribIPointer(B,E,q,z,H):i.vertexAttribPointer(B,E,q,k,z,H)}function b(B,E,q,k){y();let z=k.attributes,H=q.getAttributes(),X=E.defaultAttributeValues;for(let J in H){let W=H[J];if(W.location>=0){let Q=z[J];if(Q===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor)),Q!==void 0){let ae=Q.normalized,Se=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;let re=Pe.buffer,Me=Pe.type,De=Pe.bytesPerElement,$e=Me===i.INT||Me===i.UNSIGNED_INT||Q.gpuType===$o;if(Q.isInterleavedBufferAttribute){let Le=Q.data,Xe=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Be=Q.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let He=0;He<W.locationSize;He++)g(W.location+He,Le.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let He=0;He<W.locationSize;He++)m(W.location+He);i.bindBuffer(i.ARRAY_BUFFER,re);for(let He=0;He<W.locationSize;He++)I(W.location+He,Se/W.locationSize,Me,ae,Xe*De,(Be+Se/W.locationSize*He)*De,$e)}else{if(Q.isInstancedBufferAttribute){for(let Le=0;Le<W.locationSize;Le++)g(W.location+Le,Q.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Le=0;Le<W.locationSize;Le++)m(W.location+Le);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Le=0;Le<W.locationSize;Le++)I(W.location+Le,Se/W.locationSize,Me,ae,Se*De,Se/W.locationSize*Le*De,$e)}}else if(X!==void 0){let ae=X[J];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}M()}function T(){_();for(let B in n){let E=n[B];for(let q in E){let k=E[q];for(let z in k){let H=k[z];for(let X in H)h(H[X].object),delete H[X];delete k[z]}}delete n[B]}}function N(B){if(n[B.id]===void 0)return;let E=n[B.id];for(let q in E){let k=E[q];for(let z in k){let H=k[z];for(let X in H)h(H[X].object),delete H[X];delete k[z]}}delete n[B.id]}function v(B){for(let E in n){let q=n[E];for(let k in q){let z=q[k];if(z[B.id]===void 0)continue;let H=z[B.id];for(let X in H)h(H[X].object),delete H[X];delete z[B.id]}}}function P(B){for(let E in n){let q=n[E],k=B.isInstancedMesh===!0?B.id:0,z=q[k];if(z!==void 0){for(let H in z){let X=z[H];for(let J in X)h(X[J].object),delete X[J];delete z[H]}delete q[k],Object.keys(q).length===0&&delete n[E]}}}function _(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Mg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ci&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let P=v===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Fn&&v!==Qn&&!P&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:b,maxSamples:T,samples:N}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let f=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,I=M*4,b=g.clippingState||null;c.value=b,b=h(f,u,I,d);for(let T=0;T!==I;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,d,f){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=c.value,f!==!0||m===null){let g=d+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let I=0,b=d;I!==y;++I,b+=4)a.copy(p[I]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Sa=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Oi});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Ln),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},nf=256,Tg=3,Eg=20,wf=256,Af=16,wg=3,Ag=new G,Rg=new tt,dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new ht(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,f=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Rg));let m=new or(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,Xu(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===hr?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),n=Math.log2(e)-Tg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cg(),this._integrationMaterial=Pg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sf(i,e,t){return new Sa(i,{minFilter:Bi,generateMipmaps:e,type:pn,colorSpace:Nr,depthBuffer:t})}function Ta(i,e,t){return new on({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Tn,blending:Oi,depthTest:!1,depthWrite:!1})}function Cg(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function Pg(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function Ig(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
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
	`)}function rf(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Xo||d===qo)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new Sa(f.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,f=d===Xo||d===qo,y=d===Ts||d===hr;if(f||y){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new dr(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return f&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new dr(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Xo?u.mapping=Ts:d===qo&&(u.mapping=hr),u}function c(u){let d=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&d++;return d===f}function l(u){let d=u.target;d.removeEventListener("dispose",l);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ds("WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){c(f.target)}function c(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function p(f){let y=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let M=y!==null?y.array.length:m.array.length/3-1,I=m.count>=65535?Gr:Hr,b=new I(Math.ceil(M/3)*6,1),T=b.array;if(y!==null){let v=y.array;g=y.version;for(let P=0,_=0;P<M;P+=3){let A=v[P+0],B=v[P+1],E=v[P+2];T[_++]=A,T[_++]=B,T[_++]=B,T[_++]=E,T[_++]=E,T[_++]=A}}else{g=m.version;for(let v=0,P=0;v<M;v+=3){let _=v+0,A=v+1,B=v+2;T[P++]=_,T[P++]=A,T[P++]=A,T[P++]=B,T[P++]=B,T[P++]=_}}b.version=g;let N=r.get(f);N&&e.remove(N),r.set(f,b)}function u(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&p(f)}else p(f);return r.get(f)}function d(){for(let f in s){let y=s[f].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Ug(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function l(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*a,d),t.update(u,n,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e,t){let n=new WeakMap,s=new qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let _=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;d===!0&&(I=1),f===!0&&(I=2),y===!0&&(I=3);let b=o.attributes.position.count*I,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let N=new Float32Array(b*T*4*p),v=new Br(N,b,T,p);v.type=Qn,v.needsUpdate=!0;let P=I*4;for(let A=0;A<p;A++){let B=m[A],E=g[A],q=M[A],k=b*T*4*A;for(let z=0;z<B.count;z++){let H=z*P;d===!0&&(s.fromBufferAttribute(B,z),N[k+H+0]=s.x,N[k+H+1]=s.y,N[k+H+2]=s.z,N[k+H+3]=0),f===!0&&(s.fromBufferAttribute(E,z),N[k+H+4]=s.x,N[k+H+5]=s.y,N[k+H+6]=s.z,N[k+H+7]=0),y===!0&&(s.fromBufferAttribute(q,z),N[k+H+8]=s.x,N[k+H+9]=s.y,N[k+H+10]=s.z,N[k+H+11]=q.itemSize===4?s.w:1)}}u={count:p,texture:v,size:new ye(b,T)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let f=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zg={[la]:"LINEAR_TONE_MAPPING",[ca]:"REINHARD_TONE_MAPPING",[ha]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[da]:"NEUTRAL_TONE_MAPPING",[ua]:"CUSTOM_TONE_MAPPING"};function kg(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new sn;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let p=new nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(h,p),d=new ys(-1,1,1,-1,0,1),f=null,y=null,m=!1,g,M=null,I=[],b=!1;this.setSize=function(T,N){a.setSize(T,N),o!==null&&o.setSize(T,N),c!==null&&c.setSize(T,N);for(let v=0;v<I.length;v++){let P=I[v];P.setSize&&P.setSize(T,N)}},this.setEffects=function(T){I=T,b=I.length>0&&I[0].isRenderPass===!0;let N=a.width,v=a.height;I.length>0&&o===null&&(o=new nn(N,v,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(N,v,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&I.some(_=>_.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Fi(N,v),r===!0&&(l.format=zi,l.type=Es)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let _=0;_<I.length;_++){let A=I[_];A.setSize&&A.setSize(N,v),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,N){if(m||T.toneMapping===Mi&&I.length===0)return!1;if(M=N,N!==null){let v=N.width,P=N.height;(a.width!==v||a.height!==P)&&this.setSize(v,P)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Mi,!0},this.hasRenderPass=function(){return b},this.end=function(T,N){T.toneMapping=g,m=!0;let v=a,P=o;for(let _=0;_<I.length;_++){let A=I[_];A.enabled!==!1&&(A.render(T,P,v,N),A.needsSwap!==!1&&(v=P,P=P===o?c:o))}if(f!==T.outputColorSpace||y!==T.toneMapping){f=T.outputColorSpace,y=T.toneMapping,p.defines={},Et.getTransfer(f)===Nt&&(p.defines.SRGB_TRANSFER="");let _=zg[y];_&&(p.defines[_]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(M),T.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Rf=new Dn,Cf=new Fi(1,1),Pf=new qr(1),If=new Br,Lf=new So,Df=new Xr,of=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),gn(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),gn(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),gn(t,n)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Ol(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(Cf):r=Rf,t.setTexture2D(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lf,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(Pf):r=Df,t.setTextureCube(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||If,s)}function ax(i){switch(i){case 5126:return Hg;case 35664:return Gg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return jg;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(i,e){i.uniform1fv(this.addr,e)}function lx(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function cx(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function ux(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function px(i,e){i.uniform1iv(this.addr,e)}function mx(i,e){i.uniform2iv(this.addr,e)}function gx(i,e){i.uniform3iv(this.addr,e)}function xx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function bx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ol(Cf):a=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lf,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ol(Pf):a=Df;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||If,r[a])}function wx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ax(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),a=ch.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ff(t,l===void 0?new uh(o,i,e):new fh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new dh(o),ff(t,p)),t=p}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ax(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Cx=0;function Px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pf=new pt;function Ix(i){Et._getMatrix(pf,Et.workingColorSpace,i);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Px(i.getShaderSource(e),o)}else return r}function Lx(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[la]:"Linear",[ca]:"Reinhard",[ha]:"Cineon",[Ss]:"ACESFilmic",[fa]:"AgX",[da]:"Neutral",[ua]:"Custom"};function Nx(i,e){let t=Dx[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new G;function Ux(){Et.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ba(i){return i!==""}function gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(zx,kx)}function kx(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Hx,Gx)}function Gx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[Ms]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Wx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[hr]:"ENVMAP_MODE_REFRACTION"};function qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yx={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function $x(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Wx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qx(t),p=$x(t),u=Fx(t),d=Ox(r),f=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ba).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(y=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=ph(a),a=gf(a,t),a=xf(a,t),o=ph(o),o=gf(o,t),o=xf(o,t),a=_f(a),o=_f(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+y+a,I=g+m+o,b=df(s,s.VERTEX_SHADER,M),T=df(s,s.FRAGMENT_SHADER,I);s.attachShader(f,b),s.attachShader(f,T),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function N(A){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(f)||"",E=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(T)||"",k=B.trim(),z=E.trim(),H=q.trim(),X=!0,J=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,b,T);else{let W=mf(s,b,"vertex"),Q=mf(s,T,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+W+`
`+Q)}else k!==""?ot("WebGLProgram: Program Info Log:",k):(z===""||H==="")&&(J=!1);J&&(A.diagnostics={runnable:X,programLog:k,vertexShader:{log:z,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(T),v=new fr(s,f),P=Bx(s,f)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(f,Rx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=T,this}var Kx=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function Jx(i){return i===ss||i===va||i===ya}function Qx(i,e,t,n,s,r){let a=new zr,o=new mh,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,P,_,A,B,E){let q=A.fog,k=B.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||z,H),J=u[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=Q!==void 0?Q.length:0,Se=0;k.morphAttributes.position!==void 0&&(Se=1),k.morphAttributes.normal!==void 0&&(Se=2),k.morphAttributes.color!==void 0&&(Se=3);let Pe,re,Me,De;if(J){let oe=Si[J];Pe=oe.vertexShader,re=oe.fragmentShader}else{Pe=v.vertexShader,re=v.fragmentShader;let oe=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,oe,ge),Me=oe.id,De=ge.id}let $e=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,Be=B.isBatchedMesh===!0,He=!!v.map,rt=!!v.matcap,nt=!!X,me=nt&&X.isPMREMTexture===!0,Ie=!!v.aoMap,Te=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Fe=!!v.normalMap,ct=!!v.displacementMap,Ge=!!v.emissiveMap,st=!!v.metalnessMap,ft=!!v.roughnessMap,mt=v.anisotropy>0,$=v.clearcoat>0,zt=v.diffuseRoughness>0,xt=v.dispersion>0,Dt=v.retroreflectivity>0,Ne=v.iridescence>0,Lt=v.sheen>0,Qe=v.transmission>0,et=mt&&!!v.anisotropyMap,O=$&&!!v.clearcoatMap,S=$&&!!v.clearcoatNormalMap,te=$&&!!v.clearcoatRoughnessMap,D=zt&&!!v.diffuseRoughnessMap,L=Ne&&!!v.iridescenceMap,xe=Ne&&!!v.iridescenceThicknessMap,_e=Lt&&!!v.sheenColorMap,he=Lt&&!!v.sheenRoughnessMap,de=!!v.specularMap,Ee=!!v.specularColorMap,V=!!v.specularIntensityMap,pe=Qe&&!!v.transmissionMap,x=Qe&&!!v.thicknessMap,R=!!v.gradientMap,C=!!v.alphaMap,U=v.alphaTest>0,Z=!!v.alphaHash,j=!!v.extensions,Y=Mi;v.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(Y=i.toneMapping);let ue=me?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ce={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Pe,fragmentShader:re,defines:v.defines,customVertexShaderID:Me,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Be,batchingColor:Be&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:rt,envMap:nt,envMapMode:nt&&X.mapping,envMapPMREM:me,envMapMaxLod:me?ue.length-1:null,envMapSize:me?ue[0].width:null,aoMap:Ie,lightMap:Te,bumpMap:Ae,normalMap:Fe,displacementMap:ct,emissiveMap:Ge,normalMapObjectSpace:Fe&&v.normalMapType===Nu,normalMapTangentSpace:Fe&&v.normalMapType===Il,packedNormalMap:Fe&&v.normalMapType===Il&&Jx(v.normalMap.format),metalnessMap:st,roughnessMap:ft,anisotropy:mt,anisotropyMap:et,clearcoat:$,clearcoatMap:O,clearcoatNormalMap:S,clearcoatRoughnessMap:te,diffuseRoughness:zt,diffuseRoughnessMap:D,dispersion:xt,retroreflection:Dt,iridescence:Ne,iridescenceMap:L,iridescenceThicknessMap:xe,sheen:Lt,sheenColorMap:_e,sheenRoughnessMap:he,specularMap:de,specularColorMap:Ee,specularIntensityMap:V,transmission:Qe,transmissionMap:pe,thicknessMap:x,gradientMap:R,opaque:v.transparent===!1&&v.blending===cr&&v.alphaToCoverage===!1,alphaMap:C,alphaTest:U,alphaHash:Z,combine:v.combine,mapUv:He&&d(v.map.channel),aoMapUv:Ie&&d(v.aoMap.channel),lightMapUv:Te&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:Fe&&d(v.normalMap.channel),displacementMapUv:ct&&d(v.displacementMap.channel),emissiveMapUv:Ge&&d(v.emissiveMap.channel),metalnessMapUv:st&&d(v.metalnessMap.channel),roughnessMapUv:ft&&d(v.roughnessMap.channel),anisotropyMapUv:et&&d(v.anisotropyMap.channel),clearcoatMapUv:O&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:D&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:L&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:he&&d(v.sheenRoughnessMap.channel),specularMapUv:de&&d(v.specularMap.channel),specularColorMapUv:Ee&&d(v.specularColorMap.channel),specularIntensityMapUv:V&&d(v.specularIntensityMap.channel),transmissionMapUv:pe&&d(v.transmissionMap.channel),thicknessMapUv:x&&d(v.thicknessMap.channel),alphaMapUv:C&&d(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Fe||mt),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(He||C),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Le,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Se,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:E.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:j&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&v.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function y(v){let P=[];if(v.shaderID?P.push(v.shaderID):(P.push(v.customVertexShaderID),P.push(v.customFragmentShaderID)),v.defines!==void 0)for(let _ in v.defines)P.push(_),P.push(v.defines[_]);return v.isRawShaderMaterial===!1&&(m(P,v),g(P,v),P.push(i.outputColorSpace)),P.push(v.customProgramCacheKey),P.join()}function m(v,P){v.push(P.precision),v.push(P.outputColorSpace),v.push(P.envMapMode),v.push(P.envMapPMREM),v.push(P.envMapMaxLod),v.push(P.envMapSize),v.push(P.mapUv),v.push(P.alphaMapUv),v.push(P.lightMapUv),v.push(P.aoMapUv),v.push(P.bumpMapUv),v.push(P.normalMapUv),v.push(P.displacementMapUv),v.push(P.emissiveMapUv),v.push(P.metalnessMapUv),v.push(P.roughnessMapUv),v.push(P.anisotropyMapUv),v.push(P.clearcoatMapUv),v.push(P.clearcoatNormalMapUv),v.push(P.clearcoatRoughnessMapUv),v.push(P.diffuseRoughnessMapUv),v.push(P.iridescenceMapUv),v.push(P.iridescenceThicknessMapUv),v.push(P.sheenColorMapUv),v.push(P.sheenRoughnessMapUv),v.push(P.specularMapUv),v.push(P.specularColorMapUv),v.push(P.specularIntensityMapUv),v.push(P.transmissionMapUv),v.push(P.thicknessMapUv),v.push(P.combine),v.push(P.fogExp2),v.push(P.sizeAttenuation),v.push(P.morphTargetsCount),v.push(P.numSunLights),v.push(P.numDirLights),v.push(P.numPointLights),v.push(P.numSpotLights),v.push(P.numSpotLightMaps),v.push(P.numHemiLights),v.push(P.numRectAreaLights),v.push(P.numSunLightShadows),v.push(P.numDirLightShadows),v.push(P.numPointLightShadows),v.push(P.numSpotLightShadows),v.push(P.numSpotLightShadowsWithMaps),v.push(P.numLightProbes),v.push(P.numLightProbeGrids),v.push(P.shadowMapType),v.push(P.toneMapping),v.push(P.numClippingPlanes),v.push(P.numClipIntersection),v.push(P.depthPacking)}function g(v,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.diffuseRoughness&&a.enable(25),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let P=u[v.type],_;if(P){let A=Si[P];_=hi.clone(A.uniforms)}else _=v.uniforms;return _}function I(v,P){let _=h.get(P);return _!==void 0?++_.usedTimes:(_=new Zx(i,P,v,s),l.push(_),h.set(P,_)),_}function b(v){if(--v.usedTimes===0){let P=l.indexOf(v);l[P]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function N(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:M,acquireProgram:I,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:N}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,f,y,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=f,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function c(u,d,f,y,m,g,M){M.reversedDepth===!0&&(m=-m);let I=o(u,d,f,y,m,g);f.transmission>0?n.push(I):f.transparent===!0?s.push(I):t.push(I)}function l(u,d,f,y,m,g){let M=o(u,d,f,y,m,g);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||e_),n.length>1&&n.sort(d||yf),s.length>1&&s.sort(d||yf)}function p(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function t_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mf,i.set(n,[a])):s>=r.length?(a=new Mf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new tt};break;case"SpotLight":t={position:new G,direction:new G,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s_=0;function r_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a_(i){let e=new n_,t=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new At,a=new At;function o(l){let h=0,p=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,f=0,y=0,m=0,g=0,M=0,I=0,b=0,T=0,N=0,v=0,P=0,_=0,A=0;l.sort(r_);for(let E=0,q=l.length;E<q;E++){let k=l[E],z=k.color,H=k.intensity,X=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ss?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=z.r*H,p+=z.g*H,u+=z.b*H;else if(k.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(k.sh.coefficients[W],H);A++}else if(k.isSunLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,ae=t.get(k);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[f]=ae,n.sunShadowMap[f]=J;let Se=Q.getViewportCount();for(let Pe=0;Pe<Se;Pe++)n.sunShadowMatrix[y+Pe]=Q.getMatrix(Pe),n.sunShadowCascade[y+Pe]=Q._cascadeData[Pe];y+=Se,f++}n.sun[d]=W,d++}else if(k.isDirectionalLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,ae=t.get(k);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=k.shadow.matrix,T++}n.directional[m]=W,m++}else if(k.isSpotLight){let W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(z).multiplyScalar(H),W.distance=X,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,n.spot[M]=W;let Q=k.shadow;if(k.map&&(n.spotLightMap[P]=k.map,P++,Q.updateMatrices(k),k.castShadow&&_++),n.spotLightMatrix[M]=Q.matrix,k.castShadow){let ae=t.get(k);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,n.spotShadow[M]=ae,n.spotShadowMap[M]=J,v++}M++}else if(k.isRectAreaLight){let W=e.get(k);W.color.copy(z).multiplyScalar(H),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),n.rectArea[I]=W,I++}else if(k.isPointLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){let Q=k.shadow,ae=t.get(k);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,ae.shadowCameraNear=Q.camera.near,ae.shadowCameraFar=Q.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=k.shadow.matrix,N++}n.point[g]=W,g++}else if(k.isHemisphereLight){let W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(H),W.groundColor.copy(k.groundColor).multiplyScalar(H),n.hemi[b]=W,b++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==M||B.rectAreaLength!==I||B.hemiLength!==b||B.numSunShadows!==f||B.numDirectionalShadows!==T||B.numPointShadows!==N||B.numSpotShadows!==v||B.numSpotMaps!==P||B.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=I,n.point.length=g,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+P-_,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,B.sunLength=d,B.directionalLength=m,B.pointLength=g,B.spotLength=M,B.rectAreaLength=I,B.hemiLength=b,B.numSunShadows=f,B.numDirectionalShadows=T,B.numPointShadows=N,B.numSpotShadows=v,B.numSpotMaps=P,B.numLightProbes=A,n.version=s_++)}function c(l,h){let p=0,u=0,d=0,f=0,y=0,m=0,g=h.matrixWorldInverse;for(let M=0,I=l.length;M<I;M++){let b=l[M];if(b.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),p++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(b.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function bf(i){let e=new a_(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function o_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bf(i),e.set(s,[o])):r>=a.length?(o=new bf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],u_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Sf=new At,Ma=new G,hh=new G;function f_(i,e,t){let n=new Ji,s=new ye,r=new ye,a=new qt,o=new ir,c=new Lo,l={},h=t.maxTextureSize,p={[is]:Tn,[Tn]:is,[Un]:Un},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new sn;f.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let g=this.type;this.render=function(N,v,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;this.type===uu&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let _=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Oi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let q=g!==this.type;q&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=N.length;k<z;k++){let H=N[k],X=H.shadow;if(X===void 0){ot("WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let J=X.getFrameExtents();s.multiply(J),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,X.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=W,X.map===null||q===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===lr){if(H.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new nn(s.x,s.y,{format:ss,type:pn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),X.map.texture.name=H.name+".shadowMap",X.map.depthTexture=new Fi(s.x,s.y,Qn),X.map.depthTexture.name=H.name+".shadowMapDepth",X.map.depthTexture.format=Li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=vn,X.map.depthTexture.magFilter=vn}else H.isPointLight?(X.map=new Sa(s.x),X.map.depthTexture=new qr(s.x,li)):(X.map=new nn(s.x,s.y),X.map.depthTexture=new Fi(s.x,s.y,li)),X.map.depthTexture.name=H.name+".shadowMap",X.map.depthTexture.format=Li,this.type===Ms?(X.map.depthTexture.compareFunction=W?Zc:$c,X.map.depthTexture.minFilter=Ln,X.map.depthTexture.magFilter=Ln):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=vn,X.map.depthTexture.magFilter=vn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();H.isPointLight!==!0&&X.updateMatrices(H,P);let ae=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:P.layers;for(let Se=0;Se<Q;Se++){let Pe=X.getCamera(Se);if(H.isPointLight){let re=X.camera,Me=X.matrix,De=H.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),Ma.setFromMatrixPosition(H.matrixWorld),re.position.copy(Ma),hh.copy(re.position),hh.add(h_[Se]),re.up.copy(u_[Se]),re.lookAt(hh),re.updateMatrixWorld(),Me.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Sf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Sf,re.coordinateSystem,re.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(X.map),i.clear());let re=X.getViewport(Se);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),E.viewport(a)}n=X.getFrustum(Se),b(v,P,Pe,H,ae,this.type)}X.isPointLightShadow!==!0&&this.type===lr&&M(X,P),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(_,A,B)};function M(N,v){let P=e.update(y);u.defines.VSM_SAMPLES!==N.blurSamples&&(u.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new nn(s.x,s.y,{format:ss,type:pn}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),u.uniforms.shadow_pass.value=N.map.depthTexture,u.uniforms.resolution.value.set(N.map.width,N.map.height),u.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(v,null,P,u,y,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(v,null,P,d,y,null)}function I(N,v,P,_){let A=null,B=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(B!==void 0)A=B;else if(A=P.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let E=A.uuid,q=v.uuid,k=l[E];k===void 0&&(k={},l[E]=k);let z=k[q];z===void 0&&(z=A.clone(),k[q]=z,v.addEventListener("dispose",T)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,_===lr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:p[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let E=i.properties.get(A);E.light=P}return A}function b(N,v,P,_,A,B){if(N.visible===!1)return;if(N.layers.test(A)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&B===lr)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);let k=e.update(N),z=N.material;if(Array.isArray(z)){let H=k.groups;for(let X=0,J=H.length;X<J;X++){let W=H[X],Q=z[W.materialIndex];if(Q&&Q.visible){let ae=I(N,Q,_,B);N.onBeforeShadow(i,N,v,P,k,ae,W),i.renderBufferDirect(P,null,k,ae,N,W),N.onAfterShadow(i,N,v,P,k,ae,W)}}}else if(z.visible){let H=I(N,z,_,B);N.onBeforeShadow(i,N,v,P,k,H,null),i.renderBufferDirect(P,null,k,H,N,null),N.onAfterShadow(i,N,v,P,k,H,null)}}let q=N.children;for(let k=0,z=q.length;k<z;k++)b(q[k],v,P,_,A,B)}function T(N){N.target.removeEventListener("dispose",T);for(let P in l){let _=l[P],A=N.target.uuid;A in _&&(_[A].dispose(),delete _[A])}}}function d_(i,e){function t(){let V=!1,pe=new qt,x=null,R=new qt(0,0,0,0);return{setMask:function(C){x!==C&&!V&&(i.colorMask(C,C,C,C),x=C)},setLocked:function(C){V=C},setClear:function(C,U,Z,j,Y){Y===!0&&(C*=j,U*=j,Z*=j),pe.set(C,U,Z,j),R.equals(pe)===!1&&(i.clearColor(C,U,Z,j),R.copy(pe))},reset:function(){V=!1,x=null,R.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,x=null,R=null,C=null;return{setReversed:function(U){if(pe!==U){let Z=e.get("EXT_clip_control");U?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),pe=U;let j=C;C=null,this.setClear(j)}},getReversed:function(){return pe},setTest:function(U){U?Le(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(U){x!==U&&!V&&(i.depthMask(U),x=U)},setFunc:function(U){if(pe&&(U=Wu[U]),R!==U){switch(U){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=U}},setLocked:function(U){V=U},setClear:function(U){C!==U&&(C=U,pe&&(U=1-U),i.clearDepth(U))},reset:function(){V=!1,x=null,R=null,C=null,pe=!1}}}function s(){let V=!1,pe=null,x=null,R=null,C=null,U=null,Z=null,j=null,Y=null;return{setTest:function(ue){V||(ue?Le(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(ue){pe!==ue&&!V&&(i.stencilMask(ue),pe=ue)},setFunc:function(ue,ce,oe){(x!==ue||R!==ce||C!==oe)&&(i.stencilFunc(ue,ce,oe),x=ue,R=ce,C=oe)},setOp:function(ue,ce,oe){(U!==ue||Z!==ce||j!==oe)&&(i.stencilOp(ue,ce,oe),U=ue,Z=ce,j=oe)},setLocked:function(ue){V=ue},setClear:function(ue){Y!==ue&&(i.clearStencil(ue),Y=ue)},reset:function(){V=!1,pe=null,x=null,R=null,C=null,U=null,Z=null,j=null,Y=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},p={},u={},d=new WeakMap,f=[],y=null,m=!1,g=null,M=null,I=null,b=null,T=null,N=null,v=null,P=new tt(0,0,0),_=0,A=!1,B=null,E=null,q=null,k=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=J>=2);let Q=null,ae={},Se=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),re=new qt().fromArray(Se),Me=new qt().fromArray(Pe);function De(V,pe,x,R){let C=new Uint8Array(4),U=i.createTexture();i.bindTexture(V,U),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<x;Z++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(pe+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return U}let $e={};$e[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Le(i.DEPTH_TEST),a.setFunc(Ys),Ae(!1),Fe(Nc),Le(i.CULL_FACE),Ie(Oi);function Le(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Xe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Be(V,pe){return u[V]!==pe?(i.bindFramebuffer(V,pe),u[V]=pe,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function He(V,pe){let x=f,R=!1;if(V){x=d.get(pe),x===void 0&&(x=[],d.set(pe,x));let C=V.textures;if(x.length!==C.length||x[0]!==i.COLOR_ATTACHMENT0){for(let U=0,Z=C.length;U<Z;U++)x[U]=i.COLOR_ATTACHMENT0+U;x.length=C.length,R=!0}}else x[0]!==i.BACK&&(x[0]=i.BACK,R=!0);R&&i.drawBuffers(x)}function rt(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let nt={[bs]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};nt[mu]=i.MIN,nt[gu]=i.MAX;let me={[xu]:i.ZERO,[_u]:i.ONE,[vu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[wu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(V,pe,x,R,C,U,Z,j,Y,ue){if(V===Oi){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(Le(i.BLEND),m=!0),V!==fu){if(V!==g||ue!==A){if((M!==bs||T!==bs)&&(i.blendEquation(i.FUNC_ADD),M=bs,T=bs),ue)switch(V){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",V);break}else switch(V){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",V);break}I=null,b=null,N=null,v=null,P.set(0,0,0),_=0,g=V,A=ue}return}C=C||pe,U=U||x,Z=Z||R,(pe!==M||C!==T)&&(i.blendEquationSeparate(nt[pe],nt[C]),M=pe,T=C),(x!==I||R!==b||U!==N||Z!==v)&&(i.blendFuncSeparate(me[x],me[R],me[U],me[Z]),I=x,b=R,N=U,v=Z),(j.equals(P)===!1||Y!==_)&&(i.blendColor(j.r,j.g,j.b,Y),P.copy(j),_=Y),g=V,A=!1}function Te(V,pe){V.side===Un?Xe(i.CULL_FACE):Le(i.CULL_FACE);let x=V.side===Tn;pe&&(x=!x),Ae(x),V.blending===cr&&V.transparent===!1?Ie(Oi):Ie(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let R=V.stencilWrite;o.setTest(R),R&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ge(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(V){B!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),B=V)}function Fe(V){V!==cu?(Le(i.CULL_FACE),V!==E&&(V===Nc?i.cullFace(i.BACK):V===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),E=V}function ct(V){V!==q&&(X&&i.lineWidth(V),q=V)}function Ge(V,pe,x){V?(Le(i.POLYGON_OFFSET_FILL),(k!==pe||z!==x)&&(k=pe,z=x,a.getReversed()&&(pe=-pe,x=-x),i.polygonOffset(pe,x))):Xe(i.POLYGON_OFFSET_FILL)}function st(V){V?Le(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function ft(V){V===void 0&&(V=i.TEXTURE0+H-1),Q!==V&&(i.activeTexture(V),Q=V)}function mt(V,pe,x){x===void 0&&(Q===null?x=i.TEXTURE0+H-1:x=Q);let R=ae[x];R===void 0&&(R={type:void 0,texture:void 0},ae[x]=R),(R.type!==V||R.texture!==pe)&&(Q!==x&&(i.activeTexture(x),Q=x),i.bindTexture(V,pe||$e[V]),R.type=V,R.texture=pe)}function $(){let V=ae[Q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(V){lt("WebGLState:",V)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(V){lt("WebGLState:",V)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(V){lt("WebGLState:",V)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(V){lt("WebGLState:",V)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){lt("WebGLState:",V)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){lt("WebGLState:",V)}}function et(){try{i.texStorage2D(...arguments)}catch(V){lt("WebGLState:",V)}}function O(){try{i.texStorage3D(...arguments)}catch(V){lt("WebGLState:",V)}}function S(){try{i.texImage2D(...arguments)}catch(V){lt("WebGLState:",V)}}function te(){try{i.texImage3D(...arguments)}catch(V){lt("WebGLState:",V)}}function D(V){return p[V]!==void 0?p[V]:i.getParameter(V)}function L(V,pe){p[V]!==pe&&(i.pixelStorei(V,pe),p[V]=pe)}function xe(V){re.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),re.copy(V))}function _e(V){Me.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Me.copy(V))}function he(V,pe){let x=l.get(pe);x===void 0&&(x=new WeakMap,l.set(pe,x));let R=x.get(V);R===void 0&&(R=i.getUniformBlockIndex(pe,V.name),i.uniformBlockBinding(pe,R,R),x.set(V,R))}function de(V,pe,x){let C=l.get(pe).get(V);c[C]!==x&&(i.bindBufferBase(i.UNIFORM_BUFFER,C,x),c[C]=x)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,ae={},u={},c={},d=new WeakMap,f=[],y=null,m=!1,g=null,M=null,I=null,b=null,T=null,N=null,v=null,P=new tt(0,0,0),_=0,A=!1,B=null,E=null,q=null,k=null,z=null,re.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Le,disable:Xe,bindFramebuffer:Be,drawBuffers:He,useProgram:rt,setBlending:Ie,setMaterial:Te,setFlipSided:Ae,setCullFace:Fe,setLineWidth:ct,setPolygonOffset:Ge,setScissorTest:st,activeTexture:ft,bindTexture:mt,unbindTexture:$,compressedTexImage2D:zt,compressedTexImage3D:xt,texImage2D:S,texImage3D:te,pixelStorei:L,getParameter:D,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:et,texStorage3D:O,texSubImage2D:Dt,texSubImage3D:Ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Qe,scissor:xe,viewport:_e,reset:Ee}}function p_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,p=new Set,u,d=new WeakMap,f=new Set,y=new FinalizationRegistry(O=>f.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,S){return m?new OffscreenCanvas(O,S):Fr("canvas")}function M(O,S,te){let D=1,L=et(O);if((L.width>te||L.height>te)&&(D=te/Math.max(L.width,L.height)),D<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let xe=Math.floor(D*L.width),_e=Math.floor(D*L.height);u===void 0&&(u=g(xe,_e));let he=S?g(xe,_e):u;return he.width=xe,he.height=_e,he.getContext("2d").drawImage(O,0,0,xe,_e),ot("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+xe+"x"+_e+")."),he}else return"data"in O&&ot("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),O;return O}function I(O){return O.generateMipmaps}function b(O){i.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(O,S,te,D,L,xe=!1){if(O!==null){if(i[O]!==void 0)return i[O];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _e;D&&(_e=e.get("EXT_texture_norm16"),_e||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=S;if(S===i.RED&&(te===i.FLOAT&&(he=i.R32F),te===i.HALF_FLOAT&&(he=i.R16F),te===i.UNSIGNED_BYTE&&(he=i.R8),te===i.UNSIGNED_SHORT&&_e&&(he=_e.R16_EXT),te===i.SHORT&&_e&&(he=_e.R16_SNORM_EXT)),S===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.R8UI),te===i.UNSIGNED_SHORT&&(he=i.R16UI),te===i.UNSIGNED_INT&&(he=i.R32UI),te===i.BYTE&&(he=i.R8I),te===i.SHORT&&(he=i.R16I),te===i.INT&&(he=i.R32I)),S===i.RG&&(te===i.FLOAT&&(he=i.RG32F),te===i.HALF_FLOAT&&(he=i.RG16F),te===i.UNSIGNED_BYTE&&(he=i.RG8),te===i.UNSIGNED_SHORT&&_e&&(he=_e.RG16_EXT),te===i.SHORT&&_e&&(he=_e.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RG8UI),te===i.UNSIGNED_SHORT&&(he=i.RG16UI),te===i.UNSIGNED_INT&&(he=i.RG32UI),te===i.BYTE&&(he=i.RG8I),te===i.SHORT&&(he=i.RG16I),te===i.INT&&(he=i.RG32I)),S===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGB8UI),te===i.UNSIGNED_SHORT&&(he=i.RGB16UI),te===i.UNSIGNED_INT&&(he=i.RGB32UI),te===i.BYTE&&(he=i.RGB8I),te===i.SHORT&&(he=i.RGB16I),te===i.INT&&(he=i.RGB32I)),S===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),te===i.UNSIGNED_INT&&(he=i.RGBA32UI),te===i.BYTE&&(he=i.RGBA8I),te===i.SHORT&&(he=i.RGBA16I),te===i.INT&&(he=i.RGBA32I)),S===i.RGB&&(te===i.UNSIGNED_SHORT&&_e&&(he=_e.RGB16_EXT),te===i.SHORT&&_e&&(he=_e.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),S===i.RGBA){let de=xe?Ur:Et.getTransfer(L);te===i.FLOAT&&(he=i.RGBA32F),te===i.HALF_FLOAT&&(he=i.RGBA16F),te===i.UNSIGNED_BYTE&&(he=de===Nt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&_e&&(he=_e.RGBA16_EXT),te===i.SHORT&&_e&&(he=_e.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(O,S){let te;return O?S===null||S===li||S===Es?te=i.DEPTH24_STENCIL8:S===Qn?te=i.DEPTH32F_STENCIL8:S===ur&&(te=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===li||S===Es?te=i.DEPTH_COMPONENT24:S===Qn?te=i.DEPTH_COMPONENT32F:S===ur&&(te=i.DEPTH_COMPONENT16),te}function P(O,S){return I(O)===!0||O.isFramebufferTexture&&O.minFilter!==vn&&O.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?S.mipmaps.length:1}function _(O){let S=new WeakRef(O);n.get(O).__ref=S,f.add(S),y.register(O,S,S)}function A(O){let S=n.get(O).__ref;S!==void 0&&(f.delete(S),y.unregister(S))}function B(O){q(O.target)}function E(O){k(O.target)}function q(O){O.removeEventListener("dispose",B),A(O),H(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&p.delete(O)}function k(O){O.removeEventListener("dispose",E),A(O),J(O)}function z(){for(let O of f){let S=O.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):q(S))}f.clear(),p.clear()}function H(O){let S=n.get(O);if(S.__webglInit===void 0)return;let te=O.source,D=d.get(te);if(D){let L=D[S.__cacheKey];L.usedTimes--,L.usedTimes===0&&X(O),Object.keys(D).length===0&&d.delete(te)}n.remove(O)}function X(O){let S=n.get(O);i.deleteTexture(S.__webglTexture);let te=O.source,D=d.get(te);delete D[S.__cacheKey],a.memory.textures--}function J(O){let S=n.get(O);S.__depthDisposeCallback&&S.__depthDisposeCallback();let te=O.depthTexture;if(te&&te.renderTarget===O&&q(te),O.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(S.__webglFramebuffer[L]))for(let xe=0;xe<S.__webglFramebuffer[L].length;xe++)i.deleteFramebuffer(S.__webglFramebuffer[L][xe]);else i.deleteFramebuffer(S.__webglFramebuffer[L]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[L])}else{if(Array.isArray(S.__webglFramebuffer))for(let L=0;L<S.__webglFramebuffer.length;L++)i.deleteFramebuffer(S.__webglFramebuffer[L]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let L=0;L<S.__webglColorRenderbuffer.length;L++)S.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[L]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let D=O.textures;for(let L=0,xe=D.length;L<xe;L++){let _e=n.get(D[L]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(D[L])}n.remove(O)}let W=0;function Q(){W=0}function ae(){return W}function Se(O){W=O}function Pe(){let O=W;return O>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,O}function re(O){let S=[];return S.push(O.wrapS),S.push(O.wrapT),S.push(O.wrapR||0),S.push(O.magFilter),S.push(O.minFilter),S.push(O.anisotropy),S.push(O.internalFormat),S.push(O.format),S.push(O.type),S.push(O.generateMipmaps),S.push(O.mipmapsAutoUpdate),S.push(O.premultiplyAlpha),S.push(O.flipY),S.push(O.unpackAlignment),S.push(O.colorSpace),S.join()}function Me(O,S){let te=n.get(O);if(O.isVideoTexture&&Lt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&te.__version!==O.version){let D=O.image;if(D===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(te,O,S);return}}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+S)}function De(O,S){let te=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){Te(te,O,S);return}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+S)}function $e(O,S){let te=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){Te(te,O,S);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+S)}function Le(O,S){let te=n.get(O);if(O.version>0&&te.__version!==O.version){Ae(te,O,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+S)}let Xe={[$s]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Be={[vn]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},He={[Fu]:i.NEVER,[Kc]:i.ALWAYS,[Ou]:i.LESS,[$c]:i.LEQUAL,[Bu]:i.EQUAL,[Zc]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function rt(O,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ln||S.magFilter===Yo||S.magFilter===pa||S.magFilter===Bi||S.minFilter===Ln||S.minFilter===Yo||S.minFilter===pa||S.minFilter===Bi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Xe[S.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Xe[S.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Xe[S.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Be[S.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Be[S.minFilter]),S.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,He[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==pa&&S.minFilter!==Bi||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(O,S){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,S.addEventListener("dispose",B),_(S));let D=S.source,L=d.get(D);L===void 0&&(L={},d.set(D,L));let xe=re(S);if(xe!==O.__cacheKey){L[xe]===void 0&&(L[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),L[xe].usedTimes++;let _e=L[O.__cacheKey];_e!==void 0&&(L[O.__cacheKey].usedTimes--,_e.usedTimes===0&&X(S)),O.__cacheKey=xe,O.__webglTexture=L[xe].texture}return te}function me(O,S,te){return Math.floor(Math.floor(O/te)/S)}function Ie(O,S,te,D){let xe=O.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,te,D,S.data);else{xe.sort((V,pe)=>V.start-pe.start);let _e=0;for(let V=1;V<xe.length;V++){let pe=xe[_e],x=xe[V],R=pe.start+pe.count,C=me(x.start,S.width,4),U=me(pe.start,S.width,4);x.start<=R+1&&C===U&&me(x.start+x.count-1,S.width,4)===C?pe.count=Math.max(pe.count,x.start+x.count-pe.start):(++_e,xe[_e]=x)}xe.length=_e+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let V=0,pe=xe.length;V<pe;V++){let x=xe[V],R=Math.floor(x.start/4),C=Math.ceil(x.count/4),U=R%S.width,Z=Math.floor(R/S.width),j=C,Y=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,U),t.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,U,Z,j,Y,te,D,S.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function Te(O,S,te){let D=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(D=i.TEXTURE_3D);let L=nt(O,S),xe=S.source;t.bindTexture(D,O.__webglTexture,i.TEXTURE0+te);let _e=n.get(xe);if(xe.version!==_e.__version||L===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Y=Et.getPrimaries(Et.workingColorSpace),ue=S.colorSpace===ki?null:Et.getPrimaries(S.colorSpace),ce=S.colorSpace===ki||Y===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let de=M(S.image,!1,s.maxTextureSize);de=Qe(S,de);let Ee=r.convert(S.format,S.colorSpace),V=r.convert(S.type),pe=N(S.internalFormat,Ee,V,S.normalized,S.colorSpace,S.isVideoTexture);rt(D,S);let x,R=S.mipmaps,C=S.isVideoTexture!==!0,U=_e.__version===void 0||L===!0,Z=xe.dataReady,j=P(S,de);if(S.isDepthTexture)pe=v(S.format===zi,S.type),U&&(C?t.texStorage2D(i.TEXTURE_2D,1,pe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,pe,de.width,de.height,0,Ee,V,null));else if(S.isDataTexture)if(R.length>0){C&&U&&t.texStorage2D(i.TEXTURE_2D,j,pe,R[0].width,R[0].height);for(let Y=0,ue=R.length;Y<ue;Y++)x=R[Y],C?Z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,x.width,x.height,Ee,V,x.data):t.texImage2D(i.TEXTURE_2D,Y,pe,x.width,x.height,0,Ee,V,x.data);S.generateMipmaps=!1}else C?(U&&t.texStorage2D(i.TEXTURE_2D,j,pe,de.width,de.height),Z&&Ie(S,de,Ee,V)):t.texImage2D(i.TEXTURE_2D,0,pe,de.width,de.height,0,Ee,V,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){C&&U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,pe,R[0].width,R[0].height,de.depth);for(let Y=0,ue=R.length;Y<ue;Y++)if(x=R[Y],S.format!==ci)if(Ee!==null)if(C){if(Z)if(S.layerUpdates.size>0){let ce=ih(x.width,x.height,S.format,S.type);for(let oe of S.layerUpdates){let ge=x.data.subarray(oe*ce/x.data.BYTES_PER_ELEMENT,(oe+1)*ce/x.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,oe,x.width,x.height,1,Ee,ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,x.width,x.height,de.depth,Ee,x.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,pe,x.width,x.height,de.depth,0,x.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,x.width,x.height,de.depth,Ee,V,x.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,pe,x.width,x.height,de.depth,0,Ee,V,x.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{C&&U&&t.texStorage2D(i.TEXTURE_2D,j,pe,R[0].width,R[0].height);for(let Y=0,ue=R.length;Y<ue;Y++)x=R[Y],S.format!==ci?Ee!==null?C?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,x.width,x.height,Ee,x.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,pe,x.width,x.height,0,x.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?Z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,x.width,x.height,Ee,V,x.data):t.texImage2D(i.TEXTURE_2D,Y,pe,x.width,x.height,0,Ee,V,x.data)}else if(S.isDataArrayTexture)if(C){if(U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,pe,de.width,de.height,de.depth),Z)if(S.layerUpdates.size>0){let Y=ih(de.width,de.height,S.format,S.type);for(let ue of S.layerUpdates){let ce=de.data.subarray(ue*Y/de.data.BYTES_PER_ELEMENT,(ue+1)*Y/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,de.width,de.height,1,Ee,V,ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,V,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,de.width,de.height,de.depth,0,Ee,V,de.data);else if(S.isData3DTexture)C?(U&&t.texStorage3D(i.TEXTURE_3D,j,pe,de.width,de.height,de.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,V,de.data)):t.texImage3D(i.TEXTURE_3D,0,pe,de.width,de.height,de.depth,0,Ee,V,de.data);else if(S.isFramebufferTexture){if(U)if(C)t.texStorage2D(i.TEXTURE_2D,j,pe,de.width,de.height);else{let Y=de.width,ue=de.height;for(let ce=0;ce<j;ce++)t.texImage2D(i.TEXTURE_2D,ce,pe,Y,ue,0,Ee,V,null),Y>>=1,ue>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),de.parentNode!==Y){Y.appendChild(de),p.add(S),Y.onpaint=ue=>{let ce=ue.changedElements;for(let oe of p)ce.includes(oe.image)&&(oe.needsUpdate=!0)},Y.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let ce=i.RGBA,oe=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,oe,ge,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(R.length>0){if(C&&U){let Y=et(R[0]);t.texStorage2D(i.TEXTURE_2D,j,pe,Y.width,Y.height)}for(let Y=0,ue=R.length;Y<ue;Y++)x=R[Y],C?Z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ee,V,x):t.texImage2D(i.TEXTURE_2D,Y,pe,Ee,V,x);S.generateMipmaps=!1}else if(C){if(U){let Y=et(de);t.texStorage2D(i.TEXTURE_2D,j,pe,Y.width,Y.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,V,de)}else t.texImage2D(i.TEXTURE_2D,0,pe,Ee,V,de);I(S)&&S.mipmapsAutoUpdate===!0&&b(D),_e.__version=xe.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version}function Ae(O,S,te){if(S.image.length!==6)return;let D=nt(O,S),L=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+te);let xe=n.get(L);if(L.version!==xe.__version||D===!0){t.activeTexture(i.TEXTURE0+te);let _e=Et.getPrimaries(Et.workingColorSpace),he=S.colorSpace===ki?null:Et.getPrimaries(S.colorSpace),de=S.colorSpace===ki||_e===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,V=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let oe=0;oe<6;oe++)!Ee&&!V?pe[oe]=M(S.image[oe],!0,s.maxCubemapSize):pe[oe]=V?S.image[oe].image:S.image[oe],pe[oe]=Qe(S,pe[oe]);let x=pe[0],R=r.convert(S.format,S.colorSpace),C=r.convert(S.type),U=N(S.internalFormat,R,C,S.normalized,S.colorSpace),Z=S.isVideoTexture!==!0,j=xe.__version===void 0||D===!0,Y=L.dataReady,ue=P(S,x);rt(i.TEXTURE_CUBE_MAP,S);let ce;if(S.isDepthTexture){if(U=v(S.format===zi,S.type),j)if(Z)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,U,x.width,x.height);else for(let oe=0;oe<6;oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,U,x.width,x.height,0,R,C,null)}else if(Ee){Z&&j&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,U,x.width,x.height);for(let oe=0;oe<6;oe++){ce=pe[oe].mipmaps;for(let ge=0;ge<ce.length;ge++){let be=ce[ge];S.format!==ci?R!==null?Z?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge,0,0,be.width,be.height,R,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge,U,be.width,be.height,0,be.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge,0,0,be.width,be.height,R,C,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge,U,be.width,be.height,0,R,C,be.data)}}}else{if(ce=S.mipmaps,Z&&j){ce.length>0&&ue++;let oe=et(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,U,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(V){Z?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,pe[oe].width,pe[oe].height,R,C,pe[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,U,pe[oe].width,pe[oe].height,0,R,C,pe[oe].data);for(let ge=0;ge<ce.length;ge++){let Re=ce[ge].image[oe].image;Z?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge+1,0,0,Re.width,Re.height,R,C,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge+1,U,Re.width,Re.height,0,R,C,Re.data)}}else{Z?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,R,C,pe[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,U,R,C,pe[oe]);for(let ge=0;ge<ce.length;ge++){let be=ce[ge];Z?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge+1,0,0,R,C,be.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge+1,U,R,C,be.image[oe])}}}I(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xe.__version=L.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version}function Fe(O,S,te,D,L,xe){let _e=r.convert(te.format,te.colorSpace),he=r.convert(te.type),de=N(te.internalFormat,_e,he,te.normalized,te.colorSpace),Ee=n.get(S),V=n.get(te);if(V.__renderTarget=S,!Ee.__hasExternalTextures){let pe=Math.max(1,S.width>>xe),x=Math.max(1,S.height>>xe);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,xe,de,pe,x,S.depth,0,_e,he,null):t.texImage2D(L,xe,de,pe,x,0,_e,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,L,V.__webglTexture,0,Dt(S)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,L,V.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(O,S,te){if(i.bindRenderbuffer(i.RENDERBUFFER,O),S.depthBuffer){let D=S.depthTexture,L=D&&D.isDepthTexture?D.type:null,xe=v(S.stencilBuffer,L),_e=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),xe,S.width,S.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,O)}else{let D=S.textures;for(let L=0;L<D.length;L++){let xe=D[L],_e=r.convert(xe.format,xe.colorSpace),he=r.convert(xe.type),de=N(xe.internalFormat,_e,he,xe.normalized,xe.colorSpace);Ne(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),de,S.width,S.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(O,S,te){let D=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L=n.get(S.depthTexture);L.__renderTarget=S;let xe=D?S.depthTexture.image[0]:S.depthTexture.image;(!L.__webglTexture||xe.width!==S.width||xe.height!==S.height)&&(xe.width=S.width,xe.height=S.height,S.depthTexture.needsUpdate=!0),D?Le(S.depthTexture,0):Me(S.depthTexture,0);let _e=L.__webglTexture,he=Dt(S),de=D?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ee=S.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Li)Ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,de,_e,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,de,_e,0);else if(S.depthTexture.format===zi)Ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,de,_e,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,de,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(O){let S=n.get(O),te=O.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==O.depthTexture){let D=O.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),D){let L=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,D.removeEventListener("dispose",L)};D.addEventListener("dispose",L),S.__depthDisposeCallback=L}S.__boundDepthTexture=D}if(O.depthTexture&&!S.__autoAllocateDepthBuffer)if(te)for(let D=0;D<6;D++)Ge(S.__webglFramebuffer[D],O,D);else O.texture.mipmaps.length>0?Ge(S.__webglFramebuffer[0],O,0):Ge(S.__webglFramebuffer,O,0);else if(te){S.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[D]),S.__webglDepthbuffer[D]===void 0)S.__webglDepthbuffer[D]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[D],O,!1);else{let L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,xe)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,O,!1);else{let L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(O,S,te){let D=n.get(O);S!==void 0&&Fe(D.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&st(O)}function mt(O){let S=O.texture,te=n.get(O),D=n.get(S);O.addEventListener("dispose",E),_(O);let L=O.textures,xe=O.isWebGLCubeRenderTarget===!0,_e=L.length>1;if(_e||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=S.version,a.memory.textures++),xe){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let de=0;de<S.mipmaps.length;de++)te.__webglFramebuffer[he][de]=i.createFramebuffer()}else te.__webglFramebuffer[he]=i.createFramebuffer()}else{if(S.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)te.__webglFramebuffer[he]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(_e)for(let he=0,de=L.length;he<de;he++){let Ee=n.get(L[he]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&Ne(O)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<L.length;he++){let de=L[he];te.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[he]);let Ee=r.convert(de.format,de.colorSpace),V=r.convert(de.type),pe=N(de.internalFormat,Ee,V,de.normalized,de.colorSpace,O.isXRRenderTarget===!0),x=Dt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,x,pe,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,te.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(te.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)Fe(te.__webglFramebuffer[he][de],O,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else Fe(te.__webglFramebuffer[he],O,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);I(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let he=0,de=L.length;he<de;he++){let Ee=L[he],V=n.get(Ee),pe=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,V.__webglTexture),rt(pe,Ee),Fe(te.__webglFramebuffer,O,Ee,i.COLOR_ATTACHMENT0+he,pe,0),I(Ee)&&b(pe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(he=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,D.__webglTexture),rt(he,S),S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)Fe(te.__webglFramebuffer[de],O,S,i.COLOR_ATTACHMENT0,he,de);else Fe(te.__webglFramebuffer,O,S,i.COLOR_ATTACHMENT0,he,0);I(S)?b(he):S.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&st(O)}function $(O){let S=O.textures;for(let te=0,D=S.length;te<D;te++){let L=S[te];if(I(L)&&L.mipmapsAutoUpdate===!0){let xe=T(O),_e=n.get(L).__webglTexture;t.bindTexture(xe,_e),b(xe),t.unbindTexture()}}}let zt=[];function xt(O){if(O.samples>0){if(Ne(O)===!1){let S=O.textures,te=O.width,D=O.height,L=i.COLOR_BUFFER_BIT,xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(O),he=S.length>1;if(he)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ee]);let V=n.get(S[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,te,D,0,0,te,D,L,i.NEAREST),c===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+Ee),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&zt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ee]);let V=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let S=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Dt(O){return Math.min(s.maxSamples,O.samples)}function Ne(O){let S=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Lt(O){let S=a.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())}function Qe(O,S){let te=O.colorSpace,D=O.format,L=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==Nr&&te!==ki&&(Et.getTransfer(te)===Nt?(D!==ci||L!==Fn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",te)),S}function et(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=Q,this.getTextureUnits=ae,this.setTextureUnits=Se,this.setTexture2D=Me,this.setTexture2DArray=De,this.setTexture3D=$e,this.setTextureCube=Le,this.rebindTextures=ft,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Ne,this.dispose=z}function m_(i,e){function t(n,s=ki){let r,a=Et.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===ci)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===va||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===wl||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===ya||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,f=null,y=typeof XRWebGLBinding<"u",m=new xh,g={},M=t.getContextAttributes(),I=null,b=null,T=[],N=[],v=new ye,P=null,_=null,A=new Sn;A.viewport=new qt;let B=new Sn;B.viewport=new qt;let E=[A,B],q=new Vo,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Me=T[re];return Me===void 0&&(Me=new Qs,T[re]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(re){let Me=T[re];return Me===void 0&&(Me=new Qs,T[re]=Me),Me.getGripSpace()},this.getHand=function(re){let Me=T[re];return Me===void 0&&(Me=new Qs,T[re]=Me),Me.getHandSpace()};function H(re){let Me=N.indexOf(re.inputSource);if(Me===-1)return;let De=T[Me];De!==void 0&&(De.update(re.inputSource,re.frame,l||a),De.dispatchEvent({type:re.type,data:re.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let re=0;re<T.length;re++){let Me=N[re];Me!==null&&(N[re]=null,T[re].disconnect(Me))}k=null,z=null,m.reset();for(let re in g)delete g[re];if(e.setRenderTarget(I),d=null,u=null,p=null,s=null,b=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(v.width,v.height,!1),_!==null){let re=_.camera;re.fov=_.fov,re.zoom=_.zoom,re.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,$e=null,Le=null;M.depth&&(Le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?zi:Li,$e=M.stencil?Es:li);let Xe={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new nn(u.textureWidth,u.textureHeight,{format:ci,type:Fn,depthTexture:new Fi(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new nn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(re){for(let Me=0;Me<re.removed.length;Me++){let De=re.removed[Me],$e=N.indexOf(De);$e>=0&&(N[$e]=null,T[$e].disconnect(De))}for(let Me=0;Me<re.added.length;Me++){let De=re.added[Me],$e=N.indexOf(De);if($e===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=N.length){N.push(De),$e=Xe;break}else if(N[Xe]===null){N[Xe]=De,$e=Xe;break}if($e===-1)break}let Le=T[$e];Le&&Le.connect(De)}}function W(re,Me){Me===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Me.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Me=re.near,De=re.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(De=m.depthFar)),q.near=B.near=A.near=Me,q.far=B.far=A.far=De,(k!==q.near||z!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),k=q.near,z=q.far),q.layers.mask=re.layers.mask|6,A.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;let $e=re.parent,Le=q.cameras;W(q,$e);for(let Xe=0;Xe<Le.length;Xe++)W(Le[Xe],$e);q.projectionMatrix.copy(A.projectionMatrix),q.projectionMatrixInverse.copy(A.projectionMatrixInverse),_===null&&re.isPerspectiveCamera&&(_={camera:re,fov:re.fov,zoom:re.zoom}),Q(re,q,$e)};function Q(re,Me,De){De===null?re.matrix.copy(Me.matrixWorld):(re.matrix.copy(De.matrixWorld),re.matrix.invert(),re.matrix.multiply(Me.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Me.projectionMatrix),re.projectionMatrixInverse.copy(Me.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=yo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(re){c=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(re){return g[re]};let ae=null;function Se(re,Me){if(h=Me.getViewerPose(l||a),f=Me,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let $e=!1;De.length!==q.cameras.length&&(q.cameras.length=0,$e=!0);for(let He=0;He<De.length;He++){let rt=De[He],nt=null;if(d!==null)nt=d.getViewport(rt);else{let Ie=p.getViewSubImage(u,rt);nt=Ie.viewport,He===0&&(e.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(b))}let me=E[He];me===void 0&&(me=new Sn,me.layers.enable(He),me.viewport=new qt,E[He]=me),me.matrix.fromArray(rt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(rt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0&&(q.matrix.copy(me.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),$e===!0&&q.cameras.push(me)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let He=p.getDepthInformation(De[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(Le&&Le.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let He=0;He<De.length;He++){let rt=De[He].camera;if(rt){let nt=g[rt];nt||(nt=new Yr,g[rt]=nt);let me=p.getCameraImage(rt);nt.sourceTexture=me}}}}for(let De=0;De<T.length;De++){let $e=N[De],Le=T[De];$e!==null&&Le!==void 0&&Le.update($e,Me,l||a)}ae&&ae(re,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),f=null}let Pe=new Tf;Pe.setAnimationLoop(Se),this.setAnimationLoop=function(re){ae=re},this.dispose=function(){}}},__=new At,Nf=new pt;Nf.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,eh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,I,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,M,I):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),I=M.envMap,b=M.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(b)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,I){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=I*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,e,t,n){let s={},r={};function a(M,I){let b=I.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,I){let b=s[M.id];b===void 0&&(f(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",m));let T=I.program;n.updateUBOMapping(M,T);let N=e.render.frame;r[M.id]!==N&&(l(M),r[M.id]=N)}function c(M){let I=i.createBuffer(),b=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function l(M){let I=s[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let N=0,v=b.length;N<v;N++){let P=b[N];if(Array.isArray(P))for(let _=0,A=P.length;_<A;_++)h(P[_],N,_,T);else h(P,N,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,I,b,T){if(u(M,I,b,T)===!0){let N=M.__offset,v=M.value;if(Array.isArray(v)){let P=0;for(let _=0;_<v.length;_++){let A=v[_],B=y(A,!0);p(A,M.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,M.__data)}}function p(M,I,b){typeof M=="number"||typeof M=="boolean"?I[b]=M:M.isMatrix3?(I[b]=M.elements[0],I[b+1]=M.elements[1],I[b+2]=M.elements[2],I[b+3]=0,I[b+4]=M.elements[3],I[b+5]=M.elements[4],I[b+6]=M.elements[5],I[b+7]=0,I[b+8]=M.elements[6],I[b+9]=M.elements[7],I[b+10]=M.elements[8],I[b+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-b),b):M.toArray(I,b)}function u(M,I,b,T){let N=M.value,v=I+"_"+b;if(Array.isArray(N)){T[v]===void 0&&(T[v]=[]);let P=T[v],_=!1;for(let A=0;A<N.length;A++)d(N[A],P,A)===!0&&(_=!0);return _}return d(N,T,v)}function d(M,I,b){if(I[b]===void 0)return typeof M=="number"||typeof M=="boolean"?I[b]=M:ArrayBuffer.isView(M)?I[b]=M.slice():I[b]=M.clone(),!0;{let T=I[b];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return I[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function f(M){let I=M.uniforms,b=0,T=16;for(let v=0,P=I.length;v<P;v++){let _=Array.isArray(I[v])?I[v]:[I[v]];for(let A=0,B=_.length;A<B;A++){let E=_[A],q=Array.isArray(E.value)?E.value:[E.value],k=Array.isArray(I[v])||Array.isArray(E.value),z=b;for(let X=0,J=q.length;X<J;X++){let W=q[X],Q=y(W,k),ae=b%T,Se=ae%Q.boundary,Pe=ae+Se;b+=Se,Pe!==0&&T-Pe<Q.storage&&(b+=T-Pe),X===0&&(z=b),b+=Q.storage}let H=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new H((b-z)/Float32Array.BYTES_PER_ELEMENT),E.__offset=z}}let N=b%T;return N>0&&(b+=T-N),M.__size=b,M.__cache={},this}function y(M,I){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let I=M.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function b_(){return bi===null&&(bi=new Wr(M_,16,16,ss,pn),bi.name="DFG_LUT",bi.minFilter=Ln,bi.magFilter=Ln,bi.wrapS=In,bi.wrapT=In,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ul=class{constructor(e={}){let{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Fn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=d,m=new Set([el,jo,Qo]),g=new Set([Fn,li,ur,Es,Zo,Ko]),M=new Uint32Array(4),I=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,N=null,v=[],P=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,B=!1,E=null,q=null,k=null,z=null;this._outputColorSpace=un;let H=0,X=0,J=null,W=-1,Q=null,ae=new qt,Se=new qt,Pe=null,re=new tt(0),Me=0,De=t.width,$e=t.height,Le=1,Xe=null,Be=null,He=new qt(0,0,De,$e),rt=new qt(0,0,De,$e),nt=!1,me=new Ji,Ie=new Eo,Te=!1,Ae=!1,Fe=new At,ct=new G,Ge=new qt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function mt(){return J===null?Le:1}let $=n;function zt(w,K){return t.getContext(w,K)}let xt,Dt,Ne,Lt,Qe,et,O,S,te,D,L,xe,_e,he,de,Ee,V,pe,x,R,C,U,Z;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),$===null){let K="webgl2";if($=zt(K,w),$===null)throw zt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}j()}catch(w){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),lt("WebGLRenderer: "+w.message),w}function j(){xt=new Dg($),xt.init(),C=new m_($,xt),Dt=new bg($,xt,e,C),Ne=new d_($,xt),Dt.reversedDepthBuffer&&u&&Ne.buffers.depth.setReversed(!0),q=$.createFramebuffer(),k=$.createFramebuffer(),z=$.createFramebuffer(),Lt=new Fg($),Qe=new jx,et=new p_($,xt,Ne,Qe,Dt,C,Lt),O=new Lg(A),S=new Bp($),U=new yg($,S),te=new Ng($,S,Lt,U),D=new Bg($,te,S,U,Lt),pe=new Og($,Dt,et),de=new Sg(Qe),L=new Qx(A,O,xt,Dt,U,de),xe=new v_(A,Qe),_e=new t_,he=new o_(xt),V=new vg(A,O,Ne,D,f,c),Ee=new f_(A,D,Dt),Z=new y_($,Lt,Dt,Ne),x=new Mg($,xt,Lt),R=new Ug($,xt,Lt),Lt.programs=L.programs,A.capabilities=Dt,A.extensions=xt,A.properties=Qe,A.renderLists=_e,A.shadowMap=Ee,A.state=Ne,A.info=Lt}y!==Fn&&(_=new kg(y,t.width,t.height,o,s,r));let Y=new _h(A,$);this.xr=Y,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(w){w!==void 0&&(Le=w,this.setSize(De,$e,!1))},this.getSize=function(w){return w.set(De,$e)},this.setSize=function(w,K,le=!0){if(Y.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}De=w,$e=K,t.width=Math.floor(w*Le),t.height=Math.floor(K*Le),le===!0&&(t.style.width=w+"px",t.style.height=K+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(De*Le,$e*Le).floor()},this.setDrawingBufferSize=function(w,K,le){De=w,$e=K,Le=le,t.width=Math.floor(w*le),t.height=Math.floor(K*le),this.setViewport(0,0,w,K)},this.setEffects=function(w){if(y===Fn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let K=0;K<w.length;K++)if(w[K].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ae)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,K,le,ne){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,K,le,ne),Ne.viewport(ae.copy(He).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,K,le,ne){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,K,le,ne),Ne.scissor(Se.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){Ne.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,le=!0){let ne=0;if(w){let ie=!1;if(J!==null){let Ue=J.texture.format;ie=m.has(Ue)}if(ie){let Ue=J.texture.type,qe=g.has(Ue),Ce=V.getClearColor(),ze=V.getClearAlpha(),Ke=Ce.r,dt=Ce.g,St=Ce.b;qe?(M[0]=Ke,M[1]=dt,M[2]=St,M[3]=ze,$.clearBufferuiv($.COLOR,0,M)):(I[0]=Ke,I[1]=dt,I[2]=St,I[3]=ze,$.clearBufferiv($.COLOR,0,I))}else ne|=$.COLOR_BUFFER_BIT}K&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),E=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),V.dispose(),_e.dispose(),he.dispose(),et.dispose(),Qe.dispose(),O.dispose(),D.dispose(),te.dispose(),U.dispose(),Z.dispose(),L.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",gt),Y.removeEventListener("sessionend",Zt),ln.stop()};function ue(w){w.preventDefault(),Or("WebGLRenderer: Context Lost."),B=!0}function ce(){Or("WebGLRenderer: Context Restored."),B=!1;let w=Lt.autoReset,K=Ee.enabled,le=Ee.autoUpdate,ne=Ee.needsUpdate,ie=Ee.type;j(),Lt.autoReset=w,Ee.enabled=K,Ee.autoUpdate=le,Ee.needsUpdate=ne,Ee.type=ie}function oe(w){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let K=w.target;K.removeEventListener("dispose",ge),be(K)}function be(w){Re(w),Qe.remove(w)}function Re(w){let K=Qe.get(w).programs;K!==void 0&&(K.forEach(function(le){L.releaseProgram(le)}),w.isShaderMaterial&&L.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,le,ne,ie,Ue){K===null&&(K=st);let qe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ce=os(w,K,le,ne,ie);Ne.setMaterial(ne,qe);let ze=le.index,Ke=1;if(ne.wireframe===!0){if(ze=te.getWireframeAttribute(le),ze===void 0)return;Ke=2}let dt=le.drawRange,St=le.attributes.position,Ye=dt.start*Ke,Tt=(dt.start+dt.count)*Ke;Ue!==null&&(Ye=Math.max(Ye,Ue.start*Ke),Tt=Math.min(Tt,(Ue.start+Ue.count)*Ke)),ze!==null?(Ye=Math.max(Ye,0),Tt=Math.min(Tt,ze.count)):St!=null&&(Ye=Math.max(Ye,0),Tt=Math.min(Tt,St.count));let Qt=Tt-Ye;if(Qt<0||Qt===1/0)return;U.setup(ie,ne,Ce,le,ze);let Ft,Bt=x;if(ze!==null&&(Ft=S.get(ze),Bt=R,Bt.setIndex(Ft)),ie.isMesh)ne.wireframe===!0?(Ne.setLineWidth(ne.wireframeLinewidth*mt()),Bt.setMode($.LINES)):Bt.setMode($.TRIANGLES);else if(ie.isLine){let cn=ne.linewidth;cn===void 0&&(cn=1),Ne.setLineWidth(cn*mt()),ie.isLineSegments?Bt.setMode($.LINES):ie.isLineLoop?Bt.setMode($.LINE_LOOP):Bt.setMode($.LINE_STRIP)}else ie.isPoints?Bt.setMode($.POINTS):ie.isSprite&&Bt.setMode($.TRIANGLES);if(ie.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let cn=ie._multiDrawStarts,Ve=ie._multiDrawCounts,bn=ie._multiDrawCount,It=ze?S.get(ze).bytesPerElement:1,F=Qe.get(ne).currentProgram.getUniforms();for(let ee=0;ee<bn;ee++)F.setValue($,"_gl_DrawID",ee),Bt.render(cn[ee]/It,Ve[ee])}else if(ie.isInstancedMesh)Bt.renderInstances(Ye,Qt,ie.count);else if(le.isInstancedBufferGeometry){let cn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ve=Math.min(le.instanceCount,cn);Bt.renderInstances(Ye,Qt,Ve)}else Bt.render(Ye,Qt)};function _t(w,K,le,ne){E!==null&&w.isNodeMaterial&&E.setObject(ne,w),Te===!0&&de.setState(w,le,!1),w.transparent===!0&&w.side===Un&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,Nn(w,K,ne),w.side=is,w.needsUpdate=!0,Nn(w,K,ne),w.side=Un):Nn(w,K,ne)}this.compile=function(w,K,le=null){le===null&&(le=w),E!==null&&E.renderStart(w,K,le),N=he.get(le),N.init(K),P.push(N),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),w!==le&&w.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),N.setupLights(),E!==null&&E.updateLights(N.state.lightsArray),Ae=this.localClippingEnabled,Te=de.init(this.clippingPlanes,Ae),Te===!0&&de.setGlobalState(this.clippingPlanes,K),E!==null&&Ee.render(N.state.shadowsArray,le,K);let ne=new Set;return w.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Ce=Ue[qe];_t(Ce,le,K,ie),ne.add(Ce)}else _t(Ue,le,K,ie),ne.add(Ue)}),N=P.pop(),E!==null&&E.renderEnd(),ne},this.compileAsync=function(w,K,le=null){let ne=this.compile(w,K,le);return new Promise(ie=>{function Ue(){if(ne.forEach(function(qe){let ze=Qe.get(qe).currentProgram;(ze===void 0||ze.isReady())&&ne.delete(qe)}),ne.size===0){ie(w);return}setTimeout(Ue,10)}xt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Mt=null;function $t(w){Mt&&Mt(w)}function gt(){ln.stop()}function Zt(){ln.start()}let ln=new Tf;ln.setAnimationLoop($t),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(w){Mt=w,Y.setAnimationLoop(w),w===null?ln.stop():ln.start()},Y.addEventListener("sessionstart",gt),Y.addEventListener("sessionend",Zt),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;E!==null&&E.renderStart(w,K);let le=Y.enabled===!0&&Y.isPresenting===!0,ne=_!==null&&(J===null||le)&&_.begin(A,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(K),K=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,K,J),N=he.get(w,P.length),N.init(K),N.state.textureUnits=et.getTextureUnits(),P.push(N),Fe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Ie.setFromArrayCamera(K):me.setFromProjectionMatrix(Fe,Kn,K.reversedDepth),Ae=this.localClippingEnabled,Te=de.init(this.clippingPlanes,Ae),T=_e.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let qe=A.xr.getDepthSensingMesh();qe!==null&&rn(qe,K,-1/0,A.sortObjects)}rn(w,K,0,A.sortObjects),T.finish(),E!==null&&E.updateLights(N.state.lightsArray),A.sortObjects===!0&&T.sort(Xe,Be),ft=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ft&&V.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&de.beginShadows();let ie=N.state.shadowsArray;if(Ee.render(ie,w,K),Te===!0&&de.endShadows(),(ne&&_.hasRenderPass())===!1){let qe=T.opaque,Ce=T.transmissive;if(N.setupLights(),K.isArrayCamera){let ze=K.cameras;if(Ce.length>0)for(let Ke=0,dt=ze.length;Ke<dt;Ke++){let St=ze[Ke];$n(qe,Ce,w,St)}ft&&V.render(w);for(let Ke=0,dt=ze.length;Ke<dt;Ke++){let St=ze[Ke];On(T,w,St,St.viewport)}}else Ce.length>0&&$n(qe,Ce,w,K),ft&&V.render(w),On(T,w,K)}J!==null&&X===0&&(et.updateMultisampleRenderTarget(J),et.updateRenderTargetMipmap(J)),ne&&_.end(A),w.isScene===!0&&w.onAfterRender(A,w,K),U.resetDefaultState(),W=-1,Q=null,P.pop(),P.length>0?(N=P[P.length-1],et.setTextureUnits(N.state.textureUnits),Te===!0&&de.setGlobalState(A.clippingPlanes,N.state.camera)):N=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,E!==null&&E.renderEnd()};function rn(w,K,le,ne){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)le=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){let qe=K.isArrayCamera?Ie:me;if(!w.frustumCulled||w.intersectsFrustum(qe)){ne&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Fe);let Ce=D.update(w),ze=w.material;ze.visible&&T.push(w,Ce,ze,le,Ge.z,null,K)}}else if(w.isMesh||w.isLine||w.isPoints){let qe=K.isArrayCamera?Ie:me;if(!w.frustumCulled||w.intersectsFrustum(qe)){let Ce=D.update(w),ze=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ge.copy(Ce.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(Fe)),Array.isArray(ze)){let Ke=Ce.groups;for(let dt=0,St=Ke.length;dt<St;dt++){let Ye=Ke[dt],Tt=ze[Ye.materialIndex];Tt&&Tt.visible&&T.push(w,Ce,Tt,le,Ge.z,Ye,K)}}else ze.visible&&T.push(w,Ce,ze,le,Ge.z,null,K)}}}let Ue=w.children;for(let qe=0,Ce=Ue.length;qe<Ce;qe++)rn(Ue[qe],K,le,ne)}function On(w,K,le,ne){let{opaque:ie,transmissive:Ue,transparent:qe}=w;N.setupLightsView(le),Te===!0&&de.setGlobalState(A.clippingPlanes,le),ne&&Ne.viewport(ae.copy(ne)),ie.length>0&&Mn(ie,K,le),Ue.length>0&&Mn(Ue,K,le),qe.length>0&&Mn(qe,K,le),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function $n(w,K,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ne.id]===void 0){let Ye=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ne.id]=new nn(1,1,{generateMipmaps:!0,type:Ye?pn:Fn,minFilter:Bi,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ue=N.state.transmissionRenderTarget[ne.id],qe=ne.viewport||ae;Ue.setSize(qe.z*A.transmissionResolutionScale,qe.w*A.transmissionResolutionScale);let Ce=A.getRenderTarget(),ze=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(re),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),ft&&V.render(le);let dt=A.toneMapping;A.toneMapping=Mi;let St=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),N.setupLightsView(ne),Te===!0&&de.setGlobalState(A.clippingPlanes,ne),Mn(w,le,ne),et.updateMultisampleRenderTarget(Ue),et.updateRenderTargetMipmap(Ue),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Tt=0,Qt=K.length;Tt<Qt;Tt++){let Ft=K[Tt],{object:Bt,geometry:cn,material:Ve,group:bn}=Ft;if(Ve.side===Un&&Bt.layers.test(ne.layers)){let It=Ve.side;Ve.side=Tn,Ve.needsUpdate=!0,pi(Bt,le,ne,cn,Ve,bn),Ve.side=It,Ve.needsUpdate=!0,Ye=!0}}Ye===!0&&(et.updateMultisampleRenderTarget(Ue),et.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Ce,ze,Ke),A.setClearColor(re,Me),St!==void 0&&(ne.viewport=St),A.toneMapping=dt}function Mn(w,K,le){let ne=K.isScene===!0?K.overrideMaterial:null;for(let ie=0,Ue=w.length;ie<Ue;ie++){let qe=w[ie],{object:Ce,geometry:ze,group:Ke}=qe,dt=qe.material;dt.allowOverride===!0&&ne!==null&&(dt=ne),Ce.layers.test(le.layers)&&pi(Ce,K,le,ze,dt,Ke)}}function pi(w,K,le,ne,ie,Ue){E!==null&&ie.isNodeMaterial&&E.setObject(w,ie),w.onBeforeRender(A,K,le,ne,ie,Ue),w.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ie.onBeforeRender(A,K,le,ne,w,Ue),ie.transparent===!0&&ie.side===Un&&ie.forceSinglePass===!1?(ie.side=Tn,ie.needsUpdate=!0,A.renderBufferDirect(le,K,ne,ie,w,Ue),ie.side=is,ie.needsUpdate=!0,A.renderBufferDirect(le,K,ne,ie,w,Ue),ie.side=Un):A.renderBufferDirect(le,K,ne,ie,w,Ue),w.onAfterRender(A,K,le,ne,ie,Ue)}function Bn(w){let K=0;for(let le of w)le.texture!==null&&K++;return K}function Nn(w,K,le){K.isScene!==!0&&(K=st);let ne=Qe.get(w),ie=N.state.lights,Ue=N.state.shadowsArray,qe=ie.state.version,Ce=L.getParameters(w,ie.state,Ue,K,le,N.state.lightProbeGridArray),ze=L.getProgramCacheKey(Ce),Ke=ne.programs;ne.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?K.environment:null,ne.fog=K.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ne.envMap=O.get(w.envMap||ne.environment,dt),ne.envMapRotation=ne.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",ge),Ke=new Map,ne.programs=Ke,ne.programVariants=new Map);let St=Ke.get(ze);if(St!==void 0){if(ne.currentProgram===St&&ne.lightsStateVersion===qe)return ei(w,Ce),St}else Ce.uniforms=L.getUniforms(w),E!==null&&w.isNodeMaterial&&E.build(w,le,Ce),w.onBeforeCompile(Ce,A),St=L.acquireProgram(Ce,ze),Ke.set(ze,St),ne.uniforms=Ce.uniforms;let Ye=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=de.uniform),ei(w,Ce),ne.needsLights=ls(w),ne.lightsStateVersion=qe,ne.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=Bn(N.state.lightProbeGridArray),ne.currentProgram=St,ne.uniformsList=null,St}function mi(w,K,le,ne,ie){let Ue=Qe.get(w),qe=Ue.currentProgram.id+","+ne+","+ie,Ce=Ue.programVariants.get(qe);return Ce===void 0?(Ce=Nn(w,K,le),Ue.programVariants.set(qe,Ce)):(Ue.currentProgram=Ce,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ie),Ce}function Ti(w){if(w.uniformsList===null){let K=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function ei(w,K){let le=Qe.get(w);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function os(w,K,le,ne,ie){K.isScene!==!0&&(K=st),et.resetTextureUnits();let Ue=K.fog,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?K.environment:null,Ce=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Et.workingColorSpace,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ke=O.get(ne.envMap||qe,ze),dt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,St=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!le.morphAttributes.position,Tt=!!le.morphAttributes.normal,Qt=!!le.morphAttributes.color,Ft=Mi;ne.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Bt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,cn=Bt!==void 0?Bt.length:0,Ve=Qe.get(ne),bn=N.state.lights;if(Te===!0&&(Ae===!0||w!==Q)){let je=w===Q&&ne.id===W;de.setState(ne,w,je)}let It=!1,F=!1;ne.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==bn.state.version||ie.isBatchedMesh&&Ve.batching===!1||!ie.isBatchedMesh&&Ve.batching===!0||ie.isBatchedMesh&&Ve.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ve.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ve.instancing===!1||!ie.isInstancedMesh&&Ve.instancing===!0||ie.isSkinnedMesh&&Ve.skinning===!1||!ie.isSkinnedMesh&&Ve.skinning===!0||ie.isInstancedMesh&&Ve.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ve.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ve.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ve.instancingMorph===!1&&ie.morphTexture!==null||Ve.envMap!==Ke||ne.fog===!0&&Ve.fog!==Ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==dt||Ve.vertexTangents!==St||Ve.morphTargets!==Ye||Ve.morphNormals!==Tt||Ve.morphColors!==Qt||Ve.morphTargetsCount!==cn||Ve.numLightProbeGrids!==Bn(N.state.lightProbeGridArray)?It=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==Ft)&&(F=!0):(It=!0,Ve.__version=ne.version);let ee=Ve.currentProgram;(It===!0||F===!0)&&(ee=F===!0?mi(ne,K,ie,Ce,Ft):Nn(ne,K,ie),E&&ne.isNodeMaterial&&E.onUpdateProgram(ne,ee,Ve));let fe=!1,ve=!1,We=!1,Oe=ee.getUniforms(),Ze=Ve.uniforms;if(Ne.useProgram(ee.program)&&(fe=!0,ve=!0,We=!0),ne.id!==W&&(W=ne.id,ve=!0),fe||Q!==w){Ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Oe.setValue($,"projectionMatrix",w.projectionMatrix),Oe.setValue($,"viewMatrix",w.matrixWorldInverse);let Je=Oe.map.cameraPosition;Je!==void 0&&Je.setValue($,ct.setFromMatrixPosition(w.matrixWorld)),Dt.logarithmicDepthBuffer&&Oe.setValue($,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Oe.setValue($,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,ve=!0,We=!0)}if(Ve.needsLights&&(bn.state.sunShadowMap.length>0&&Oe.setValue($,"sunShadowMap",bn.state.sunShadowMap,et),bn.state.directionalShadowMap.length>0&&Oe.setValue($,"directionalShadowMap",bn.state.directionalShadowMap,et),bn.state.spotShadowMap.length>0&&Oe.setValue($,"spotShadowMap",bn.state.spotShadowMap,et),bn.state.pointShadowMap.length>0&&Oe.setValue($,"pointShadowMap",bn.state.pointShadowMap,et)),ie.isSkinnedMesh){Oe.setOptional($,ie,"bindMatrix"),Oe.setOptional($,ie,"bindMatrixInverse");let je=ie.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Oe.setValue($,"boneTexture",je.boneTexture,et))}ie.isBatchedMesh&&(Oe.setOptional($,ie,"batchingTexture"),Oe.setValue($,"batchingTexture",ie._matricesTexture,et),Oe.setOptional($,ie,"batchingIdTexture"),Oe.setValue($,"batchingIdTexture",ie._indirectTexture,et),Oe.setOptional($,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Oe.setValue($,"batchingColorTexture",ie._colorsTexture,et));let vt=le.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&pe.update(ie,le,ee),(ve||Ve.receiveShadow!==ie.receiveShadow)&&(Ve.receiveShadow=ie.receiveShadow,Oe.setValue($,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&K.environment!==null&&(Ze.envMapIntensity.value=K.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=b_()),ve){if(Oe.setValue($,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&gi(Ze,We),Ue&&ne.fog===!0&&xe.refreshFogUniforms(Ze,Ue),xe.refreshMaterialUniforms(Ze,ne,Le,$e,N.state.transmissionRenderTarget[w.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let je=b,Je=0;for(let it of N.state.lightProbeGridArray)it.texture!==null&&(je.textures[Je]=it.texture,je.min[Je]=it.boundingBox.min,je.max[Je]=it.boundingBox.max,je.resolution[Je]=it.resolution,Je++);for(let it in je)je[it].length=Je;Ze.probesSH.value=je.textures,Ze.probesMin.value=je.min,Ze.probesMax.value=je.max,Ze.probesResolution.value=je.resolution}fr.upload($,Ti(Ve),Ze,et)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(fr.upload($,Ti(Ve),Ze,et),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Oe.setValue($,"center",ie.center),Oe.setValue($,"modelViewMatrix",ie.modelViewMatrix),Oe.setValue($,"normalMatrix",ie.normalMatrix),Oe.setValue($,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let je=ne.uniformsGroups;for(let Je=0,it=je.length;Je<it;Je++){let bt=je[Je];Z.update(bt,ee),Z.bind(bt,ee)}}return ee}function gi(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.sunLights.needsUpdate=K,w.sunLightShadows.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function ls(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,K,le){let ne=Qe.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Qe.get(w.texture).__webglTexture=K,Qe.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){let le=Qe.get(w);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,le=0){J=w,H=K,X=le;let ne=null,ie=!1,Ue=!1;if(w){let Ce=Qe.get(w);if(Ce.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer($.FRAMEBUFFER,Ce.__webglFramebuffer),ae.copy(w.viewport),Se.copy(w.scissor),Pe=w.scissorTest,Ne.viewport(ae),Ne.scissor(Se),Ne.setScissorTest(Pe),W=-1;return}else if(Ce.__webglFramebuffer===void 0)et.setupRenderTarget(w);else if(Ce.__hasExternalTextures)et.rebindTextures(w,Qe.get(w.texture).__webglTexture,Qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(Ce.__boundDepthTexture!==dt){if(dt!==null&&Qe.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);let Ke=Qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?ne=Ke[K][le]:ne=Ke[K],ie=!0):w.samples>0&&et.useMultisampledRTT(w)===!1?ne=Qe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?ne=Ke[le]:ne=Ke,ae.copy(w.viewport),Se.copy(w.scissor),Pe=w.scissorTest}else ae.copy(He).multiplyScalar(Le).floor(),Se.copy(rt).multiplyScalar(Le).floor(),Pe=nt;if(le!==0&&(ne=q),Ne.bindFramebuffer($.FRAMEBUFFER,ne)&&Ne.drawBuffers(w,ne),Ne.viewport(ae),Ne.scissor(Se),Ne.setScissorTest(Pe),ie){let Ce=Qe.get(w.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce.__webglTexture,le)}else if(Ue){let Ce=K;for(let ze=0;ze<w.textures.length;ze++){let Ke=Qe.get(w.textures[ze]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,le,Ce)}}else if(w!==null&&le!==0){let Ce=Qe.get(w.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ce.__webglTexture,le)}W=-1};function Gi(w){let K=Qe.get(w);return(K.__readFormat!==w.format||K.__readType!==w.type)&&(K.__readFormat=w.format,K.__readType=w.type,K.__formatReadable=Dt.textureFormatReadable(w.format),K.__typeReadable=Dt.textureTypeReadable(w.type)),K}this.readRenderTargetPixels=function(w,K,le,ne,ie,Ue,qe,Ce=0){if(!(w&&w.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze){Ne.bindFramebuffer($.FRAMEBUFFER,ze);try{let Ke=w.textures[Ce],dt=Ke.format,St=Ke.type;w.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ce);let Ye=Gi(Ke);if(Ye.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ne&&le>=0&&le<=w.height-ie&&$.readPixels(K,le,ne,ie,C.convert(dt),C.convert(St),Ue)}finally{let Ke=J!==null?Qe.get(J).__webglFramebuffer:null;Ne.bindFramebuffer($.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,K,le,ne,ie,Ue,qe,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze)if(K>=0&&K<=w.width-ne&&le>=0&&le<=w.height-ie){Ne.bindFramebuffer($.FRAMEBUFFER,ze);let Ke=w.textures[Ce],dt=Ke.format,St=Ke.type;w.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ce);let Ye=Gi(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Tt),$.bufferData($.PIXEL_PACK_BUFFER,Ue.byteLength,$.STREAM_READ),$.readPixels(K,le,ne,ie,C.convert(dt),C.convert(St),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Qt=J!==null?Qe.get(J).__webglFramebuffer:null;Ne.bindFramebuffer($.FRAMEBUFFER,Qt);let Ft=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Vu($,Ft,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Tt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ue),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Tt),$.deleteSync(Ft),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,le=0){let ne=Math.pow(2,-le),ie=Math.floor(w.image.width*ne),Ue=Math.floor(w.image.height*ne),qe=K!==null?K.x:0,Ce=K!==null?K.y:0;et.setTexture2D(w,0),$.copyTexSubImage2D($.TEXTURE_2D,le,0,0,qe,Ce,ie,Ue),Ne.unbindTexture()},this.copyTextureToTexture=function(w,K,le=null,ne=null,ie=0,Ue=0){let qe,Ce,ze,Ke,dt,St,Ye,Tt,Qt,Ft=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(le!==null)qe=le.max.x-le.min.x,Ce=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Ke=le.min.x,dt=le.min.y,St=le.isBox3?le.min.z:0;else{let Oe=Math.pow(2,-ie);qe=Math.floor(Ft.width*Oe),Ce=Math.floor(Ft.height*Oe),w.isDataArrayTexture?ze=Ft.depth:w.isData3DTexture?ze=Math.floor(Ft.depth*Oe):ze=1,Ke=0,dt=0,St=0}ne!==null?(Ye=ne.x,Tt=ne.y,Qt=ne.z):(Ye=0,Tt=0,Qt=0);let Bt=C.convert(K.format),cn=C.convert(K.type),Ve;K.isData3DTexture?(et.setTexture3D(K,0),Ve=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(et.setTexture2DArray(K,0),Ve=$.TEXTURE_2D_ARRAY):(et.setTexture2D(K,0),Ve=$.TEXTURE_2D),Ne.activeTexture($.TEXTURE0),Ne.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),Ne.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ne.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);let bn=Ne.getParameter($.UNPACK_ROW_LENGTH),It=Ne.getParameter($.UNPACK_IMAGE_HEIGHT),F=Ne.getParameter($.UNPACK_SKIP_PIXELS),ee=Ne.getParameter($.UNPACK_SKIP_ROWS),fe=Ne.getParameter($.UNPACK_SKIP_IMAGES);Ne.pixelStorei($.UNPACK_ROW_LENGTH,Ft.width),Ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ft.height),Ne.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),Ne.pixelStorei($.UNPACK_SKIP_ROWS,dt),Ne.pixelStorei($.UNPACK_SKIP_IMAGES,St);let ve=w.isDataArrayTexture||w.isData3DTexture,We=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){let Oe=Qe.get(w),Ze=Qe.get(K),vt=Qe.get(Oe.__renderTarget),je=Qe.get(Ze.__renderTarget);Ne.bindFramebuffer($.READ_FRAMEBUFFER,vt.__webglFramebuffer),Ne.bindFramebuffer($.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Je=0;Je<ze;Je++)ve&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qe.get(w).__webglTexture,ie,St+Je),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qe.get(K).__webglTexture,Ue,Qt+Je)),$.blitFramebuffer(Ke,dt,Ke+qe,dt+Ce,Ye,Tt,Ye+qe,Tt+Ce,$.DEPTH_BUFFER_BIT,$.NEAREST);Ne.bindFramebuffer($.READ_FRAMEBUFFER,null),Ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ie!==0||w.isRenderTargetTexture||Qe.has(w)){let Oe=Qe.get(w),Ze=Qe.get(K);Ne.bindFramebuffer($.READ_FRAMEBUFFER,k),Ne.bindFramebuffer($.DRAW_FRAMEBUFFER,z);for(let vt=0;vt<ze;vt++)ve?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Oe.__webglTexture,ie,St+vt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Oe.__webglTexture,ie),We?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ze.__webglTexture,Ue,Qt+vt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ze.__webglTexture,Ue),ie!==0?$.blitFramebuffer(Ke,dt,Ke+qe,dt+Ce,Ye,Tt,Ye+qe,Tt+Ce,$.COLOR_BUFFER_BIT,$.NEAREST):We?$.copyTexSubImage3D(Ve,Ue,Ye,Tt,Qt+vt,Ke,dt,qe,Ce):$.copyTexSubImage2D(Ve,Ue,Ye,Tt,Ke,dt,qe,Ce);Ne.bindFramebuffer($.READ_FRAMEBUFFER,null),Ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else We?w.isDataTexture||w.isData3DTexture?$.texSubImage3D(Ve,Ue,Ye,Tt,Qt,qe,Ce,ze,Bt,cn,Ft.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(Ve,Ue,Ye,Tt,Qt,qe,Ce,ze,Bt,Ft.data):$.texSubImage3D(Ve,Ue,Ye,Tt,Qt,qe,Ce,ze,Bt,cn,Ft):w.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ue,Ye,Tt,qe,Ce,Bt,cn,Ft.data):w.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ue,Ye,Tt,Ft.width,Ft.height,Bt,Ft.data):$.texSubImage2D($.TEXTURE_2D,Ue,Ye,Tt,qe,Ce,Bt,cn,Ft);Ne.pixelStorei($.UNPACK_ROW_LENGTH,bn),Ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,It),Ne.pixelStorei($.UNPACK_SKIP_PIXELS,F),Ne.pixelStorei($.UNPACK_SKIP_ROWS,ee),Ne.pixelStorei($.UNPACK_SKIP_IMAGES,fe),Ue===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&$.generateMipmap(Ve),Ne.unbindTexture()},this.initRenderTarget=function(w){Qe.get(w).__webglFramebuffer===void 0&&et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?et.setTextureCube(w,0):w.isData3DTexture?et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?et.setTexture2DArray(w,0):et.setTexture2D(w,0),Ne.unbindTexture()},this.resetState=function(){H=0,X=0,J=null,Ne.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var wa=class i extends ht{constructor(){let e=i.SkyShader,t=new on({name:e.name,uniforms:hi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Tn,depthWrite:!1});super(new Jt(1,1,1),t),this.isSky=!0}};wa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new G},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},S_=new ys(-1,1,1,-1,0,1),vh=class extends sn{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},T_=new vh,as=class{constructor(e){this._mesh=new ht(T_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,S_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bl=class extends Wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hi.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new as(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bl(mr),this.copyPass.material.blending=Oi,this.timer=new oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(a instanceof Aa?n=!0:a instanceof zl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ra=class extends Wn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new tt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Uf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends Wn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,a,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new nn(r,a,{type:pn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new nn(r,a,{type:pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Uf;this.highPassUniforms=hi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hi.clone(mr.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new tt,this._oldClearAlpha=1,this._basic=new Jn,this._fsQuad=new as(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new ye(1,0);gr.BlurDirectionY=new ye(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hl=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=hi.clone(Ca.uniforms),this.material=new nr({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new as(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===la?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ss?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ua&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Gl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new sn;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let f=0;f<d.count;++f)p.push(d.getX(f)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Ff(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][u]);let f=Ff(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function Ff(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new en(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/t;for(let u=0,d=h.count;u<d;u++)for(let f=0;f<t;f++){let y=h.getComponent(u,f);o.setComponent(u+p,f,y)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Xn=(i,e,t)=>i<e?e:i>t?t:i,xr=(i,e,t)=>i+(e-i)*t,Ut=(i,e)=>i+Math.random()*(e-i);var _r=i=>i[Math.floor(Math.random()*i.length)],yh=Math.PI*2,qn=(i,e)=>{let t=(e-i)%yh;return t>Math.PI&&(t-=yh),t<-Math.PI&&(t+=yh),t};function kt(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Vl=new tt;function E_(i,e){Vl.set(e),i.index&&(i=i.toNonIndexed());let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n[s*3]=Vl.r,n[s*3+1]=Vl.g,n[s*3+2]=Vl.b;return i.setAttribute("color",new en(n,3)),i.attributes.uv||i.setAttribute("uv",new en(new Float32Array(t*2),2)),i}var Of=new At,Bf=new fn,zf=new yn,kf=new G,w_=new G(1,1,1),Ct=class{constructor(){this.parts=[]}add(e,t,n=0,s=0,r=0,a=0,o=0,c=0){return e=E_(e,t),zf.set(a,o,c),Bf.setFromEuler(zf),kf.set(n,s,r),Of.compose(kf,Bf,w_),e.applyMatrix4(Of),this.parts.push(e),this}box(e,t,n,s,r,a,o,c,l,h){return this.add(new Jt(e,t,n),s,r,a,o,c,l,h)}cyl(e,t,n,s,r,a,o,c=12,l,h,p){return this.add(new ri(e,t,n,c),s,r,a,o,l,h,p)}sph(e,t,n,s,r,a=1,o=1,c=1,l=12){let h=new An(e,l,Math.max(6,l*.7|0));return h.scale(a,o,c),this.add(h,t,n,s,r)}cap(e,t,n,s,r,a,o,c,l){return this.add(new Qi(e,t,4,10),n,s,r,a,o,c,l)}cone(e,t,n,s,r,a,o=10,c,l,h){return this.add(new gs(e,t,o),n,s,r,a,c,l,h)}merged(){if(!this.parts.length)return null;let e=Gl(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e.computeBoundingSphere(),e}mesh(e){return new ht(this.merged(),e)}};function Gt(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ms(s);return n.color!==!1&&(a.colorSpace=un),a.anisotropy=8,a.wrapS=a.wrapT=$s,a}function ui(i,e=1,t=0,n=0){let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let c=Math.abs(r.getX(o)),l=Math.abs(r.getY(o)),h=Math.abs(r.getZ(o)),p,u;l>=c&&l>=h?(p=s.getX(o),u=s.getZ(o)):c>=h?(p=s.getZ(o),u=s.getY(o)):(p=s.getX(o),u=s.getY(o)),a[o*2]=p/e+t,a[o*2+1]=u/e+n}return i.setAttribute("uv",new en(a,2)),i}function Yn(i,e,t,n,s=1,r=!0){let a=i.getImageData(0,0,e,t),o=a.data,c=kt(s);for(let l=0;l<o.length;l+=4){let h=(c()-.5)*n;r?(o[l]+=h,o[l+1]+=h,o[l+2]+=h):(o[l]+=(c()-.5)*n,o[l+1]+=(c()-.5)*n,o[l+2]+=(c()-.5)*n)}i.putImageData(a,0,0)}var fi=(i,e,t)=>`hsl(${i},${e}%,${t}%)`;function Hf(){return Gt(256,256,(i,e,t)=>{let n=t/8;for(let r=0;r<8;r++){let a=r*n,o=i.createLinearGradient(0,a,0,a+n);o.addColorStop(0,"#f4f4f4"),o.addColorStop(.85,"#d8d8d8"),o.addColorStop(1,"#b8b8b8"),i.fillStyle=o,i.fillRect(0,a,e,n),i.fillStyle="rgba(0,0,0,.38)",i.fillRect(0,a+n-3,e,3),i.fillStyle="rgba(255,255,255,.5)",i.fillRect(0,a,e,1.5)}let s=kt(7);i.strokeStyle="rgba(0,0,0,.05)";for(let r=0;r<260;r++){let a=s()*t,o=s()*e;i.beginPath(),i.moveTo(o,a),i.lineTo(o+20+s()*60,a+(s()-.5)),i.stroke()}Yn(i,e,t,10,3)})}function Gf(){return Gt(512,512,(i,e,t)=>{let n=kt(11),s=10,r=t/s;i.fillStyle="#3b2c24",i.fillRect(0,0,e,t);for(let a=0;a<s;a++){let o=-n()*60;for(;o<e;){let c=40+n()*50,l=22+n()*16,h=18+n()*14;i.fillStyle=fi(h,22+n()*14,l),i.fillRect(o,a*r,c-2,r-3);for(let p=0;p<40;p++)i.fillStyle=`rgba(${n()<.5?"0,0,0":"255,240,220"},${.08+n()*.12})`,i.fillRect(o+n()*c,a*r+n()*r,2,2);o+=c}i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,a*r+r-4,e,4)}Yn(i,e,t,18,5)})}function Vf(){return Gt(512,512,(i,e,t)=>{i.fillStyle="#4d7a2a",i.fillRect(0,0,e,t);let n=kt(21);for(let s=0;s<9e3;s++){let r=n()*e,a=n()*t,o=22+n()*26,c=70+n()*35;i.strokeStyle=fi(c,40+n()*25,o),i.lineWidth=1+n(),i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*4,a-4-n()*7),i.stroke()}Yn(i,e,t,16,9)})}function Mh(i=!0){return Gt(512,512,(e,t,n)=>{e.fillStyle=i?"#202124":"#4a4b4e",e.fillRect(0,0,t,n);let s=kt(i?31:32);for(let r=0;r<14e3;r++){let a=(i?40:70)+s()*70;e.fillStyle=`rgba(${a},${a},${a+4},${.25+s()*.5})`,e.fillRect(s()*t,s()*n,1+s()*1.6,1+s()*1.6)}if(!i){e.strokeStyle="rgba(20,20,20,.5)",e.lineWidth=2;for(let r=0;r<6;r++){e.beginPath();let a=s()*t,o=s()*n;e.moveTo(a,o);for(let c=0;c<8;c++)a+=(s()-.5)*50,o+=(s()-.5)*50,e.lineTo(a,o);e.stroke()}}Yn(e,t,n,14,33)})}function Wf(){return Gt(512,512,(i,e,t)=>{i.fillStyle="#b7b3aa",i.fillRect(0,0,e,t);let n=kt(41);for(let s=0;s<60;s++){let r=n()*e,a=n()*t,o=20+n()*70,c=i.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${n()<.5?"90,85,80":"230,228,220"},.12)`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<5e3;s++){let r=120+n()*90;i.fillStyle=`rgba(${r},${r},${r},.35)`,i.fillRect(n()*e,n()*t,1.5,1.5)}i.fillStyle="rgba(60,60,60,.45)",i.fillRect(0,0,e,2),i.fillRect(0,0,2,t),Yn(i,e,t,10,43)})}function Xf(){return Gt(256,256,(i,e,t)=>{i.fillStyle="#6d6b67",i.fillRect(0,0,e,t);let n=kt(51);for(let s=0;s<1300;s++){let r=90+n()*120,a=n()*e,o=n()*t,c=2+n()*5;i.fillStyle=`rgb(${r},${r-4},${r-8})`,i.beginPath(),i.ellipse(a,o,c,c*(.6+n()*.4),n()*3,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.25)",i.beginPath(),i.arc(a-c*.3,o-c*.3,c*.35,0,7),i.fill()}})}function qf(){return Gt(256,256,(i,e,t)=>{i.fillStyle="#3a2618",i.fillRect(0,0,e,t);let n=kt(52);for(let s=0;s<1600;s++)i.fillStyle=fi(18+n()*14,40,12+n()*18),i.save(),i.translate(n()*e,n()*t),i.rotate(n()*3),i.fillRect(-5,-1.2,6+n()*8,2.4),i.restore()})}function Yf(){return Gt(512,512,(i,e,t)=>{i.fillStyle="#3c3833",i.fillRect(0,0,e,t);let n=kt(61),s=0;for(;s<t;){let r=14+n()*26,a=-n()*40;for(;a<e;){let o=40+n()*110,c=42+n()*30,l=25+n()*20;i.fillStyle=fi(l,8+n()*14,c),i.fillRect(a+2,s+2,o-3,r-3),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(a+2,s+2,o-3,3),i.fillStyle="rgba(0,0,0,.2)",i.fillRect(a+2,s+r-5,o-3,3),a+=o}s+=r}Yn(i,e,t,22,63)})}function $f(i="#cfc2ad"){return Gt(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),Yn(e,t,n,34,71)})}function Zf(){return Gt(256,256,(i,e,t)=>{let n=kt(81),s=2,r=e/s;for(let a=0;a<s;a++)for(let o=0;o<s;o++)i.fillStyle=fi(36,20+n()*8,72+n()*6),i.fillRect(a*r,o*r,r,r);Yn(i,e,t,14,83,!1),i.fillStyle="#8f877a";for(let a=0;a<=s;a++)i.fillRect(a*r-2,0,4,t),i.fillRect(0,a*r-2,e,4)})}function Kf(){return Gt(512,512,(i,e,t)=>{let n=kt(91),s=e/6;for(let r=0;r<6;r++){let a=-n()*200;for(;a<t;){let o=150+n()*250;i.fillStyle=fi(28+n()*8,40+n()*15,30+n()*14),i.fillRect(r*s,a,s-2,o-2);for(let c=0;c<30;c++)i.fillStyle=`rgba(0,0,0,${.05+n()*.08})`,i.fillRect(r*s+n()*s,a,1,o);a+=o}}Yn(i,e,t,12,93)})}function Jf(){return Gt(256,256,(i,e,t)=>{i.fillStyle="#c9a06a",i.fillRect(0,0,e,t);let n=kt(101);for(let s=0;s<160;s++){let r=n()*e;i.strokeStyle=`rgba(${n()<.5?"120,80,40":"240,210,160"},${.1+n()*.15})`,i.lineWidth=1+n()*2,i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+(n()-.5)*20,t*.3,r+(n()-.5)*20,t*.7,r+(n()-.5)*10,t),i.stroke()}Yn(i,e,t,10,103)})}function Qf(){return Gt(128,128,(i,e,t)=>{i.fillStyle="#ededed",i.fillRect(0,0,e,t),Yn(i,e,t,8,111)})}function jf(){return Gt(128,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t),Yn(i,e,t,30,121)})}function ed(){return Gt(256,256,(i,e,t)=>{i.fillStyle="#f2f2ef",i.fillRect(0,0,e,t);for(let n=0;n<4;n++){i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,n*64+61,e,3);for(let s=0;s<4;s++)i.strokeStyle="rgba(0,0,0,.12)",i.lineWidth=3,i.strokeRect(s*64+8,n*64+10,48,42)}Yn(i,e,t,8,131)})}function td(){return Gt(64,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t);for(let n=0;n<16;n++){let s=n*8;i.fillStyle="#efefef",i.fillRect(0,s,e,4),i.fillStyle="#8a8a8a",i.fillRect(0,s+5,e,3)}})}function nd(){return Gt(128,128,(i,e,t)=>{i.fillStyle="#f4f2ec",i.fillRect(0,0,e,t),i.fillStyle="rgba(0,0,0,.14)";for(let n=0;n<8;n++)i.fillRect(n*16,0,2,t)})}function Pa(i=1,e=95,t=32){return Gt(256,256,(n,s,r)=>{let a=kt(i);for(let o=0;o<260;o++){let c=a()*6.283,l=Math.sqrt(a())*110,h=s/2+Math.cos(c)*l,p=r/2+Math.sin(c)*l*.9,u=7+a()*9;n.fillStyle=fi(e+(a()-.5)*26,45+a()*25,t+(a()-.3)*22),n.save(),n.translate(h,p),n.rotate(a()*6.3),n.beginPath(),n.ellipse(0,0,u,u*.55,0,0,7),n.fill(),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=1,n.beginPath(),n.moveTo(-u,0),n.lineTo(u,0),n.stroke(),n.restore()}})}function id(){return Gt(64,256,(i,e,t)=>{let n=kt(141);for(let s=0;s<3;s++){let r=14+s*18;i.strokeStyle="#5a6a2a",i.lineWidth=1.2,i.beginPath(),i.moveTo(r,0),i.quadraticCurveTo(r+(n()-.5)*10,t/2,r+(n()-.5)*8,t-4),i.stroke();for(let a=4;a<t-6;a+=4+n()*3){let o=r+(n()-.5)*6+a/t*(n()-.5)*6,c=n()<.5?-1:1,l=7+n()*8;i.fillStyle=fi(78+n()*22,45+n()*20,32+n()*22),i.save(),i.translate(o,a),i.rotate(c*(.25+n()*.4)),i.beginPath(),i.ellipse(c*l/2,0,l/2,1.6,0,0,7),i.fill(),i.restore()}}})}function sd(){let i=Gt(64,64,(e,t,n)=>{let s=e.createRadialGradient(32,32,0,32,32,30);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.22,"rgba(15,12,10,.95)"),s.addColorStop(.35,"rgba(60,50,40,.55)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return i.wrapS=i.wrapT=In,i}function rd(){let i=Gt(128,128,(e,t,n)=>{e.translate(64,64);for(let r=0;r<7;r++){e.rotate(Math.PI*2/7+.2);let a=e.createLinearGradient(0,0,60,0);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(1,"rgba(255,140,30,0)"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-7),e.lineTo(60,0),e.lineTo(0,7),e.fill()}let s=e.createRadialGradient(0,0,0,0,0,34);s.addColorStop(0,"rgba(255,255,240,1)"),s.addColorStop(.4,"rgba(255,200,90,.85)"),s.addColorStop(1,"rgba(255,120,0,0)"),e.fillStyle=s,e.fillRect(-64,-64,128,128)});return i.wrapS=i.wrapT=In,i}function ad(){let i=Gt(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return i.wrapS=i.wrapT=In,i}function Wl(i){return Gt(128,96,(e,t,n)=>{let s=kt(i),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,fi(200+s()*30,50,65)),r.addColorStop(1,fi(30+s()*30,60,75)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=fi(100+s()*40,30,30),e.beginPath(),e.moveTo(0,n*.7);for(let a=0;a<=t;a+=8)e.lineTo(a,n*(.55+s()*.15));e.lineTo(t,n),e.lineTo(0,n),e.fill(),e.strokeStyle="#3a2a1a",e.lineWidth=8,e.strokeRect(0,0,t,n)})}function Ia(){return Gt(256,144,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#173a6a"),n.addColorStop(1,"#0a1428"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#ffd23f",i.font="900 28px Arial Black,Arial",i.textAlign="center",i.fillText("DUECK TV",e/2,t/2+4),i.fillStyle="#fff8",i.font="700 12px Arial",i.fillText("the duck is safe. probably.",e/2,t/2+26)})}function od(){let i=Gt(128,64,(e,t,n)=>{e.fillStyle="#000",e.fillRect(0,0,t,n);let s=kt(151);for(let r=0;r<14;r++){let a=8+r*8.5+s()*4,o=26+s()*26,c=e.createLinearGradient(0,n,0,n-o);c.addColorStop(0,"#ffb040"),c.addColorStop(.15,"#ff8a10"),c.addColorStop(.6,"#e04a00"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.moveTo(a-6,n-6),e.quadraticCurveTo(a-5,n-o*.5,a+(s()-.5)*4,n-o),e.quadraticCurveTo(a+5,n-o*.5,a+6,n-6),e.fill()}e.fillStyle="#3a2a20",e.fillRect(0,n-7,t,7),e.fillStyle="#5a4030";for(let r=0;r<5;r++)e.fillRect(4+r*25,n-11,20,6)});return i.wrapS=i.wrapT=In,i}var Yt=5,se=.35,we=3.25,xn=3,cd={value:0};function ut(i){return new Xt(i)}function bh(i,e=.06,t=1.6){return i.onBeforeCompile=n=>{n.uniforms.uTime=cd,n.vertexShader=`uniform float uTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wp = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 wp = vec3(0.0);
      #endif
      float sway = sin(uTime * ${t.toFixed(2)} + wp.x * 0.35 + wp.z * 0.27) + 0.4 * sin(uTime * ${(t*2.3).toFixed(2)} + wp.x);
      float k = ${e.toFixed(3)} * WINDK;
      transformed.x += sway * k; transformed.z += cos(uTime * ${(t*.8).toFixed(2)} + wp.z * 0.3) * k * 0.6;`),i.userData.tweak&&i.userData.tweak(n)},i.customProgramCacheKey=()=>"windy"+e+"_"+t+"_"+(i.userData.key||""),i}function hd(i,e){let t={siding:Hf(),shingles:Gf(),grass:Vf(),asph:Mh(!0),street:Mh(!1),conc:Wf(),gravel:Xf(),mulch:qf(),stone:Yf(),carpet:$f(),tile:Zf(),wood:Kf(),maple:Jf(),paint:Qf(),leather:jf(),gdoor:ed(),louver:td(),bead:nd()},n={siding:[ut({color:"#857a64",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.72}),1.2],sidingW:[ut({color:"#e8e6e0",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.7}),1.2],trim:[ut({color:"#f2f0e8",roughness:.45}),1],shutter:[ut({color:"#4b2520",map:t.louver,roughness:.55}),.5],roof:[ut({color:"#ffffff",map:t.shingles,bumpMap:t.shingles,bumpScale:2,roughness:.92}),1.6],roofW:[ut({color:"#8a8a8a",map:t.shingles,roughness:.9}),1.6],dry:[ut({color:"#efebe2",map:t.paint,roughness:.9}),2],found:[ut({color:"#a09c93",map:t.conc,roughness:.95}),2],conc:[ut({color:"#ffffff",map:t.conc,roughness:.9}),3],asph:[ut({color:"#ffffff",map:t.asph,roughness:.55}),4],street:[ut({color:"#ffffff",map:t.street,roughness:.85}),6],gravel:[ut({color:"#ffffff",map:t.gravel,roughness:.9}),1.4],mulch:[ut({color:"#ffffff",map:t.mulch,roughness:1}),1.5],stone:[ut({color:"#ffffff",map:t.stone,bumpMap:t.stone,bumpScale:3,roughness:.9}),1.3],carpet:[ut({color:"#ffffff",map:t.carpet,roughness:1}),1],carpetB:[ut({color:"#c7c0d6",map:t.carpet,roughness:1}),1],tile:[ut({color:"#ffffff",map:t.tile,roughness:.35}),.9],wood:[ut({color:"#ffffff",map:t.wood,roughness:.45}),1.6],maple:[ut({color:"#ffffff",map:t.maple,roughness:.5}),.7],tan:[ut({color:"#b99f7d",map:t.paint,roughness:.85}),2],burg:[ut({color:"#701c22",map:t.paint,roughness:.8}),2],beige:[ut({color:"#ddd0bb",map:t.paint,roughness:.85}),2],blue:[ut({color:"#a8b8c6",map:t.paint,roughness:.85}),2],sage:[ut({color:"#b2bb98",map:t.paint,roughness:.85}),2],gwall:[ut({color:"#d9d7d0",map:t.paint,roughness:.95}),2],gdoor:[ut({color:"#ffffff",map:t.gdoor,roughness:.6}),2.3],bead:[ut({color:"#ffffff",map:t.bead,roughness:.7}),.5],counter:[ut({color:"#1d1e21",roughness:.42,metalness:.05}),1],steel:[ut({color:"#cfd2d6",roughness:.28,metalness:1}),1],black:[ut({color:"#121214",roughness:.5}),1]},s=ut({vertexColors:!0,roughness:.62}),r=ut({vertexColors:!0,roughness:.42,map:t.leather}),a=ut({vertexColors:!0,roughness:.25,metalness:.85}),o=new _s({color:"#9db4c4",metalness:0,roughness:.04,transparent:!0,opacity:.26,depthWrite:!1,side:Un,envMapIntensity:1.6}),c=ut({color:"#1d2830",roughness:.08,metalness:.6,envMapIntensity:1.4}),l=new Map,h=[],p=[],u=[],d=(x,R)=>{R.index&&(R=R.toNonIndexed());let C=l.get(x);C||l.set(x,C=[]),C.push(R)};function f(x,R,C,U,Z,j,Y,ue){if(Z<R&&([R,Z]=[Z,R]),j<C&&([C,j]=[j,C]),Y<U&&([U,Y]=[Y,U]),x){let ce=new Jt(Z-R,j-C,Y-U);ce.translate((R+Z)/2,(C+j)/2,(U+Y)/2),ui(ce,n[x][1]),d(x,ce)}if(ue){let ce={x0:R,y0:C,z0:U,x1:Z,y1:j,z1:Y,P:ue.includes("P"),R:ue.includes("R"),on:!0};return h.push(ce),ce}}function y(x,R,C,U,Z=[]){let j=[],Y=x;for(let ue of[...Z].sort((ce,oe)=>ce.a0-oe.a0)){let ce=Math.max(ue.a0,x),oe=Math.min(ue.a1,R);if(oe<=ce)continue;ce>Y&&j.push([Y,ce,C,U]);let ge=Math.max(ue.y0,C),be=Math.min(ue.y1,U);ge>C&&j.push([ce,oe,C,Math.min(ge,U)]),be<U&&j.push([ce,oe,Math.max(be,C),U]),Y=oe}return Y<R&&j.push([Y,R,C,U]),j.filter(ue=>ue[1]-ue[0]>.002&&ue[3]-ue[2]>.002)}function m(x,R,C){return{box(U,Z,j,Y,ue,ce,oe,ge){let be=R+C*ce,Re=R+C*oe;return x==="z"?f(U,Z,Y,be,j,ue,Re,ge):f(U,be,Y,Z,Re,ue,j,ge)},pt(U,Z,j){return x==="z"?new G(U,Z,R+C*j):new G(R+C*j,Z,U)}}}function g(x,R,C,U,Z,j,Y,ue,ce="siding",oe=0){let ge=m(x,R,C);for(let be of y(U,Z,Math.max(se,oe),j,Y))ge.box(ce,be[0],be[1],be[2],be[3],-.045,0);for(let be of y(U-.03,Z+.03,oe,se,Y))ge.box("found",be[0],be[1],be[2],be[3],-.06,.025);for(let be of y(U,Z,oe,j,Y))ge.box(null,be[0],be[1],be[2],be[3],-.2,0,"PR");for(let be of ue)for(let Re of y(Math.max(U,be.a0),Math.min(Z,be.a1),be.y0,be.y1,Y))ge.box(be.k,Re[0],Re[1],Re[2],Re[3],-.2,-.165);ge.box("trim",U-.02,U+.11,se,j,-.03,.025),ge.box("trim",Z-.11,Z+.02,se,j,-.03,.025)}function M(x,R,C,U,Z,j,Y,ue,ce,oe=.12){let ge=m(x,R,-1),be=m(x,R,1);for(let Re of y(C,U,Z,j,Y))ge.box(ue,Re[0],Re[1],Re[2],Re[3],0,oe/2),be.box(ce,Re[0],Re[1],Re[2],Re[3],0,oe/2),be.box(null,Re[0],Re[1],Re[2],Re[3],-oe/2,oe/2,"PR");for(let Re of Y){for(let _t of[ge,be])_t.box("trim",Re.a0-.08,Re.a0,Z,Re.y1+.08,oe/2,oe/2+.02),_t.box("trim",Re.a1,Re.a1+.08,Z,Re.y1+.08,oe/2,oe/2+.02),_t.box("trim",Re.a0-.08,Re.a1+.08,Re.y1,Re.y1+.08,oe/2,oe/2+.02);be.box("trim",Re.a0,Re.a0+.02,Z,Re.y1,-oe/2,oe/2),be.box("trim",Re.a1-.02,Re.a1,Z,Re.y1,-oe/2,oe/2),be.box("trim",Re.a0,Re.a1,Re.y1-.02,Re.y1,-oe/2,oe/2)}for(let Re of y(C,U,Z,Z+.1,Y))ge.box("trim",Re[0],Re[1],Re[2],Re[3],oe/2,oe/2+.015),be.box("trim",Re[0],Re[1],Re[2],Re[3],oe/2,oe/2+.015)}function I(x,R,C,U,Z,j,Y,ue={}){let ce=m(x,R,C),oe=Z-U,ge=Y-j,be=.1;ce.box("trim",U-be,U,j-.02,Y+be,-.03,.03),ce.box("trim",Z,Z+be,j-.02,Y+be,-.03,.03),ce.box("trim",U-be-.03,Z+be+.03,Y+be-.02,Y+be+.05,-.03,.05),ce.box("trim",U-be-.02,Z+be+.02,j-.06,j,-.03,.07),ue.deco||(ce.box("trim",U,U+.04,j,Y,-.2,0),ce.box("trim",Z-.04,Z,j,Y,-.2,0),ce.box("trim",U,Z,Y-.04,Y,-.2,0),ce.box("trim",U,Z,j,j+.04,-.2,0),ce.box("trim",U-.08,Z+.08,j-.04,j+.02,-.26,-.15),ue.door||ce.box(null,U,Z,j,Y,-.2,0,"P"));let Re=ue.deco?.012:-.085;ce.box("trim",U,Z,j+ge*.5-.025,j+ge*.5+.025,Re-.03,Re+.015);let _t=ue.cols||(oe>1.4?4:2);if(ue.grid!==!1){for(let gt=1;gt<_t;gt++){let Zt=U+oe*gt/_t;ce.box("trim",Zt-.012,Zt+.012,j+ge*.5,Y,Re-.01,Re+.012),ue.grid==="full"&&ce.box("trim",Zt-.012,Zt+.012,j,j+ge*.5,Re-.01,Re+.012)}ce.box("trim",U,Z,j+ge*.75-.012,j+ge*.75+.012,Re-.01,Re+.012)}oe>1.6&&ce.box("trim",(U+Z)/2-.04,(U+Z)/2+.04,j,Y,Re-.03,Re+.015);let Mt=new ht(new tn(oe,ge),ue.deco?c:o),$t=ce.pt((U+Z)/2,(j+Y)/2,ue.deco?.008:-.1);if(Mt.position.copy($t),x==="x"&&(Mt.rotation.y=Math.PI/2),Mt.renderOrder=2,i.add(Mt),!ue.deco){let gt=x==="z"?{x0:U,x1:Z,z0:R+C*-.11,z1:R+C*-.09}:{z0:U,z1:Z,x0:R+C*-.11,x1:R+C*-.09};gt.x1<gt.x0&&([gt.x0,gt.x1]=[gt.x1,gt.x0]),gt.z1<gt.z0&&([gt.z0,gt.z1]=[gt.z1,gt.z0]),gt.y0=j,gt.y1=Y,p.push({mesh:Mt,b:gt,broken:!1,door:!!ue.door,center:$t})}if(ue.sh){let gt=Math.min(.55,oe*.46);ce.box("shutter",U-be-.05-gt,U-be-.05,j-.02,Y+.06,0,.04),ce.box("shutter",Z+be+.05,Z+be+.05+gt,j-.02,Y+.06,0,.04)}ue.blind&&ce.box("maple",U+.02,Z-.02,Y-ge*ue.blind,Y-.03,-.24,-.22)}function b(x,R,C,U,Z,j,Y,ue,ce,oe=.4,ge={}){let be=Math.atan2(U-j,Z),Re=Math.cos(be),_t=Math.sin(be),Mt=(Z+oe)/Re+.06,$t=ce-ue,gt=($n,Mn,pi)=>{let Bn=new Jt(Mt,Mn,$t),Nn=Bn.attributes.position,mi=new Float32Array(Nn.count*2),Ti=n[$n][1];for(let gi=0;gi<Nn.count;gi++)mi[gi*2]=(Nn.getZ(gi)+(ue+ce)/2)/Ti,mi[gi*2+1]=-(Nn.getX(gi)+Mt/2)*1/Ti;Bn.setAttribute("uv",new en(mi,2));let ei=Y*(Mt/2-.06)*Re,os=U-(Mt/2-.06)*_t;return Bn.translate(0,-Mn/2-pi,0),Bn.rotateZ(-Y*be),Bn.translate(ei,os,0),Bn},Zt=[["roof",gt(ge.key||"roof",.09,0)]];ge.under&&Zt.push([ge.under,gt(ge.under,.02,.2)]);let ln=Y*(Z+oe),rn=j-oe*(U-j)/Z,On=new Jt(.05,.22,$t);On.translate(ln,rn-.08,0),ui(On,1),Zt.push(["trim",On]);for(let[$n,Mn]of Zt)x==="x"&&Mn.rotateY(Math.PI/2),Mn.translate(R,0,C+(x==="z"?(ue+ce)/2:0)),x==="x"&&Mn.translate((ue+ce)/2,0,0),d($n,Mn)}function T(x,R,C,U,Z,j,Y,ue="siding"){let ce=new ai;ce.moveTo(U,j),ce.lineTo(Z,j),ce.lineTo((U+Z)/2,Y),ce.lineTo(U,j);let oe=new ji(ce,{depth:.045,bevelEnabled:!1});x==="z"?oe.translate(0,0,C>0?R-.045:R):(oe.rotateY(-Math.PI/2),oe.translate(C>0?R:R+.045,0,0)),ui(oe,n[ue][1]),d(ue,oe);let ge=Math.hypot((Z-U)/2,Y-j),be=Math.atan2(Y-j,(Z-U)/2);for(let Re of[-1,1]){let _t=new Jt(ge+.3,.2,.06);_t.rotateZ(Re<0?be:-be),_t.translate((U+Z)/2+Re*(Z-U)/4,(j+Y)/2-.05,0),x==="z"?_t.translate(0,0,R+C*.05):(_t.rotateY(-Math.PI/2),_t.translate(R+C*.05,0,0)),ui(_t,1),d("trim",_t)}}let N=new tn(400,400,100,100);N.rotateX(-Math.PI/2);{let x=N.attributes.position,R=new Float32Array(x.count*3),C=kt(5);for(let Z=0;Z<x.count;Z++){let j=x.getX(Z),Y=x.getZ(Z),ue=Math.sin(j*.13+1.3)*Math.cos(Y*.11)*.5+Math.sin(j*.041-Y*.057)*.5+(C()-.5)*.15,ce=Xn(.35+ue*.45+(j>0&&Y>4&&Y<34?.25:0),0,1);R[Z*3]=.8+ce*.55,R[Z*3+1]=.95+ce*.12,R[Z*3+2]=.75+ce*.05}N.setAttribute("color",new en(R,3));let U=N.attributes.uv;for(let Z=0;Z<U.count;Z++)U.setXY(Z,x.getX(Z)/3,x.getZ(Z)/3)}let v=new ht(N,ut({map:t.grass,vertexColors:!0,roughness:.95,color:"#a9b98f"}));v.receiveShadow=!0,i.add(v);function P(x,R,C){let U=new ai(R.map(([j,Y])=>new ye(j,-Y))),Z=new ia(U,12);Z.rotateX(-Math.PI/2),Z.translate(0,C,0),ui(Z,n[x][1]),d(x,Z)}f("street",-200,-.05,34.8,200,.012,46),f("conc",-200,0,34.5,200,.08,34.8),f("conc",-200,0,46,200,.08,46.3),P("asph",[[-5.7,34.6],[-1.1,34.6],[-.9,13],[-.35,6],[-.35,2.8],[-10.7,2.8],[-10.9,5.2],[-6.8,9.5],[-6,14]],.016),P("asph",[[15.1,34.6],[19.6,34.6],[19.6,-9.9],[13.05,-9.9],[13.05,-3],[15.1,.2]],.016);let _=[];for(let x=0;x<=24;x++){let R=x/24,C=-.2+R*13.4;_.push([C,C<5?3+(C+.2)/5.2*1.6+Math.sin(R*7)*.15:Yt+1.7+Math.sin(R*9)*.2])}P("gravel",[[-.2,.1],..._,[13.2,Yt],[5,Yt],[5,.1]],.03);for(let x=0;x<_.length-1;x++){let[R,C]=_[x],[U,Z]=_[x+1],j=new Jt(Math.hypot(U-R,Z-C)+.02,.07,.04);j.rotateY(-Math.atan2(Z-C,U-R)),j.translate((R+U)/2,.035,(C+Z)/2),ui(j,1),d("black",j)}{let x=[];for(let R=0;R<24;R++){let C=R/24*Math.PI*2;x.push([-14+Math.cos(C)*1.6,6+Math.sin(C)*1.6])}P("mulch",x,.025)}f("conc",-2.2,0,-13.6,5.2,se-.05,-10,"PR");let A=5.8,B=4.3,E=3.6,q=8.95,k=8.55,z=7.2,H=[{a0:-10,a1:-3,y0:se,y1:xn,k:"tan"}],X=[{a0:-7.5,a1:-5,y0:.95,y1:2.45},{a0:-8.35,a1:-7.35,y0:3.75,y1:5.2},{a0:-5.75,a1:-4.75,y0:3.75,y1:5.2},{a0:-1.9,a1:-1,y0:se,y1:2.45},{a0:2.1,a1:3.5,y0:.95,y1:2.45}];g("z",0,1,-10,-3,A,X,[...H,{a0:-10,a1:-3,y0:we,y1:5.75,k:"blue"}]),g("z",0,1,-3,5,B,X,[{a0:-3,a1:5,y0:se,y1:xn,k:"beige"}]),I("z",0,1,-7.5,-5,.95,2.45,{blind:.3,cols:4}),I("z",0,1,-8.35,-7.35,3.75,5.2,{sh:1}),I("z",0,1,-5.75,-4.75,3.75,5.2,{sh:1}),I("z",0,1,2.1,3.5,.95,2.45,{sh:1,cols:3}),g("z",Yt,1,5,13,E,[{a0:6.2,a1:7.3,y0:.95,y1:2.45},{a0:10.7,a1:11.8,y0:.95,y1:2.45}],[{a0:5,a1:13,y0:.1,y1:xn,k:"gwall"}],"siding",0),I("z",Yt,1,6.2,7.3,.95,2.45,{sh:1}),I("z",Yt,1,10.7,11.8,.95,2.45,{sh:1}),g("x",5,-1,0,Yt,E,[{a0:2,a1:3.1,y0:.95,y1:2.45}],[{a0:0,a1:Yt,y0:.1,y1:xn,k:"gwall"}],"siding",0),I("x",5,-1,2,3.1,.95,2.45,{sh:1});let W=[{a0:-8,a1:-6.8,y0:1.3,y1:2.35},{a0:-7.2,a1:-6.2,y0:3.75,y1:5.2},{a0:-2.4,a1:-1.4,y0:1.1,y1:2.35},{a0:.8,a1:2.8,y0:se,y1:2.45},{a0:8.4,a1:9.4,y0:1.2,y1:2.2}];g("z",-10,-1,-10,-3,A,W,[{a0:-10,a1:-3,y0:se,y1:xn,k:"burg"},{a0:-10,a1:-3,y0:we,y1:5.75,k:"sage"}]),g("z",-10,-1,-3,5,B,W,[{a0:-3,a1:5,y0:se,y1:xn,k:"burg"}]),g("z",-10,-1,5,13,E,W,[{a0:5,a1:13,y0:.1,y1:xn,k:"gwall"}],"siding",0),I("z",-10,-1,-8,-6.8,1.3,2.35,{blind:.35}),I("z",-10,-1,-7.2,-6.2,3.75,5.2,{sh:1}),I("z",-10,-1,-2.4,-1.4,1.1,2.35,{}),I("z",-10,-1,8.4,9.4,1.2,2.2,{grid:!1}),I("z",-10,-1,.8,2.8,se,2.45,{door:!0,grid:!1});let Q=[{a0:-1.3,a1:-.5,y0:1,y1:2.45},{a0:-8.6,a1:-7.6,y0:1.3,y1:2.35},{a0:-2.9,a1:-2,y0:3.75,y1:5.2},{a0:-8,a1:-7.1,y0:3.75,y1:5.2}];g("x",-10,-1,-10,0,A,Q,[{a0:-5,a1:0,y0:se,y1:xn,k:"tan"},{a0:-10,a1:-5,y0:se,y1:xn,k:"burg"},{a0:-5,a1:0,y0:we,y1:5.75,k:"blue"},{a0:-10,a1:-5,y0:we,y1:5.75,k:"sage"}]);for(let x of Q)I("x",-10,-1,x.a0,x.a1,x.y0,x.y1,{blind:x.y0<2?.3:0});g("x",13,1,-10,Yt,E,[{a0:-9.2,a1:-3.6,y0:.1,y1:2.4}],[{a0:-10,a1:Yt,y0:.1,y1:xn,k:"gwall"}],"siding",0);{let x=m("x",13,1);x.box("trim",-9.35,-9.2,.1,2.5,-.2,.03),x.box("trim",-3.6,-3.45,.1,2.5,-.2,.03),x.box("trim",-9.35,-3.45,2.4,2.55,-.2,.03)}f("gdoor",10.4,2.42,-9.15,12.95,2.47,-3.65),f("black",10.4,2.47,-6.5,12.9,2.52,-6.3),T("z",0,1,-10,-3,A,q),T("z",-10,-1,-10,-3,A,q),T("z",Yt,1,5,13,E,z),T("z",-10,-1,5,13,E,z),T("x",5,1,-10,0,B,k),T("x",-3,-1,-10,0,B,k),I("z",0,1,-6.9,-6.1,7,7.8,{deco:1,grid:!1}),f("shutter",-6.85,7.05,.02,-6.15,7.75,.06),I("z",Yt,1,8.5,9.5,4.3,5.5,{deco:1}),b("z",-6.5,0,q,3.5,A,-1,-10.4,.4,.4),b("z",-6.5,0,q,3.5,A,1,-10.4,.4,0),b("x",0,-5,k,5,B,-1,-3,5.35,.4,{under:"dry"}),b("x",0,-5,k,5,B,1,-3,5.35,.4,{under:"dry"}),b("z",9,0,z,4,E,-1,-10.35,Yt+.35,0),b("z",9,0,z,4,E,1,-10.35,Yt+.35,.35);for(let x of[-.6,2.2]){let C=B+.3825,U=6.15,Z=-(U-B)/.85,j=.62;f("siding",x-j,C-.05,-.45-.04,x+j,U,-.45);for(let Y of[-1,1]){let ue=new ai;ue.moveTo(-.45,C-.05),ue.lineTo(-.45,U),ue.lineTo(Z,U),ue.lineTo(-.45,C-.05);let ce=new ji(ue,{depth:.04,bevelEnabled:!1});ce.rotateY(-Math.PI/2),ce.translate(x+Y*j+(Y>0?0:.04),0,0),ui(ce,1.2),d("siding",ce)}T("z",-.45,1,x-j-.02,x+j+.02,U,U+.55),b("z",x,0,U+.55,j,U,-1,Z-.1,-.45+.18,.12),b("z",x,0,U+.55,j,U,1,Z-.1,-.45+.18,.12),I("z",-.45,1,x-.38,x+.38,C+.25,U-.18,{deco:1,cols:2})}f("conc",-10.15,0,0,-.45,se,2.75,"PR");for(let x of[-9.85,-7,-4.1,-.75])f("trim",x-.11,se,2.34,x+.11,2.9,2.56,"PR"),f("trim",x-.15,se,2.3,x+.15,se+.18,2.6),f("trim",x-.15,2.75,2.3,x+.15,2.9,2.6);f("trim",-10.15,2.9,2.3,-.45,3.12,2.62),f("bead",-10.15,3.08,0,-.45,3.12,2.6),b("x",0,0,3.62,2.6,3.15,-1,-10.25,-.35,.3);let ae=new Ht;ae.position.set(-1.9,se,-.1),i.add(ae);{let x=new Ct;x.box(.9,2.1,.05,"#ece9e1",.45,1.05,0);for(let[C,U]of[[.55,.7],[1.55,.8]])for(let Z of[.25,.65])x.box(.3,U,.02,"#ddd9ce",Z,C,.03),x.box(.3,U,.02,"#ddd9ce",Z,C,-.03);x.sph(.035,"#c9a45a",.8,1,.06),x.sph(.035,"#c9a45a",.8,1,-.06),x.box(.05,.08,.03,"#c9a45a",.8,1.12,.06);let R=x.mesh(a);R.castShadow=!0,ae.add(R)}let Se=f(null,-1.9,se,-.18,-1,2.45,-.02,"PR");f("trim",-2,se,-.2,-1.9,2.55,.03),f("trim",-1,se,-.2,-.9,2.55,.03),f("trim",-2,2.45,-.2,-.9,2.55,.03);{let x=new Ct;x.box(.16,.26,.14,"#18181a",0,0,0),x.box(.11,.18,.1,"#ffe2a0",0,0,.03),x.cone(.13,.08,"#18181a",0,.17,0,4);let R=x.mesh(ut({vertexColors:!0,roughness:.5,emissive:"#3a2a10"}));R.position.set(-2.25,1.85,.1),i.add(R)}{let x=new Ct;x.box(.02,.12,.09,"#111",0,0,0),x.box(.02,.12,.09,"#111",0,0,.12);let R=x.mesh(s);R.position.set(-.63,2.4,2.42),i.add(R)}for(let[x,R]of[[-8.7,.25],[-7.65,-.15]]){let C=new Ct,U="#1c2420";for(let j=0;j<6;j++)C.box(.09,.03,.55,U,-.25+j*.1,.38,.02,-.12);for(let j=0;j<6;j++)C.box(.08,.75,.025,U,-.25+j*.1,.78,-.33-(j%2?.01:0),-.35);for(let j of[-1,1])C.box(.12,.025,.62,U,j*.38,.6,.02),C.box(.04,.6,.04,U,j*.38,.3,.27),C.box(.04,.4,.04,U,j*.3,.2,-.22);let Z=C.mesh(s);Z.position.set(x,se,1.3),Z.rotation.y=R,Z.castShadow=!0,i.add(Z),f(null,x-.45,se,.95,x+.45,se+.7,1.65,"P")}{let x=new Ct;x.cyl(.3,.3,.03,"#2a2a2a",0,.72,0,20),x.cyl(.02,.02,.7,"#2a2a2a",0,.36,0),x.cyl(.2,.22,.02,"#2a2a2a",0,.01,0);for(let C of[-1,1]){x.cyl(.2,.2,.03,"#c9c9c4",C*.6,.45,0,14);for(let U of[0,1.6,3.2,4.8])x.cyl(.012,.012,.45,"#c9c9c4",C*.6+Math.cos(U)*.15,.22,Math.sin(U)*.15);x.box(.36,.4,.03,"#c9c9c4",C*.6+C*.17,.66,0,0,Math.PI/2)}let R=x.mesh(a);R.position.set(-5.2,se,1.5),R.castShadow=!0,i.add(R),f(null,-6,se,1.2,-4.4,se+.75,1.8,"P")}for(let x of[-7,-4.1]){let R=new Ct;R.cyl(.004,.004,.4,"#222",0,-.2,0),R.cyl(.2,.13,.18,"#3a2a1e",0,-.48,0);let C=kt(x*9|0);for(let Z=0;Z<26;Z++){let j=C()*6.3,Y=C()*.2;R.sph(.06+C()*.04,Z%3?"#3f7a2a":C()<.5?"#e05a9a":"#f2f2f2",Math.cos(j)*Y,-.38+C()*.12-(Y>.15?C()*.2:0),Math.sin(j)*Y,1,1,1,6)}let U=R.mesh(s);U.position.set(x,2.9,2.2),i.add(U)}f("found",-10,0,-10,5,se-.05,0,"PR"),f("carpet",-10,se-.05,-5,-3,se,0),f("wood",-3,se-.05,-5,5,se,0),f("tile",-10,se-.05,-10,5,se,-5),f("conc",5,0,-10,13,.1,Yt,"PR");let Pe=(x,R,C,U,Z)=>{f("dry",x,xn,R,C,we-.05,U,"PR"),f(Z,x,we-.05,R,C,we,U)};Pe(-10,-10,-3,0,"carpet"),Pe(-3,-10,.4,0,"carpetB"),Pe(.4,-10,4,-4.9,"carpetB"),Pe(.4,-3.8,4,0,"carpetB"),Pe(4,-10,5,0,"carpetB"),f("dry",5,xn,-10,13,3.08,Yt,"R"),f("dry",-10,5.75,-10,-3,5.83,0,"R"),f("dry",-3,5.75,-8.15,5,5.82,-1.85,"R"),f(null,-3,4.62,-1.85,5,5.8,-.6,"R"),f(null,-3,4.62,-9.4,5,5.8,-8.15,"R"),M("x",-3,-5,0,se,xn,[{a0:-3.8,a1:-1.4,y0:se,y1:2.45}],"tan","beige"),M("z",-5,-10,-3,se,xn,[{a0:-7,a1:-4,y0:se,y1:2.45}],"burg","tan"),M("z",-5,-3,5,se,xn,[{a0:-2.5,a1:-.5,y0:se,y1:2.45}],"burg","beige"),M("x",5,-10,-5,.1,xn,[{a0:-8.8,a1:-7.9,y0:.1,y1:2.15}],"burg","gwall"),M("x",5,-5,0,.1,xn,[],"beige","gwall"),M("x",-3,-10,0,we,5.75,[{a0:-3.4,a1:-2.5,y0:we,y1:we+2.1}],"blue","beige"),M("z",-5,-10,-3,we,5.75,[{a0:-5,a1:-4.1,y0:we,y1:we+2.1}],"sage","blue"),M("z",-.6,-3,5,we,4.62,[],"beige","beige"),M("z",-9.4,-3,5,we,4.62,[],"beige","beige"),M("x",4.94,-10,0,we,5.75,[],"beige","beige");let re=15,Me=.4,De=4,$e=(De-Me)/re,Le=(we-se)/re;for(let x=0;x<re;x++){let R=Me+x*$e,C=se+Le*(x+1);f(null,R,se,-4.9,De,C,-3.8,"PR"),f("wood",R,C-.04,-4.9,R+$e+.02,C,-3.8),f("trim",R,C-Le,-3.82,R+$e,C-.04,-3.8),f("trim",R-.005,C-Le,-4.9,R+.015,C-.04,-3.82)}{let x=new ai;x.moveTo(Me,se),x.lineTo(De,se),x.lineTo(De,we-.1),x.lineTo(Me,se);let R=new ji(x,{depth:.02,bevelEnabled:!1});R.translate(0,0,-3.8),ui(R,2),d("beige",R)}let Xe=(x,R,C,U,Z,j)=>{f("trim",x,j-.06,R,C,j,U,"P");let Y=Math.max(2,Math.round(Math.hypot(C-x,U-R)/.14));for(let ue=0;ue<=Y;ue++){let ce=x+(C-x)*ue/Y,oe=R+(U-R)*ue/Y;f("trim",ce-.017,Z,oe-.017,ce+.017,j-.05,oe+.017)}};Xe(Me,-3.8,De,-3.7,we,we+.95),Xe(Me-.1,-4.9,Me,-3.7,we,we+.95),Xe(Me,-5,De,-4.9,we,we+.95);for(let x=0;x<re;x+=1){let R=Me+x*$e+$e/2,C=se+Le*(x+1);f("trim",R-.017,C,-3.86,R+.017,C+.9,-3.83)}{let x=Math.hypot(De-Me,we-se),R=new Jt(x,.06,.07);R.rotateZ(Math.atan2(we-se,De-Me)),R.translate((Me+De)/2,(se+we)/2+.95,-3.845),ui(R,1),d("trim",R)}f("trim",De-.06,se,-3.9,De+.04,we+1,-3.8);let Be=new Ct,He=new Ct,rt=new Ct,nt=(x,R,C,U,Z,j,Y,ue,ce="PR")=>{x.box(Z-R,j-C,Y-U,ue,(R+Z)/2,(C+j)/2,(U+Y)/2),ce&&f(null,R,C,U,Z,j,Y,ce)};f("stone",-10,se,-3.6,-9.4,xn,-1.4,"PR"),f("black",-9.42,se+.25,-3,-9.38,se+.95,-2),f("maple",-9.45,1.72,-3.75,-9.15,1.8,-1.25),f("conc",-10,se,-3.9,-9,se+.06,-1.1);{let x=od(),R=new ht(new tn(.85,.5),ut({color:"#000",emissive:"#ffffff",emissiveMap:x,emissiveIntensity:2.4,transparent:!0,alphaMap:x}));R.userData.fire=1,u.fire=R,R.rotation.y=Math.PI/2,R.position.set(-9.37,se+.52,-2.5),i.add(R);let C=new ht(new tn(1.1,.6),ut({map:Wl(3),roughness:.6}));C.rotation.y=Math.PI/2,C.position.set(-9.39,2.2,-2.5),i.add(C)}let me=(x,R,C)=>{Be.cyl(.08,.06,.25,"#7a3a2a",x,R+.12,C,10);for(let U=0;U<9;U++)Be.sph(.05,U%2?"#c03a2a":"#3a6a2a",x+Math.sin(U*2.1)*.12,R+.32+U%3*.06,C+Math.cos(U*2.1)*.12,1,1,1,6)};me(-9.3,1.8,-1.9),nt(Be,-9.95,se,-4.75,-9.45,se+.55,-3.75,"#2a1c14");{let x=new ht(new tn(1,.58),ut({map:Ia(),emissive:"#ffffff",emissiveMap:Ia(),emissiveIntensity:.35,roughness:.2}));x.rotation.y=Math.PI/2,x.position.set(-9.6,se+.95,-4.25),i.add(x),Be.box(.06,.62,1.06,"#101010",-9.64,se+.95,-4.25)}let Ie=(x,R,C,U,Z)=>{He.box(C-x,.42,U-R,"#5a2a1a",(x+C)/2,se+.21,(R+U)/2);let j=Z[1]==="z"?"x":"z",Y=Z[0]==="+"?-1:1;if(j==="x"){let ue=Y<0?R+.12:U-.12;He.box(C-x,.5,.24,"#4e2416",(x+C)/2,se+.62,ue);for(let ce of[x+.1,C-.1])He.box(.2,.25,U-R,"#4e2416",ce,se+.55,(R+U)/2);for(let ce=0;ce<3;ce++)He.box((C-x-.4)/3-.02,.12,U-R-.3,"#61301e",x+.2+(ce+.5)*(C-x-.4)/3,se+.47,(R+U)/2-Y*.1)}else{let ue=Y<0?x+.12:C-.12;He.box(.24,.5,U-R,"#4e2416",ue,se+.62,(R+U)/2);for(let ce of[R+.1,U-.1])He.box(C-x,.25,.2,"#4e2416",(x+C)/2,se+.55,ce);for(let ce=0;ce<3;ce++)He.box(C-x-.3,.12,(U-R-.4)/3-.02,"#61301e",(x+C)/2-Y*.1,se+.47,R+.2+(ce+.5)*(U-R-.4)/3)}f(null,x,se,R,C,se+.85,U,"PR")};Ie(-8.6,-.95,-5.7,-.12,"-z"),Ie(-9.2,-4.85,-7.3,-4,"+z"),He.box(.8,.4,.8,"#3e1c10",-7.25,se+.2,-2.55),f(null,-7.65,se,-2.95,-6.85,se+.4,-2.15,"P"),He.box(.15,.06,.6,"#7a2a1a",-5.95,se+.53,-.6);for(let[x,R]of[[-9.3,-.5],[-5.3,-.4]])Be.cyl(.02,.02,1.45,"#222",x,se+.73,R),Be.cyl(.15,.15,.02,"#222",x,se+.01,R),Be.cyl(.13,.2,.3,"#efe4c8",x,se+1.5,R,14);Be.box(2.6,.01,1.9,"#7a5a3c",-7,se+.005,-2.6);{let x=new Ct;x.cyl(.02,.02,.3,"#555",0,-.15,0),x.cyl(.12,.1,.12,"#555",0,-.32,0),x.sph(.12,"#f4e8c8",0,-.42,0,1,.6,1);for(let C=0;C<5;C++){let U=C/5*Math.PI*2;x.box(.6,.015,.14,"#6b4a2a",Math.cos(U)*.4,-.3,Math.sin(U)*.4,0,-U,.08)}let R=x.mesh(s);R.position.set(-6.5,xn,-2.5),i.add(R),u.fan=R}nt(Be,4.5,se,-2.6,4.9,se+.8,-1.2,"#3a2a1e"),Be.box(.02,.9,.7,"#c8d6e0",4.93,1.7,-1.9),me(4.7,se+.8,-1.9);let Te=(x,R,C,U)=>{f("maple",x,se,R,C,se+.88,U,"PR"),f("counter",x-(U-R>.7?0:.02),se+.88,R-.02,C+.02,se+.92,U+.02)};Te(-9.95,-9.95,-6.1,-9.35),Te(-5.1,-9.95,-4.35,-9.35),Te(-9.95,-9.35,-9.35,-6.8),f("steel",-6.1,se,-9.95,-5.12,se+.9,-9.3,"PR"),f("black",-6.1,se+.9,-9.95,-5.12,se+.94,-9.35),f("steel",-6.1,se+1.45,-9.95,-5.12,se+1.85,-9.55,"R"),f("black",-5.9,se+1.52,-9.555,-5.45,se+1.78,-9.54),f("steel",-4.3,se,-9.95,-3.35,se+1.82,-9.2,"PR"),f("black",-3.83,se+.1,-9.205,-3.82,se+1.75,-9.19);for(let x of[-3.88,-3.77])f("steel",x-.015,se+.7,-9.18,x+.015,se+1.3,-9.15);f("black",-4.15,se+1.15,-9.2,-3.98,se+1.45,-9.18);let Ae=(x,R)=>{f("maple",x,se+1.45,-9.95,R,se+2.3,-9.62);let C=Math.max(1,Math.round((R-x)/.45));for(let U=0;U<C;U++){let Z=x+(R-x)*U/C;f("maple",Z+.03,se+1.49,-9.62,Z+(R-x)/C-.03,se+2.26,-9.6)}};Ae(-9.95,-8.15),Ae(-6.65,-6.1),Ae(-5.1,-4.35),Ae(-4.3,-3.35),f("maple",-9.95,se+1.45,-9.35,-9.62,se+2.3,-8.65);for(let x=0;x<9;x++){let R=-9.95+x*.43;if(R>-6.2)break;f("maple",R+.03,se+.08,-9.35,R+.4,se+.84,-9.33)}f("steel",-7.75,se+.86,-9.85,-7.05,se+.93,-9.45),rt.cyl(.015,.015,.3,"#ccc",-7.4,se+1.08,-9.85),rt.cyl(.012,.012,.18,"#ccc",-7.4,se+1.22,-9.76,8,Math.PI/2),f("maple",-7.7,se,-7.7,-5.55,se+.9,-6.6,"PR"),f("counter",-7.85,se+.9,-7.8,-5.4,se+.95,-6.3);for(let x of[-7.25,-6.6,-5.95]){Be.cyl(.19,.19,.06,"#9a6a3a",x,se+.68,-6.05,14);for(let[R,C]of[[-1,-1],[1,-1],[-1,1],[1,1]])Be.cyl(.018,.018,.68,"#7a4a2a",x+R*.12,se+.34,-6.05+C*.12,6);f(null,x-.2,se,-6.25,x+.2,se+.7,-5.85,"P")}Be.cyl(.14,.12,.1,"#e8d8a8",-6.8,se+1,-7.1,14);for(let x=0;x<4;x++)Be.sph(.045,"#ffd23f",-6.8+Math.sin(x)*.06,se+1.07,-7.1+Math.cos(x)*.06,1.6,.8,1,6);nt(Be,1.2,se+.72,-7.6,3,se+.76,-6.4,"#5a3a22","P");for(let[x,R]of[[1.25,-7.55],[2.95,-7.55],[1.25,-6.45],[2.95,-6.45]])Be.box(.06,.72,.06,"#4a2e1a",x,se+.36,R);f(null,1.2,se,-7.6,3,se+.76,-6.4,"P");for(let[x,R,C]of[[1.6,-8,0],[2.6,-8,0],[1.6,-6,Math.PI],[2.6,-6,Math.PI]]){let U=new Ct;U.box(.42,.05,.42,"#5a3a22",0,.46,0);for(let[j,Y]of[[-1,-1],[1,-1],[-1,1],[1,1]])U.box(.04,.46,.04,"#4a2e1a",j*.18,.23,Y*.18);U.box(.42,.5,.04,"#4a2e1a",0,.74,-.19);let Z=U.mesh(s);Z.position.set(x,se,R),Z.rotation.y=C,Z.castShadow=!0,i.add(Z),f(null,x-.22,se,R-.22,x+.22,se+.5,R+.22,"P")}{let x=new Ct,R="#9aa1a8";x.box(4.5,.62,1.8,R,0,.6,0),x.box(2.4,.55,1.62,R,-.15,1.18,0),x.box(2.3,.48,1.64,"#1a2026",-.15,1.2,0),x.box(.05,.2,1.5,"#d8d8d8",2.26,.65,0),x.box(.05,.2,1.5,"#7a1010",-2.26,.7,0);for(let[U,Z]of[[1.45,.86],[-1.45,.86],[1.45,-.86],[-1.45,-.86]])x.cyl(.34,.34,.24,"#141414",U,.34,Z,16,Math.PI/2),x.cyl(.2,.2,.25,"#bfc3c8",U,.34,Z,12,Math.PI/2);let C=x.mesh(ut({vertexColors:!0,roughness:.25,metalness:.6}));C.position.set(9.3,.1,-7.7),C.castShadow=!0,i.add(C),f(null,7.05,.1,-8.6,11.55,1.35,-6.8,"PR")}for(let x=0;x<4;x++)f("maple",5.3,.1+.15+x*.5,-9.95,8.6,.1+.18+x*.5,-9.45);for(let x of[5.35,6.95,8.55])f("black",x-.03,.1,-9.95,x+.03,2,-9.45);f(null,5.3,.1,-9.95,8.6,2,-9.45,"PR");{let x=kt(77);for(let R=0;R<12;R++){let C=5.5+x()*2.9,U=.28+Math.floor(x()*4)*.5,Z=["#c84a2a","#2a5ac8","#e8c84a","#3a8a3a","#6a6a6a"][R%5];Be.box(.25+x()*.3,.2+x()*.2,.35,Z,C,U+.12,-9.7)}}nt(Be,5.15,.1,-5.2,5.75,.95,-3.2,"#6a4a2a");for(let x=0;x<6;x++)Be.box(.04,.2,.02,"#888",5.1,1.5+x%2*.25,-5+x*.3);rt.cyl(.3,.3,1.5,"#d8d8d0",12.4,.85,.3),f(null,12.1,.1,0,12.7,1.6,.6,"PR");{let x=new Ct;x.box(1.8,.12,.9,"#1a1a1a",0,.75,0),x.box(1.72,.01,.82,"#f4f4f4",0,.815,0),x.box(.01,.012,.82,"#c02020",0,.82,0),x.cyl(.04,.04,.02,"#c02020",-.6,.83,.1),x.cyl(.04,.04,.02,"#2040c0",.55,.83,-.1);for(let[C,U]of[[-1,-1],[1,-1],[-1,1],[1,1]])x.box(.08,.7,.08,"#1a1a1a",C*.8,.35,U*.38);x.box(1.8,.08,.06,"#c02020",0,.62,.45),x.box(1.8,.08,.06,"#c02020",0,.62,-.45);let R=x.mesh(s);R.position.set(2.5,we,-2.5),R.castShadow=!0,i.add(R),f(null,1.6,we,-2.95,3.4,we+.82,-2.05,"PR")}Fe(-.6,-7.4,.3,-5.4);function Fe(x,R,C,U){He.box(C-x,.42,U-R,"#2e2e34",(x+C)/2,we+.21,(R+U)/2),He.box(.24,.5,U-R,"#26262c",C-.12,we+.62,(R+U)/2);for(let Z of[R+.1,U-.1])He.box(C-x,.25,.2,"#26262c",(x+C)/2,we+.55,Z);f(null,x,we,R,C,we+.85,U,"PR")}nt(Be,-2.95,we,-7,-2.55,we+.5,-5.8,"#4a3020");{let x=new ht(new tn(1,.58),ut({map:Ia(),emissive:"#fff",emissiveMap:Ia(),emissiveIntensity:.4}));x.rotation.y=Math.PI/2,x.position.set(-2.72,we+.88,-6.4),i.add(x),Be.box(.05,.62,1.06,"#101010",-2.76,we+.88,-6.4)}nt(Be,-1.7,we,-6.8,-1.1,we+.42,-6,"#5a3a22");for(let x of[-8.9,-8.3]){nt(Be,4.5,we,x-.28,4.88,we+1.3,x+.28,"#6a4a2a","PR");let R=kt(x*100|0);for(let C=0;C<4;C++)for(let U=0;U<6;U++)Be.box(.2,.18+R()*.08,.05+R()*.03,["#8a2a2a","#2a4a8a","#e8d8b0","#3a6a3a","#222"][Math.floor(R()*5)],4.62,we+.15+C*.31,x-.2+U*.08)}Be.cyl(.32,.32,.04,"#222",-2,we+1,-1.6,16),Be.cyl(.04,.04,1,"#222",-2,we+.5,-1.6),Be.cyl(.22,.25,.03,"#222",-2,we+.015,-1.6);for(let[x,R]of[[-2.45,-1.6],[-1.55,-1.6]])Be.cyl(.16,.16,.05,"#2a2a2a",x,we+.75,R,12),Be.cyl(.025,.025,.75,"#888",x,we+.37,R);f(null,-2.5,we,-2,-1.5,we+1,-1.2,"P"),Be.box(3.2,.01,2.2,"#6a2a2a",.5,we+.005,-6.4);let ct=(x,R,C,U,Z)=>{nt(Be,x,we,R,C,we+.55,U,"#f4f2ea"),Be.box(C-x-.3,.06,U-R+.02,Z,(x+C)/2+.15,we+.56,(R+U)/2),Be.box(.1,1.1,U-R+.1,"#4a2e1a",x+.05,we+.55,(R+U)/2),Be.box(.4,.14,.6,"#fff",x+.35,we+.63,R+.4),Be.box(.4,.14,.6,"#fff",x+.35,we+.63,U-.4)};ct(-9.95,-3.5,-7.8,-1.5,"#3a5a8a"),nt(Be,-9.95,we,-4.2,-9.45,we+.55,-3.7,"#4a2e1a"),nt(Be,-9.95,we,-1.3,-9.45,we+.55,-.8,"#4a2e1a"),nt(Be,-6.4,we,-4.9,-4.9,we+.95,-4.4,"#4a2e1a"),ct(-9.95,-8.8,-8.4,-7,"#8a3a5a"),nt(Be,-4,we,-9.9,-3.2,we+.75,-9.3,"#6a4a2a");{let x=new ht(new tn(.9,.6),ut({map:Wl(9)}));x.position.set(-6.5,we+1.5,-4.93),i.add(x);let R=new ht(new tn(.7,.5),ut({map:Wl(17)}));R.rotation.y=-Math.PI/2,R.position.set(-3.08,1.6,-.9),i.add(R)}{let x=new Ct;x.cyl(.55,.55,.04,"#2a2a2a",0,.72,0,20),x.cyl(.03,.03,.72,"#2a2a2a",0,.36,0),x.cyl(.02,.02,2.2,"#ddd",0,1.1,0),x.cone(1.3,.5,"#1f5a3a",0,2,0,8);let R=x.mesh(s);R.position.set(-.4,se-.05,-12),R.castShadow=!0,i.add(R),f(null,-.95,se,-12.55,.15,se+.75,-11.45,"PR")}{let x=new Ct;x.box(1.2,.5,.6,"#151515",0,.95,0),x.cyl(.3,.3,1.2,"#151515",0,1.2,0,14,0,0,Math.PI/2);for(let C of[-.5,.5])x.box(.05,.7,.5,"#333",C,.35,0);let R=x.mesh(a);R.position.set(4.2,se-.05,-12.4),R.castShadow=!0,i.add(R),f(null,3.5,se,-12.75,4.9,se+1.4,-12.05,"PR")}for(let[x,R]of[[Be,s],[He,r],[rt,a]]){let C=x.mesh(R);C.castShadow=!0,C.receiveShadow=!0,i.add(C)}let Ge=new G(2.6,we,-7.9),st=new _s({color:"#e89a10",metalness:1,roughness:.28,emissive:"#7a4a00",emissiveIntensity:.35,envMapIntensity:1.3}),ft=new Ht;{let x=new ht(new An(.2,32,24),st);x.scale.set(1.25,.85,1),x.position.set(0,.16,0);let R=new ht(new An(.12,28,20),st);R.position.set(.17,.38,0);let C=new ht(new An(.07,20,12),st);C.scale.set(1.3,.45,.9),C.position.set(.3,.36,0);let U=new ht(new gs(.08,.16,16),st);U.rotation.z=1.1,U.position.set(-.25,.26,0);let Z=ut({color:"#111",roughness:.2});for(let j of[-1,1]){let Y=new ht(new An(.022,10,8),Z);Y.position.set(.24,.43,j*.075),ft.add(Y)}for(let j of[x,R,C,U])j.castShadow=!0,ft.add(j)}let mt=new Ht;mt.position.set(Ge.x,Ge.y+1.12,Ge.z),mt.add(ft),i.add(mt);{let x=new Ct;x.box(.62,.1,.62,"#2a2a2e",0,.05,0),x.box(.46,.9,.46,"#efeee8",0,.55,0),x.box(.6,.08,.6,"#2a2a2e",0,1.04,0),x.box(.3,.06,.012,"#c9a45a",0,.75,.236);let R=x.mesh(ut({vertexColors:!0,roughness:.35,metalness:.2}));R.position.copy(Ge),R.castShadow=!0,R.receiveShadow=!0,i.add(R),f(null,Ge.x-.31,we,Ge.z-.31,Ge.x+.31,we+1.08,Ge.z+.31,"PR");let C=new ht(new Jt(.56,.62,.56),new _s({color:"#d8e6ee",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:.5}));C.position.set(Ge.x,we+1.39,Ge.z),i.add(C),mt.userData.case=C}let $=Pa(3,96,34),zt=Pa(8,88,30),xt=Pa(13,350,28),Dt=id(),Ne=Pa(21,80,40),Lt=(x,R)=>{let C=bh(ut({map:x,alphaTest:.45,side:Un,roughness:.8}),R);return C.defines={WINDK:"1.0"},C},Qe=x=>new ir({depthPacking:Yc,map:x,alphaTest:.45}),et=new Ct;function O(x,R,C,U=.05){let Z=new tn(C,C),j=new Ui(Z,Lt(x,U),R.length),Y=new At,ue=new fn,ce=new yn,oe=new tt;return R.forEach((ge,be)=>{ce.set(ge.rx,ge.ry,ge.rz),ue.setFromEuler(ce),Y.compose(new G(ge.x,ge.y,ge.z),ue,new G(ge.s,ge.s,ge.s)),j.setMatrixAt(be,Y),oe.setHSL(.27+(ge.h||0),.4,.42+(ge.l||0)),j.setColorAt(be,oe.set("#ffffff").multiplyScalar(.8+(ge.l||0)*2))}),j.castShadow=!0,j.receiveShadow=!0,j.customDepthMaterial=Qe(x),i.add(j),j}function S(x,R,C,U,Z=$,j=170){let Y=kt(U);et.cyl(.09*C,.16*C,3.2*C,"#5b4a3a",x,1.6*C,R,8);for(let ce=0;ce<5;ce++){let oe=Y()*6.3,ge=1.4*C;et.cyl(.03*C,.07*C,ge,"#5b4a3a",x+Math.cos(oe)*ge*.3,3*C+ce*.2*C,R+Math.sin(oe)*ge*.3,6,Math.sin(oe)*.7,0,-Math.cos(oe)*.7)}let ue=[];for(let ce=0;ce<j;ce++){let oe=Y()*2-1,ge=Y()*6.283,be=Math.cbrt(Y()),Re=Math.sqrt(1-oe*oe);ue.push({x:x+Math.cos(ge)*Re*be*2.1*C,y:4*C+oe*be*2*C,z:R+Math.sin(ge)*Re*be*2.1*C,rx:Y()*3,ry:Y()*3,rz:Y()*3,s:(.8+Y()*.5)*C,l:(Y()-.5)*.15})}O(Z,ue,1.5),f(null,x-.15*C,0,R-.15*C,x+.15*C,3*C,R+.15*C,"PR")}function te(x,R){let C=kt(99);et.cyl(.18,.3,2.6,"#4e4236",x,1.3,R,10);for(let _t=0;_t<6;_t++){let Mt=_t/6*6.3+C()*.5;et.cyl(.05,.12,2.6,"#4e4236",x+Math.cos(Mt)*.7,3.4,R+Math.sin(Mt)*.7,6,Math.sin(Mt)*.6,0,-Math.cos(Mt)*.6)}let U=new tn(.7,1);U.translate(0,-.5,0);let Z=e?260:520,j=bh(ut({map:Dt,alphaTest:.4,side:Un,roughness:.8}),0,1.2);j.defines={WINDK:"1.0"},j.userData.key="willow",j.userData.tweak=_t=>{_t.vertexShader=_t.vertexShader.replace("float k = 0.000 * WINDK;","float k = -position.y * 0.18;")};let Y=new Ui(U,j,Z),ue=new At,ce=new fn,oe=new yn,ge=3.6,be=3.4;for(let _t=0;_t<Z;_t++){let Mt=C()*6.283,$t=ge*Math.pow(C(),.45),gt=Math.sqrt(Math.max(0,1-$t/ge*($t/ge))),Zt=be+gt*3+C()*.25,ln=Math.max(.8,(Zt-.5)*(.35+(1-gt)*.6)*(.75+C()*.35));oe.set((C()-.5)*.15,C()*3.2,(C()-.5)*.15),ce.setFromEuler(oe),ue.compose(new G(x+Math.cos(Mt)*$t,Zt,R+Math.sin(Mt)*$t),ce,new G(.9+C()*.4,ln,1)),Y.setMatrixAt(_t,ue)}Y.castShadow=!0,Y.receiveShadow=!0,Y.customDepthMaterial=Qe(Dt),i.add(Y),f(null,x-.3,0,R-.3,x+.3,3,R+.3,"PR");let Re=[];for(let _t=0;_t<70;_t++){let Mt=C(),$t=C()*6.283,gt=ge*.85*Math.sqrt(Mt);Re.push({x:x+Math.cos($t)*gt,y:be+Math.sqrt(Math.max(0,1-Mt))*2.9+C()*.3,z:R+Math.sin($t)*gt,rx:C()*3,ry:C()*3,rz:C()*3,s:1.1+C()*.5,l:.05})}O(Ne,Re,1.6,.03)}function D(x,R,C,U,Z,j=1){let Y=kt(Z),ue=[];for(let ce=0;ce<14;ce++){let oe=Y()*6.3,ge=Y()*C*.6;ue.push({x:x+Math.cos(oe)*ge,y:C*j*(.45+Y()*.6),z:R+Math.sin(oe)*ge,rx:Y()*3,ry:Y()*3,rz:Y()*3,s:C*(.9+Y()*.4),l:(Y()-.5)*.1})}return ue}te(-14,6),S(2.2,3.3,.95,4,$,150);{let x=[],R=[],C=kt(55);for(let[U,Z,j]of[[.8,1.2,.75],[4,1.9,.65],[4.2,3.9,.55],[8.4,Yt+.9,.6],[12.4,Yt+.8,.7],[-.1,1.9,.5]])x.push(...D(U,Z,j,zt,U*13|0,1.4));for(let[U,Z,j]of[[6,Yt+.9,.6],[9.6,Yt+1,.65],[11.1,Yt+.8,.55],[3,2.6,.45]])R.push(...D(U,Z,j,xt,U*17|0,1.1));O(zt,x,1,.02),O(xt,R,.9,.02)}let L=kt(31);for(let[x,R,C]of[[-24,-18,1.4],[-30,12,1.2],[24,-22,1.5],[30,16,1],[-8,-26,1.6],[10,-30,1.3],[-40,-6,1.5],[44,-10,1.4],[-20,58,1.3],[18,60,1.5],[52,55,1.2],[-55,52,1.4]])S(x,R,C,L()*1e3|0,L()<.5?$:zt,e?90:140);{let x=et.mesh(ut({vertexColors:!0,roughness:.95}));x.castShadow=!0,i.add(x)}function xe(x,R,C,U,Z,j,Y=0){let ue=new Ht;ue.position.set(x,0,R),ue.rotation.y=Y,i.add(ue);let ce=n[Z][0],oe=n[j][0],ge=new Jt(C,5.6,U);ge.translate(0,2.8,0),ui(ge,1.2);let be=new ht(ge,ce);be.castShadow=be.receiveShadow=!0,ue.add(be);let Re=new ai;Re.moveTo(-C/2-.4,0),Re.lineTo(C/2+.4,0),Re.lineTo(0,2.8),Re.lineTo(-C/2-.4,0);let _t=new ji(Re,{depth:U+.6,bevelEnabled:!1});_t.translate(0,5.6,-U/2-.3);let Mt=_t.attributes.position,$t=new Float32Array(Mt.count*2);for(let rn=0;rn<Mt.count;rn++)$t[rn*2]=Mt.getZ(rn)/1.6,$t[rn*2+1]=(Mt.getY(rn)+Math.abs(Mt.getX(rn)))/1.6;_t.setAttribute("uv",new en($t,2));let gt=new ht(_t,oe);gt.castShadow=!0,ue.add(gt);for(let rn of[U/2+.01])for(let[On,$n]of[[-C/4,1.6],[C/4,1.6],[-C/4,4.2],[C/4,4.2],[0,4.2]]){let Mn=new ht(new tn(1,1.3),c);Mn.position.set(On,$n,rn),ue.add(Mn);let pi=new ht(new tn(1.2,1.5),n.trim[0]);pi.position.set(On,$n,rn-.005),ue.add(pi)}let Zt=new ht(new tn(2.6,2.3),n.gdoor[0]);Zt.position.set(C/2-1.8,1.15,U/2+.01),ue.add(Zt);let ln=Math.abs(Math.sin(Y))>.5;h.push({x0:x-(ln?U:C)/2,y0:0,z0:R-(ln?C:U)/2,x1:x+(ln?U:C)/2,y1:8,z1:R+(ln?C:U)/2,P:!0,R:!0,on:!0})}xe(31,-5,10,11,"sidingW","roofW"),xe(-33,-4,11,10,"siding","roof"),xe(-14,62,12,10,"sidingW","roof",Math.PI),xe(16,63,11,10,"siding","roofW",Math.PI),f(null,-48,0,-40,-47,6,50,"P"),f(null,47,0,-40,48,6,50,"P"),f(null,-48,0,-41,48,6,-40,"P"),f(null,-48,0,49,48,6,50,"P");for(let[x,R]of l){let C=Gl(R,!1);R.forEach(Z=>Z.dispose());let U=new ht(C,n[x][0]);U.castShadow=!["street","asph","gravel","mulch","carpet","carpetB","tile","wood","bead"].includes(x),U.receiveShadow=!0,i.add(U)}let _e=(x,R,C,U,Z,j="#ffd9a8")=>{let Y=new vs(j,U*.42,Z,1.4);return Y.position.set(x,R,C),i.add(Y),u.push(Y),Y};_e(-6.5,2.2,-2.5,14,9),_e(-5.5,2.25,-7.5,14,10),_e(1.2,2.2,-2.4,10,8),_e(9,2.4,-5,12,10,"#e8f0ff"),_e(.5,5,-5,16,10),_e(-6.5,5,-4.6,10,9);let he=_e(Ge.x,we+2.3,Ge.z+1.1,2.6,4,"#ffd070");e&&u.slice(3,6).forEach(x=>{x.intensity=0,x.visible=!1});let de=[[-3.5,33,0],[-3.3,20,0],[-5.5,6.5,0],[-5.5,1.5,se],[-1.45,1.2,se],[-13,1,0],[-13,-14,0],[1.8,-14.5,0],[1.8,-11.2,se],[16.5,-14,0],[16.5,-6.4,0],[16.5,4,0],[17,30,0],[-1.45,-.9,se],[1.2,-2.2,se],[-3,-2.6,se],[-5.8,-2.6,se],[-5.5,-5,se],[-4,-8.2,se],[-1.5,-5,se],[1.8,-9.25,se],[5,-8.35,se],[6.2,-5.9,.1],[9.8,-5,.1],[13,-5,.1],[-.25,-4.35,se],[4.45,-4.35,we],[4.45,-6.2,we],[0,-6.4,we],[-2.2,-4,we],[0,-2.4,we],[-3,-2.95,we],[-6.2,-2.5,we],[-4.55,-5,we],[-6,-7.4,we]].map(([x,R,C],U)=>({i:U,x,z:R,y:C,nb:[]})),Ee=[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,8],[7,9],[9,10],[10,11],[11,1],[11,12],[12,0],[4,13,"door"],[13,14],[14,25],[14,15],[15,16],[16,17],[17,18],[14,19],[19,18],[18,20],[20,8,"slider"],[20,21],[21,22],[22,23],[23,24],[24,10],[25,26],[26,27],[27,28],[28,29],[29,30],[29,31],[31,32],[32,33],[33,34]];for(let[x,R,C]of Ee)de[x].nb.push({j:R,gate:C}),de[R].nb.push({j:x,gate:C});let V=p.find(x=>x.door);V.block=f(null,.8,se,-10.2,2.8,2.45,-9.8,"P");let pe={boxes:h,glass:p,nav:de,lights:u,duckRoot:mt,duckLight:he,DUCK:Ge,door:ae,doorBox:Se,slider:V,doorOpen:!1,spawn:new G(-3.5,0,32.5),van:new G(-6.5,0,38.6),frontDoor:new G(-1.45,se,.55),medkits:[new G(-4.6,se,-9),new G(-2.2,we,-8.4),new G(-9.2,we,-6)],ammo:[new G(6.2,.1,-9.1),new G(3.9,we,-1.2),new G(-8.8,se,-6)],guards:[[-5.5,se,1.6,0,[3,2]],[1.8,0,-14.5,3.1,[7,6]],[16.5,0,-6.4,1.6,[10,11]],[-6,se,-1.8,-1.2,null],[-3.5,se,-7.6,2.2,null],[10.2,.1,-4.6,1.2,null],[2.4,se,-1.4,.4,null],[-6.8,we,-3.2,.6,null],[-5.5,we,-7.8,1,null],[-1,we,-6.6,-.6,null],[.6,we,-2,.2,null],[4,we,-7.4,-2.6,null]],inside(x){return x.x>-10&&x.x<13&&x.z>-10&&x.z<(x.x>5?Yt:0)&&x.y>-.5},openDoor(){pe.doorOpen||(pe.doorOpen=!0,Se.on=!1)},update(x,R){cd.value=R,pe.doorOpen&&ae.rotation.y<1.62&&(ae.rotation.y=Math.min(1.62,ae.rotation.y+x*3.2)),u.fan&&(u.fan.rotation.y+=x*3),u.fire&&(u.fire.material.emissiveIntensity=2.2+Math.sin(R*13)*.25+Math.sin(R*31)*.15)}};return pe}function ud(i,e,t){if(!t)return null;let n=new sn,s=[],r=[],a=kt(17);for(let g=0;g<4;g++){let M=g/4*Math.PI+a()*.5,I=(a()-.5)*.18,b=(a()-.5)*.18,T=.16+a()*.14,N=.035,v=(a()-.5)*.12,P=Math.cos(M)*N,_=Math.sin(M)*N,A=I+Math.cos(M+1.5)*v,B=b+Math.sin(M+1.5)*v;s.push(I-P,0,b-_,I+P,0,b+_,A,T,B);let E=[.025,.05,.01],q=[.11,.19,.035];r.push(...E,...E,...q),s.push(I+P,0,b+_,I-P,0,b-_,A,T,B),r.push(...E,...E,...q)}n.setAttribute("position",new Rt(s,3)),n.setAttribute("color",new Rt(r,3)),n.computeVertexNormals();let o=n.attributes.normal;for(let g=0;g<o.count;g++)o.setXYZ(g,0,1,0);let c=bh(new Xt({vertexColors:!0,roughness:1}),0,2);c.defines={WINDK:"1.0"},c.userData.key="grass",c.userData.tweak=g=>{g.vertexShader=g.vertexShader.replace("float k = 0.000 * WINDK;","float k = position.y * 0.25;")};let l=new Ui(n,c,t),h=new At,p=new fn,u=new yn,d=new tt,f=(g,M)=>M>34.3||g>-10.6&&g<13.3&&M>-10.3&&M<(g>4.8?Yt+.2:2.9)||M>2.7&&M<34.6&&g>-6.2+(M<14?-(14-M)*.55:0)&&g<-.8+(M<13?.5:0)||g>15&&g<19.7&&M<34.6&&M>-10||g>-.4&&g<13.3&&M<(g<5?5:Yt+2)&&M>0||g>-2.3&&g<5.3&&M<-9.9&&M>-13.7||Math.hypot(g+14,M-6)<1.7,y=0,m=0;for(;y<t&&m<t*4;){m++;let g=(a()-.5)*84,M=-36+a()*70;if(f(g,M))continue;let I=.8+a()*.7;u.set(0,a()*6.3,0),p.setFromEuler(u),h.compose(new G(g,0,M),p,new G(I,I*(.8+a()*.5),I)),l.setMatrixAt(y,h);let b=g>0&&M>4?.25:0;d.setRGB(.85+b+a()*.2,.95+a()*.1,.7+a()*.15),l.setColorAt(y,d),y++}return l.count=y,l.receiveShadow=!0,l.frustumCulled=!1,i.add(l),l}function fd(){let i=new Ct,e="#17181b";i.box(5.4,1.9,2.05,e,0,1.35,0),i.box(1.2,1,2,e,2.6,.9,0),i.box(.9,.75,1.9,"#1c2630",2.75,1.75,0),i.box(1.2,.6,2.07,"#1c2630",1.7,1.9,0),i.box(.1,.25,1.9,"#d8d8d8",3.21,.85,0);for(let[s,r]of[[2,.95],[-1.8,.95],[2,-.95],[-1.8,-.95]])i.cyl(.42,.42,.3,"#0c0c0c",s,.42,r,18,Math.PI/2),i.cyl(.24,.24,.31,"#6a6a6a",s,.42,r,12,Math.PI/2);i.box(.08,.2,2,"#8a1010",-2.72,1.1,0);let t=i.mesh(new Xt({vertexColors:!0,roughness:.3,metalness:.55})),n=A_();for(let s of[-1,1]){let r=new ht(new tn(2.8,1.2),new Xt({map:n,transparent:!0,roughness:.4}));r.position.set(-.7,1.45,s*1.03),s<0&&(r.rotation.y=Math.PI),t.add(r)}return t.castShadow=!0,t}function A_(){let i=document.createElement("canvas");i.width=512,i.height=220;let e=i.getContext("2d");e.fillStyle="#ffc52e",e.beginPath(),e.ellipse(100,130,70,48,0,0,7),e.fill(),e.beginPath(),e.arc(150,70,38,0,7),e.fill(),e.fillStyle="#ff8c1a",e.beginPath(),e.ellipse(196,76,26,12,0,0,7),e.fill(),e.fillStyle="#111",e.beginPath(),e.arc(160,60,6,0,7),e.fill(),e.fillStyle="#ffc52e",e.font="900 54px Arial Black, Arial",e.fillText("QUACK &",230,95),e.fillText("SONS",230,150),e.font="700 26px Arial",e.fillStyle="#ddd",e.fillText("PLUMBING \xB7 24/7",232,190);let t=new ms(i);return t.colorSpace=un,t}function dd(){let i=new Ct,e="#0b0b0d";i.box(4.9,1,2,e,0,.95,0),i.box(3.2,.8,1.9,e,-.4,1.85,0),i.box(3.1,.6,1.92,"#141b22",-.4,1.9,0),i.box(.08,.18,1.6,"#e8e8e8",2.46,1.05,0);for(let n of[-1,1])i.box(.06,.12,.25,"#2a5aff",2.47,1.25,n*.5);for(let[n,s]of[[1.6,.95],[-1.6,.95],[1.6,-.95],[-1.6,-.95]])i.cyl(.45,.45,.32,"#0a0a0a",n,.45,s,18,Math.PI/2),i.cyl(.26,.26,.33,"#444",n,.45,s,12,Math.PI/2);let t=i.mesh(new Xt({vertexColors:!0,roughness:.2,metalness:.7}));return t.castShadow=!0,t}function pd(i){let e=i.boxes;function t(l,h,p,u){let d=0;for(let f=0;f<e.length;f++){let y=e[f];if(!y.on||!y.P||y.y1>u+.45+.01||y.y1<=d)continue;let m=l<y.x0?y.x0:l>y.x1?y.x1:l,g=h<y.z0?y.z0:h>y.z1?y.z1:h;(l-m)*(l-m)+(h-g)*(h-g)<p*p&&(d=y.y1)}return d}function n(l,h,p,u){let d=99;for(let f=0;f<e.length;f++){let y=e[f];if(!y.on||!y.P||y.y0<u||y.y0>=d)continue;let m=l<y.x0?y.x0:l>y.x1?y.x1:l,g=h<y.z0?y.z0:h>y.z1?y.z1:h;(l-m)*(l-m)+(h-g)*(h-g)<p*p&&(d=y.y0)}return d}function s(l,h,p){let u=!1;for(let d=0;d<2;d++)for(let f=0;f<e.length;f++){let y=e[f];if(!y.on||!y.P||y.y1<=l.y+.45||y.y0>=l.y+p||l.x+h<y.x0||l.x-h>y.x1||l.z+h<y.z0||l.z-h>y.z1)continue;let m=l.x<y.x0?y.x0:l.x>y.x1?y.x1:l.x,g=l.z<y.z0?y.z0:l.z>y.z1?y.z1:l.z,M=l.x-m,I=l.z-g,b=M*M+I*I;if(!(b>=h*h))if(u=!0,b>1e-9){let T=Math.sqrt(b),N=(h-T)/T;l.x+=M*N,l.z+=I*N}else{let T=l.x-y.x0,N=y.x1-l.x,v=l.z-y.z0,P=y.z1-l.z,_=Math.min(T,N,v,P);_===T?l.x=y.x0-h:_===N?l.x=y.x1+h:_===v?l.z=y.z0-h:l.z=y.z1+h}}return u}let r={t:0,nx:0,ny:0,nz:0,b:null};function a(l,h,p,u,d,f,y,m="R"){let g=y,M=null,I=0,b=1/(u||1e-12),T=1/(d||1e-12),N=1/(f||1e-12);for(let v=0;v<e.length;v++){let P=e[v];if(!P.on||!P[m])continue;let _=(P.x0-l)*b,A=(P.x1-l)*b,B=0;if(_>A){let H=_;_=A,A=H}let E=(P.y0-h)*T,q=(P.y1-h)*T;if(E>q){let H=E;E=q,q=H}E>_&&(_=E,B=1),q<A&&(A=q);let k=(P.z0-p)*N,z=(P.z1-p)*N;if(k>z){let H=k;k=z,z=H}k>_&&(_=k,B=2),z<A&&(A=z),!(A<_||A<0||_>g)&&(_<0||(g=_,M=P,I=B))}return M?(r.t=g,r.b=M,r.nx=I===0?-Math.sign(u):0,r.ny=I===1?-Math.sign(d):0,r.nz=I===2?-Math.sign(f):0,r):null}function o(l,h,p,u,d,f,y="R"){let m=u-l,g=d-h,M=f-p,I=Math.hypot(m,g,M);return I<1e-6?!0:!a(l,h,p,m/I,g/I,M/I,I,y)}function c(l,h,p,u,d,f=.3){let y=p-l,m=u-h,g=Math.hypot(y,m);if(g<.05)return!0;let M=-m/g*f,I=y/g*f;for(let b of[.6,1.3])for(let T of[-1,0,1])if(!o(l+M*T,d+b,h+I*T,p+M*T,d+b,u+I*T,"P"))return!1;return!0}return{groundAt:t,ceilingAt:n,collide:s,ray:a,clear:o,walkable:c}}var La=new G;function jn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;La.copy(e),La[n]=0,La.normalize();let l=.5*a/(a+o),h=1-La.angleTo(i)/c;return Math.sign(La[t])===1?h*l:o/(a+o)+l+l*(1-h)}var vr=class i extends Jt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,l=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=p.length/6,y=new G,m=.5/a;for(let g=0,M=0;g<p.length;g+=3,M+=2)switch(c.fromArray(p,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),p[g+0]=h.x*Math.sign(c.x)+l.x*r,p[g+1]=h.y*Math.sign(c.y)+l.y*r,p[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:y.set(1,0,0),d[M+0]=jn(y,l,"z","y",r,n),d[M+1]=1-jn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[M+0]=1-jn(y,l,"z","y",r,n),d[M+1]=1-jn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[M+0]=1-jn(y,l,"x","z",r,e),d[M+1]=jn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),d[M+0]=1-jn(y,l,"x","z",r,e),d[M+1]=1-jn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),d[M+0]=1-jn(y,l,"x","y",r,e),d[M+1]=1-jn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[M+0]=jn(y,l,"x","y",r,e),d[M+1]=1-jn(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var R_=["#e9bf9f","#c99372","#8d5a3c","#f1cfb5","#a8724f","#5e3a26"],C_=["#1b1410","#3a2618","#6b4a2a","#111","#2a2a2a"],Xl=3.9,Sh=1.45,P_=[[1.66,.15,1],[1.3,.25,0],[.98,.24,0],[.62,.2,0],[.25,.18,0]],di={torso:new vr(.46,.6,.27,3,.07),hips:new vr(.4,.2,.25,2,.06),limb:new Qi(.075,.32,4,10),arm:new Qi(.062,.24,4,8),head:new An(.115,20,16),shoe:new vr(.12,.08,.27,2,.03),hand:new An(.045,10,8)};di.limb.translate(0,-.2,0);di.arm.translate(0,-.16,0);function I_(i){let e=new Xt({color:_r(R_),roughness:.6}),t=new Xt({color:"#141519",roughness:.82,envMapIntensity:.5}),n=new Xt({color:"#f2f2f0",roughness:.6}),s=new Xt({color:"#0b0b0c",roughness:.25,metalness:.4}),r=new Xt({color:_r(C_),roughness:.8}),a=[e,t,n],o=(b,T,N=0,v=0,P=0)=>{let _=new ht(b,T);return _.position.set(N,v,P),_.castShadow=!0,_},c=new Ht,l=new Ht;l.position.y=.93,c.add(l),l.add(o(di.hips,t,0,0,0));let h=[],p=[];for(let b of[-1,1]){let T=new Ht;T.position.set(b*.1,-.02,0),l.add(T),T.add(o(di.limb,t));let N=new Ht;N.position.y=-.45,T.add(N),N.add(o(di.limb,t)),N.add(o(di.shoe,s,0,-.44,.05)),h.push(T),p.push(N)}let u=new Ht;u.position.y=.06,l.add(u),u.add(o(di.torso,t,0,.3,0));{let b=new Ct;b.box(.12,.42,.02,"#f2f2f0",0,.38,.13),b.box(.045,.34,.022,"#141414",0,.36,.143),b.box(.03,.06,.02,"#888",.14,.5,.13),u.add(b.mesh(new Xt({vertexColors:!0,roughness:.5})))}let d=new Ht;d.position.y=.62,u.add(d),d.add(o(new ri(.05,.055,.1,10),e,0,.02,0));let f=o(di.head,e,0,.14,.01);f.scale.set(1,1.15,1.05),d.add(f);let y=o(new An(.12,16,10,0,Math.PI*2,0,Math.PI*.5),r,0,.17,-.005);y.scale.set(1.02,.9,1.06),d.add(y);{let b=new Ct;b.box(.2,.045,.02,"#050505",0,.16,.115),b.box(.012,.01,.13,"#050505",.1,.165,.05),b.box(.012,.01,.13,"#050505",-.1,.165,.05),b.sph(.016,"#e8e8e8",-.118,.12,0),b.cyl(.004,.004,.12,"#d8d8d8",-.115,.06,-.01),d.add(b.mesh(new Xt({vertexColors:!0,roughness:.15,metalness:.6})))}let m=[],g=[];for(let b of[-1,1]){let T=new Ht;T.position.set(b*.27,.53,0),u.add(T),T.add(o(di.arm,t));let N=new Ht;N.position.y=-.31,T.add(N),N.add(o(di.arm,t)),N.add(o(di.hand,e,0,-.33,0)),m.push(T),g.push(N)}let M=new Ht;M.position.set(.04,.36,.3),u.add(M);{let b=new Ct;b.box(.06,.1,.5,"#1c1d20",0,0,0),b.box(.05,.05,.3,"#2a2b2e",0,.01,.38),b.cyl(.013,.013,.2,"#111",0,.01,.6,8,Math.PI/2),b.box(.045,.16,.07,"#141414",0,-.12,.08,.25),b.box(.05,.08,.22,"#1c1d20",0,-.02,-.33),b.box(.035,.04,.08,"#0c0c0c",0,.075,.05);let T=b.mesh(new Xt({vertexColors:!0,roughness:.4,metalness:.5}));T.castShadow=!0,M.add(T)}let I=new dn;return I.position.set(0,.01,.72),M.add(I),c.traverse(b=>{b.isMesh&&(b.castShadow=!0)}),{root:c,hips:l,torso:u,head:d,legs:h,shins:p,arms:m,fores:g,gun:M,muzzle:I,mats:a}}function md(i,e,t,n,s){let r=[],a=new Ni({map:s,color:"#ffd8a0",blending:oi,depthWrite:!1,transparent:!0}),o=!1,c=e.nav;function l(_,A,B,E,q,k={}){let z=I_(),H=new Zi(a);H.scale.set(.5,.5,.5),H.visible=!1,z.muzzle.add(H),i.add(z.root);let X=Object.assign({m:z,fl:H,x:_,y:A,z:B,yaw:E,vy:0,hp:100,state:q?"patrol":"idle",patrol:q,pi:0,wait:Ut(0,2),post:{x:_,y:A,z:B,yaw:E},path:null,pathFor:null,repath:0,target:null,last:null,seen:!1,seeT:0,lostT:0,detect:0,fireT:0,burst:0,react:0,strafe:1,strafeT:0,ph:Math.random()*6,spd:0,check:Math.random()*.1,deadT:0,fall:0,look:0,lookT:0,stuck:0,sx:_,sz:B,aimPitch:0,flashT:0,shoutT:0,hitT:0,searchT:0},k);return r.push(X),h(X),X}function h(_){_.m.root.position.set(_.x,_.y,_.z),_.m.root.rotation.y=_.yaw}for(let[_,A,B,E,q]of e.guards)l(_,A,B,E,q);function p(_,A,B){let E=null,q=1e9,k=null,z=1e9;for(let H of c){if(Math.abs(H.y-A)>1.4)continue;let X=Math.hypot(H.x-_,H.z-B);X<z&&(z=X,k=H),X<q&&X<16&&t.walkable(_,B,H.x,H.z,A)&&(q=X,E=H)}return E||k}function u(_,A){if(!_||!A)return null;if(_===A)return[A];let B=new Map([[_.i,0]]),E=new Map,q=[_];for(;q.length;){q.sort((X,J)=>B.get(X.i)-B.get(J.i));let H=q.shift();if(H===A)break;for(let X of H.nb){if(X.gate==="slider"&&!e.slider.broken)continue;let J=c[X.j],W=B.get(H.i)+Math.hypot(J.x-H.x,J.z-H.z)+Math.abs(J.y-H.y)*2;W<(B.has(J.i)?B.get(J.i):1e9)&&(B.set(J.i,W),E.set(J.i,H),q.includes(J)||q.push(J))}}if(!E.has(A.i))return null;let k=[A],z=A;for(;E.has(z.i)&&E.get(z.i)!==_;)z=E.get(z.i),k.unshift(z);return k}function d(_,A,B,E,q,k){let z=Math.hypot(A-_.x,E-_.z),H=Math.abs(B-_.y)<1.2,X=A,J=E;_.repath-=k;let W=H&&z<18&&(_.repath>0?_.direct:_.direct=t.walkable(_.x,_.z,A,E,_.y));if(_.repath<=0)if(_.repath=.6,W)_.path=null;else{let Pe=p(_.x,_.y,_.z),re=p(A,B,E);_.path=u(Pe,re)}if(!W&&_.path&&_.path.length){let Pe=_.path[0];Math.hypot(Pe.x-_.x,Pe.z-_.z)<.55&&Math.abs(Pe.y-_.y)<1.2&&_.path.shift(),_.path.length&&(X=_.path[0].x,J=_.path[0].z,!e.doorOpen&&Math.hypot(e.frontDoor.x-_.x,e.frontDoor.z-.6-_.z)<1.8&&(e.openDoor(),n.doorOpened&&n.doorOpened()))}let Q=X-_.x,ae=J-_.z,Se=Math.hypot(Q,ae);if(Se>.05){let Pe=Math.atan2(Q,ae);_.seen||(_.yaw+=qn(_.yaw,Pe)*Math.min(1,k*8));let re=Math.min(q,Se/k);_.vx=Q/Se*re,_.vz=ae/Se*re}else _.vx=0,_.vz=0;return z}function f(_,A){let B=_.x,E=_.z;_.x+=(_.vx||0)*A,_.z+=(_.vz||0)*A,t.collide(_,.3,1.8);let q=t.groundAt(_.x,_.z,.2,_.y);_.y>q+.02?(_.vy-=20*A,_.y=Math.max(q,_.y+_.vy*A)):(_.y=q,_.vy=0),_.spd=Math.hypot(_.x-B,_.z-E)/Math.max(A,1e-4),(_.vx||_.vz)&&_.spd<.25?(_.stuck+=A,_.stuck>.8&&(_.stuck=0,_.repath=0,_.direct=!1,_.x+=Ut(-.15,.15),_.z+=Ut(-.15,.15))):_.stuck=0}function y(_,A,B,E,q,k,z,H){for(let X of r){if(X.state==="dead"||X.state==="combat")continue;Math.hypot(X.x-_,(X.y-A)*2.5,X.z-B)<E&&m(X,q,k,z,H)}}function m(_,A,B,E,q){_.state==="dead"||_.state==="combat"||(_.state!=="alert"&&n.heard&&n.heard(_,q),_.state="alert",_.target={x:A,y:B,z:E},_.repath=0,_.searchT=0)}function g(_,A){if(_.state==="dead")return;let B=_.state;_.state="combat",_.react=B==="alert"?Ut(.2,.4):Ut(.45,.8),_.last={x:A.x,y:A.y,z:A.z},_.lostT=0,_.detect=1,_.burst=0,_.fireT=_.react,_.shoutT<=0&&(_.shoutT=6,n.shout&&n.shout(_)),y(_.x,_.y,_.z,16,A.x,A.y,A.z,"shout"),n.spotted&&n.spotted(_,B)}let M=new G;function I(_,A,B){for(let E of r){if(E.state==="dead"){N(E,_);continue}E.shoutT-=_,E.hitT-=_;let q=E.x,k=E.y+1.62,z=E.z,H=A.x-E.x,X=A.z-E.z,J=Math.hypot(H,X,(A.y-E.y)*1.5);if(E.check-=_,E.check<=0){E.check=.1;let W=!1;if(A.alive&&J<42){let Q=Math.abs(qn(E.yaw,Math.atan2(H,X))),ae=E.state==="combat"?1.9:E.state==="alert"?1.3:1.05;(Q<ae||J<2.2)&&t.clear(q,k,z,A.x,A.y+A.eye,A.z)&&(W=!0),!W&&(Q<ae||J<2.2)&&t.clear(q,k,z,A.x,A.y+.9,A.z)&&(W=!0)}if(E.seen=W,W){if(E.last={x:A.x,y:A.y,z:A.z},E.lostT=0,E.state!=="combat"){let Q=J<3.5?6:10/(J+1.5);A.crouch&&(Q*=.5),A.speed>5&&(Q*=1.6),E.state==="alert"&&(Q*=3),A.inside===!1&&J>20&&(Q*=.6),o&&(Q*=4),E.detect+=Q*.1,E.detect>=1?g(E,A):E.detect>.35&&E.state!=="alert"&&(E.state="sus",E.susT=2.5)}}else E.state!=="combat"&&(E.detect=Math.max(0,E.detect-.035))}if(E.vx=0,E.vz=0,E.state==="idle"){E.lookT-=_,E.lookT<=0&&(E.lookT=Ut(2.5,6),E.look=Ut(-.9,.9));let W=E.post.yaw+E.look;E.yaw+=qn(E.yaw,W)*Math.min(1,_*1.5),Math.hypot(E.post.x-E.x,E.post.z-E.z)>.6&&d(E,E.post.x,E.post.y,E.post.z,Sh,_)}else if(E.state==="patrol"){let W=c[E.patrol[E.pi]];E.wait>0?E.wait-=_:d(E,W.x,W.y,W.z,Sh,_)<.6&&(E.pi=(E.pi+1)%E.patrol.length,E.wait=Ut(1.5,3.5))}else if(E.state==="sus")E.yaw+=qn(E.yaw,Math.atan2(H,X))*Math.min(1,_*2.5),E.susT-=_,E.susT<=0&&E.detect<.3&&(E.state=E.patrol?"patrol":"idle"),E.detect>.6&&E.last&&d(E,E.last.x,E.last.y,E.last.z,Sh,_);else if(E.state==="alert"){let W=E.target||E.last||E.post;if(d(E,W.x,W.y,W.z,o?Xl:Xl*.8,_)<1.2&&(E.searchT+=_,E.yaw+=_*1.6*Math.sin(B*.7+E.ph),E.searchT>3.5)){E.searchT=0;let ae=_r(c.filter(Se=>Math.abs(Se.y-E.y)<1.4&&Math.hypot(Se.x-E.x,Se.z-E.z)<12))||E.post;E.target={x:ae.x,y:ae.y,z:ae.z}}}else if(E.state==="combat")if(E.seen){E.yaw+=qn(E.yaw,Math.atan2(H,X))*Math.min(1,_*9),E.react-=_,E.strafeT-=_,E.strafeT<=0&&(E.strafeT=Ut(.8,2),E.strafe=Math.random()<.5?-1:1,Math.random()<.25&&(E.strafe=0));let W=0,Q=0,ae=H/(J||1),Se=X/(J||1);J>15?(W+=ae,Q+=Se):J<3.5&&(W-=ae*.7,Q-=Se*.7),W+=-Se*E.strafe*.8,Q+=ae*E.strafe*.8;let Pe=Math.hypot(W,Q);if(Pe>.01){let re=J>15?Xl:1.7;E.vx=W/Pe*re,E.vz=Q/Pe*re}b(E,A,_,J)}else{E.lostT+=_;let W=E.last||A;d(E,W.x,W.y,W.z,Xl,_)<1&&E.lostT>5&&(E.state="alert",E.target={x:W.x,y:W.y,z:W.z},E.searchT=2)}f(E,_),T(E,_,A),E.flashT>0&&(E.flashT-=_,E.flashT<=0&&(E.fl.visible=!1))}}function b(_,A,B,E){if(_.react>0||!A.alive||(_.fireT-=B,_.fireT>0))return;_.burst<=0&&(_.burst=3+(Math.random()*3|0)),_.burst--,_.fireT=_.burst>0?.11:Ut(.55,1.15);let q=.6-E*.017;A.speed>4.5?q-=.16:A.speed>2&&(q-=.07),A.crouch&&(q-=.08),_.hitT>0&&(q-=.2),q=Xn(q*n.accuracy(),.05,.6),_.fl.visible=!0,_.fl.material.rotation=Math.random()*6,_.flashT=.05,_.m.muzzle.getWorldPosition(M),n.shoot(_,Math.random()<q,M.clone(),E)}function T(_,A,B){let E=_.m,q=_.spd>.2,k=_.spd>2.5;_.ph+=A*(k?10:6.5)*(q?1:0);let z=q?k?.75:.45:0;E.legs[0].rotation.x=Math.sin(_.ph)*z,E.legs[1].rotation.x=-Math.sin(_.ph)*z,E.shins[0].rotation.x=Math.max(0,-Math.sin(_.ph-.6))*z*1.4,E.shins[1].rotation.x=Math.max(0,Math.sin(_.ph-.6))*z*1.4,E.hips.position.y=.93+(q?Math.abs(Math.cos(_.ph))*.04-.02:Math.sin(performance.now()/900+_.ph)*.005);let H=_.state==="combat"||_.state==="alert",X=_.state==="combat"&&_.seen?Math.atan2(B.y+1.2-(_.y+1.4),Math.hypot(B.x-_.x,B.z-_.z)):0;_.aimPitch+=(X-_.aimPitch)*Math.min(1,A*8),E.torso.rotation.x=-_.aimPitch*.8+(k&&!_.seen?.12:0),E.torso.rotation.y=0;let[J,W]=E.arms,[Q,ae]=E.fores;H?(W.rotation.set(-1.15,0,-.25),ae.rotation.set(-.9,0,0),J.rotation.set(-1.25,0,.55),Q.rotation.set(-.35,0,0),E.gun.position.set(.06,.45,.32),E.gun.rotation.set(0,0,0)):(W.rotation.set(-.55,0,-.2),ae.rotation.set(-1,0,0),J.rotation.set(-.75,0,.6),Q.rotation.set(-.9,0,0),E.gun.position.set(.05,.3,.28),E.gun.rotation.set(.55,-.35,0)),q&&!H&&(J.rotation.x+=Math.sin(_.ph)*.15,W.rotation.x-=Math.sin(_.ph)*.15),E.head.rotation.y=_.state==="idle"?Math.sin(performance.now()/1700+_.ph)*.35:0,h(_)}function N(_,A){if(_.fall<1){_.fall=Math.min(1,_.fall+A*2.4);let B=1-Math.pow(1-_.fall,3);_.m.root.rotation.set(-B*Math.PI/2*_.fallDir,_.yaw,0,"YXZ"),_.m.root.position.set(_.x,_.y+B*.14,_.z),_.m.legs[0].rotation.x=B*.3,_.m.arms[0].rotation.set(-B*2.6,0,.6),_.m.arms[1].rotation.set(-B*2.4,0,-.5),_.m.gun.position.set(.3*B,.3,.5*B)}}function v(_,A,B,E,q){if(_.state==="dead")return!1;_.hp-=A,_.hitT=.4;for(let k of _.m.mats)k.emissive.set("#ff2020"),k.emissiveIntensity=.7;return setTimeout(()=>{for(let k of _.m.mats)k.emissiveIntensity=0},70),_.hp<=0?(_.state="dead",_.fall=0,_.fl.visible=!1,_.fallDir=Math.cos(qn(_.yaw,Math.atan2(E.x-_.x,E.z-_.z)))>0?1:-1,n.died(_,B,q),!0):(_.state!=="combat"&&(g(_,E),_.react=Ut(.25,.5)),!1)}function P(_,A,B,E,q,k,z){let H=null,X=z;for(let J of r){if(J.state==="dead")continue;let W=J.x-_,Q=J.z-B;if(!(W*W+Q*Q>(X+1)*(X+1)))for(let[ae,Se,Pe]of P_){let re=J.x+Math.sin(J.yaw)*(Pe?.02:0),Me=J.y+ae,De=J.z+Math.cos(J.yaw)*(Pe?.02:0),$e=re-_,Le=Me-A,Xe=De-B,Be=$e*E+Le*q+Xe*k;if(Be<0)continue;let He=$e*$e+Le*Le+Xe*Xe-Be*Be;if(He>Se*Se)continue;let rt=Be-Math.sqrt(Se*Se-He);rt<X&&(X=rt,H={g:J,t:rt,head:!!Pe})}}return H}return{list:r,spawn:l,update:I,damage:v,rayHit:P,toCombat:g,toAlert:m,noise(_,A,B,E,q){y(_,A,B,E,_,A,B,q)},setAlarm(_,A){if(o=_,_)for(let B of r)B.state!=="dead"&&B.state!=="combat"&&m(B,A.x,A.y,A.z,"alarm")},radio(_){for(let A of r)A.state==="alert"?A.target={x:_.x,y:_.y,z:_.z}:A.state==="combat"&&!A.seen&&(A.last={x:_.x,y:_.y,z:_.z})},alive(){return r.filter(_=>_.state!=="dead").length}}}function gd(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e=new i,t=e.createGain();t.gain.value=.8,t.connect(e.destination);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.connect(t);let s=e.createGain();s.connect(n);let r=e.createGain();r.gain.value=0,r.connect(n);let a=e.createGain();a.gain.value=.5,a.connect(n);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let z=0;z<c.length;z++)c[z]=Math.random()*2-1;let l=e.createConvolver();{let z=e.sampleRate*1.1,H=e.createBuffer(2,z,e.sampleRate);for(let X=0;X<2;X++){let J=H.getChannelData(X);for(let W=0;W<z;W++)J[W]=(Math.random()*2-1)*Math.pow(1-W/z,3.2)}l.buffer=H}let h=e.createGain();h.gain.value=.22,l.connect(h).connect(n);function p(z=1,H=0,X=0){let J=e.createGain();J.gain.value=z;let W=J;if(H&&e.createStereoPanner){let Q=e.createStereoPanner();Q.pan.value=Math.max(-1,Math.min(1,H)),J.connect(Q),W=Q}if(W.connect(s),X){let Q=e.createGain();Q.gain.value=X,W.connect(Q).connect(l)}return J}function u(z,H,X,J,W,Q,ae){let Se=e.currentTime+(Q||0),Pe=e.createOscillator(),re=e.createGain();Pe.type=X||"sine",Pe.frequency.setValueAtTime(z,Se),W&&Pe.frequency.exponentialRampToValueAtTime(Math.max(20,z+W),Se+H),re.gain.setValueAtTime(1e-4,Se),re.gain.exponentialRampToValueAtTime(J,Se+.005),re.gain.exponentialRampToValueAtTime(1e-4,Se+H),Pe.connect(re).connect(ae||p()),Pe.start(Se),Pe.stop(Se+H+.05)}function d(z,H,X,J,W,Q,ae,Se=1){let Pe=e.currentTime+(Q||0),re=e.createBufferSource(),Me=e.createBiquadFilter(),De=e.createGain();re.buffer=o,re.loopStart=Math.random(),Me.type=W||"bandpass",Me.Q.value=Se,Me.frequency.setValueAtTime(H,Pe),Me.frequency.exponentialRampToValueAtTime(Math.max(30,X),Pe+z),De.gain.setValueAtTime(J,Pe),De.gain.exponentialRampToValueAtTime(1e-4,Pe+z),re.connect(Me).connect(De).connect(ae||p()),re.start(Pe,Math.random()*1.5),re.stop(Pe+z+.05)}let f=0,y=0,m=e.createOscillator(),g=e.createBiquadFilter(),M=e.createGain();m.type="sawtooth",m.frequency.value=62,g.type="lowpass",g.frequency.value=180,M.gain.value=.012,m.connect(g).connect(M).connect(a),m.start();function I(){let z=p(.04+Math.random()*.05,Math.random()*2-1);z.disconnect(),z.connect(a);let H=2400+Math.random()*2600,X=2+(Math.random()*4|0);for(let J=0;J<X;J++)u(H*(1+(Math.random()-.5)*.2),.07+Math.random()*.06,"sine",.5,(Math.random()-.4)*1400,J*(.09+Math.random()*.05),z)}let b=0,T=0,N=0,v=0,P=0,_=[38,38,41,38,36,38,43,41],A=z=>440*Math.pow(2,(z-69)/12);function B(){let z=e.currentTime+.2;for(;v<z;){let H=N%16,X=Math.floor(N/16)%8;if(H%2===0){let J=e.createOscillator(),W=e.createBiquadFilter(),Q=e.createGain();J.type="sawtooth",J.frequency.value=A(_[X]+(H===6||H===14?12:0)),W.type="lowpass",W.frequency.setValueAtTime(900,v),W.frequency.exponentialRampToValueAtTime(140,v+.12),Q.gain.setValueAtTime(1e-4,v),Q.gain.exponentialRampToValueAtTime(.3,v+.005),Q.gain.exponentialRampToValueAtTime(1e-4,v+.14),J.connect(W).connect(Q).connect(r),J.start(v),J.stop(v+.2)}if(H===0||H===8||P>1&&H===10){let J=e.createOscillator(),W=e.createGain();J.frequency.setValueAtTime(120,v),J.frequency.exponentialRampToValueAtTime(40,v+.15),W.gain.setValueAtTime(.5,v),W.gain.exponentialRampToValueAtTime(1e-4,v+.2),J.connect(W).connect(r),J.start(v),J.stop(v+.25)}if(H%2===1||P>1){let J=e.createBufferSource(),W=e.createBiquadFilter(),Q=e.createGain();J.buffer=o,W.type="highpass",W.frequency.value=7e3,Q.gain.setValueAtTime(H%4===2?.12:.05,v),Q.gain.exponentialRampToValueAtTime(1e-4,v+.04),J.connect(W).connect(Q).connect(r),J.start(v,Math.random()),J.stop(v+.06)}if(H===4||H===12){let J=e.createBufferSource(),W=e.createBiquadFilter(),Q=e.createGain();J.buffer=o,W.type="bandpass",W.frequency.value=1800,Q.gain.setValueAtTime(.18*(P>0?1:0),v),Q.gain.exponentialRampToValueAtTime(1e-4,v+.12),J.connect(W).connect(Q).connect(r),J.start(v,Math.random()),J.stop(v+.14)}N++,v+=60/132/4}}let E=null,q=null,k={ac:e,muted:!1,resume(){e.state!=="running"&&e.resume()},setMute(z){k.muted=z,t.gain.setTargetAtTime(z?0:.8,e.currentTime,.05)},tick(z,H){f+=z,y-=z,a.gain.setTargetAtTime(H?.55:.18,e.currentTime,.4),y<=0&&(y=.8+Math.random()*3,I())},music(z){P=z,z&&!b&&(b=1,v=e.currentTime+.05,N=0,T=setInterval(B,50)),r.gain.setTargetAtTime(z?z>1?.5:.3:1e-4,e.currentTime,z?.3:1.2),!z&&b&&setTimeout(()=>{P||(clearInterval(T),b=0)},3e3)},rifle(){let z=p(.85,0,.5);d(.12,4e3,600,.9,"lowpass",0,z),d(.04,6e3,2500,.7,"highpass",0,z),u(110,.16,"sine",.9,-70,0,z),u(58,.22,"triangle",.6,-20,0,z),d(.35,900,120,.25,"lowpass",.03,z)},pistol(){let z=p(.55,0,.15);d(.08,1600,300,.6,"bandpass",0,z,.7),u(180,.05,"triangle",.25,-100,0,z),d(.03,5e3,3e3,.12,"highpass",.04,z)},enemyShot(z,H,X){let J=Math.max(.04,Math.min(.75,7/(z+4))),W=p(J,H,X?.6:.2),Q=Math.max(800,6e3-z*90);d(.14,Q,400,.9,"lowpass",0,W),u(95,.14,"sine",.7,-50,0,W),d(.04,5e3,2200,.4*(z<15?1:.3),"highpass",0,W)},whiz(z){let H=p(.25,z);d(.12,3e3,6e3,.5,"bandpass",0,H,4)},impact(z){let H=p(.22,0);z==="flesh"?d(.08,900,200,.6,"lowpass",0,H):(d(.06,2400,900,.5,"bandpass",0,H),u(1800+Math.random()*1200,.03,"square",.04,0,0,H))},hit(){u(1900,.05,"square",.08),u(2600,.04,"square",.05,0,.01)},head(){u(2400,.18,"sine",.22),u(3600,.12,"sine",.12,0,.02),d(.05,4e3,2e3,.15,"highpass")},kill(){u(880,.08,"square",.06),u(1320,.12,"square",.06,0,.06)},reload(z){let H=p(.5);d(.05,2500,1200,.5,"bandpass",.05,H),d(.04,1800,900,.6,"bandpass",z*.45,H),u(400,.04,"square",.12,-200,z*.45,H),d(.06,3e3,1500,.6,"bandpass",z*.9,H),u(900,.03,"square",.12,0,z*.92,H)},dry(){u(1200,.03,"square",.08),d(.02,3e3,2e3,.15,"highpass")},swap(){d(.12,1500,800,.25,"bandpass"),u(600,.04,"square",.05,200,.08)},knife(){d(.18,1200,5e3,.35,"bandpass",0,null,2)},step(z,H){let X=p(H?.22:.1);z==="grass"?d(.09,1400,500,.4,"bandpass",0,X,.8):z==="carpet"?d(.07,500,200,.4,"lowpass",0,X):(d(.05,900,250,.6,"lowpass",0,X),u(140,.04,"sine",.3,-60,0,X))},land(){d(.12,600,120,.4,"lowpass")},hurt(){u(160,.18,"sawtooth",.12,-80),d(.12,800,200,.3,"lowpass")},heart(){u(55,.12,"sine",.5,-15),u(52,.12,"sine",.4,-15,.18)},glass(z=2){let H=Math.max(.1,Math.min(.9,6/(z+3))),X=p(H,0,.4);d(.4,7e3,2500,.6,"highpass",0,X);for(let J=0;J<12;J++)u(2500+Math.random()*5e3,.08+Math.random()*.2,"sine",.08,-400,Math.random()*.35,X)},pick(){u(2200+Math.random()*600,.025,"square",.04),d(.02,4e3,3e3,.08,"highpass")},unlock(){u(700,.05,"square",.12),u(500,.08,"square",.12,0,.06),d(.4,400,200,.2,"lowpass",.1),u(220,.6,"sawtooth",.04,90,.15)},spotted(){u(880,.12,"triangle",.12),u(660,.16,"triangle",.1,0,.1)},shout(z){let H=p(.2,z);u(240,.22,"sawtooth",.25,60,0,H),u(300,.2,"sawtooth",.15,-40,.18,H)},quack(){let z=p(.7);for(let H=0;H<2;H++){let X=H*.22,J=e.createOscillator(),W=e.createBiquadFilter(),Q=e.createGain(),ae=e.currentTime+X;J.type="sawtooth",J.frequency.setValueAtTime(520,ae),J.frequency.exponentialRampToValueAtTime(330,ae+.16),W.type="bandpass",W.frequency.value=1300,W.Q.value=3,Q.gain.setValueAtTime(1e-4,ae),Q.gain.exponentialRampToValueAtTime(.6,ae+.02),Q.gain.exponentialRampToValueAtTime(1e-4,ae+.18),J.connect(W).connect(Q).connect(z),J.start(ae),J.stop(ae+.2)}},grab(){[0,4,7,12,16,19,24].forEach((z,H)=>u(A(72+z),.3,"triangle",.12,0,H*.06)),k.quack()},pickup(){u(900,.06,"square",.07),u(1350,.09,"square",.06,0,.05)},heal(){[0,7,12].forEach((z,H)=>u(A(76+z),.15,"sine",.12,0,H*.05))},alarm(z){if(z&&!E){E=e.createOscillator();let H=e.createOscillator(),X=e.createGain(),J=e.createBiquadFilter();q=e.createGain(),E.type="square",E.frequency.value=800,H.type="square",H.frequency.value=1.6,X.gain.value=180,H.connect(X).connect(E.frequency),J.type="lowpass",J.frequency.value=2200,q.gain.value=.045,E.connect(J).connect(q).connect(s),E.start(),H.start(),E._lfo=H}else if(!z&&E){try{E.stop(),E._lfo.stop()}catch{}E=null}},engine(z){let H=p(Math.max(.05,Math.min(.6,10/(z+5))));u(60,1.6,"sawtooth",.3,30,0,H),d(1.4,400,200,.3,"lowpass",0,H),u(400,.5,"sine",.05,-100,1.2,H)},win(){[0,4,7,12,7,12,16,19].forEach((z,H)=>u(A(67+z),.25,"triangle",.14,0,H*.11))},lose(){[12,7,3,0].forEach((z,H)=>u(A(57+z),.4,"sawtooth",.08,0,H*.2))},destroy(){clearInterval(T),k.alarm(!1);try{m.stop(),e.close()}catch{}}};return k}var Th=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function xd(){if(!document.getElementById("gh-font")){let e=document.createElement("link");e.id="gh-font",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Rajdhani:wght@500;700&display=swap",document.head.appendChild(e)}if(document.getElementById("gh-css"))return;let i=document.createElement("style");i.id="gh-css",i.textContent=`
.gh{position:absolute;inset:0;overflow:hidden;background:#0d0f12;color:#fff;font-family:Rajdhani,"Segoe UI",system-ui,sans-serif;user-select:none;-webkit-user-select:none}
.gh canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gh.play{cursor:none}
.gh button{font-family:inherit;cursor:pointer}
.gh [hidden]{display:none!important}
.gh-d{font-family:"Black Ops One",Impact,"Arial Black",sans-serif;letter-spacing:.02em}
.gh-load{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle at 50% 40%,#2a2414,#0b0b0d 70%)}
.gh-load b{font:34px "Black Ops One",Impact,sans-serif;color:#ffc52e;text-shadow:0 0 24px rgba(255,197,46,.4)}
.gh-load i{display:block;width:240px;height:4px;border-radius:2px;background:#ffffff1a;overflow:hidden}.gh-load i:after{content:"";display:block;height:100%;width:40%;background:#ffc52e;animation:ghl 1s ease-in-out infinite}
@keyframes ghl{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
.gh-title{position:absolute;left:5vw;top:7vh;z-index:5;pointer-events:none}
.gh-title h1{margin:0;font:clamp(44px,7.4vw,96px)/.88 "Black Ops One",Impact,sans-serif;color:#ffc52e;text-shadow:0 3px 0 #7a5200,0 10px 30px rgba(0,0,0,.6);letter-spacing:.01em}
.gh-title h1 small{display:block;font-size:.42em;color:#fff;letter-spacing:.35em;text-shadow:0 2px 0 #000a,0 8px 20px #0009;margin-bottom:6px}
.gh-title p{margin:16px 0 0;max-width:min(470px,88vw);font-size:17px;line-height:1.4;font-weight:500;text-shadow:0 2px 8px #000}
.gh-panel{position:absolute;z-index:6;background:linear-gradient(180deg,rgba(18,20,24,.9),rgba(10,11,14,.92));border:1px solid rgba(255,255,255,.1);border-left:3px solid #ffc52e;box-shadow:0 20px 60px rgba(0,0,0,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:22px}
.gh-menu{left:5vw;bottom:6vh;width:min(440px,90vw)}
.gh-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.gh-stats div{background:rgba(255,255,255,.05);padding:8px 6px;text-align:center;border-top:2px solid rgba(255,197,46,.35)}
.gh-stats small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#a9a9a9}
.gh-stats b{font:20px "Black Ops One",Impact,sans-serif;color:#ffc52e}
.gh-go{width:100%;border:0;padding:15px;font:26px "Black Ops One",Impact,sans-serif;letter-spacing:.06em;color:#1a1200;background:linear-gradient(#ffd75a,#f0a800);clip-path:polygon(0 0,100% 0,100% 70%,96% 100%,0 100%);transition:filter .15s}
.gh-go:hover{filter:brightness(1.1)}
.gh-row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.gh-btn{flex:1;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#eee;padding:10px 12px;font:700 15px Rajdhani,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.gh-btn:hover{background:rgba(255,255,255,.14)}
.gh-btn.on{border-color:#ffc52e;color:#ffc52e}
.gh-set{display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;color:#bbb}
.gh-set input{flex:1;accent-color:#ffc52e}
.gh-keys{margin-top:14px;font-size:14px;line-height:1.75;color:#c9c9c9}
.gh-keys kbd{display:inline-block;min-width:18px;text-align:center;padding:0 6px;margin-right:2px;border:1px solid #fff4;border-bottom-width:2px;border-radius:4px;font:700 12px Rajdhani,sans-serif;color:#fff;background:#ffffff12}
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
.gh-obj small{display:block;font:700 12px Rajdhani,sans-serif;letter-spacing:.22em;color:#ffc52e}
.gh-obj span{font:700 19px/1.25 Rajdhani,sans-serif;text-shadow:0 1px 3px #000}
.gh-obj em{display:block;font-style:normal;font-size:14px;color:#ddd;font-weight:500;margin-top:2px}
.gh-top{position:absolute;left:50%;top:16px;transform:translateX(-50%);text-align:center}
.gh-time{font:24px "Black Ops One",Impact,sans-serif;text-shadow:0 2px 6px #000}
.gh-alarm{margin-top:6px;padding:4px 16px;font:18px "Black Ops One",Impact,sans-serif;letter-spacing:.12em;color:#fff;background:#c4141480;border:1px solid #ff5050;animation:gha .8s steps(2) infinite}
@keyframes gha{50%{background:#ff1a1acc}}
.gh-ammo{position:absolute;right:30px;bottom:26px;text-align:right}
.gh-ammo .n{font:52px/1 "Black Ops One",Impact,sans-serif;text-shadow:0 2px 8px #000}.gh-ammo .n small{font-size:.45em;color:#bbb;margin-left:6px}
.gh-ammo .w{font:700 15px Rajdhani,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ddd}
.gh-ammo .r{font:700 16px Rajdhani,sans-serif;color:#ffc52e;letter-spacing:.12em;height:20px}
.gh-ammo .n.low{color:#ff5a4a}
.gh-hp{position:absolute;left:28px;bottom:30px;width:260px}
.gh-hp small{font:700 12px Rajdhani,sans-serif;letter-spacing:.22em;color:#ddd}
.gh-hp i{display:block;height:8px;margin-top:4px;background:rgba(255,255,255,.15);clip-path:polygon(0 0,100% 0,97% 100%,0 100%)}
.gh-hp i b{display:block;height:100%;background:linear-gradient(90deg,#e8e8e8,#fff);transition:width .15s}
.gh-hp i b.low{background:linear-gradient(90deg,#c41414,#ff5a4a)}
.gh-carry{margin-top:10px;display:inline-flex;align-items:center;gap:8px;padding:4px 10px;font:16px "Black Ops One",Impact,sans-serif;color:#ffc52e;background:rgba(0,0,0,.5);border:1px solid #ffc52e80}
.gh-prompt{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;font:700 19px Rajdhani,sans-serif;text-shadow:0 1px 4px #000}
.gh-prompt kbd{display:inline-block;padding:0 8px;margin-right:6px;border:1px solid #fff;border-radius:4px;background:#0008;font:700 16px Rajdhani,sans-serif}
.gh-prompt i{display:block;width:220px;height:5px;margin:8px auto 0;background:#fff3}.gh-prompt i b{display:block;height:100%;width:0;background:#ffc52e}
.gh-feed{position:absolute;left:50%;top:58%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px}
.gh-feed div{font:20px "Black Ops One",Impact,sans-serif;color:#fff;text-shadow:0 2px 4px #000;animation:ghf 1.4s forwards}
.gh-feed div.h{color:#ffc52e}
@keyframes ghf{0%{transform:scale(1.4);opacity:0}12%{transform:scale(1);opacity:1}75%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.gh-vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(160,0,0,.75) 100%);opacity:0}
.gh-flash{position:absolute;inset:0;background:#ff0000;opacity:0}
.gh-dirs,.gh-dets{position:absolute;left:50%;top:50%;width:0;height:0}
.gh-dirs i{position:absolute;left:-70px;top:-150px;width:140px;height:40px;border-top:5px solid rgba(255,40,40,.95);border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:70px 150px;filter:drop-shadow(0 0 6px #f00)}
.gh-dets i{position:absolute;left:-22px;top:-120px;width:44px;height:14px;border-top:4px solid #fff;border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:22px 120px;filter:drop-shadow(0 0 3px #000)}
.gh-wp{position:absolute;left:0;top:0;transform:translate(-50%,-50%);text-align:center;font:700 14px Rajdhani,sans-serif;color:#ffc52e;text-shadow:0 1px 3px #000;white-space:nowrap}
.gh-wp:before{content:"";display:block;width:16px;height:16px;margin:0 auto 2px;border:2px solid #ffc52e;transform:rotate(45deg);box-shadow:0 0 8px #ffc52e80;background:#ffc52e30}
.gh-msg{position:absolute;left:0;right:0;top:28%;text-align:center;pointer-events:none}
.gh-msg b{display:block;font:clamp(28px,4.4vw,54px) "Black Ops One",Impact,sans-serif;color:#ffc52e;text-shadow:0 3px 0 #6a4600,0 10px 30px #000}
.gh-msg span{font:700 20px Rajdhani,sans-serif;text-shadow:0 2px 6px #000}
.gh-msg.show{animation:ghm 3.4s forwards}
@keyframes ghm{0%{opacity:0;transform:scale(1.15)}8%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.gh-pause{left:50%;top:50%;transform:translate(-50%,-50%);width:min(380px,90vw);text-align:center}
.gh-pause h2,.gh-over h2{margin:0 0 14px;font:38px "Black Ops One",Impact,sans-serif;color:#ffc52e}
.gh-over{left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,92vw);text-align:center}
.gh-over h2.bad{color:#ff5a4a}
.gh-over .sub{margin:-6px 0 16px;color:#ccc;font-size:17px}
.gh-over .gh-stats{grid-template-columns:repeat(3,1fr)}
.gh-pay{margin:4px 0 16px;font:22px "Black Ops One",Impact,sans-serif;color:#9cff7a}
.gh-x{position:absolute;right:14px;top:12px;z-index:9;width:40px;height:40px;border:1px solid #fff3;background:#0007;color:#fff;font-size:20px}
.gh-x:hover{background:#c41414}
.gh-lock{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);z-index:7;padding:10px 18px;background:#000b;border:1px solid #ffc52e;font:700 18px Rajdhani,sans-serif;letter-spacing:.06em}
`,document.head.appendChild(i)}function _d(i,e){let t=document.createElement("div");t.className="gh",i.appendChild(t),t.innerHTML=`<canvas></canvas>
  <div class="gh-hud" hidden>
    <div class="gh-vig"></div><div class="gh-flash"></div>
    <div class="gh-dirs"></div><div class="gh-dets"></div><div class="gh-wps"></div>
    <div class="gh-ch"><i></i><i></i><i></i><i></i><b></b></div><div class="gh-hm"></div>
    <div class="gh-obj"><small>${e("OBJECTIVE","OBIETTIVO")}</small><span></span><em></em></div>
    <div class="gh-top"><div class="gh-time">0:00</div><div class="gh-alarm" hidden>${e("ALARM \xB7 GET TO THE VAN","ALLARME \xB7 AL FURGONE")}</div></div>
    <div class="gh-hp"><small>${e("HEALTH","SALUTE")}</small><i><b></b></i><div class="gh-carry" hidden>\u{1F986} ${e("GOLDEN DUECK","DUECK D'ORO")}</div></div>
    <div class="gh-ammo"><div class="r"></div><div class="n">30<small>/120</small></div><div class="w"></div></div>
    <div class="gh-prompt" hidden><span></span><i><b></b></i></div>
    <div class="gh-feed"></div>
    <div class="gh-msg"><b></b><span></span></div>
  </div>
  <div class="gh-title" hidden><h1><small>${e("GOLDEN DUECK","IL DUECK D'ORO")}</small>${e("HEIST","COLPO")}</h1><p>${e("A quiet street, a nice house with a porch, and upstairs in the bonus room, the Golden Dueck. Private security is guarding it. Get in, take the duck, get back to the van.","Una via tranquilla, una bella casa col portico e, di sopra, il Dueck d'Oro. La sicurezza privata lo sorveglia. Entra, prendi il papero, torna al furgone.")}</p></div>
  <div class="gh-panel gh-menu" hidden></div>
  <div class="gh-panel gh-pause" hidden></div>
  <div class="gh-panel gh-over" hidden></div>
  <div class="gh-lock" hidden>${e("Click to play","Clicca per giocare")}</div>
  <button class="gh-x" title="${e("Back to the games","Torna ai giochi")}">\u2715</button>
  <div class="gh-load"><b>GOLDEN DUECK HEIST</b><i></i><span>${e("Building the house\u2026","Costruisco la casa\u2026")}</span></div>`;let n=s=>t.querySelector(s);return{root:t,canvas:n("canvas"),hud:n(".gh-hud"),title:n(".gh-title"),menu:n(".gh-menu"),pause:n(".gh-pause"),over:n(".gh-over"),load:n(".gh-load"),lock:n(".gh-lock"),x:n(".gh-x"),vig:n(".gh-vig"),flash:n(".gh-flash"),dirs:n(".gh-dirs"),dets:n(".gh-dets"),wps:n(".gh-wps"),ch:n(".gh-ch"),hm:n(".gh-hm"),obj:n(".gh-obj span"),objSub:n(".gh-obj em"),time:n(".gh-time"),alarm:n(".gh-alarm"),hp:n(".gh-hp i b"),carry:n(".gh-carry"),ammoN:n(".gh-ammo .n"),ammoW:n(".gh-ammo .w"),ammoR:n(".gh-ammo .r"),prompt:n(".gh-prompt"),promptT:n(".gh-prompt span"),promptB:n(".gh-prompt i b"),promptBar:n(".gh-prompt i"),feed:n(".gh-feed"),msg:n(".gh-msg")}}var Hi={ar:{name:['DK-47 "Golden Hour"',`DK-47 "Ora d'Oro"`],mag:30,res:120,max:240,rpm:640,auto:!0,dmg:34,head:120,hip:.03,ads:.0025,bloom:.011,recoil:.0105,reload:2.1,noise:38,fov:50},pistol:{name:["P9 Silenced","P9 Silenziata"],mag:12,res:48,max:96,rpm:400,auto:!1,dmg:40,head:120,hip:.02,ads:.002,bloom:.016,recoil:.02,reload:1.5,noise:3.5,fov:60}},Eh=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function UM(i,e){let t=!!i.it,n=(F,ee)=>t?ee:F,s=F=>t?F[1]:F[0],r=i.data();xd();let a=_d(e,n);await Eh(),await Eh();let o=r.gfx==="lo",c=new Ul({canvas:a.canvas,antialias:!1,powerPreference:"high-performance",stencil:!1});c.setPixelRatio(Math.min(devicePixelRatio||1,o?1:1.5)),c.outputColorSpace=un,c.toneMapping=Ss,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=Ms;let l=new ps;l.fog=new kr("#cbd8e4",90,330);let h=new Sn(74,1,.05,1e3);h.rotation.order="YXZ";let p=new G(-.48,.62,.62).normalize(),u=()=>{let F=new wa;F.scale.setScalar(900);let ee=F.material.uniforms;return ee.turbidity.value=3.2,ee.rayleigh.value=1.3,ee.mieCoefficient.value=.004,ee.mieDirectionalG.value=.82,ee.sunPosition.value.copy(p),F};{let F=u();F.material.fragmentShader=F.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 1.5 ) ), 1.0 );"),l.add(F)}let d=new dr(c);{let F=new ps;F.add(u());let ee=new ht(new $r(400,24),new Jn({color:"#55574a"}));ee.rotation.x=-Math.PI/2,ee.position.y=-2,F.add(ee),l.environment=d.fromScene(F,.02,.1,1e3).texture,l.environmentIntensity=.4}let f=new ar("#fff1dc",2.9);f.target.position.set(2,0,-3),f.position.copy(p).multiplyScalar(80).add(f.target.position),f.castShadow=!0,f.shadow.mapSize.set(o?2048:4096,o?2048:4096),Object.assign(f.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:10,far:170}),f.shadow.camera.updateProjectionMatrix(),f.shadow.bias=-3e-4,f.shadow.normalBias=.03,f.shadow.radius=o?1:2.5,l.add(f,f.target);let y=new rr("#d6e6ff","#7a6e5e",.3);l.add(y);let m=hd(l,o);await Eh(),ud(l,m,o?0:26e3);let g=pd(m),M=fd();M.position.copy(m.van),l.add(M),m.boxes.push({x0:m.van.x-2.75,y0:0,z0:m.van.z-1.05,x1:m.van.x+3.25,y1:2.4,z1:m.van.z+1.05,P:!0,R:!0,on:!0});let I=dd();I.visible=!1,I.rotation.y=Math.PI,l.add(I);let b={x0:8.5,y0:0,z0:40.3,x1:13.5,y1:2.3,z1:42.3,P:!0,R:!0,on:!1};m.boxes.push(b);let T=gd();T&&T.setMute(!!r.mute);let N=rd(),v=sd(),P=ad(),_=[];function A(F,ee){let fe=new Ct;F==="med"?(fe.box(.36,.22,.26,"#f2f2f2",0,.11,0),fe.box(.2,.06,.262,"#d01818",0,.12,0),fe.box(.06,.2,.262,"#d01818",0,.11,0),fe.box(.12,.03,.04,"#333",0,.235,0)):(fe.box(.4,.22,.2,"#4a5530",0,.11,0),fe.box(.12,.03,.05,"#222",0,.235,0),fe.box(.3,.06,.202,"#c9a23a",0,.13,0));let ve=fe.mesh(new Xt({vertexColors:!0,roughness:.5,emissive:"#222",emissiveIntensity:.3}));ve.position.copy(ee),ve.castShadow=!0,l.add(ve);let We=new Zi(new Ni({map:P,color:F==="med"?"#ff6060":"#ffd060",blending:oi,depthWrite:!1,opacity:.5}));We.scale.set(.9,.9,.9),We.position.y=.2,ve.add(We);let Oe={kind:F,mesh:ve,p:ee.clone(),on:!0};return _.push(Oe),Oe}let B=600,E=[],q=new Ui(new Jt(1,1,1),new Jn({color:"#fff"}),B);q.instanceColor=new Ki(new Float32Array(B*3),3),q.count=0,q.frustumCulled=!1,l.add(q);let k=new At,z=new fn,H=new G,X=new G,J=new tt,W=new yn;function Q(F,ee,fe,ve,We,Oe=3,Ze=.6,vt=9,je=.03,Je=0,it=1,bt=0){for(let hn=0;hn<ve&&E.length<B;hn++)E.push({x:F,y:ee,z:fe,vx:Ut(-1,1)*Oe+Je*Oe,vy:Ut(-.3,1)*Oe+it*Oe*.6,vz:Ut(-1,1)*Oe+bt*Oe,t:0,life:Ze*Ut(.6,1.3),c:_r(We),g:vt,s:je*Ut(.5,1.5),r:Ut(0,6)})}let ae=[],Se=new tn(.09,.09),Pe=new Jn({map:v,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function re(F,ee,fe,ve,We,Oe){let Ze=ae.length<140?null:ae.shift();Ze||(Ze=new ht(Se,Pe),l.add(Ze)),Ze.position.set(F+ve*.004,ee+We*.004,fe+Oe*.004),Ze.lookAt(F+ve,ee+We,fe+Oe),Ze.rotateZ(Math.random()*6);let vt=Ut(.7,1.2);Ze.scale.set(vt,vt,vt),ae.push(Ze)}let Me=[],De=new ri(.008,.008,1,4,1,!0);De.rotateX(Math.PI/2);let $e=new Jn({color:"#ffe7a8",transparent:!0,opacity:.85,blending:oi,depthWrite:!1});function Le(F,ee){let fe=Me.find(We=>We.life<=0);fe||(fe={mesh:new ht(De,$e),life:0},l.add(fe.mesh),Me.push(fe));let ve=F.distanceTo(ee);fe.mesh.position.copy(F).lerp(ee,.5),fe.mesh.lookAt(ee),fe.mesh.scale.set(1,1,ve),fe.mesh.visible=!0,fe.life=.06}let Xe=new vs("#ffc070",0,9,1.6);l.add(Xe);let Be=new ps;Be.environment=l.environment,Be.environmentIntensity=.6;let He=new Sn(58,1,.01,10),rt=new rr("#dfe9ff","#4a4030",1.2),nt=new ar("#fff0d8",2.2);nt.position.set(-.6,1,.4),Be.add(rt,nt);let me=new Xt({vertexColors:!0,roughness:.42,metalness:.55}),Ie=new Xt({vertexColors:!0,roughness:.75,metalness:0});function Te(F,ee,fe,ve,We){let Oe=new G().subVectors(fe,ee),Ze=Oe.length(),vt=new fn().setFromUnitVectors(new G(0,1,0),Oe.normalize()),je=new yn().setFromQuaternion(vt);F.cap(ve,Ze,We,(ee.x+fe.x)/2,(ee.y+fe.y)/2,(ee.z+fe.z)/2,je.x,je.y,je.z)}let Ae=(F,ee,fe)=>new G(F,ee,fe);function Fe(){let F=new Ht,ee=new Ct,fe="#2a2c30",ve="#1b1d20",We="#d6a521";ee.box(.07,.1,.46,fe,0,0,-.08),ee.box(.075,.082,.3,ve,0,-.005,-.44),ee.box(.077,.014,.24,We,0,.022,-.44),ee.box(.077,.014,.24,We,0,-.032,-.44),ee.cyl(.013,.013,.24,"#111",0,.005,-.7,10,Math.PI/2),ee.cyl(.021,.021,.075,"#161616",0,.005,-.83,10,Math.PI/2),ee.box(.046,.13,.06,ve,0,-.1,.06,-.35),ee.box(.05,.1,.24,ve,0,-.02,.27),ee.box(.055,.13,.025,"#111",0,-.025,.4),ee.box(.035,.016,.12,"#111",0,.057,-.1),ee.box(.052,.008,.09,"#141414",0,.117,-.1);for(let hn of[-1,1])ee.box(.008,.06,.09,"#141414",hn*.022,.088,-.1);ee.box(.06,.015,.3,"#151515",0,.055,-.4),ee.box(.012,.02,.04,"#111",.04,.02,-.02),ee.sph(.0035,"#ff1a1a",0,.09,-.12,1,1,1,6);let Oe=ee.mesh(me);F.add(Oe);let Ze=new ht(new An(.0022,8,6),new Jn({color:"#ff2a2a"}));Ze.position.set(0,.09,-.105),F.add(Ze);let vt=new Ct;vt.box(.048,.2,.085,"#232323",0,-.1,0,.18),vt.box(.05,.02,.09,We,0,-.19,.02,.18);let je=vt.mesh(me);je.position.set(0,-.04,-.17),F.add(je);let Je=new Ct,it="#24282c",bt="#1a1a1a";return Je.box(.06,.08,.1,bt,.005,-.1,.06),Te(Je,Ae(.01,-.13,.1),Ae(.16,-.32,.38),.045,it),Je.box(.07,.05,.12,bt,-.012,-.06,-.47),Te(Je,Ae(-.02,-.08,-.43),Ae(-.22,-.32,-.12),.045,it),F.add(Je.mesh(Ie)),{g:F,mag:je,magHome:je.position.clone(),muzzle:Ae(0,.005,-.87),hip:Ae(.17,-.2,-.44),adsP:Ae(0,-.09,-.33),eject:Ae(.04,.02,-.04)}}function ct(){let F=new Ht,ee=new Ct,fe="#26282b";ee.box(.032,.036,.19,"#2e3034",0,.022,-.05),ee.box(.03,.028,.17,fe,0,-.008,-.04),ee.box(.03,.11,.05,"#1c1c1c",0,-.07,.035,-.22),ee.cyl(.017,.017,.17,"#141414",0,.022,-.23,12,Math.PI/2),ee.box(.006,.012,.006,"#ddd",0,.046,-.13);for(let vt of[-1,1])ee.box(.006,.012,.008,"#ddd",vt*.008,.046,.03);ee.box(.004,.004,.004,"#e8c040",0,.053,-.13);let ve=ee.mesh(me);F.add(ve);let We=new Ct,Oe="#24282c",Ze="#1a1a1a";return We.box(.05,.08,.08,Ze,.008,-.075,.04),We.box(.05,.07,.07,Ze,-.02,-.08,.03),Te(We,Ae(.01,-.1,.07),Ae(.15,-.3,.34),.042,Oe),Te(We,Ae(-.02,-.1,.06),Ae(-.17,-.31,.3),.042,Oe),F.add(We.mesh(Ie)),{g:F,mag:null,muzzle:Ae(0,.022,-.32),hip:Ae(.15,-.16,-.36),adsP:Ae(0,-.047,-.3),eject:Ae(.03,.03,-.03)}}function Ge(){let F=new Ht,ee=new Ct;ee.box(.02,.03,.11,"#1a1a1a",0,0,.02),ee.box(.004,.035,.17,"#d8dde2",0,.006,-.12),ee.box(.03,.012,.01,"#555",0,0,-.035);let fe=new Ct;return fe.box(.05,.07,.08,"#1a1a1a",0,-.01,.03),Te(fe,Ae(0,-.03,.06),Ae(.12,-.25,.32),.042,"#24282c"),F.add(ee.mesh(me),fe.mesh(Ie)),F.visible=!1,F}let st={ar:Fe(),pistol:ct()},ft=Ge(),mt=new Ht;Be.add(mt),mt.add(st.ar.g,st.pistol.g,ft);let $=new Zi(new Ni({map:N,blending:oi,depthWrite:!1,transparent:!0}));$.visible=!1,mt.add($);let zt=[],xt=new ri(.0045,.0045,.022,6),Dt=new Xt({color:"#d8a23a",metalness:1,roughness:.3}),Ne=new nn(1,1,{type:pn,samples:o?0:4}),Lt=new kl(c,Ne),Qe=new Ra(l,h),et=new Ra(Be,He);et.clear=!1,et.clearDepth=!0,Lt.addPass(Qe),Lt.addPass(et);let O=new gr(new ye(256,256),.22,.5,2.6);o||Lt.addPass(O),Lt.addPass(new Hl);function S(){let F=a.root.clientWidth||innerWidth,ee=a.root.clientHeight||innerHeight;c.setSize(F,ee,!1),Lt.setSize(F,ee),h.aspect=He.aspect=F/ee,h.updateProjectionMatrix(),He.updateProjectionMatrix()}let te=new ResizeObserver(S);te.observe(a.root),S();let D={x:0,y:0,z:0,vx:0,vz:0,vy:0,yaw:0,pitch:0,ground:!0,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,inside:!1},L=null,xe=md(l,m,g,{accuracy:()=>1,shoot(F,ee,fe,ve){if(!L||ge!=="play")return;let We=Xn(-Math.sin(qn(D.yaw+Math.PI,Math.atan2(F.x-D.x,F.z-D.z))),-1,1)*.8;T&&T.enemyShot(ve,We,D.inside);let Oe=new G(D.x,D.y+D.eye-.35,D.z);ee||(Oe.x+=Ut(-.9,.9),Oe.y+=Ut(-.5,.7),Oe.z+=Ut(-.9,.9),ve<25&&Math.random()<.5&&T&&T.whiz(We));let Ze=Oe.clone().sub(fe),vt=Ze.length();Ze.divideScalar(vt);let je=g.ray(fe.x,fe.y,fe.z,Ze.x,Ze.y,Ze.z,vt,"R");if(je){let Je=fe.x+Ze.x*je.t,it=fe.y+Ze.y*je.t,bt=fe.z+Ze.z*je.t;Le(fe,new G(Je,it,bt)),re(Je,it,bt,je.nx,je.ny,je.nz),Q(Je,it,bt,4,["#bbb","#888"],1.5,.4,6,.025,je.nx,je.ny,je.nz);return}qe(fe,Ze,vt),Le(fe,Oe),ee&&gi(7+Math.random()*3,F)},died(F,ee,fe){L.kills++,ee&&L.heads++,fe==="knife"&&L.knives++,ei(ee?n("HEADSHOT","COLPO ALLA TESTA")+" +150":fe==="knife"?n("SILENT TAKEDOWN","ELIMINAZIONE SILENZIOSA")+" +150":n("ELIMINATED","ELIMINATO")+" +100",ee||fe==="knife"),L.score+=ee||fe==="knife"?150:100,Ti(!0),T&&T.kill();let ve=new Ct;ve.box(.05,.18,.09,"#222",0,.045,0,0,0,Math.PI/2),ve.box(.052,.03,.092,"#d6a521",.08,.045,0,0,0,Math.PI/2);let We=ve.mesh(new Xt({vertexColors:!0,roughness:.4,metalness:.4,emissive:"#3a2a00"}));We.position.set(F.x+Math.sin(F.yaw)*.6,F.y+.02,F.z+Math.cos(F.yaw)*.6),l.add(We),_.push({kind:"mag",mesh:We,p:We.position.clone(),on:!0})},spotted(F,ee){L&&(L.spotted||(L.spotted=!0,ei(n("SPOTTED!","SCOPERTO!"),!1,!0)),T&&T.spotted())},shout(F){let ee=Xn(-Math.sin(qn(D.yaw+Math.PI,Math.atan2(F.x-D.x,F.z-D.z))),-1,1);T&&T.shout(ee)},heard(){},doorOpened(){}},N),_e={},he=!1,de=!1,Ee=!1,V=0,pe=0,x=(F,ee)=>{if(ge!=="play"){ee&&F.code;return}_e[F.code]=ee,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(F.code)&&F.preventDefault(),ee&&(F.code==="KeyR"&&K(),F.code==="Digit1"&&w("ar"),F.code==="Digit2"&&w("pistol"),(F.code==="KeyV"||F.code==="KeyF")&&St(),F.code==="KeyC"&&ne(),F.code==="KeyP"&&$n(),F.code==="KeyM"&&(r.mute=!r.mute,T&&T.setMute(r.mute),i.save()))},R=F=>x(F,!0),C=F=>x(F,!1),U=F=>{Ee&&ge==="play"&&!be&&(V+=F.movementX||0,pe+=F.movementY||0)},Z=F=>{ge!=="play"||be||(T&&T.resume(),Ee||oe(),F.button===0&&(he=!0),F.button===2&&(de=!0))},j=F=>{F.button===0&&(he=!1),F.button===2&&(de=!1)},Y=F=>{ge==="play"&&Ee&&w(L.cur==="ar"?"pistol":"ar")},ue=F=>F.preventDefault(),ce=()=>{Ee=document.pointerLockElement===a.canvas,a.lock.hidden=Ee||ge!=="play"||be,!Ee&&ge==="play"&&!be&&$n()};addEventListener("keydown",R),addEventListener("keyup",C),addEventListener("mousemove",U),a.canvas.addEventListener("mousedown",Z),addEventListener("mouseup",j),a.canvas.addEventListener("wheel",Y,{passive:!0}),a.root.addEventListener("contextmenu",ue),document.addEventListener("pointerlockchange",ce);function oe(){try{let F=a.canvas.requestPointerLock({unadjustedMovement:!0});F&&F.catch&&F.catch(()=>{try{a.canvas.requestPointerLock()}catch{}})}catch{try{a.canvas.requestPointerLock()}catch{}}}let ge="menu",be=!1,Re=0,_t=performance.now(),Mt=0,$t=0,gt=0,Zt=[];function ln(){for(let F of m.glass)F.broken=!1,F.mesh.visible=!0;m.slider.broken=!1,m.slider.block.on=!0,m.doorOpen=!1,m.doorBox.on=!0,m.door.rotation.y=0,m.duckRoot.visible=!0,m.duckRoot.userData.case.visible=!0;for(let F of xe.list)l.remove(F.m.root);xe.list.length=0;for(let F of m.guards)xe.spawn(F[0],F[1],F[2],F[3],F[4]);xe.setAlarm(!1,D);for(let F of _)l.remove(F.mesh);_.length=0,m.medkits.forEach(F=>A("med",F)),m.ammo.forEach(F=>A("ammo",F));for(let F of ae)l.remove(F);ae.length=0,E.length=0,I.visible=!1,b.on=!1,Object.assign(D,{x:m.spawn.x,y:0,z:m.spawn.z,vx:0,vz:0,vy:0,yaw:-.08,pitch:.02,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,ground:!0}),L={t:0,stage:0,kills:0,heads:0,knives:0,shots:0,hits:0,score:0,spotted:!1,cur:"ar",ammo:{ar:{mag:Hi.ar.mag,res:Hi.ar.res},pistol:{mag:Hi.pistol.mag,res:Hi.pistol.res}},fireCD:0,reload:0,swap:0,ads:0,bloom:0,kick:0,recoilDebt:0,knife:0,use:0,useKind:null,lastHurt:-9,stepD:0,bob:0,swayX:0,swayY:0,suvT:-1,radioT:0,heartT:0,alarm:!1,grabT:0,done:!1,lowAmmo:!1},Zt.length=0,a.dirs.innerHTML="",a.feed.innerHTML="",st.ar.g.visible=!0,st.pistol.g.visible=!1,rn()}function rn(){let F=L.stage;a.obj.textContent=F===0?n("Break into the house","Entra in casa"):F===1?n("Find the Golden Dueck","Trova il Dueck d'Oro"):n("Get back to the van!","Torna al furgone!"),a.objSub.textContent=F===0?n("Pick the front door lock, shoot out the back slider, or try the open garage.","Scassina la porta, spara alla vetrata sul retro o prova il garage aperto."):F===1?n("It's upstairs, in the bonus room.","\xC8 di sopra, nella stanza dei giochi."):n("Security is calling in backup. Move!","La sicurezza chiama rinforzi. Muoviti!")}function On(){ln(),ge="play",be=!1,a.menu.hidden=!0,a.title.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.hud.hidden=!1,a.root.classList.add("play"),a.x.hidden=!0,T&&T.resume(),oe(),os(n("GOLDEN DUECK HEIST","IL COLPO DEL DUECK D'ORO"),n("Get in. Get the duck. Get out.","Entra. Prendi il papero. Esci."))}function $n(){if(!(ge!=="play"||be)){be=!0,he=de=!1;for(let F in _e)_e[F]=!1;document.pointerLockElement&&document.exitPointerLock(),a.pause.hidden=!1,a.lock.hidden=!0,a.x.hidden=!1,a.pause.innerHTML=`<h2>${n("PAUSED","IN PAUSA")}</h2><button class="gh-go" data-a="resume">${n("RESUME","RIPRENDI")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn" data-a="restart">${n("Restart","Ricomincia")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button><button class="gh-btn" data-a="quit">${n("Quit","Esci")}</button></div>`}}function Mn(){be=!1,a.pause.hidden=!0,a.x.hidden=!0,_t=performance.now(),oe()}function pi(){ge="menu",be=!1,a.hud.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.lock.hidden=!0,a.title.hidden=!1,a.menu.hidden=!1,a.x.hidden=!1,a.root.classList.remove("play"),document.pointerLockElement&&document.exitPointerLock();let F=r.best?Bn(r.best):"\u2014";a.menu.innerHTML=`<div class="gh-stats"><div><small>${n("Heists","Colpi")}</small><b>${r.wins||0}</b></div><div><small>${n("Best time","Record")}</small><b>${F}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${r.kills||0}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${r.heads||0}</b></div></div>
      <button class="gh-go" data-a="play">${n("START THE HEIST","INIZIA IL COLPO")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn ${r.gfx!=="lo"?"on":""}" data-a="gfx">${r.gfx==="lo"?n("Graphics: fast","Grafica: veloce"):n("Graphics: high","Grafica: alta")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button></div>
      <div class="gh-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${n("move","muoviti")} \xB7 ${n("mouse","mouse")} ${n("look","guarda")} \xB7 <kbd>click</kbd> ${n("shoot","spara")} \xB7 <kbd>right-click</kbd>/<kbd>Q</kbd> ${n("aim","mira")}<br><kbd>R</kbd> ${n("reload","ricarica")} \xB7 <kbd>1</kbd><kbd>2</kbd> ${n("rifle / silenced pistol","fucile / pistola silenziata")} \xB7 <kbd>V</kbd> ${n("knife","coltello")} \xB7 <kbd>E</kbd> ${n("use","usa")}<br><kbd>C</kbd> ${n("crouch","accovacciati")} \xB7 <kbd>Shift</kbd> ${n("sprint","corri")} \xB7 <kbd>Space</kbd> ${n("jump","salta")} \xB7 <kbd>Esc</kbd> ${n("pause","pausa")}<br>${n("The rifle is loud and brings everyone running. The pistol is silenced. A knife from behind is silent too.","Il fucile \xE8 rumoroso e attira tutti. La pistola \xE8 silenziata. Anche il coltello alle spalle \xE8 silenzioso.")}</div>`}let Bn=F=>(F=Math.round(F),Math.floor(F/60)+":"+String(F%60).padStart(2,"0"));function Nn(F){if(ge!=="play")return;ge="over",L.done=!0,he=de=!1;for(let vt in _e)_e[vt]=!1;document.pointerLockElement&&document.exitPointerLock(),T&&T.alarm(!1),T&&T.music(0),T&&(F?T.win():T.lose());let ee=F&&!L.spotted,fe=L.t,ve=F?30+L.kills*1.5+L.heads+L.knives+(ee?25:0)+Math.max(0,(300-fe)/12):L.kills*.6,We=ve>0?i.pay(ve):0;r.runs=(r.runs||0)+1,r.kills=(r.kills||0)+L.kills,r.heads=(r.heads||0)+L.heads,r.earned=(r.earned||0)+We;let Oe=!1;F&&(r.wins=(r.wins||0)+1,ee&&(r.ghosts=(r.ghosts||0)+1),(!r.best||fe<r.best)&&(r.best=Math.round(fe),Oe=!0)),i.save();let Ze=L.shots?Math.round(L.hits/L.shots*100):0;a.hud.hidden=!0,a.root.classList.remove("play"),a.over.hidden=!1,a.x.hidden=!1,a.lock.hidden=!0,a.over.innerHTML=`<h2 class="${F?"":"bad"}">${F?n("HEIST COMPLETE","COLPO RIUSCITO"):n("BUSTED","PRESO")}</h2>
      <p class="sub">${F?ee?n("In and out without anyone seeing you. A ghost.","Dentro e fuori senza farti vedere. Un fantasma."):n("The Golden Dueck is in the van. Drive!","Il Dueck d'Oro \xE8 nel furgone. Vai!"):n("Security got you. The duck stays in the house.","La sicurezza ti ha preso. Il papero resta in casa.")}</p>
      <div class="gh-stats"><div><small>${n("Time","Tempo")}</small><b>${Bn(fe)}${Oe?" \u2605":""}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${L.kills}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${L.heads}</b></div><div><small>${n("Accuracy","Precisione")}</small><b>${Ze}%</b></div><div><small>${n("Knife","Coltello")}</small><b>${L.knives}</b></div><div><small>${n("Score","Punti")}</small><b>${L.score+(F?1e3:0)}</b></div></div>
      ${We?`<div class="gh-pay">+ ${Th(i.fmt(We))} Duecks</div>`:""}
      <button class="gh-go" data-a="play">${F?n("DO IT AGAIN","ANCORA"):n("TRY AGAIN","RIPROVA")}</button>
      <div class="gh-row"><button class="gh-btn" data-a="menu">${n("Menu","Menu")}</button><button class="gh-btn" data-a="quit">${n("Back to the games","Torna ai giochi")}</button></div>`}a.root.addEventListener("click",F=>{let ee=F.target.closest("[data-a]");if(!ee||ee.tagName==="INPUT")return;let fe=ee.dataset.a;T&&T.resume(),fe==="play"?On():fe==="resume"?Mn():fe==="restart"?(a.pause.hidden=!0,On()):fe==="menu"?pi():fe==="quit"?i.close():fe==="mute"?(r.mute=!r.mute,T&&T.setMute(r.mute),i.save(),ee.textContent=r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")):fe==="gfx"&&(r.gfx=r.gfx==="lo"?"hi":"lo",i.save(),ee.textContent=r.gfx==="lo"?n("Graphics: fast (next time)","Grafica: veloce (alla prossima)"):n("Graphics: high (next time)","Grafica: alta (alla prossima)"),ee.classList.toggle("on",r.gfx!=="lo"))}),a.root.addEventListener("input",F=>{F.target.dataset.a==="sens"&&(r.sens=+F.target.value,i.save())}),a.lock.addEventListener("click",()=>oe()),a.x.onclick=()=>i.close();let mi=0;function Ti(F){a.hm.classList.toggle("k",!!F),a.hm.style.opacity=1,mi=.18}function ei(F,ee,fe){let ve=document.createElement("div");for(ve.textContent=F,ee&&(ve.className="h"),fe&&(ve.style.color="#ff5a4a"),a.feed.appendChild(ve),setTimeout(()=>ve.remove(),1500);a.feed.children.length>4;)a.feed.firstChild.remove()}function os(F,ee){a.msg.querySelector("b").textContent=F,a.msg.querySelector("span").textContent=ee,a.msg.classList.remove("show"),a.msg.offsetWidth,a.msg.classList.add("show")}function gi(F,ee){if(!D.alive)return;D.hp-=F,L.lastHurt=Mt,gt=Math.min(1,gt+.35),a.flash.style.opacity=.25,T&&Math.random()<.4&&T.hurt();let fe=document.createElement("i");a.dirs.appendChild(fe),Zt.push({el:fe,x:ee.x,z:ee.z,t:1.2}),D.hp<=0&&(D.hp=0,D.alive=!1,setTimeout(()=>Nn(!1),1300),os(n("DOWN","A TERRA"),""))}let ls=()=>Hi[L.cur],Gi=()=>L.ammo[L.cur];function w(F){!L||L.cur===F||L.swap>0||ge!=="play"||(L.cur=F,L.swap=.45,L.reload=0,T&&T.swap())}function K(){let F=ls(),ee=Gi();L.reload>0||L.swap>0||ee.mag>=F.mag||ee.res<=0||(L.reload=F.reload,T&&T.reload(F.reload/2))}function le(){let F=ls(),ee=Gi(),fe=Math.min(F.mag-ee.mag,ee.res);ee.mag+=fe,ee.res-=fe}function ne(){D.crouch?g.ceilingAt(D.x,D.z,.3,D.y+1.2)>D.y+1.78&&(D.crouch=!1):D.crouch=!0}function ie(F,ee,fe,ve,We,Oe,Ze){let vt=1/(ve||1e-12),je=1/(We||1e-12),Je=1/(Oe||1e-12),it=(Ze.x0-F)*vt,bt=(Ze.x1-F)*vt;it>bt&&([it,bt]=[bt,it]);let hn=(Ze.y0-ee)*je,Pt=(Ze.y1-ee)*je;hn>Pt&&([hn,Pt]=[Pt,hn]),it=Math.max(it,hn),bt=Math.min(bt,Pt);let Ot=(Ze.z0-fe)*Je,Vt=(Ze.z1-fe)*Je;return Ot>Vt&&([Ot,Vt]=[Vt,Ot]),it=Math.max(it,Ot),bt=Math.min(bt,Vt),bt>=it&&bt>=0?Math.max(0,it):-1}function Ue(F){if(F.broken)return;F.broken=!0,F.mesh.visible=!1,F.door&&(m.slider.broken=!0,m.slider.block.on=!1);let ee=F.center;Q(ee.x,ee.y,ee.z,40,["#cfe6f2","#ffffff","#9fc4d8"],2.2,1.2,10,.05),T&&T.glass(Math.hypot(ee.x-D.x,ee.z-D.z)),xe.noise(ee.x,ee.y,ee.z,F.door?16:12,"glass")}function qe(F,ee,fe){for(let ve of m.glass){if(ve.broken)continue;let We=ie(F.x,F.y,F.z,ee.x,ee.y,ee.z,ve.b);We>=0&&We<fe&&Ue(ve)}}let Ce=new G,ze=new G,Ke=new G;function dt(){let F=ls(),ee=Gi(),fe=st[L.cur];ee.mag--,L.fireCD=60/F.rpm,L.kick=1,L.shots++,T&&(L.cur==="ar"?T.rifle():T.pistol()),xe.noise(D.x,D.y,D.z,F.noise,"shot"),$.visible=!0,$.material.rotation=Math.random()*6;let ve=L.cur==="ar"?Ut(.16,.22):.09;$.scale.set(ve,ve,ve),L.flashT=.045,h.getWorldDirection(Ce),Xe.position.copy(h.position).addScaledVector(Ce,.8),Xe.intensity=L.cur==="ar"?26:6;let We=zt.find(jt=>jt.life<=0);We||(We={mesh:new ht(xt,Dt),life:0},mt.add(We.mesh),zt.push(We)),We.mesh.position.copy(fe.eject).applyMatrix4(fe.g.matrix),We.v=new G(Ut(.8,1.3),Ut(.9,1.4),Ut(0,.3)),We.life=.6,We.mesh.visible=!0,We.mesh.rotation.set(Ut(0,3),Ut(0,3),0);let Oe=Math.hypot(D.vx,D.vz),Ze=xr(F.hip,F.ads,L.ads)+L.bloom+(D.ground?0:.05)+Oe*(1-L.ads*.7)*.006-(D.crouch?.006:0);ze.set(1,0,0).applyQuaternion(h.quaternion),Ke.set(0,1,0).applyQuaternion(h.quaternion);let vt=Math.random()*6.283,je=Math.sqrt(Math.random())*Math.max(0,Ze),Je=Ce.clone().addScaledVector(ze,Math.cos(vt)*je).addScaledVector(Ke,Math.sin(vt)*je).normalize(),it=h.position,bt=g.ray(it.x,it.y,it.z,Je.x,Je.y,Je.z,200,"R"),hn=bt?bt.t:200,Pt=xe.rayHit(it.x,it.y,it.z,Je.x,Je.y,Je.z,hn),Ot=Pt?Pt.t:hn;if(qe(it,Je,Ot),Pt){L.hits++;let jt=it.x+Je.x*Pt.t,Cn=it.y+Je.y*Pt.t,zn=it.z+Je.z*Pt.t;Q(jt,Cn,zn,Pt.head?14:8,["#8a0a0a","#b01515","#5a0505"],1.6,.5,8,.03,-Je.x,-Je.y,-Je.z),xe.damage(Pt.g,Pt.head?F.head:F.dmg*Ut(.9,1.1),Pt.head,D,"gun")?Pt.head&&T&&T.head():(Ti(!1),T&&(Pt.head?T.head():T.hit()),L.score+=10)}else if(bt){let jt=it.x+Je.x*hn,Cn=it.y+Je.y*hn,zn=it.z+Je.z*hn;re(jt,Cn,zn,bt.nx,bt.ny,bt.nz),Q(jt,Cn,zn,6,["#d8d2c4","#a8a296","#6a665e"],1.8,.5,7,.03,bt.nx,bt.ny,bt.nz),Math.random()<.3&&Q(jt,Cn,zn,3,["#ffd27a","#fff2c0"],3,.18,4,.012,bt.nx,bt.ny,bt.nz),T&&Math.hypot(jt-D.x,zn-D.z)<20&&T.impact("wall")}if(L.cur==="ar"&&L.shots%2===0){let jt=new G().copy(fe.muzzle).applyMatrix4(fe.g.matrix),Cn=h.position.clone().addScaledVector(Ce,.6).addScaledVector(ze,.12).addScaledVector(Ke,-.1);Le(Cn,it.clone().addScaledVector(Je,Math.min(Ot,60)))}L.bloom=Math.min(.08,L.bloom+F.bloom);let Vt=F.recoil*(1-L.ads*.35)*(D.crouch?.75:1);D.pitch+=Vt,L.recoilDebt+=Vt,D.yaw+=Ut(-1,1)*F.recoil*.3}function St(){if(!L||L.knife>0||L.reload>0||ge!=="play")return;L.knife=.55,T&&T.knife(),h.getWorldDirection(Ce);let F=null,ee=2.1;for(let fe of xe.list){if(fe.state==="dead")continue;let ve=fe.x-D.x,We=fe.z-D.z,Oe=Math.hypot(ve,We);Oe>ee||Math.abs(fe.y-D.y)>1||Math.acos(Xn((ve*Ce.x+We*Ce.z)/(Oe*Math.hypot(Ce.x,Ce.z)||1),-1,1))>.7||(F=fe,ee=Oe)}if(F){let fe=Math.abs(qn(F.yaw,Math.atan2(D.x-F.x,D.z-F.z)))>1.9,ve=F.state!=="combat"||fe;setTimeout(()=>{if(F.state==="dead"||!L||L.done)return;let We=xe.damage(F,ve?999:60,!1,D,"knife");Q(F.x,F.y+1.2,F.z,10,["#8a0a0a","#b01515"],1.5,.5,8,.03),We?L.score+=50:Ti(!1)},140)}for(let fe of m.glass)if(!fe.broken&&fe.center.distanceTo(h.position)<1.6){Ue(fe);break}xe.noise(D.x,D.y,D.z,1.5,"knife")}let Ye=new G;function Tt(F){if(Mt+=F,m.update(F,Mt),ge==="play"&&!be)Qt(F);else if(ge!=="play"){$t+=F*.05;let fe=Math.sin($t)*.9,ve=31;h.position.set(1.5+Math.sin(fe)*ve,7.5+Math.sin($t*.7)*1.2,-3+Math.cos(fe)*ve),h.lookAt(1.5,3.6,-4),h.fov=50,h.updateProjectionMatrix(),xe.update(F,{x:0,y:-50,z:200,alive:!1,eye:1.6,speed:0},Mt)}let ee=0;for(let fe=E.length-1;fe>=0;fe--){let ve=E[fe];if(ve.t+=F,ve.t>=ve.life){E.splice(fe,1);continue}ve.vy-=ve.g*F,ve.x+=ve.vx*F,ve.y+=ve.vy*F,ve.z+=ve.vz*F,ve.vx*=.97,ve.vz*=.97,ve.y<.01&&(ve.y=.01,ve.vy*=-.3,ve.vx*=.6,ve.vz*=.6);let We=1-ve.t/ve.life,Oe=ve.s*(.4+We*.6);W.set(ve.r+ve.t*5,ve.r,0),z.setFromEuler(W),k.compose(H.set(ve.x,ve.y,ve.z),z,X.set(Oe,Oe,Oe)),q.setMatrixAt(ee,k),q.setColorAt(ee,J.set(ve.c)),ee++}q.count=ee,ee&&(q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0);for(let fe of Me)fe.life>0&&(fe.life-=F,fe.life<=0&&(fe.mesh.visible=!1));Xe.intensity>0&&(Xe.intensity=Math.max(0,Xe.intensity-F*600));for(let fe of _)fe.on&&(fe.mesh.rotation.y+=F*1.5);m.duckRoot.visible&&(m.duckRoot.rotation.y+=F*.6,m.duckRoot.position.y=we+1.12+Math.sin(Mt*1.4)*.015)}function Qt(F){L.t+=F;let ee=ls(),fe=Gi(),ve=st[L.cur],We=(r.sens||1)*.0021*(1-L.ads*.45);D.yaw-=V*We,D.pitch-=pe*We,L.swayX+=V*25e-5,L.swayY+=pe*25e-5,V=pe=0;let Oe=(_e.ArrowLeft?1:0)-(_e.ArrowRight?1:0),Ze=(_e.ArrowUp?1:0)-(_e.ArrowDown?1:0);if(D.yaw+=Oe*F*2.2*(r.sens||1),D.pitch+=Ze*F*1.6*(r.sens||1),!he||fe.mag===0){let at=Math.min(L.recoilDebt,L.recoilDebt*F*7+F*.01);D.pitch-=at,L.recoilDebt-=at}if(D.pitch=Xn(D.pitch,-1.45,1.45),D.alive){let at=(_e.KeyW?1:0)-(_e.KeyS?1:0),Na=(_e.KeyD?1:0)-(_e.KeyA?1:0),As=_e.ShiftLeft&&at>0&&!D.crouch&&L.ads<.3&&L.reload<=0,Ua=D.crouch?2.2:L.ads>.5?2.7:As?6.6:4.4,vd=-Math.sin(D.yaw),yd=-Math.cos(D.yaw),Md=Math.cos(D.yaw),bd=-Math.sin(D.yaw),Yl=vd*at+Md*Na,$l=yd*at+bd*Na,Zl=Math.hypot(Yl,$l);Zl>0&&(Yl/=Zl,$l/=Zl);let Rh=D.ground?12:2.5;D.vx+=(Yl*Ua-D.vx)*Math.min(1,F*Rh),D.vz+=($l*Ua-D.vz)*Math.min(1,F*Rh),_e.Space&&D.ground&&(D.vy=5.4,D.ground=!1,D.crouch&&ne()),D.sprint=As}else D.vx*=.9,D.vz*=.9;let vt=D.x,je=D.z;D.x+=D.vx*F,D.z+=D.vz*F,g.collide(D,.32,D.h),D.vy-=17*F;let Je=D.y+D.vy*F,it=g.groundAt(D.x,D.z,.26,D.y);if(D.vy>0){let at=g.ceilingAt(D.x,D.z,.3,D.y+.3);Je+D.h>at&&(Je=at-D.h,D.vy=0)}Je<=it||D.ground&&D.vy<=0&&D.y-it<.48?(!D.ground&&D.vy<-5&&T&&T.land(),it>D.y+.02&&(D.eyeS-=it-D.y),D.y=it,D.vy=0,D.ground=!0):(D.y=Je,D.ground=!1),D.speed=Math.hypot(D.x-vt,D.z-je)/F;let bt=D.crouch?1.15:1.75;if(D.h+=(bt-D.h)*Math.min(1,F*12),D.eye=D.h-.13,D.eyeS+=(D.eye-D.eyeS)*Math.min(1,F*14),D.inside=m.inside(D),D.ground&&D.speed>.5&&(L.stepD+=D.speed*F,L.bob+=D.speed*F*1.9,L.stepD>(D.sprint?1.9:1.6))){L.stepD=0;let at=D.inside?D.y>2||D.x<-3&&D.z>-5?"carpet":"hard":D.z>34.4||D.x>-6&&D.x<-1&&D.z>2.8||D.x>15&&D.x<19.6?"hard":"grass";T&&T.step(at,D.sprint),D.sprint?xe.noise(D.x,D.y,D.z,7,"steps"):D.crouch||xe.noise(D.x,D.y,D.z,2.2,"steps")}L.fireCD-=F,L.knife-=F,L.bloom=Math.max(0,L.bloom-F*.12),L.kick*=Math.exp(-F*16),L.flashT>0&&(L.flashT-=F,L.flashT<=0&&($.visible=!1)),L.swap>0&&(L.swap-=F,st.ar.g.visible=L.cur==="ar"||L.swap>.22&&L.cur!=="ar",st.pistol.g.visible=!st.ar.g.visible),L.reload>0&&(L.reload-=F,L.reload<=0&&le());let hn=(de||_e.KeyQ)&&L.reload<=0&&L.swap<=0&&!D.sprint&&L.knife<=0&&D.alive;L.ads+=((hn?1:0)-L.ads)*Math.min(1,F*12),he&&D.alive&&L.fireCD<=0&&L.reload<=0&&L.swap<=0&&L.knife<=0&&!D.sprint&&(fe.mag>0?(dt(),ee.auto||(he=!1)):(T&&T.dry(),L.fireCD=.3,he=!1,K()));let Pt=null;!m.doorOpen&&D.z>-.2&&Math.hypot(D.x-m.frontDoor.x,D.z-m.frontDoor.z)<1.3&&(Pt={k:"door",need:2.2,txt:n("Hold <kbd>E</kbd> to pick the lock","Tieni premuto <kbd>E</kbd> per scassinare")}),L.stage<2&&Math.hypot(D.x-m.DUCK.x,D.z-m.DUCK.z)<1.9&&Math.abs(D.y-we)<.6&&(Pt={k:"duck",need:.9,txt:n("Hold <kbd>E</kbd> to take the Golden Dueck","Tieni premuto <kbd>E</kbd> per prendere il Dueck d'Oro")}),Pt&&_e.KeyE&&D.alive?(L.useKind!==Pt.k&&(L.useKind=Pt.k,L.use=0),L.use+=F,Pt.k==="door"&&Math.random()<F*9&&T&&T.pick(),L.use>=Pt.need&&(L.use=0,L.useKind=null,Bt(Pt.k),Pt=null)):(L.use=0,L.useKind=null),Pt?(a.prompt.hidden=!1,a.promptT._h!==Pt.txt&&(a.promptT.innerHTML=Pt.txt,a.promptT._h=Pt.txt),a.promptB.style.width=L.use/Pt.need*100+"%",a.promptBar.style.visibility=L.use>0?"visible":"hidden"):a.prompt.hidden=!0;for(let at of _)!at.on||Math.abs(at.p.y-D.y)>1||Math.hypot(at.p.x-D.x,at.p.z-D.z)>1.1||(at.kind==="med"&&D.hp<100?(D.hp=100,Ft(at),ei(n("+ HEALTH","+ SALUTE")),T&&T.heal()):at.kind==="ammo"?(L.ammo.ar.res=Math.max(L.ammo.ar.res,Hi.ar.max*.75|0),L.ammo.pistol.res=Math.max(L.ammo.pistol.res,Hi.pistol.max*.75|0),Ft(at),ei(n("+ AMMO","+ MUNIZIONI")),T&&T.pickup()):at.kind==="mag"&&(L.ammo.ar.res=Math.min(Hi.ar.max,L.ammo.ar.res+15),L.ammo.pistol.res=Math.min(Hi.pistol.max,L.ammo.pistol.res+6),Ft(at),T&&T.pickup()));if(L.stage===0&&D.inside&&(L.stage=1,rn()),L.stage===2&&Math.hypot(D.x-m.van.x,D.z-m.van.z)<4.2&&D.alive){Nn(!0);return}if(D.alive&&Mt-L.lastHurt>4.5&&D.hp<100&&(D.hp=Math.min(100,D.hp+F*22)),D.alive&&D.hp<35&&(L.heartT-=F,L.heartT<=0&&(L.heartT=.9,T&&T.heart())),L.suvT>=0){L.suvT+=F;let at=Xn(L.suvT/3.2,0,1),Na=1-Math.pow(1-at,3);if(I.visible=!0,I.position.set(xr(80,11,Na),0,41.3),at>=1&&!L.suvDone){L.suvDone=!0,b.on=!0;for(let As=0;As<4;As++){let Ua=xe.spawn(9+As*1.1,0,39.3,Math.PI,null);xe.toAlert(Ua,D.x,D.y,D.z,"alarm")}ei(n("BACKUP HAS ARRIVED","SONO ARRIVATI I RINFORZI"),!1,!0)}}L.alarm&&(L.radioT-=F,L.radioT<=0&&(L.radioT=3,xe.radio(D))),xe.update(F,D,Mt),gt=Math.max(0,gt-F*2.5);let Ot=D.ground?Math.min(1,D.speed/4.4)*(1-L.ads*.85):0;h.position.set(D.x,D.y+D.eyeS+Math.abs(Math.cos(L.bob))*.045*Ot-.02*Ot,D.z),h.rotation.set(D.pitch+(Math.random()-.5)*gt*.02,D.yaw+(Math.random()-.5)*gt*.02,0);let Vt=xr(74,ee.fov,L.ads)+(D.sprint?4:0);Math.abs(h.fov-Vt)>.05&&(h.fov+=(Vt-h.fov)*Math.min(1,F*14),h.updateProjectionMatrix()),He.fov=xr(58,44,L.ads),He.updateProjectionMatrix(),c.toneMappingExposure+=((D.inside?1.12:.92)-c.toneMappingExposure)*Math.min(1,F*2),rt.intensity=D.inside?.55:1.15,nt.intensity=D.inside?.6:2.2,L.swayX*=Math.exp(-F*10),L.swayY*=Math.exp(-F*10);let jt=ve.hip.clone().lerp(ve.adsP,L.ads),Cn=Math.sin(L.bob)*.012*Ot,zn=-Math.abs(Math.cos(L.bob))*.01*Ot,ql=D.sprint?1:0;L.sprintK=(L.sprintK||0)+(ql-(L.sprintK||0))*Math.min(1,F*8);let yr=0;if(L.reload>0){let at=1-L.reload/ee.reload;yr=Math.sin(Math.min(1,at)*Math.PI)}let wh=0;L.swap>0&&(wh=Math.sin((1-L.swap/.45)*Math.PI));let Ah=0;if(L.knife>0&&(Ah=Math.sin((1-L.knife/.55)*Math.PI)),ve.g.position.set(jt.x+Cn-L.swayX*(1-L.ads*.8)+L.sprintK*.03,jt.y+zn+L.swayY*(1-L.ads*.8)-yr*.06-wh*.25-Ah*.2-L.sprintK*.03,jt.z+L.kick*(L.cur==="ar"?.045:.03)*(1-L.ads*.4)),ve.g.rotation.set(L.kick*.06*(1-L.ads*.6)+yr*.3-L.sprintK*.25,L.sprintK*.6+yr*.15,yr*.5+L.sprintK*.15),ve.mag&&(ve.mag.position.copy(ve.magHome),L.reload>0)){let at=1-L.reload/ee.reload;at>.15&&at<.6&&(ve.mag.position.y-=Math.min(1,(at-.15)/.15)*.25)}if(ve.g.updateMatrix(),$.position.copy(ve.muzzle).applyMatrix4(ve.g.matrix),ft.visible=L.knife>0,ft.visible){let at=1-L.knife/.55;ft.position.set(.18-at*.3,-.12+Math.sin(at*Math.PI)*.05,-.3-Math.sin(at*Math.PI)*.12),ft.rotation.set(-.3,.9-at*1.8,-.6+at*.4)}for(let at of zt)at.life>0&&(at.life-=F,at.v.y-=6*F,at.mesh.position.addScaledVector(at.v,F*.35),at.mesh.rotation.x+=F*20,at.life<=0&&(at.mesh.visible=!1));let Da=0;for(let at of xe.list){if(at.state==="combat"){Da=2;break}at.detect>.3&&at.state!=="dead"&&(Da=1)}L.alarm&&(Da=2),T&&T.music(Da),T&&T.tick(F,!D.inside),bn(F)}function Ft(F){F.on=!1,l.remove(F.mesh)}function Bt(F){if(F==="door"&&(m.openDoor(),T&&T.unlock(),ei(n("DOOR UNLOCKED","PORTA APERTA")),xe.noise(m.frontDoor.x,m.frontDoor.y,m.frontDoor.z,3,"door")),F==="duck"){L.stage=2,L.alarm=!0,m.duckRoot.visible=!1,m.duckRoot.userData.case.visible=!1,L.ghostSoFar=!L.spotted,T&&T.grab(),setTimeout(()=>T&&L&&!L.done&&T.alarm(!0),700),xe.setAlarm(!0,D),L.suvT=-1,setTimeout(()=>{L&&!L.done&&(L.suvT=0,T&&T.engine(Math.hypot(D.x-11,D.z-41)))},6e3),L.score+=500,os(n("YOU HAVE THE GOLDEN DUECK","HAI IL DUECK D'ORO"),n("The alarm is going off. Get to the van!","L'allarme suona. Corri al furgone!")),a.alarm.hidden=!1,a.carry.hidden=!1,rn();let ee=m.duckRoot.position;Q(ee.x,ee.y+.2,ee.z,30,["#ffd23f","#fff2a0","#ffb000"],2,.9,3,.03)}}let cn={},Ve=(F,ee,fe)=>{cn[ee]!==fe&&(cn[ee]=fe,F.innerHTML=fe)};function bn(F){let ee=ls(),fe=Gi();Ve(a.time,"time",Bn(L.t)),Ve(a.ammoN,"ammo",`${fe.mag}<small>/${fe.res}</small>`),a.ammoN.classList.toggle("low",fe.mag<=Math.ceil(ee.mag*.25)),Ve(a.ammoW,"wn",Th(s(ee.name))),Ve(a.ammoR,"ar",L.reload>0?n("RELOADING","RICARICA"):fe.mag===0&&fe.res>0?n("PRESS R","PREMI R"):fe.mag===0?n("NO AMMO","SENZA COLPI"):""),a.hp.style.width=D.hp+"%",a.hp.classList.toggle("low",D.hp<35),a.alarm.hidden=!L.alarm,a.carry.hidden=L.stage<2,a.vig.style.opacity=Xn((100-D.hp)/70,0,1)*.95;let ve=parseFloat(a.flash.style.opacity||0);ve>0&&(a.flash.style.opacity=Math.max(0,ve-F*1.6)),a.canvas.style.filter=D.hp<45?`saturate(${(.3+D.hp/45*.7).toFixed(2)})`:"";let We=Math.hypot(D.vx,D.vz),Ze=6+(xr(ee.hip,ee.ads,L.ads)+L.bloom+We*.006)*260,vt=1-L.ads*1.4,je=a.ch.children;je[0].style.top=-Ze-9+"px",je[1].style.top=Ze+"px",je[2].style.left=-Ze-9+"px",je[3].style.left=Ze+"px",a.ch.style.opacity=Math.max(0,vt),a.ch.style.display=D.sprint?"none":"",mi>0&&(mi-=F,mi<=0&&(a.hm.style.opacity=0));for(let Ot=Zt.length-1;Ot>=0;Ot--){let Vt=Zt[Ot];if(Vt.t-=F,Vt.t<=0){Vt.el.remove(),Zt.splice(Ot,1);continue}let jt=qn(D.yaw+Math.PI,Math.atan2(Vt.x-D.x,Vt.z-D.z));Vt.el.style.transform=`rotate(${-jt}rad)`,Vt.el.style.opacity=Math.min(1,Vt.t*1.5)}let Je="";for(let Ot of xe.list){if(Ot.state==="dead"||Ot.state==="combat"||Ot.detect<.05)continue;let Vt=qn(D.yaw+Math.PI,Math.atan2(Ot.x-D.x,Ot.z-D.z)),jt=Ot.detect>.6?"#ff5a4a":Ot.detect>.3?"#ffc52e":"#ffffff";Je+=`<i style="transform:rotate(${(-Vt).toFixed(3)}rad);border-color:${jt};opacity:${(.3+Ot.detect*.7).toFixed(2)}"></i>`}Ve(a.dets,"dets",Je);let it=L.stage===0?Ye.set(m.frontDoor.x,m.frontDoor.y+1.2,m.frontDoor.z):L.stage===1?Ye.set(m.DUCK.x,m.DUCK.y+1.3,m.DUCK.z):Ye.set(m.van.x,2.6,m.van.z),bt=Math.hypot(it.x-D.x,it.z-D.z),hn=!(L.stage===0&&D.inside)&&bt>2.5,Pt="";if(hn){let Ot=it.clone().project(h),Vt=a.root.clientWidth,jt=a.root.clientHeight,Cn=(Ot.x*.5+.5)*Vt,zn=(-Ot.y*.5+.5)*jt;Ot.z>1&&(Cn=Vt-Cn,zn=jt-60),Cn=Xn(Cn,50,Vt-50),zn=Xn(zn,70,jt-90),Pt=`<div class="gh-wp" style="left:${Cn|0}px;top:${zn|0}px">${Math.round(bt)} m</div>`}Ve(a.wps,"wp",Pt)}if(ln(),pi(),i.debug&&Object.assign(i.debug,{P:D,W:m,G:xe,camera:h,scene:l,renderer:c,startGame:On,endRun:Nn,run:()=>L,state:()=>ge,keys:_e,mouse:(F,ee)=>{he=F,de=ee},look:(F,ee)=>{V+=F,pe+=ee},setLocked:F=>{Ee=F}}),c.compileAsync)try{await c.compileAsync(l,h)}catch{}a.load.remove();function It(F){Re=requestAnimationFrame(It);let ee=Math.min(.05,(F-_t)/1e3);_t=F,Tt(ee),mt.visible=ge==="play"&&D.alive,Lt.render(ee)}return Re=requestAnimationFrame(It),{destroy(){cancelAnimationFrame(Re),te.disconnect(),removeEventListener("keydown",R),removeEventListener("keyup",C),removeEventListener("mousemove",U),removeEventListener("mouseup",j),document.removeEventListener("pointerlockchange",ce),document.pointerLockElement&&document.exitPointerLock(),T&&T.destroy(),l.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&(Array.isArray(F.material)?F.material:[F.material]).forEach(ee=>{for(let fe in ee)ee[fe]&&ee[fe].isTexture&&ee[fe].dispose();ee.dispose()})}),Lt.dispose&&Lt.dispose(),Ne.dispose(),d.dispose(),c.dispose();try{c.forceContextLoss()}catch{}}}}export{UM as boot};
