var Fu=0,ah=1,Ou=2;var Vs=1,Bu=2,Nr=3,Ss=0,Pn=1,In=2,is=0,ws=1,Yn=2,oh=3,lh=4,zu=5;var Ws=100,ku=101,Hu=102,Gu=103,Vu=104,Wu=200,Xu=201,qu=202,Yu=203,ch=204,hh=205,$u=206,Zu=207,Ju=208,Ku=209,Qu=210,ju=211,td=212,ed=213,nd=214,Uo=0,Fo=1,Oo=2,vr=3,Bo=4,zo=5,ko=6,Ho=7,pl=0,id=1,sd=2,Hi=0,La=1,Da=2,Na=3,Xs=4,Ua=5,Fa=6,Oa=7;var uh=300,qs=301,Ur=302,ml=303,gl=304,xs=1e3,Ui=1001,Go=1002,On=1003,rd=1004;var Ba=1005;var ei=1006,xl=1007;var ss=1008;var ai=1009,dh=1010,fh=1011,Fr=1012,_l=1013,Ri=1014,_i=1015,Ln=1016,vl=1017,yl=1018,Ys=1020,ph=35902,mh=35899,gh=1021,xh=1022,Ci=1023,es=1026,rs=1027,Ml=1028,bl=1029,Ts=1030,Sl=1031;var wl=1033,za=33776,ka=33777,Ha=33778,Ga=33779,Tl=35840,El=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Va=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,$l=37821,Zl=36492,Jl=36494,Kl=36495,Ql=36283,jl=36284,Wa=36285,tc=36286;var ra=2300,Vo=2301,Lo=2302,Kc=2303,Qc=2400,jc=2401,th=2402;var ad=3200;var Xa=0,od=1,Pi="",kn="srgb",aa="srgb-linear",oa="linear",Ye="srgb";var Do=7680;var ld=519,cd=512,hd=513,ud=514,_h=515,dd=516,fd=517,vh=518,yh=519,Mh=35044,Es=35048;var bh="300 es",mi=2e3,yr=2001;function Hf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pd(){let s=Mr("canvas");return s.style.display="block",s}var jh={},br=null;function la(...s){let t="THREE."+s.shift();br?br("log",t,...s):console.log(t,...s)}function md(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function me(...s){s=md(s);let t="THREE."+s.shift();if(br)br("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ye(...s){s=md(s);let t="THREE."+s.shift();if(br)br("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ns(...s){let t=s.join(" ");t in jh||(jh[t]=!0,me(...s))}function gd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xd={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[vr]:zo,[Fo]:Fo,[ko]:Oo,[Ho]:Ho,[zo]:vr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,ca=180/Math.PI;function $s(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function Vf(s,t){return(s%t+t)%t}function Tc(s,t,e){return(1-e)*s+e*t}function _d(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(s,t){if(t.constructor===Float32Array)return s;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function yd(s,t){if(t.constructor===Float32Array)return s;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var jt=Rh,Oi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*x;g<0&&(p=-p,u=-u,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let w=Math.acos(g),I=Math.sin(w);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I,l=l*m+p*o,c=c*m+u*o,h=h*m+d*o,f=f*m+x*o}else{l=l*m+p*o,c=c*m+u*o,h=h*m+d*o,f=f*m+x*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-o*u,t[e+2]=c*d+h*u+o*p-l*f,t[e+3]=h*d-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var $=Ch,Ec=new $,tu=new Oi,Ph=class Ph{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],d=n[8],x=i[0],g=i[3],m=i[6],w=i[1],I=i[4],E=i[7],D=i[2],C=i[5],y=i[8];return r[0]=a*x+o*w+l*D,r[3]=a*g+o*I+l*C,r[6]=a*m+o*E+l*y,r[1]=c*x+h*w+f*D,r[4]=c*g+h*I+f*C,r[7]=c*m+h*E+f*y,r[2]=p*x+u*w+d*D,r[5]=p*g+u*I+d*C,r[8]=p*m+u*E+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,d=e*f+n*p+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var Se=Ph,Ac=new Se,eu=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let s={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[aa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}var ze=Wf();function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=Mr("canvas")),js.width=t.width,js.height=t.height;let i=js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rc(i[a].image)):r.push(Rc(i[a]))}else r=Rc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var qf=0,Cc=new $,qn=class s extends Fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ui,i=Ui,r=ei,a=ss,o=Ci,l=ai,c=s.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=$s(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=uh;qn.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(u+1)/2,D=(m+1)/2,C=(h+p)/4,y=(f+x)/4,R=(d+g)/4;return I>E&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=C/n,r=y/n):E>D?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=C/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=y/r,i=R/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(f-x)/w,this.z=(p-h)/w,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var pn=Ih,Xo=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pn(0,0,t,e),this.scissorTest=!1,this.viewport=new pn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fl=class fl{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=p,m[3]=u,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,x=c*f;e[0]=p+x*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,x=c*f;e[0]=p-x*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*l,u=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,$f)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ds.crossVectors(n,hi),ds.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ds.crossVectors(n,hi)),ds.normalize(),io.crossVectors(hi,ds),i[0]=ds.x,i[4]=io.x,i[8]=hi.x,i[1]=ds.y,i[5]=io.y,i[9]=hi.y,i[2]=ds.z,i[6]=io.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],d=n[2],x=n[6],g=n[10],m=n[14],w=n[3],I=n[7],E=n[11],D=n[15],C=i[0],y=i[4],R=i[8],W=i[12],P=i[1],k=i[5],X=i[9],K=i[13],O=i[2],tt=i[6],rt=i[10],it=i[14],Mt=i[3],at=i[7],vt=i[11],Tt=i[15];return r[0]=a*C+o*P+l*O+c*Mt,r[4]=a*y+o*k+l*tt+c*at,r[8]=a*R+o*X+l*rt+c*vt,r[12]=a*W+o*K+l*it+c*Tt,r[1]=h*C+f*P+p*O+u*Mt,r[5]=h*y+f*k+p*tt+u*at,r[9]=h*R+f*X+p*rt+u*vt,r[13]=h*W+f*K+p*it+u*Tt,r[2]=d*C+x*P+g*O+m*Mt,r[6]=d*y+x*k+g*tt+m*at,r[10]=d*R+x*X+g*rt+m*vt,r[14]=d*W+x*K+g*it+m*Tt,r[3]=w*C+I*P+E*O+D*Mt,r[7]=w*y+I*k+E*tt+D*at,r[11]=w*R+I*X+E*rt+D*vt,r[15]=w*W+I*K+E*it+D*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],x=t[7],g=t[11],m=t[15],w=l*u-c*p,I=o*u-c*f,E=o*p-l*f,D=a*u-c*h,C=a*p-l*h,y=a*f-o*h;return e*(x*w-g*I+m*E)-n*(d*w-g*D+m*C)+i*(d*I-x*D+m*y)-r*(d*E-x*C+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],x=t[13],g=t[14],m=t[15],w=e*o-n*a,I=e*l-i*a,E=e*c-r*a,D=n*l-i*o,C=n*c-r*o,y=i*c-r*l,R=h*x-f*d,W=h*g-p*d,P=h*m-u*d,k=f*g-p*x,X=f*m-u*x,K=p*m-u*g,O=w*K-I*X+E*k+D*P-C*W+y*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let tt=1/O;return t[0]=(o*K-l*X+c*k)*tt,t[1]=(i*X-n*K-r*k)*tt,t[2]=(x*y-g*C+m*D)*tt,t[3]=(p*C-f*y-u*D)*tt,t[4]=(l*P-a*K-c*W)*tt,t[5]=(e*K-i*P+r*W)*tt,t[6]=(g*E-d*y-m*I)*tt,t[7]=(h*y-p*E+u*I)*tt,t[8]=(a*X-o*P+c*R)*tt,t[9]=(n*P-e*X-r*R)*tt,t[10]=(d*C-x*E+m*w)*tt,t[11]=(f*E-h*C-u*w)*tt,t[12]=(o*W-a*k-l*R)*tt,t[13]=(e*k-n*W+i*R)*tt,t[14]=(x*I-d*D-g*w)*tt,t[15]=(h*D-f*I+p*w)*tt,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,d=r*f,x=a*h,g=a*f,m=o*f,w=l*c,I=l*h,E=l*f,D=n.x,C=n.y,y=n.z;return i[0]=(1-(x+m))*D,i[1]=(u+E)*D,i[2]=(d-I)*D,i[3]=0,i[4]=(u-E)*C,i[5]=(1-(p+m))*C,i[6]=(g+w)*C,i[7]=0,i[8]=(d+I)*y,i[9]=(g-w)*y,i[10]=(1-(p+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),l=tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,e.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=mi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===mi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===yr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===mi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===yr)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fl.prototype.isMatrix4=!0;var Ze=fl,tr=new $,Si=new Ze,Yf=new $(0,0,0),$f=new $(1,1,1),ds=new $,io=new $,hi=new $,iu=new Ze,su=new Oi,Bi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,ru=new $,er=new Oi,$i=new Ze,so=new $,Zr=new $,Jf=new $,Kf=new Oi,au=new $(1,0,0),ou=new $(0,1,0),lu=new $(0,0,1),cu={type:"added"},Qf={type:"removed"},nr={type:"childadded",child:null},Pc={type:"childremoved",child:null},nn=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new $,e=new Bi,n=new Oi,i=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Se}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Zr,so,this.up):$i.lookAt(so,Zr,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),er.setFromRotationMatrix($i),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),nr.child=t,this.dispatchEvent(nr),nr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new $(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Ic(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ze.workingColorSpace){if(t=Vf(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return ze.colorSpaceToWorking(this,i),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ze.workingToColorSpace(Wn.copy(this),t),Math.round(Be(Wn.r*255,0,255))*65536+Math.round(Be(Wn.g*255,0,255))*256+Math.round(Be(Wn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,i=Wn.g,r=Wn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=kn){ze.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,i=Wn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(ro);let n=Tc(fs.h,ro.h,e),i=Tc(fs.s,ro.s,e),r=Tc(fs.l,ro.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Jt;Jt.NAMES=Md;var da=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Us=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new $,Zi=new $,Lc=new $,Ji=new $,ir=new $,sr=new $,hu=new $,Dc=new $,Nc=new $,Uc=new $,Fc=new pn,Oc=new pn,Bc=new pn,ji=class s{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wi.subVectors(t,e),i.cross(wi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wi.subVectors(i,e),Zi.subVectors(n,e),Lc.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Zi),l=wi.dot(Lc),c=Zi.dot(Zi),h=Zi.dot(Lc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,i){return wi.subVectors(n,e),Zi.subVectors(t,e),wi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),wi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ir.subVectors(i,n),sr.subVectors(r,n),Dc.subVectors(t,n);let l=ir.dot(Dc),c=sr.dot(Dc);if(l<=0&&c<=0)return e.copy(n);Nc.subVectors(t,i);let h=ir.dot(Nc),f=sr.dot(Nc);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ir,a);Uc.subVectors(t,r);let u=ir.dot(Uc),d=sr.dot(Uc);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(sr,o);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return hu.subVectors(r,i),o=(f-h)/(f-h+(u-d)),e.copy(i).addScaledVector(hu,o);let m=1/(g+x+p);return a=x*m,o=p*m,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),oo.subVectors(this.max,Jr),rr.subVectors(t.a,Jr),ar.subVectors(t.b,Jr),or.subVectors(t.c,Jr),ps.subVectors(ar,rr),ms.subVectors(or,ar),Ps.subVectors(rr,or);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ps.z,Ps.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ps.z,0,-Ps.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ps.y,Ps.x,0];return!zc(e,rr,ar,or,oo)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,rr,ar,or,oo))?!1:(lo.crossVectors(ps,ms),e=[lo.x,lo.y,lo.z],zc(e,rr,ar,or,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new $,new $,new $,new $,new $,new $,new $,new $],Ti=new $,ao=new zi,rr=new $,ar=new $,or=new $,ps=new $,ms=new $,Ps=new $,Jr=new $,oo=new $,lo=new $,Is=new $;function zc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Is.fromArray(s,r);let o=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var En=new $,co=new jt,tp=0,en=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var Fs=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new zi,Kr=new $,kc=new $,ki=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(kc)),this.expandByPoint(Kr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,pi=new Ze,Hc=new nn,lr=new $,ui=new zi,Qr=new zi,Fn=new $,Qe=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hf(t)?Os:Fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(ui.min,Qr.min),ui.expandByPoint(Fn),Fn.addVectors(ui.max,Qr.max),ui.expandByPoint(Fn)):(ui.expandByPoint(Qr.min),ui.expandByPoint(Qr.max))}ui.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Fn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fn.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),Fn.add(lr)),i=Math.max(i,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new $,l[W]=new $;let h=new $,f=new $,p=new $,u=new jt,d=new jt,x=new jt,g=new $,m=new $;function w(W,P,k){c[W]=c[P]=c[k]=1,h.fromBufferAttribute(n,W),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,k),u.fromBufferAttribute(r,W),d.fromBufferAttribute(r,P),x.fromBufferAttribute(r,k),f.sub(h),p.sub(h),d.sub(u),x.sub(u);let X=1/(d.x*x.y-x.x*d.y);isFinite(X)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(X),m.copy(p).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(X),o[W].add(g),o[P].add(g),o[k].add(g),l[W].add(m),l[P].add(m),l[k].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let W=0,P=I.length;W<P;++W){let k=I[W],X=k.start,K=k.count;for(let O=X,tt=X+K;O<tt;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new $,D=new $,C=new $,y=new $;function R(W){C.fromBufferAttribute(i,W),y.copy(C);let P=o[W];E.copy(P),E.sub(C.multiplyScalar(C.dot(P))).normalize(),D.crossVectors(y,P);let X=D.dot(l[W])<0?-1:1;a.setXYZW(W,E.x,E.y,E.z,X)}for(let W=0,P=n.count;W<P;++W)c[W]&&R(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)p[d++]=c[u++]}return new en(p,h,f)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$s()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ti=new $,Tr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ec(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.data.array)}},Gc=new $,ip=new $,sp=new Se,Ei=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Gc.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Gc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sp.getNormalMatrix(t),i=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,gi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=ws,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Er=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,jr=new $,hr=new $,ur=new $,dr=new jt,ta=new jt,bd=new Ze,ho=new $,ea=new $,uo=new $,du=new jt,Vc=new jt,fu=new jt,pa=class extends nn{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fa(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Tr(n,3,0,!1)),cr.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;fo(ho.set(-.5,-.5,0),ur,a,hr,i,r),fo(ea.set(.5,-.5,0),ur,a,hr,i,r),fo(uo.set(.5,.5,0),ur,a,hr,i,r),du.set(0,0),Vc.set(1,0),fu.set(1,1);let o=t.ray.intersectTriangle(ho,ea,uo,!1,jr);if(o===null&&(fo(ea.set(-.5,.5,0),ur,a,hr,i,r),Vc.set(0,1),o=t.ray.intersectTriangle(ho,uo,ea,!1,jr),o===null))return;let l=t.ray.origin.distanceTo(jr);l<t.near||l>t.far||e.push({distance:l,point:jr.clone(),uv:ji.getInterpolation(jr,ho,ea,uo,du,Vc,fu,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function fo(s,t,e,n,i,r){dr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ta.x=r*dr.x-i*dr.y,ta.y=i*dr.x+r*dr.y):ta.copy(dr),s.copy(t),s.x+=ta.x,s.y+=ta.y,s.applyMatrix4(bd)}var Qi=new $,Wc=new $,po=new $,mo=new $,Ar=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*l-o,p=a*o-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Wc).addScaledVector(po,p),u}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,w=n.y-a.y,I=n.z-a.z,E=Math.abs(l),D=Math.abs(c),C=Math.abs(h),y,R,W,P,k,X,K,O,tt,rt,it,Mt;if(E>=D&&E>=C?(W=l,X=f,tt=d,Mt=m,l>=0?(y=c,R=h,P=p,k=u,K=x,O=g,rt=w,it=I):(y=h,R=c,P=u,k=p,K=g,O=x,rt=I,it=w)):D>=C?(W=c,X=p,tt=x,Mt=w,c>=0?(y=h,R=l,P=u,k=f,K=g,O=d,rt=I,it=m):(y=l,R=h,P=f,k=u,K=d,O=g,rt=m,it=I)):(W=h,X=u,tt=g,Mt=I,h>=0?(y=l,R=c,P=f,k=p,K=d,O=x,rt=m,it=w):(y=c,R=l,P=p,k=f,K=x,O=d,rt=w,it=m)),W===0)return null;let at=y/W,vt=R/W,Tt=1/W,Ft=P-at*X,ft=k-vt*X,st=K-at*tt,wt=O-vt*tt,Ct=rt-at*Mt,Ut=it-vt*Mt,mt=Ct*wt-Ut*st,zt=Ft*Ut-ft*Ct,ge=st*ft-wt*Ft;if(i){if(mt<0||zt<0||ge<0)return null}else if((mt<0||zt<0||ge<0)&&(mt>0||zt>0||ge>0))return null;let Et=mt+zt+ge;if(Et===0)return null;let qt=Tt*(mt*X+zt*tt+ge*Mt);return(Et>0?qt<0:qt>0)?null:this.at(qt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new Ze,Ls=new Ar,go=new ki,mu=new $,xo=new $,_o=new $,vo=new $,Xc=new $,yo=new $,gu=new $,Mo=new $,se=class extends nn{constructor(t=new Qe,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Xc.fromBufferAttribute(f,t),a?yo.addScaledVector(Xc,h):yo.addScaledVector(Xc.sub(e),h))}e.add(yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(go.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(go,mu)===null||Ls.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let E=w,D=I;E<D;E+=3){let C=o.getX(E),y=o.getX(E+1),R=o.getX(E+2);i=bo(this,m,t,n,c,h,f,C,y,R),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=d,m=x;g<m;g+=3){let w=o.getX(g),I=o.getX(g+1),E=o.getX(g+2);i=bo(this,a,t,n,c,h,f,w,I,E),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let E=w,D=I;E<D;E+=3){let C=E,y=E+1,R=E+2;i=bo(this,m,t,n,c,h,f,C,y,R),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=d,m=x;g<m;g+=3){let w=g,I=g+1,E=g+2;i=bo(this,a,t,n,c,h,f,w,I,E),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ap(s,t,e,n,i,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ss,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:s}}function bo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,xo),s.getVertexPosition(l,_o),s.getVertexPosition(c,vo);let h=ap(s,t,e,n,xo,_o,vo,gu);if(h){let f=new $;ji.getBarycoord(gu,xo,_o,vo,f),i&&(h.uv=ji.getInterpolatedAttribute(i,o,l,c,f,new jt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,f,new jt)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,f,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new $,materialIndex:0};ji.getNormal(xo,_o,vo,p.normal),h.face=p,h.barycoord=f}return h}var ma=class extends qn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=On,h=On,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends en{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new Ze,xu=new Ze,So=[],_u=new zi,op=new Ze,na=new se,ia=new ki,Ai=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),_u.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),ia.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fr),xu.multiplyMatrices(n,fr),na.matrixWorld=xu,na.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(i*this.count),i,this.count,Ml,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new ki,lp=new jt(.5,.5),wo=new $,_s=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],x=r[9],g=r[10],m=r[11],w=r[12],I=r[13],E=r[14],D=r[15];if(i[0].setComponents(c-a,u-h,m-d,D-w).normalize(),i[1].setComponents(c+a,u+h,m+d,D+w).normalize(),i[2].setComponents(c+o,u+f,m+x,D+I).normalize(),i[3].setComponents(c-o,u-f,m-x,D-I).normalize(),n)i[4].setComponents(l,p,g,E).normalize(),i[5].setComponents(c-l,u-p,m-g,D-E).normalize();else if(i[4].setComponents(c-l,u-p,m-g,D-E).normalize(),e===mi)i[5].setComponents(c+l,u+p,m+g,D+E).normalize();else if(e===yr)i[5].setComponents(l,p,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=lp.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wo.x=i.normal.x>0?t.max.x:t.min.x,wo.y=i.normal.y>0?t.max.y:t.min.y,wo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Ze,Yo=class s{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _s),n[i].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new _s),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var $o=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new $,Jo=new $,yu=new Ze,sa=new Ar,To=new ki,qc=new $,Mu=new $,Ko=class extends nn{constructor(t=new Qe,e=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Zo.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new Re(n,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;yu.copy(i).invert(),sa.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=u,g=d-1;x<g;x+=c){let m=h.getX(x),w=h.getX(x+1),I=Eo(this,t,sa,l,m,w,x);I&&e.push(I)}if(this.isLineLoop){let x=h.getX(d-1),g=h.getX(u),m=Eo(this,t,sa,l,x,g,d-1);m&&e.push(m)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let x=u,g=d-1;x<g;x+=c){let m=Eo(this,t,sa,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Eo(this,t,sa,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Zo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),e.distanceSqToSegment(Zo,Jo,qc,Mu)>n)return;qc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qc);if(!(c<t.near||c>t.far))return{distance:c,point:Mu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var bu=new $,Su=new $,ga=class extends Ko{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bu.fromBufferAttribute(e,i),Su.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bu.distanceTo(Su);t.setAttribute("lineDistance",new Re(n,1))}else me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qo=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new Ze,eh=new Ar,Ao=new ki,Ro=new $,xa=class extends nn{constructor(t=new Qe,e=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;wu.copy(i).invert(),eh.copy(t.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let d=p,x=u;d<x;d++){let g=c.getX(d);Ro.fromBufferAttribute(f,g),Tu(Ro,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,x=u;d<x;d++)Ro.fromBufferAttribute(f,d),Tu(Ro,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(s,t,e,n,i,r,a){let o=eh.distanceSqToPoint(s);if(o<e){let l=new $;eh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends qn{constructor(t=[],e=qs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bs=class extends qn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends qn{constructor(t,e,n=Ri,i,r,a,o=On,l=On,c,h=es,f=1){if(h!==es&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},va=class extends ns{constructor(t,e=Ri,n=qs,i,r,a=On,o=On,l,c=es){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class s extends Qe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function d(x,g,m,w,I,E,D,C,y,R,W){let P=E/y,k=D/R,X=E/2,K=D/2,O=C/2,tt=y+1,rt=R+1,it=0,Mt=0,at=new $;for(let vt=0;vt<rt;vt++){let Tt=vt*k-K;for(let Ft=0;Ft<tt;Ft++){let ft=Ft*P-X;at[x]=ft*w,at[g]=Tt*I,at[m]=O,c.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[m]=C>0?1:-1,h.push(at.x,at.y,at.z),f.push(Ft/y),f.push(1-vt/R),it+=1}}for(let vt=0;vt<R;vt++)for(let Tt=0;Tt<y;Tt++){let Ft=p+Tt+tt*vt,ft=p+Tt+tt*(vt+1),st=p+(Tt+1)+tt*(vt+1),wt=p+(Tt+1)+tt*vt;l.push(Ft,ft,wt),l.push(ft,st,wt),Mt+=6}o.addGroup(u,Mt,W),u+=Mt,p+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zs=class s extends Qe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new $,h=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class s extends Qe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,x=[],g=n/2,m=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(p,3)),this.setAttribute("uv",new Re(u,2));function w(){let E=new $,D=new $,C=0,y=(e-t)/n;for(let R=0;R<=r;R++){let W=[],P=R/r,k=P*(e-t)+t;for(let X=0;X<=i;X++){let K=X/i,O=K*l+o,tt=Math.sin(O),rt=Math.cos(O);D.x=k*tt,D.y=-P*n+g,D.z=k*rt,f.push(D.x,D.y,D.z),E.set(tt,y,rt).normalize(),p.push(E.x,E.y,E.z),u.push(K,1-P),W.push(d++)}x.push(W)}for(let R=0;R<i;R++)for(let W=0;W<r;W++){let P=x[W][R],k=x[W+1][R],X=x[W+1][R+1],K=x[W][R+1];(t>0||W!==0)&&(h.push(P,k,K),C+=3),(e>0||W!==r-1)&&(h.push(k,X,K),C+=3)}c.addGroup(m,C,0),m+=C}function I(E){let D=d,C=new jt,y=new $,R=0,W=E===!0?t:e,P=E===!0?1:-1;for(let X=1;X<=i;X++)f.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),d++;let k=d;for(let X=0;X<=i;X++){let O=X/i*l+o,tt=Math.cos(O),rt=Math.sin(O);y.x=W*rt,y.y=g*P,y.z=W*tt,f.push(y.x,y.y,y.z),p.push(0,P,0),C.x=tt*.5+.5,C.y=rt*.5*P+.5,u.push(C.x,C.y),d++}for(let X=0;X<i;X++){let K=D+X,O=k+X;E===!0?h.push(O,O+1,K):h.push(O+1,O,K),R+=3}c.addGroup(m,R,E===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new jt:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,i=[],r=[],a=[],o=new $,l=new Ze;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Be(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Be(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Eu=new $,Au=new $,Yc=new Sh,$c=new Sh,Zc=new Sh,ks=class extends jo{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new $){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Au.subVectors(i[0],i[1]).add(i[0]),c=Au);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Eu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),Yc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,x,g),$c.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,x,g),Zc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),$c.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Zc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Yc.calc(l),$c.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new $().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ma=class s extends Qe{constructor(t=[new jt(0,-.5),new jt(.5,0),new jt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Be(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new $,p=new jt,u=new $,d=new $,x=new $,g=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,u.x=m*1,u.y=-g,u.z=m*0,d.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(d)}for(let w=0;w<=e;w++){let I=n+w*h*i,E=Math.sin(I),D=Math.cos(I);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*E,f.y=t[C].y,f.z=t[C].x*D,a.push(f.x,f.y,f.z),p.x=w/e,p.y=C/(t.length-1),o.push(p.x,p.y);let y=l[3*C+0]*E,R=l[3*C+1],W=l[3*C+0]*D;c.push(y,R,W)}}for(let w=0;w<e;w++)for(let I=0;I<t.length-1;I++){let E=I+w*t.length,D=E,C=E+t.length,y=E+t.length+1,R=E+1;r.push(D,C,R),r.push(y,R,C)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Hn=class s extends Qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let w=m*p-a;for(let I=0;I<c;I++){let E=I*f-r;d.push(E,-w,0),x.push(0,0,1),g.push(I/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let I=w+c*m,E=w+c*(m+1),D=w+1+c*(m+1),C=w+1+c*m;u.push(I,E,C),u.push(E,D,C)}this.setIndex(u),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ba=class s extends Qe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new $,d=new jt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let w=m+g,I=w,E=w+n+1,D=w+n+2,C=w+1;o.push(I,E,C),o.push(E,D,C)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cr=class s extends Qe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new $,p=new $,u=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let w=[],I=m/n,E=a+I*o,D=t*Math.cos(E),C=Math.sqrt(t*t-D*D),y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let W=R/e,P=i+W*r;f.x=-C*Math.cos(P),f.y=D,f.z=C*Math.sin(P),d.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),g.push(W+y,1-I),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let I=h[m][w+1],E=h[m][w],D=h[m+1][w],C=h[m+1][w+1];(m!==0||a>0)&&u.push(I,E,C),(m!==n-1||l<Math.PI)&&u.push(E,D,C)}this.setIndex(u),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hs=class s extends Qe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new $,u=new $,d=new $;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let w=m/i*r;u.x=(t+e*Math.cos(g))*Math.cos(w),u.y=(t+e*Math.cos(g))*Math.sin(w),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,w=(i+1)*(x-1)+g-1,I=(i+1)*(x-1)+g,E=(i+1)*x+g;l.push(m,w,E),l.push(w,I,E)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ru(i))i.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ru(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function $n(s){let t={};for(let e=0;e<s.length;e++){let n=Zs(s[e]);for(let i in n)t[i]=n[i]}return t}function Ru(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var as={clone:Zs,merge:$n},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new $().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pr=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vs=class extends $e{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Sa=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-n;break;case th:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*n-e;break;case th:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),x=d*d,g=x*d,m=-p*g+2*p*x-p*d,w=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*d+1,I=(-1-u)*g+(1.5+u)*x+.5*d,E=u*g-u*x;for(let D=0;D!==o;++D)r[D]=m*a[h+D]+w*a[c+D]+I*a[l+D]+E*a[f+D];return r}},il=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},sl=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends ys{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(i-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let p=o*2,u=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=u*p+d*2,w=f[m],I=f[m+1],E=t*p+d*2,D=h[E],C=h[E+1],y=fp(n,e,w,D,i);r[d]=Sd(y,x,I,C,g)}return r}};function Sd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function dp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function fp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Sd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=dp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Co(t.settings)&&(n.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Co(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Co(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Gf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[p+d]||x!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Pu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Vo;var Ms=class extends di{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ra;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends di{constructor(t,e,n,i){super(t,e,n,i)}};al.prototype.ValueTypeName="color";var ol=class extends di{constructor(t,e,n,i){super(t,e,n,i)}};ol.prototype.ValueTypeName="number";var ll=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},wa=class extends di{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends di{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ra;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends di{constructor(t,e,n,i){super(t,e,n,i)}};cl.prototype.ValueTypeName="vector";var No={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Iu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Iu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Iu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new hl,Ir=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,ul=class extends Ir{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=No.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=mr.get(a);f===void 0&&(f=[],mr.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=Mr("img");function l(){h(),e&&e(this);let f=mr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),No.remove(`image:${t}`);let p=mr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),No.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ta=class extends Ir{constructor(t){super(t)}load(t,e,n,i){let r=new qn,a=new ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Lr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jc=new Ze,Lu=new $,Du=new $,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Po=new $,Io=new Oi,Ni=new $,Ra=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Io,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Po,Io,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new $,Nu=new jt,Uu=new jt,Xn=class extends Ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nh=class extends Aa{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ca*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ca=class extends Lr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Gs=class extends Ra{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends Aa{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,xr=1,Dr=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(gr,xr,t,e);i.layers=this.layers,this.add(i);let r=new Xn(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new Xn(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new Xn(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new Xn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Xn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},dl=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=pp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function pp(){this._document.hidden===!1&&this.reset()}var Th="\\[\\]\\.:\\/",mp=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",gp="[^"+Th.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",Eh),_p=/(WCOD+)?/.source.replace("WCOD",gp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Mp=new RegExp("^"+xp+_p+vp+yp+"$"),bp=["material","materials","bones","map"],sh=class{constructor(t,e,n){let i=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(t){let e=Mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=sh;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var Lh=class Lh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Lh.prototype.isMatrix2=!0;var rh=Lh;function Ah(s,t,e,n){let i=Sp(n);switch(e){case gh:return s*t;case Ml:return s*t/i.components*i.byteLength;case bl:return s*t/i.components*i.byteLength;case Ts:return s*t*2/i.components*i.byteLength;case Sl:return s*t*2/i.components*i.byteLength;case xh:return s*t*3/i.components*i.byteLength;case Ci:return s*t*4/i.components*i.byteLength;case wl:return s*t*4/i.components*i.byteLength;case za:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case Tl:case Al:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Pl:case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Il:case Va:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wa:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(s){switch(s){case ai:case dh:return{byteLength:1,components:1};case Fr:case fh:case Ln:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case Ri:case _l:case _i:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],x=f[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let x=f[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
}`,Rm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Pp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Kp,color_vertex:Qp,common:jp,defaultnormal_vertex:tm,displacementmap_pars_vertex:em,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:fm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:vm,lights_pars_begin:ym,lights_toon_fragment:bm,lights_toon_pars_fragment:Sm,lights_phong_fragment:wm,lights_phong_pars_fragment:Tm,lights_physical_fragment:Em,lights_physical_pars_fragment:Am,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,lightprobes_pars_fragment:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Vm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:$0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},Zt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Vi={basic:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:$n([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:$n([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:$n([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:$n([Zt.points,Zt.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:$n([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:$n([Zt.common,Zt.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:$n([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:$n([Zt.sprite,Zt.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:$n([Zt.common,Zt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:$n([Zt.lights,Zt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Vi.physical={uniforms:$n([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var nc={r:0,b:0,g:0},cg=new Ze,Yd=new Se;Yd.set(-1,0,0,0,1,0,0,0,1);function hg(s,t,e,n,i,r){let a=new Jt(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let E=w.backgroundBlurriness>0;I=t.get(I,E)}return I}function d(w){let I=!1,E=u(w);E===null?g(a,o):E&&E.isColor&&(g(E,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,I){let E=u(I);E&&E.isCubeTexture?(c===void 0&&(c=new se(new xi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Zs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=ze.getTransfer(E.colorSpace)!==Ye,(h!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new se(new Hn(2,2),new mn({name:"BackgroundMaterial",uniforms:Zs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=ze.getTransfer(E.colorSpace)!==Ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,I){w.getRGB(nc,wh(s)),e.buffers.color.setClear(nc.r,nc.g,nc.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,I=1){a.set(w),o=I,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(a,o)},render:d,addToRenderList:x,dispose:m}}function ug(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(k,X,K,O,tt){let rt=!1,it=f(k,O,K,X);r!==it&&(r=it,c(r.object)),rt=u(k,O,K,tt),rt&&d(k,O,K,tt),tt!==null&&t.update(tt,s.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,E(k,X,K,O),tt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function f(k,X,K,O){let tt=O.wireframe===!0,rt=n[X.id];rt===void 0&&(rt={},n[X.id]=rt);let it=k.isInstancedMesh===!0?k.id:0,Mt=rt[it];Mt===void 0&&(Mt={},rt[it]=Mt);let at=Mt[K.id];at===void 0&&(at={},Mt[K.id]=at);let vt=at[tt];return vt===void 0&&(vt=p(l()),at[tt]=vt),vt}function p(k){let X=[],K=[],O=[];for(let tt=0;tt<e;tt++)X[tt]=0,K[tt]=0,O[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:K,attributeDivisors:O,object:k,attributes:{},index:null}}function u(k,X,K,O){let tt=r.attributes,rt=X.attributes,it=0,Mt=K.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let Tt=tt[at],Ft=rt[at];if(Ft===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(Ft=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(Ft=k.instanceColor)),Tt===void 0||Tt.attribute!==Ft||Ft&&Tt.data!==Ft.data)return!0;it++}return r.attributesNum!==it||r.index!==O}function d(k,X,K,O){let tt={},rt=X.attributes,it=0,Mt=K.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let Tt=rt[at];Tt===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(Tt=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(Tt=k.instanceColor));let Ft={};Ft.attribute=Tt,Tt&&Tt.data&&(Ft.data=Tt.data),tt[at]=Ft,it++}r.attributes=tt,r.attributesNum=it,r.index=O}function x(){let k=r.newAttributes;for(let X=0,K=k.length;X<K;X++)k[X]=0}function g(k){m(k,0)}function m(k,X){let K=r.newAttributes,O=r.enabledAttributes,tt=r.attributeDivisors;K[k]=1,O[k]===0&&(s.enableVertexAttribArray(k),O[k]=1),tt[k]!==X&&(s.vertexAttribDivisor(k,X),tt[k]=X)}function w(){let k=r.newAttributes,X=r.enabledAttributes;for(let K=0,O=X.length;K<O;K++)X[K]!==k[K]&&(s.disableVertexAttribArray(K),X[K]=0)}function I(k,X,K,O,tt,rt,it){it===!0?s.vertexAttribIPointer(k,X,K,tt,rt):s.vertexAttribPointer(k,X,K,O,tt,rt)}function E(k,X,K,O){x();let tt=O.attributes,rt=K.getAttributes(),it=X.defaultAttributeValues;for(let Mt in rt){let at=rt[Mt];if(at.location>=0){let vt=tt[Mt];if(vt===void 0&&(Mt==="instanceMatrix"&&k.instanceMatrix&&(vt=k.instanceMatrix),Mt==="instanceColor"&&k.instanceColor&&(vt=k.instanceColor)),vt!==void 0){let Tt=vt.normalized,Ft=vt.itemSize,ft=t.get(vt);if(ft===void 0)continue;let st=ft.buffer,wt=ft.type,Ct=ft.bytesPerElement,Ut=wt===s.INT||wt===s.UNSIGNED_INT||vt.gpuType===_l;if(vt.isInterleavedBufferAttribute){let mt=vt.data,zt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ge=vt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Et=0;Et<at.locationSize;Et++)m(at.location+Et,mt.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Et=0;Et<at.locationSize;Et++)g(at.location+Et);s.bindBuffer(s.ARRAY_BUFFER,st);for(let Et=0;Et<at.locationSize;Et++)I(at.location+Et,Ft/at.locationSize,wt,Tt,zt*Ct,(ge+Ft/at.locationSize*Et)*Ct,Ut)}else{if(vt.isInstancedBufferAttribute){for(let mt=0;mt<at.locationSize;mt++)m(at.location+mt,vt.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let mt=0;mt<at.locationSize;mt++)g(at.location+mt);s.bindBuffer(s.ARRAY_BUFFER,st);for(let mt=0;mt<at.locationSize;mt++)I(at.location+mt,Ft/at.locationSize,wt,Tt,Ft*Ct,Ft/at.locationSize*mt*Ct,Ut)}}else if(it!==void 0){let Tt=it[Mt];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv(at.location,Tt);break;case 3:s.vertexAttrib3fv(at.location,Tt);break;case 4:s.vertexAttrib4fv(at.location,Tt);break;default:s.vertexAttrib1fv(at.location,Tt)}}}}w()}function D(){W();for(let k in n){let X=n[k];for(let K in X){let O=X[K];for(let tt in O){let rt=O[tt];for(let it in rt)h(rt[it].object),delete rt[it];delete O[tt]}}delete n[k]}}function C(k){if(n[k.id]===void 0)return;let X=n[k.id];for(let K in X){let O=X[K];for(let tt in O){let rt=O[tt];for(let it in rt)h(rt[it].object),delete rt[it];delete O[tt]}}delete n[k.id]}function y(k){for(let X in n){let K=n[X];for(let O in K){let tt=K[O];if(tt[k.id]===void 0)continue;let rt=tt[k.id];for(let it in rt)h(rt[it].object),delete rt[it];delete tt[k.id]}}}function R(k){for(let X in n){let K=n[X],O=k.isInstancedMesh===!0?k.id:0,tt=K[O];if(tt!==void 0){for(let rt in tt){let it=tt[rt];for(let Mt in it)h(it[Mt].object),delete it[Mt];delete tt[rt]}delete K[O],Object.keys(K).length===0&&delete n[X]}}}function W(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:W,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function dg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Ci&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let R=y===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ai&&y!==_i&&!R&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:E,maxSamples:D,samples:C}}function pg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Ei,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,I=w*4,E=m.clippingState||null;l.value=E,E=h(d,p,I,u);for(let D=0;D!==I;++D)E[D]=e[D];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=u+x*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,E=u;I!==x;++I,E+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var $a=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _a(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:is});r.uniforms.tEquirect.value=e;let a=new se(i,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=ei),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Td=256,mg=3,gg=20,$d=256,Zd=16,xg=3,_g=new $,vg=new Jt,Br=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new se(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=_g}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(vg));let g=new Dr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,_d(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===Ur?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ed(t,!1,!1),n=Math.log2(t)-mg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ed(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($d*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ed(s,t,e){return new $a(s,{minFilter:ss,generateMipmaps:t,type:Ln,colorSpace:aa,depthBuffer:e})}function Za(s,t,e){return new mn({name:s,uniforms:t,vertexShader:Ue.cube_vert,fragmentShader:e,side:Pn,blending:is,depthTest:!1,depthWrite:!1})}function yg(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function Mg(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function bg(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gg}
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
	`)}function Ad(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===ml||u===gl)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let x=new $a(d.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===ml||u===gl,x=u===qs||u===Ur;if(d||x){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new Br(s)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let w=p.image;return d&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Br(s)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===ml?p.mapping=qs:u===gl&&(p.mapping=Ur),p}function l(p){let u=0,d=6;for(let x=0;x<d;x++)p[x]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function wg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ns("WebGLRenderer: "+n+" extension not supported."),i}}}function Tg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let w=x!==null?x.array.length:g.array.length/3-1,I=g.count>=65535?Os:Fs,E=new I(Math.ceil(w/3)*6,1),D=E.array;if(x!==null){let y=x.array;m=x.version;for(let R=0,W=0;R<w;R+=3){let P=y[R+0],k=y[R+1],X=y[R+2];D[W++]=P,D[W++]=k,D[W++]=k,D[W++]=X,D[W++]=X,D[W++]=P}}else{m=g.version;for(let y=0,R=0;y<w;y+=3){let W=y+0,P=y+1,k=y+2;D[R++]=W,D[R++]=P,D[R++]=P,D[R++]=k,D[R++]=k,D[R++]=W}}E.version=m;let C=r.get(d);C&&t.remove(C),r.set(d,E)}function p(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function Eg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let x=0;for(let g=0;g<u;g++)x+=p[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ag(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rg(s,t,e){let n=new WeakMap,i=new pn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let W=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",W)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;u===!0&&(I=1),d===!0&&(I=2),x===!0&&(I=3);let E=o.attributes.position.count*I,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let C=new Float32Array(E*D*4*f),y=new ha(C,E,D,f);y.type=_i,y.needsUpdate=!0;let R=I*4;for(let P=0;P<f;P++){let k=g[P],X=m[P],K=w[P],O=E*D*4*P;for(let tt=0;tt<k.count;tt++){let rt=tt*R;u===!0&&(i.fromBufferAttribute(k,tt),C[O+rt+0]=i.x,C[O+rt+1]=i.y,C[O+rt+2]=i.z,C[O+rt+3]=0),d===!0&&(i.fromBufferAttribute(X,tt),C[O+rt+4]=i.x,C[O+rt+5]=i.y,C[O+rt+6]=i.z,C[O+rt+7]=0),x===!0&&(i.fromBufferAttribute(K,tt),C[O+rt+8]=i.x,C[O+rt+9]=i.y,C[O+rt+10]=i.z,C[O+rt+11]=K.itemSize===4?i.w:1)}}p={count:f,texture:y,size:new jt(E,D)},n.set(o,p),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Cg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Pg={[La]:"LINEAR_TONE_MAPPING",[Da]:"REINHARD_TONE_MAPPING",[Na]:"CINEON_TONE_MAPPING",[Xs]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Ua]:"CUSTOM_TONE_MAPPING"};function Ig(s,t,e,n,i,r){let a=new wn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let f=new Pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new se(h,f),u=new Gs(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,w=null,I=[],E=!1;this.setSize=function(D,C){a.setSize(D,C),o!==null&&o.setSize(D,C),l!==null&&l.setSize(D,C);for(let y=0;y<I.length;y++){let R=I[y];R.setSize&&R.setSize(D,C)}},this.setEffects=function(D){I=D,E=I.length>0&&I[0].isRenderPass===!0;let C=a.width,y=a.height;I.length>0&&o===null&&(o=new wn(C,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new wn(C,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&I.some(W=>W.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ns(C,y),r===!0&&(c.format=rs,c.type=Ys)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let W=0;W<I.length;W++){let P=I[W];P.setSize&&P.setSize(C,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(D,C){if(g||D.toneMapping===Hi&&I.length===0)return!1;if(w=C,C!==null){let y=C.width,R=C.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return E===!1&&D.setRenderTarget(a),m=D.toneMapping,D.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(D,C){D.toneMapping=m,g=!0;let y=a,R=o;for(let W=0;W<I.length;W++){let P=I[W];P.enabled!==!1&&(P.render(D,R,y,C),P.needsSwap!==!1&&(y=R,R=R===o?l:o))}if(d!==D.outputColorSpace||x!==D.toneMapping){d=D.outputColorSpace,x=D.toneMapping,f.defines={},ze.getTransfer(d)===Ye&&(f.defines.SRGB_TRANSFER="");let W=Pg[x];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(w),D.render(p,u),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Jd=new qn,Kd=new ns(1,1),Qd=new va(1),jd=new ha,tf=new qo,ef=new _a,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function zr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Cd[i];if(r===void 0&&(r=new Float32Array(i),Cd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Dn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function rc(s,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2fv(this.addr,t),Nn(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;s.uniform3fv(this.addr,t),Nn(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4fv(this.addr,t),Nn(e,t)}}function Fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;Dd.set(n),s.uniformMatrix2fv(this.addr,!1,Dd),Nn(e,n)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;Ld.set(n),s.uniformMatrix3fv(this.addr,!1,Ld),Nn(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;Id.set(n),s.uniformMatrix4fv(this.addr,!1,Id),Nn(e,n)}}function zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2iv(this.addr,t),Nn(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;s.uniform3iv(this.addr,t),Nn(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4iv(this.addr,t),Nn(e,t)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2uiv(this.addr,t),Nn(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;s.uniform3uiv(this.addr,t),Nn(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4uiv(this.addr,t),Nn(e,t)}}function ac(s){return s.version===0&&(s.compareFunction=yh,s.needsUpdate=!0),s}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ac(Kd):r=Jd,e.setTexture2D(t||r,i)}function $g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tf,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ac(Qd):r=ef,e.setTextureCube(t||r,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||jd,i)}function Kg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function Qg(s,t){s.uniform1fv(this.addr,t)}function jg(s,t){let e=zr(t,this.size,2);s.uniform2fv(this.addr,e)}function tx(s,t){let e=zr(t,this.size,3);s.uniform3fv(this.addr,e)}function ex(s,t){let e=zr(t,this.size,4);s.uniform4fv(this.addr,e)}function nx(s,t){let e=zr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ix(s,t){let e=zr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sx(s,t){let e=zr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rx(s,t){s.uniform1iv(this.addr,t)}function ax(s,t){s.uniform2iv(this.addr,t)}function ox(s,t){s.uniform3iv(this.addr,t)}function lx(s,t){s.uniform4iv(this.addr,t)}function cx(s,t){s.uniform1uiv(this.addr,t)}function hx(s,t){s.uniform2uiv(this.addr,t)}function ux(s,t){s.uniform3uiv(this.addr,t)}function dx(s,t){s.uniform4uiv(this.addr,t)}function fx(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ac(Kd):a=Jd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function px(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||tf,r[a])}function mx(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ac(Qd):a=ef;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function gx(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||jd,r[a])}function xx(s){switch(s){case 5126:return Qg;case 35664:return jg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Nd(s,t){s.seq.push(t),s.map[t.id]=t}function _x(s,t,e){let n=s.name,i=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Nd(e,c===void 0?new Uh(o,s,t):new Fh(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Oh(o),Nd(e,f)),e=f}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_x(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ud(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var vx=37297,yx=0;function Mx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fd=new Se;function bx(s){ze._getMatrix(Fd,ze.workingColorSpace,s);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Od(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mx(s.getShaderSource(t),o)}else return r}function Sx(s,t){let e=bx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[La]:"Linear",[Da]:"Reinhard",[Na]:"Cineon",[Xs]:"ACESFilmic",[Fa]:"AgX",[Oa]:"Neutral",[Ua]:"Custom"};function Tx(s,t){let e=wx[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new $;function Ex(){ze.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Rx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ya(s){return s!==""}function Bd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(Px,Ix)}function Ix(s,t){let e=Ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(s){return s.replace(Lx,Dx)}function Dx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Nx={[Vs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Ux(s){return Nx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Ur]:"ENVMAP_MODE_REFRACTION"};function Ox(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[pl]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function zx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[s.combine]||"ENVMAP_BLENDING_NONE"}function kx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(e),f=zx(e),p=Ax(e),u=Rx(r),d=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ya).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ya).join(`
`),g.length>0&&(g+=`
`)):(x=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),g=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Ue.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=Bh(a),a=Bd(a,e),a=zd(a,e),o=Bh(o),o=Bd(o,e),o=zd(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=m+x+a,I=m+g+o,E=Ud(i,i.VERTEX_SHADER,w),D=Ud(i,i.FRAGMENT_SHADER,I);i.attachShader(d,E),i.attachShader(d,D),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function C(P){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(d)||"",X=i.getShaderInfoLog(E)||"",K=i.getShaderInfoLog(D)||"",O=k.trim(),tt=X.trim(),rt=K.trim(),it=!0,Mt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,E,D);else{let at=Od(i,E,"vertex"),vt=Od(i,D,"fragment");ye("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+at+`
`+vt)}else O!==""?me("WebGLProgram: Program Info Log:",O):(tt===""||rt==="")&&(Mt=!1);Mt&&(P.diagnostics={runnable:it,programLog:O,vertexShader:{log:tt,prefix:x},fragmentShader:{log:rt,prefix:g}})}i.deleteShader(E),i.deleteShader(D),y=new Or(i,d),R=Cx(i,d)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=i.getProgramParameter(d,vx)),W},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=D,this}var Hx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Gx(s){return s===Ts||s===Va||s===Wa}function Vx(s,t,e,n,i,r){let a=new ua,o=new zh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,R,W,P,k,X){let K=P.fog,O=k.geometry,tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,it=t.get(y.envMap||tt,rt),Mt=p[y.type],at=n.precision;y.precision!==null&&(at=n.getMaxPrecision(y.precision),at!==y.precision&&me("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));let vt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Tt=vt!==void 0?vt.length:0,Ft=0;O.morphAttributes.position!==void 0&&(Ft=1),O.morphAttributes.normal!==void 0&&(Ft=2),O.morphAttributes.color!==void 0&&(Ft=3);let ft,st,wt,Ct;if(Mt){let Nt=Vi[Mt];ft=Nt.vertexShader,st=Nt.fragmentShader}else{ft=y.vertexShader,st=y.fragmentShader;let Nt=o.getVertexShaderStage(y),He=o.getFragmentShaderStage(y);o.update(y,Nt,He),wt=Nt.id,Ct=He.id}let Ut=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),zt=k.isInstancedMesh===!0,ge=k.isBatchedMesh===!0,Et=!!y.map,qt=!!y.matcap,re=!!it,ee=re&&it.isPMREMTexture===!0,De=!!y.aoMap,we=!!y.lightMap,Ee=!!y.bumpMap&&y.wireframe===!1,Ae=!!y.normalMap,Fe=!!y.displacementMap,Ce=!!y.emissiveMap,Ht=!!y.metalnessMap,Pe=!!y.roughnessMap,be=y.anisotropy>0,J=y.clearcoat>0,Rn=y.diffuseRoughness>0,qe=y.dispersion>0,We=y.retroreflectivity>0,ct=y.iridescence>0,_e=y.sheen>0,Qt=y.transmission>0,ne=be&&!!y.anisotropyMap,L=J&&!!y.clearcoatMap,T=J&&!!y.clearcoatNormalMap,et=J&&!!y.clearcoatRoughnessMap,It=Rn&&!!y.diffuseRoughnessMap,_t=ct&&!!y.iridescenceMap,kt=ct&&!!y.iridescenceThicknessMap,At=_e&&!!y.sheenColorMap,q=_e&&!!y.sheenRoughnessMap,dt=!!y.specularMap,Pt=!!y.specularColorMap,B=!!y.specularIntensityMap,xt=Qt&&!!y.transmissionMap,pt=Qt&&!!y.thicknessMap,Vt=!!y.gradientMap,Bt=!!y.alphaMap,Xt=y.alphaTest>0,Z=!!y.alphaHash,pe=!!y.extensions,Rt=Hi;y.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let ie=ee?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,ae={shaderID:Mt,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:st,defines:y.defines,customVertexShaderID:wt,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:ge,batchingColor:ge&&k._colorsTexture!==null,instancing:zt,instancingColor:zt&&k.instanceColor!==null,instancingMorph:zt&&k.morphTexture!==null,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:qt,envMap:re,envMapMode:re&&it.mapping,envMapPMREM:ee,envMapMaxLod:ee?ie.length-1:null,envMapSize:ee?ie[0].width:null,aoMap:De,lightMap:we,bumpMap:Ee,normalMap:Ae,displacementMap:Fe,emissiveMap:Ce,normalMapObjectSpace:Ae&&y.normalMapType===od,normalMapTangentSpace:Ae&&y.normalMapType===Xa,packedNormalMap:Ae&&y.normalMapType===Xa&&Gx(y.normalMap.format),metalnessMap:Ht,roughnessMap:Pe,anisotropy:be,anisotropyMap:ne,clearcoat:J,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:Rn,diffuseRoughnessMap:It,dispersion:qe,retroreflection:We,iridescence:ct,iridescenceMap:_t,iridescenceThicknessMap:kt,sheen:_e,sheenColorMap:At,sheenRoughnessMap:q,specularMap:dt,specularColorMap:Pt,specularIntensityMap:B,transmission:Qt,transmissionMap:xt,thicknessMap:pt,gradientMap:Vt,opaque:y.transparent===!1&&y.blending===ws&&y.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Xt,alphaHash:Z,combine:y.combine,mapUv:Et&&u(y.map.channel),aoMapUv:De&&u(y.aoMap.channel),lightMapUv:we&&u(y.lightMap.channel),bumpMapUv:Ee&&u(y.bumpMap.channel),normalMapUv:Ae&&u(y.normalMap.channel),displacementMapUv:Fe&&u(y.displacementMap.channel),emissiveMapUv:Ce&&u(y.emissiveMap.channel),metalnessMapUv:Ht&&u(y.metalnessMap.channel),roughnessMapUv:Pe&&u(y.roughnessMap.channel),anisotropyMapUv:ne&&u(y.anisotropyMap.channel),clearcoatMapUv:L&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(y.sheenRoughnessMap.channel),specularMapUv:dt&&u(y.specularMap.channel),specularColorMapUv:Pt&&u(y.specularColorMap.channel),specularIntensityMapUv:B&&u(y.specularIntensityMap.channel),transmissionMapUv:xt&&u(y.transmissionMap.channel),thicknessMapUv:pt&&u(y.thicknessMap.channel),alphaMapUv:Bt&&u(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ae||be),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(Et||Bt),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&Ae===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ft,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:X.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&W.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&ze.getTransfer(y.map.colorSpace)===Ye,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&ze.getTransfer(y.emissiveMap.colorSpace)===Ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===In,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let W in y.defines)R.push(W),R.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(g(R,y),m(R,y),R.push(s.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function g(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function m(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function w(y){let R=p[y.type],W;if(R){let P=Vi[R];W=as.clone(P.uniforms)}else W=y.uniforms;return W}function I(y,R){let W=h.get(R);return W!==void 0?++W.usedTimes:(W=new kx(s,R,y,i),c.push(W),h.set(R,W)),W}function E(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){o.remove(y)}function C(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:w,acquireProgram:I,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:C}}function Wx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Xx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Gd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,x,g,m){let w=s[t];return w===void 0?(w={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:g,group:m},s[t]=w):(w.id=p.id,w.object=p,w.geometry=u,w.material=d,w.materialVariant=a(p),w.groupOrder=x,w.renderOrder=p.renderOrder,w.z=g,w.group=m),t++,w}function l(p,u,d,x,g,m,w){w.reversedDepth===!0&&(g=-g);let I=o(p,u,d,x,g,m);d.transmission>0?n.push(I):d.transparent===!0?i.push(I):e.push(I)}function c(p,u,d,x,g,m){let w=o(p,u,d,x,g,m);d.transmission>0?n.unshift(w):d.transparent===!0?i.unshift(w):e.unshift(w)}function h(p,u){e.length>1&&e.sort(p||Xx),n.length>1&&n.sort(u||Gd),i.length>1&&i.sort(u||Gd)}function f(){for(let p=t,u=s.length;p<u;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function qx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Vd,s.set(n,[a])):i>=r.length?(a=new Vd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Jt};break;case"SpotLight":e={position:new $,direction:new $,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new $,halfWidth:new $,halfHeight:new $};break}return s[t.id]=e,e}}}function $x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Zx=0;function Jx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kx(s){let t=new Yx,e=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let i=new $,r=new Ze,a=new Ze;function o(c){let h=0,f=0,p=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let u=0,d=0,x=0,g=0,m=0,w=0,I=0,E=0,D=0,C=0,y=0,R=0,W=0,P=0;c.sort(Jx);for(let X=0,K=c.length;X<K;X++){let O=c[X],tt=O.color,rt=O.intensity,it=O.distance,Mt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ts?Mt=O.shadow.map.texture:Mt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=tt.r*rt,f+=tt.g*rt,p+=tt.b*rt;else if(O.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(O.sh.coefficients[at],rt);P++}else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let vt=O.shadow,Tt=e.get(O);Tt.shadowIntensity=vt.intensity,Tt.shadowBias=vt.bias,Tt.shadowNormalBias=vt.normalBias,Tt.shadowRadius=vt.radius,Tt.shadowMapSize.copy(vt.mapSize).multiply(vt.getFrameExtents()),n.sunShadow[d]=Tt,n.sunShadowMap[d]=Mt;let Ft=vt.getViewportCount();for(let ft=0;ft<Ft;ft++)n.sunShadowMatrix[x+ft]=vt.getMatrix(ft),n.sunShadowCascade[x+ft]=vt._cascadeData[ft];x+=Ft,d++}n.sun[u]=at,u++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let vt=O.shadow,Tt=e.get(O);Tt.shadowIntensity=vt.intensity,Tt.shadowBias=vt.bias,Tt.shadowNormalBias=vt.normalBias,Tt.shadowRadius=vt.radius,Tt.shadowMapSize=vt.mapSize,n.directionalShadow[g]=Tt,n.directionalShadowMap[g]=Mt,n.directionalShadowMatrix[g]=O.shadow.matrix,D++}n.directional[g]=at,g++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(tt).multiplyScalar(rt),at.distance=it,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,n.spot[w]=at;let vt=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,vt.updateMatrices(O),O.castShadow&&W++),n.spotLightMatrix[w]=vt.matrix,O.castShadow){let Tt=e.get(O);Tt.shadowIntensity=vt.intensity,Tt.shadowBias=vt.bias,Tt.shadowNormalBias=vt.normalBias,Tt.shadowRadius=vt.radius,Tt.shadowMapSize=vt.mapSize,n.spotShadow[w]=Tt,n.spotShadowMap[w]=Mt,y++}w++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(tt).multiplyScalar(rt),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),n.rectArea[I]=at,I++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let vt=O.shadow,Tt=e.get(O);Tt.shadowIntensity=vt.intensity,Tt.shadowBias=vt.bias,Tt.shadowNormalBias=vt.normalBias,Tt.shadowRadius=vt.radius,Tt.shadowMapSize=vt.mapSize,Tt.shadowCameraNear=vt.camera.near,Tt.shadowCameraFar=vt.camera.far,n.pointShadow[m]=Tt,n.pointShadowMap[m]=Mt,n.pointShadowMatrix[m]=O.shadow.matrix,C++}n.point[m]=at,m++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(rt),at.groundColor.copy(O.groundColor).multiplyScalar(rt),n.hemi[E]=at,E++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let k=n.hash;(k.sunLength!==u||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==w||k.rectAreaLength!==I||k.hemiLength!==E||k.numSunShadows!==d||k.numDirectionalShadows!==D||k.numPointShadows!==C||k.numSpotShadows!==y||k.numSpotMaps!==R||k.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=w,n.rectArea.length=I,n.point.length=m,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+R-W,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=P,k.sunLength=u,k.directionalLength=g,k.pointLength=m,k.spotLength=w,k.rectAreaLength=I,k.hemiLength=E,k.numSunShadows=d,k.numDirectionalShadows=D,k.numPointShadows=C,k.numSpotShadows=y,k.numSpotMaps=R,k.numLightProbes=P,n.version=Zx++)}function l(c,h){let f=0,p=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let E=c[w];if(E.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(m),f++}else if(E.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(m),p++}else if(E.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Wd(s){let t=new Kx(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Wd(s),t.set(i,[o])):r>=a.length?(o=new Wd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],n_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Xd=new Ze,qa=new $,Nh=new $;function i_(s,t,e){let n=new _s,i=new jt,r=new jt,a=new pn,o=new tl,l=new el,c={},h=e.maxTextureSize,f={[Ss]:Pn,[Pn]:Ss,[In]:In},p=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:jx,fragmentShader:t_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Qe;d.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(C,y,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Bu&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let W=s.getRenderTarget(),P=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),X=s.state;X.setBlending(is),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let K=m!==this.type;K&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(tt=>tt.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,tt=C.length;O<tt;O++){let rt=C[O],it=rt.shadow;if(it===void 0){me("WebGLShadowMap:",rt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;i.copy(it.mapSize);let Mt=it.getFrameExtents();i.multiply(Mt),r.copy(it.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Mt.x),i.x=r.x*Mt.x,it.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Mt.y),i.y=r.y*Mt.y,it.mapSize.y=r.y));let at=s.state.buffers.depth.getReversed();if(it.camera._reversedDepth=at,it.map===null||K===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===Nr){if(rt.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new wn(i.x,i.y,{format:Ts,type:Ln,minFilter:ei,magFilter:ei,generateMipmaps:!1}),it.map.texture.name=rt.name+".shadowMap",it.map.depthTexture=new ns(i.x,i.y,_i),it.map.depthTexture.name=rt.name+".shadowMapDepth",it.map.depthTexture.format=es,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=On,it.map.depthTexture.magFilter=On}else rt.isPointLight?(it.map=new $a(i.x),it.map.depthTexture=new va(i.x,Ri)):(it.map=new wn(i.x,i.y),it.map.depthTexture=new ns(i.x,i.y,Ri)),it.map.depthTexture.name=rt.name+".shadowMap",it.map.depthTexture.format=es,this.type===Vs?(it.map.depthTexture.compareFunction=at?vh:_h,it.map.depthTexture.minFilter=ei,it.map.depthTexture.magFilter=ei):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=On,it.map.depthTexture.magFilter=On);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==i.x||it.map.height!==i.y)&&it.map.setSize(i.x,i.y);let vt=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();rt.isPointLight!==!0&&it.updateMatrices(rt,R);let Tt=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:R.layers;for(let Ft=0;Ft<vt;Ft++){let ft=it.getCamera(Ft);if(rt.isPointLight){let st=it.camera,wt=it.matrix,Ct=rt.distance||st.far;Ct!==st.far&&(st.far=Ct,st.updateProjectionMatrix()),qa.setFromMatrixPosition(rt.matrixWorld),st.position.copy(qa),Nh.copy(st.position),Nh.add(e_[Ft]),st.up.copy(n_[Ft]),st.lookAt(Nh),st.updateMatrixWorld(),wt.makeTranslation(-qa.x,-qa.y,-qa.z),Xd.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),it._frustum.setFromProjectionMatrix(Xd,st.coordinateSystem,st.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)s.setRenderTarget(it.map,Ft),s.clear();else{Ft===0&&(s.setRenderTarget(it.map),s.clear());let st=it.getViewport(Ft);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),X.viewport(a)}n=it.getFrustum(Ft),E(y,R,ft,rt,Tt,this.type)}it.isPointLightShadow!==!0&&this.type===Nr&&w(it,R),it.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(W,P,k)};function w(C,y){let R=t.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new wn(i.x,i.y,{format:Ts,type:Ln}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(y,null,R,p,x,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(y,null,R,u,x,null)}function I(C,y,R,W){let P=null,k=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)P=k;else if(P=R.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=P.uuid,K=y.uuid,O=c[X];O===void 0&&(O={},c[X]=O);let tt=O[K];tt===void 0&&(tt=P.clone(),O[K]=tt,y.addEventListener("dispose",D)),P=tt}if(P.visible=y.visible,P.wireframe=y.wireframe,W===Nr?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:f[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=s.properties.get(P);X.light=R}return P}function E(C,y,R,W,P,k){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&k===Nr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=t.update(C),tt=C.material;if(Array.isArray(tt)){let rt=O.groups;for(let it=0,Mt=rt.length;it<Mt;it++){let at=rt[it],vt=tt[at.materialIndex];if(vt&&vt.visible){let Tt=I(C,vt,W,k);C.onBeforeShadow(s,C,y,R,O,Tt,at),s.renderBufferDirect(R,null,O,Tt,C,at),C.onAfterShadow(s,C,y,R,O,Tt,at)}}}else if(tt.visible){let rt=I(C,tt,W,k);C.onBeforeShadow(s,C,y,R,O,rt,null),s.renderBufferDirect(R,null,O,rt,C,null),C.onAfterShadow(s,C,y,R,O,rt,null)}}let K=C.children;for(let O=0,tt=K.length;O<tt;O++)E(K[O],y,R,W,P,k)}function D(C){C.target.removeEventListener("dispose",D);for(let R in c){let W=c[R],P=C.target.uuid;P in W&&(W[P].dispose(),delete W[P])}}}function s_(s,t){function e(){let B=!1,xt=new pn,pt=null,Vt=new pn(0,0,0,0);return{setMask:function(Bt){pt!==Bt&&!B&&(s.colorMask(Bt,Bt,Bt,Bt),pt=Bt)},setLocked:function(Bt){B=Bt},setClear:function(Bt,Xt,Z,pe,Rt){Rt===!0&&(Bt*=pe,Xt*=pe,Z*=pe),xt.set(Bt,Xt,Z,pe),Vt.equals(xt)===!1&&(s.clearColor(Bt,Xt,Z,pe),Vt.copy(xt))},reset:function(){B=!1,pt=null,Vt.set(-1,0,0,0)}}}function n(){let B=!1,xt=!1,pt=null,Vt=null,Bt=null;return{setReversed:function(Xt){if(xt!==Xt){let Z=t.get("EXT_clip_control");Xt?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),xt=Xt;let pe=Bt;Bt=null,this.setClear(pe)}},getReversed:function(){return xt},setTest:function(Xt){Xt?mt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(Xt){pt!==Xt&&!B&&(s.depthMask(Xt),pt=Xt)},setFunc:function(Xt){if(xt&&(Xt=xd[Xt]),Vt!==Xt){switch(Xt){case Uo:s.depthFunc(s.NEVER);break;case Fo:s.depthFunc(s.ALWAYS);break;case Oo:s.depthFunc(s.LESS);break;case vr:s.depthFunc(s.LEQUAL);break;case Bo:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case ko:s.depthFunc(s.GREATER);break;case Ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Vt=Xt}},setLocked:function(Xt){B=Xt},setClear:function(Xt){Bt!==Xt&&(Bt=Xt,xt&&(Xt=1-Xt),s.clearDepth(Xt))},reset:function(){B=!1,pt=null,Vt=null,Bt=null,xt=!1}}}function i(){let B=!1,xt=null,pt=null,Vt=null,Bt=null,Xt=null,Z=null,pe=null,Rt=null;return{setTest:function(ie){B||(ie?mt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(ie){xt!==ie&&!B&&(s.stencilMask(ie),xt=ie)},setFunc:function(ie,ae,Nt){(pt!==ie||Vt!==ae||Bt!==Nt)&&(s.stencilFunc(ie,ae,Nt),pt=ie,Vt=ae,Bt=Nt)},setOp:function(ie,ae,Nt){(Xt!==ie||Z!==ae||pe!==Nt)&&(s.stencilOp(ie,ae,Nt),Xt=ie,Z=ae,pe=Nt)},setLocked:function(ie){B=ie},setClear:function(ie){Rt!==ie&&(s.clearStencil(ie),Rt=ie)},reset:function(){B=!1,xt=null,pt=null,Vt=null,Bt=null,Xt=null,Z=null,pe=null,Rt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],x=null,g=!1,m=null,w=null,I=null,E=null,D=null,C=null,y=null,R=new Jt(0,0,0),W=0,P=!1,k=null,X=null,K=null,O=null,tt=null,rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,Mt=0,at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(at)[1]),it=Mt>=1):at.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),it=Mt>=2);let vt=null,Tt={},Ft=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),st=new pn().fromArray(Ft),wt=new pn().fromArray(ft);function Ct(B,xt,pt,Vt){let Bt=new Uint8Array(4),Xt=s.createTexture();s.bindTexture(B,Xt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Z=0;Z<pt;Z++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,Vt,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(xt+Z,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Xt}let Ut={};Ut[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(vr),Ee(!1),Ae(ah),mt(s.CULL_FACE),De(is);function mt(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function zt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function ge(B,xt){return p[B]!==xt?(s.bindFramebuffer(B,xt),p[B]=xt,B===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=xt),B===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function Et(B,xt){let pt=d,Vt=!1;if(B){pt=u.get(xt),pt===void 0&&(pt=[],u.set(xt,pt));let Bt=B.textures;if(pt.length!==Bt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Xt=0,Z=Bt.length;Xt<Z;Xt++)pt[Xt]=s.COLOR_ATTACHMENT0+Xt;pt.length=Bt.length,Vt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,Vt=!0);Vt&&s.drawBuffers(pt)}function qt(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let re={[Ws]:s.FUNC_ADD,[ku]:s.FUNC_SUBTRACT,[Hu]:s.FUNC_REVERSE_SUBTRACT};re[Gu]=s.MIN,re[Vu]=s.MAX;let ee={[Wu]:s.ZERO,[Xu]:s.ONE,[qu]:s.SRC_COLOR,[ch]:s.SRC_ALPHA,[Qu]:s.SRC_ALPHA_SATURATE,[Ju]:s.DST_COLOR,[$u]:s.DST_ALPHA,[Yu]:s.ONE_MINUS_SRC_COLOR,[hh]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[Zu]:s.ONE_MINUS_DST_ALPHA,[ju]:s.CONSTANT_COLOR,[td]:s.ONE_MINUS_CONSTANT_COLOR,[ed]:s.CONSTANT_ALPHA,[nd]:s.ONE_MINUS_CONSTANT_ALPHA};function De(B,xt,pt,Vt,Bt,Xt,Z,pe,Rt,ie){if(B===is){g===!0&&(zt(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),B!==zu){if(B!==m||ie!==P){if((w!==Ws||D!==Ws)&&(s.blendEquation(s.FUNC_ADD),w=Ws,D=Ws),ie)switch(B){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yn:s.blendFunc(s.ONE,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ye("WebGLState: Invalid blending: ",B);break}else switch(B){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",B);break}I=null,E=null,C=null,y=null,R.set(0,0,0),W=0,m=B,P=ie}return}Bt=Bt||xt,Xt=Xt||pt,Z=Z||Vt,(xt!==w||Bt!==D)&&(s.blendEquationSeparate(re[xt],re[Bt]),w=xt,D=Bt),(pt!==I||Vt!==E||Xt!==C||Z!==y)&&(s.blendFuncSeparate(ee[pt],ee[Vt],ee[Xt],ee[Z]),I=pt,E=Vt,C=Xt,y=Z),(pe.equals(R)===!1||Rt!==W)&&(s.blendColor(pe.r,pe.g,pe.b,Rt),R.copy(pe),W=Rt),m=B,P=!1}function we(B,xt){B.side===In?zt(s.CULL_FACE):mt(s.CULL_FACE);let pt=B.side===Pn;xt&&(pt=!pt),Ee(pt),B.blending===ws&&B.transparent===!1?De(is):De(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Vt=B.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(B){k!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),k=B)}function Ae(B){B!==Fu?(mt(s.CULL_FACE),B!==X&&(B===ah?s.cullFace(s.BACK):B===Ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),X=B}function Fe(B){B!==K&&(it&&s.lineWidth(B),K=B)}function Ce(B,xt,pt){B?(mt(s.POLYGON_OFFSET_FILL),(O!==xt||tt!==pt)&&(O=xt,tt=pt,a.getReversed()&&(xt=-xt,pt=-pt),s.polygonOffset(xt,pt))):zt(s.POLYGON_OFFSET_FILL)}function Ht(B){B?mt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Pe(B){B===void 0&&(B=s.TEXTURE0+rt-1),vt!==B&&(s.activeTexture(B),vt=B)}function be(B,xt,pt){pt===void 0&&(vt===null?pt=s.TEXTURE0+rt-1:pt=vt);let Vt=Tt[pt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Tt[pt]=Vt),(Vt.type!==B||Vt.texture!==xt)&&(vt!==pt&&(s.activeTexture(pt),vt=pt),s.bindTexture(B,xt||Ut[B]),Vt.type=B,Vt.texture=xt)}function J(){let B=Tt[vt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Rn(){try{s.compressedTexImage2D(...arguments)}catch(B){ye("WebGLState:",B)}}function qe(){try{s.compressedTexImage3D(...arguments)}catch(B){ye("WebGLState:",B)}}function We(){try{s.texSubImage2D(...arguments)}catch(B){ye("WebGLState:",B)}}function ct(){try{s.texSubImage3D(...arguments)}catch(B){ye("WebGLState:",B)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(B){ye("WebGLState:",B)}}function Qt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){ye("WebGLState:",B)}}function ne(){try{s.texStorage2D(...arguments)}catch(B){ye("WebGLState:",B)}}function L(){try{s.texStorage3D(...arguments)}catch(B){ye("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){ye("WebGLState:",B)}}function et(){try{s.texImage3D(...arguments)}catch(B){ye("WebGLState:",B)}}function It(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function _t(B,xt){f[B]!==xt&&(s.pixelStorei(B,xt),f[B]=xt)}function kt(B){st.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function At(B){wt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),wt.copy(B))}function q(B,xt){let pt=c.get(xt);pt===void 0&&(pt=new WeakMap,c.set(xt,pt));let Vt=pt.get(B);Vt===void 0&&(Vt=s.getUniformBlockIndex(xt,B.name),s.uniformBlockBinding(xt,Vt,Vt),pt.set(B,Vt))}function dt(B,xt,pt){let Bt=c.get(xt).get(B);l[Bt]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Bt,pt),l[Bt]=pt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},vt=null,Tt={},p={},l={},u=new WeakMap,d=[],x=null,g=!1,m=null,w=null,I=null,E=null,D=null,C=null,y=null,R=new Jt(0,0,0),W=0,P=!1,k=null,X=null,K=null,O=null,tt=null,st.set(0,0,s.canvas.width,s.canvas.height),wt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:zt,bindFramebuffer:ge,drawBuffers:Et,useProgram:qt,setBlending:De,setMaterial:we,setFlipSided:Ee,setCullFace:Ae,setLineWidth:Fe,setPolygonOffset:Ce,setScissorTest:Ht,activeTexture:Pe,bindTexture:be,unbindTexture:J,compressedTexImage2D:Rn,compressedTexImage3D:qe,texImage2D:T,texImage3D:et,pixelStorei:_t,getParameter:It,updateUBOMapping:q,uniformBlockBinding:dt,texStorage2D:ne,texStorage3D:L,texSubImage2D:We,texSubImage3D:ct,compressedTexSubImage2D:_e,compressedTexSubImage3D:Qt,scissor:kt,viewport:At,reset:Pt}}function r_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,x=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):Mr("canvas")}function w(L,T,et){let It=1,_t=ne(L);if((_t.width>et||_t.height>et)&&(It=et/Math.max(_t.width,_t.height)),It<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let kt=Math.floor(It*_t.width),At=Math.floor(It*_t.height);p===void 0&&(p=m(kt,At));let q=T?m(kt,At):p;return q.width=kt,q.height=At,q.getContext("2d").drawImage(L,0,0,kt,At),me("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+kt+"x"+At+")."),q}else return"data"in L&&me("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function I(L){return L.generateMipmaps}function E(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,et,It,_t,kt=!1){if(L!==null){if(s[L]!==void 0)return s[L];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;It&&(At=t.get("EXT_texture_norm16"),At||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===s.RED&&(et===s.FLOAT&&(q=s.R32F),et===s.HALF_FLOAT&&(q=s.R16F),et===s.UNSIGNED_BYTE&&(q=s.R8),et===s.UNSIGNED_SHORT&&At&&(q=At.R16_EXT),et===s.SHORT&&At&&(q=At.R16_SNORM_EXT)),T===s.RED_INTEGER&&(et===s.UNSIGNED_BYTE&&(q=s.R8UI),et===s.UNSIGNED_SHORT&&(q=s.R16UI),et===s.UNSIGNED_INT&&(q=s.R32UI),et===s.BYTE&&(q=s.R8I),et===s.SHORT&&(q=s.R16I),et===s.INT&&(q=s.R32I)),T===s.RG&&(et===s.FLOAT&&(q=s.RG32F),et===s.HALF_FLOAT&&(q=s.RG16F),et===s.UNSIGNED_BYTE&&(q=s.RG8),et===s.UNSIGNED_SHORT&&At&&(q=At.RG16_EXT),et===s.SHORT&&At&&(q=At.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(et===s.UNSIGNED_BYTE&&(q=s.RG8UI),et===s.UNSIGNED_SHORT&&(q=s.RG16UI),et===s.UNSIGNED_INT&&(q=s.RG32UI),et===s.BYTE&&(q=s.RG8I),et===s.SHORT&&(q=s.RG16I),et===s.INT&&(q=s.RG32I)),T===s.RGB_INTEGER&&(et===s.UNSIGNED_BYTE&&(q=s.RGB8UI),et===s.UNSIGNED_SHORT&&(q=s.RGB16UI),et===s.UNSIGNED_INT&&(q=s.RGB32UI),et===s.BYTE&&(q=s.RGB8I),et===s.SHORT&&(q=s.RGB16I),et===s.INT&&(q=s.RGB32I)),T===s.RGBA_INTEGER&&(et===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),et===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),et===s.UNSIGNED_INT&&(q=s.RGBA32UI),et===s.BYTE&&(q=s.RGBA8I),et===s.SHORT&&(q=s.RGBA16I),et===s.INT&&(q=s.RGBA32I)),T===s.RGB&&(et===s.UNSIGNED_SHORT&&At&&(q=At.RGB16_EXT),et===s.SHORT&&At&&(q=At.RGB16_SNORM_EXT),et===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),et===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),T===s.RGBA){let dt=kt?oa:ze.getTransfer(_t);et===s.FLOAT&&(q=s.RGBA32F),et===s.HALF_FLOAT&&(q=s.RGBA16F),et===s.UNSIGNED_BYTE&&(q=dt===Ye?s.SRGB8_ALPHA8:s.RGBA8),et===s.UNSIGNED_SHORT&&At&&(q=At.RGBA16_EXT),et===s.SHORT&&At&&(q=At.RGBA16_SNORM_EXT),et===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),et===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(L,T){let et;return L?T===null||T===Ri||T===Ys?et=s.DEPTH24_STENCIL8:T===_i?et=s.DEPTH32F_STENCIL8:T===Fr&&(et=s.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ri||T===Ys?et=s.DEPTH_COMPONENT24:T===_i?et=s.DEPTH_COMPONENT32F:T===Fr&&(et=s.DEPTH_COMPONENT16),et}function R(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==On&&L.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function W(L){let T=new WeakRef(L);n.get(L).__ref=T,d.add(T),x.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function k(L){K(L.target)}function X(L){O(L.target)}function K(L){L.removeEventListener("dispose",k),P(L),rt(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",X),P(L),Mt(L)}function tt(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):K(T))}d.clear(),f.clear()}function rt(L){let T=n.get(L);if(T.__webglInit===void 0)return;let et=L.source,It=u.get(et);if(It){let _t=It[T.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&it(L),Object.keys(It).length===0&&u.delete(et)}n.remove(L)}function it(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let et=L.source,It=u.get(et);delete It[T.__cacheKey],a.memory.textures--}function Mt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=L.depthTexture;if(et&&et.renderTarget===L&&K(et),L.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let kt=0;kt<T.__webglFramebuffer[_t].length;kt++)s.deleteFramebuffer(T.__webglFramebuffer[_t][kt]);else s.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)s.deleteFramebuffer(T.__webglFramebuffer[_t]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let It=L.textures;for(let _t=0,kt=It.length;_t<kt;_t++){let At=n.get(It[_t]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(It[_t])}n.remove(L)}let at=0;function vt(){at=0}function Tt(){return at}function Ft(L){at=L}function ft(){let L=at;return L>=i.maxTextures&&me("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),at+=1,L}function st(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function wt(L,T){let et=n.get(L);if(L.isVideoTexture&&_e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){let It=L.image;if(It===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{we(et,L,T);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,et.__webglTexture,s.TEXTURE0+T)}function Ct(L,T){let et=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){we(et,L,T);return}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,et.__webglTexture,s.TEXTURE0+T)}function Ut(L,T){let et=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){we(et,L,T);return}e.bindTexture(s.TEXTURE_3D,et.__webglTexture,s.TEXTURE0+T)}function mt(L,T){let et=n.get(L);if(L.version>0&&et.__version!==L.version){Ee(et,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture,s.TEXTURE0+T)}let zt={[xs]:s.REPEAT,[Ui]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},ge={[On]:s.NEAREST,[rd]:s.NEAREST_MIPMAP_NEAREST,[Ba]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[xl]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},Et={[cd]:s.NEVER,[yh]:s.ALWAYS,[hd]:s.LESS,[_h]:s.LEQUAL,[ud]:s.EQUAL,[vh]:s.GEQUAL,[dd]:s.GREATER,[fd]:s.NOTEQUAL};function qt(L,T){if(T.type===_i&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ei||T.magFilter===xl||T.magFilter===Ba||T.magFilter===ss||T.minFilter===ei||T.minFilter===xl||T.minFilter===Ba||T.minFilter===ss)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,zt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,zt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,zt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ge[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===On||T.minFilter!==Ba&&T.minFilter!==ss||T.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function re(L,T){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",k),W(T));let It=T.source,_t=u.get(It);_t===void 0&&(_t={},u.set(It,_t));let kt=st(T);if(kt!==L.__cacheKey){_t[kt]===void 0&&(_t[kt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,et=!0),_t[kt].usedTimes++;let At=_t[L.__cacheKey];At!==void 0&&(_t[L.__cacheKey].usedTimes--,At.usedTimes===0&&it(T)),L.__cacheKey=kt,L.__webglTexture=_t[kt].texture}return et}function ee(L,T,et){return Math.floor(Math.floor(L/et)/T)}function De(L,T,et,It){let kt=L.updateRanges;if(kt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,et,It,T.data);else{kt.sort((B,xt)=>B.start-xt.start);let At=0;for(let B=1;B<kt.length;B++){let xt=kt[At],pt=kt[B],Vt=xt.start+xt.count,Bt=ee(pt.start,T.width,4),Xt=ee(xt.start,T.width,4);pt.start<=Vt+1&&Bt===Xt&&ee(pt.start+pt.count-1,T.width,4)===Bt?xt.count=Math.max(xt.count,pt.start+pt.count-xt.start):(++At,kt[At]=pt)}kt.length=At+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),dt=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,xt=kt.length;B<xt;B++){let pt=kt[B],Vt=Math.floor(pt.start/4),Bt=Math.ceil(pt.count/4),Xt=Vt%T.width,Z=Math.floor(Vt/T.width),pe=Bt,Rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(s.TEXTURE_2D,0,Xt,Z,pe,Rt,et,It,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function we(L,T,et){let It=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(It=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(It=s.TEXTURE_3D);let _t=re(L,T),kt=T.source;e.bindTexture(It,L.__webglTexture,s.TEXTURE0+et);let At=n.get(kt);if(kt.version!==At.__version||_t===!0){if(e.activeTexture(s.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Rt=ze.getPrimaries(ze.workingColorSpace),ie=T.colorSpace===Pi?null:ze.getPrimaries(T.colorSpace),ae=T.colorSpace===Pi||Rt===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let dt=w(T.image,!1,i.maxTextureSize);dt=Qt(T,dt);let Pt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),xt=C(T.internalFormat,Pt,B,T.normalized,T.colorSpace,T.isVideoTexture);qt(It,T);let pt,Vt=T.mipmaps,Bt=T.isVideoTexture!==!0,Xt=At.__version===void 0||_t===!0,Z=kt.dataReady,pe=R(T,dt);if(T.isDepthTexture)xt=y(T.format===rs,T.type),Xt&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,xt,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,xt,dt.width,dt.height,0,Pt,B,null));else if(T.isDataTexture)if(Vt.length>0){Bt&&Xt&&e.texStorage2D(s.TEXTURE_2D,pe,xt,Vt[0].width,Vt[0].height);for(let Rt=0,ie=Vt.length;Rt<ie;Rt++)pt=Vt[Rt],Bt?Z&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,pt.width,pt.height,Pt,B,pt.data):e.texImage2D(s.TEXTURE_2D,Rt,xt,pt.width,pt.height,0,Pt,B,pt.data);T.generateMipmaps=!1}else Bt?(Xt&&e.texStorage2D(s.TEXTURE_2D,pe,xt,dt.width,dt.height),Z&&De(T,dt,Pt,B)):e.texImage2D(s.TEXTURE_2D,0,xt,dt.width,dt.height,0,Pt,B,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Bt&&Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,xt,Vt[0].width,Vt[0].height,dt.depth);for(let Rt=0,ie=Vt.length;Rt<ie;Rt++)if(pt=Vt[Rt],T.format!==Ci)if(Pt!==null)if(Bt){if(Z)if(T.layerUpdates.size>0){let ae=Ah(pt.width,pt.height,T.format,T.type);for(let Nt of T.layerUpdates){let He=pt.data.subarray(Nt*ae/pt.data.BYTES_PER_ELEMENT,(Nt+1)*ae/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,Nt,pt.width,pt.height,1,Pt,He)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,pt.width,pt.height,dt.depth,Pt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Rt,xt,pt.width,pt.height,dt.depth,0,pt.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,pt.width,pt.height,dt.depth,Pt,B,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Rt,xt,pt.width,pt.height,dt.depth,0,Pt,B,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Bt&&Xt&&e.texStorage2D(s.TEXTURE_2D,pe,xt,Vt[0].width,Vt[0].height);for(let Rt=0,ie=Vt.length;Rt<ie;Rt++)pt=Vt[Rt],T.format!==Ci?Pt!==null?Bt?Z&&e.compressedTexSubImage2D(s.TEXTURE_2D,Rt,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,Rt,xt,pt.width,pt.height,0,pt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Z&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,pt.width,pt.height,Pt,B,pt.data):e.texImage2D(s.TEXTURE_2D,Rt,xt,pt.width,pt.height,0,Pt,B,pt.data)}else if(T.isDataArrayTexture)if(Bt){if(Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,xt,dt.width,dt.height,dt.depth),Z)if(T.layerUpdates.size>0){let Rt=Ah(dt.width,dt.height,T.format,T.type);for(let ie of T.layerUpdates){let ae=dt.data.subarray(ie*Rt/dt.data.BYTES_PER_ELEMENT,(ie+1)*Rt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,dt.width,dt.height,1,Pt,B,ae)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,B,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,xt,dt.width,dt.height,dt.depth,0,Pt,B,dt.data);else if(T.isData3DTexture)Bt?(Xt&&e.texStorage3D(s.TEXTURE_3D,pe,xt,dt.width,dt.height,dt.depth),Z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,B,dt.data)):e.texImage3D(s.TEXTURE_3D,0,xt,dt.width,dt.height,dt.depth,0,Pt,B,dt.data);else if(T.isFramebufferTexture){if(Xt)if(Bt)e.texStorage2D(s.TEXTURE_2D,pe,xt,dt.width,dt.height);else{let Rt=dt.width,ie=dt.height;for(let ae=0;ae<pe;ae++)e.texImage2D(s.TEXTURE_2D,ae,xt,Rt,ie,0,Pt,B,null),Rt>>=1,ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Rt=s.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),dt.parentNode!==Rt){Rt.appendChild(dt),f.add(T),Rt.onpaint=ie=>{let ae=ie.changedElements;for(let Nt of f)ae.includes(Nt.image)&&(Nt.needsUpdate=!0)},Rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,dt);else{let ae=s.RGBA,Nt=s.RGBA,He=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Nt,He,dt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Bt&&Xt){let Rt=ne(Vt[0]);e.texStorage2D(s.TEXTURE_2D,pe,xt,Rt.width,Rt.height)}for(let Rt=0,ie=Vt.length;Rt<ie;Rt++)pt=Vt[Rt],Bt?Z&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,Pt,B,pt):e.texImage2D(s.TEXTURE_2D,Rt,xt,Pt,B,pt);T.generateMipmaps=!1}else if(Bt){if(Xt){let Rt=ne(dt);e.texStorage2D(s.TEXTURE_2D,pe,xt,Rt.width,Rt.height)}Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,B,dt)}else e.texImage2D(s.TEXTURE_2D,0,xt,Pt,B,dt);I(T)&&T.mipmapsAutoUpdate===!0&&E(It),At.__version=kt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ee(L,T,et){if(T.image.length!==6)return;let It=re(L,T),_t=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+et);let kt=n.get(_t);if(_t.version!==kt.__version||It===!0){e.activeTexture(s.TEXTURE0+et);let At=ze.getPrimaries(ze.workingColorSpace),q=T.colorSpace===Pi?null:ze.getPrimaries(T.colorSpace),dt=T.colorSpace===Pi||At===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let Nt=0;Nt<6;Nt++)!Pt&&!B?xt[Nt]=w(T.image[Nt],!0,i.maxCubemapSize):xt[Nt]=B?T.image[Nt].image:T.image[Nt],xt[Nt]=Qt(T,xt[Nt]);let pt=xt[0],Vt=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type),Xt=C(T.internalFormat,Vt,Bt,T.normalized,T.colorSpace),Z=T.isVideoTexture!==!0,pe=kt.__version===void 0||It===!0,Rt=_t.dataReady,ie=R(T,pt);qt(s.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(Xt=y(T.format===rs,T.type),pe)if(Z)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Xt,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Xt,pt.width,pt.height,0,Vt,Bt,null)}else if(Pt){Z&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Xt,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){ae=xt[Nt].mipmaps;for(let He=0;He<ae.length;He++){let yn=ae[He];T.format!==Ci?Vt!==null?Z?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He,0,0,yn.width,yn.height,Vt,yn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He,Xt,yn.width,yn.height,0,yn.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He,0,0,yn.width,yn.height,Vt,Bt,yn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He,Xt,yn.width,yn.height,0,Vt,Bt,yn.data)}}}else{if(ae=T.mipmaps,Z&&pe){ae.length>0&&ie++;let Nt=ne(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Xt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(B){Z?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,xt[Nt].width,xt[Nt].height,Vt,Bt,xt[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Xt,xt[Nt].width,xt[Nt].height,0,Vt,Bt,xt[Nt].data);for(let He=0;He<ae.length;He++){let Bn=ae[He].image[Nt].image;Z?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He+1,0,0,Bn.width,Bn.height,Vt,Bt,Bn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He+1,Xt,Bn.width,Bn.height,0,Vt,Bt,Bn.data)}}else{Z?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Vt,Bt,xt[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Xt,Vt,Bt,xt[Nt]);for(let He=0;He<ae.length;He++){let yn=ae[He];Z?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He+1,0,0,Vt,Bt,yn.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,He+1,Xt,Vt,Bt,yn.image[Nt])}}}I(T)&&T.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),kt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ae(L,T,et,It,_t,kt){let At=r.convert(et.format,et.colorSpace),q=r.convert(et.type),dt=C(et.internalFormat,At,q,et.normalized,et.colorSpace),Pt=n.get(T),B=n.get(et);if(B.__renderTarget=T,!Pt.__hasExternalTextures){let xt=Math.max(1,T.width>>kt),pt=Math.max(1,T.height>>kt);_t===s.TEXTURE_3D||_t===s.TEXTURE_2D_ARRAY?e.texImage3D(_t,kt,dt,xt,pt,T.depth,0,At,q,null):e.texImage2D(_t,kt,dt,xt,pt,0,At,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ct(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,It,_t,B.__webglTexture,0,We(T)):(_t===s.TEXTURE_2D||_t>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,It,_t,B.__webglTexture,kt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(L,T,et){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let It=T.depthTexture,_t=It&&It.isDepthTexture?It.type:null,kt=y(T.stencilBuffer,_t),At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(T),kt,T.width,T.height):et?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(T),kt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,kt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,L)}else{let It=T.textures;for(let _t=0;_t<It.length;_t++){let kt=It[_t],At=r.convert(kt.format,kt.colorSpace),q=r.convert(kt.type),dt=C(kt.internalFormat,At,q,kt.normalized,kt.colorSpace);ct(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(T),dt,T.width,T.height):et?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(T),dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,dt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(L,T,et){let It=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(T.depthTexture);_t.__renderTarget=T;let kt=It?T.depthTexture.image[0]:T.depthTexture.image;(!_t.__webglTexture||kt.width!==T.width||kt.height!==T.height)&&(kt.width=T.width,kt.height=T.height,T.depthTexture.needsUpdate=!0),It?mt(T.depthTexture,0):wt(T.depthTexture,0);let At=_t.__webglTexture,q=We(T),dt=It?s.TEXTURE_CUBE_MAP_POSITIVE_X+et:s.TEXTURE_2D,Pt=T.depthTexture.format===rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===es)ct(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,dt,At,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,dt,At,0);else if(T.depthTexture.format===rs)ct(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,dt,At,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,dt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){let T=n.get(L),et=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let It=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),It){let _t=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,It.removeEventListener("dispose",_t)};It.addEventListener("dispose",_t),T.__depthDisposeCallback=_t}T.__boundDepthTexture=It}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let It=0;It<6;It++)Ce(T.__webglFramebuffer[It],L,It);else L.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],L,0):Ce(T.__webglFramebuffer,L,0);else if(et){T.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[It]),T.__webglDepthbuffer[It]===void 0)T.__webglDepthbuffer[It]=s.createRenderbuffer(),Fe(T.__webglDepthbuffer[It],L,!1);else{let _t=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=T.__webglDepthbuffer[It];s.bindRenderbuffer(s.RENDERBUFFER,kt),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,kt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Fe(T.__webglDepthbuffer,L,!1);else{let _t=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,kt),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,kt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(L,T,et){let It=n.get(L);T!==void 0&&Ae(It.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),et!==void 0&&Ht(L)}function be(L){let T=L.texture,et=n.get(L),It=n.get(T);L.addEventListener("dispose",X),W(L);let _t=L.textures,kt=L.isWebGLCubeRenderTarget===!0,At=_t.length>1;if(At||(It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture()),It.__version=T.version,a.memory.textures++),kt){et.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){et.__webglFramebuffer[q]=[];for(let dt=0;dt<T.mipmaps.length;dt++)et.__webglFramebuffer[q][dt]=s.createFramebuffer()}else et.__webglFramebuffer[q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)et.__webglFramebuffer[q]=s.createFramebuffer()}else et.__webglFramebuffer=s.createFramebuffer();if(At)for(let q=0,dt=_t.length;q<dt;q++){let Pt=n.get(_t[q]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&ct(L)===!1){et.__webglMultisampledFramebuffer=s.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let q=0;q<_t.length;q++){let dt=_t[q];et.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,et.__webglColorRenderbuffer[q]);let Pt=r.convert(dt.format,dt.colorSpace),B=r.convert(dt.type),xt=C(dt.internalFormat,Pt,B,dt.normalized,dt.colorSpace,L.isXRRenderTarget===!0),pt=We(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,xt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,et.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe(et.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(kt){e.bindTexture(s.TEXTURE_CUBE_MAP,It.__webglTexture),qt(s.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)Ae(et.__webglFramebuffer[q][dt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,dt);else Ae(et.__webglFramebuffer[q],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);I(T)?E(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let q=0,dt=_t.length;q<dt;q++){let Pt=_t[q],B=n.get(Pt),xt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,B.__webglTexture),qt(xt,Pt),Ae(et.__webglFramebuffer,L,Pt,s.COLOR_ATTACHMENT0+q,xt,0),I(Pt)&&E(xt)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(q=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,It.__webglTexture),qt(q,T),T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)Ae(et.__webglFramebuffer[dt],L,T,s.COLOR_ATTACHMENT0,q,dt);else Ae(et.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,q,0);I(T)?E(q):T.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ht(L)}function J(L){let T=L.textures;for(let et=0,It=T.length;et<It;et++){let _t=T[et];if(I(_t)&&_t.mipmapsAutoUpdate===!0){let kt=D(L),At=n.get(_t).__webglTexture;e.bindTexture(kt,At),E(kt),e.unbindTexture()}}}let Rn=[];function qe(L){if(L.samples>0){if(ct(L)===!1){let T=L.textures,et=L.width,It=L.height,_t=s.COLOR_BUFFER_BIT,kt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(L),q=T.length>1;if(q)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,et,It,0,0,et,It,_t,s.NEAREST),l===!0&&(Rn.length=0,Rn.push(s.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Rn.push(kt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,B,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function We(L){return Math.min(i.maxSamples,L.samples)}function ct(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Qt(L,T){let et=L.colorSpace,It=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==aa&&et!==Pi&&(ze.getTransfer(et)===Ye?(It!==Ci||_t!==ai)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",et)),T}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=vt,this.getTextureUnits=Tt,this.setTextureUnits=Ft,this.setTexture2D=wt,this.setTexture2DArray=Ct,this.setTexture3D=Ut,this.setTextureCube=mt,this.rebindTextures=Pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ct,this.dispose=tt}function a_(s,t){function e(n,i=Pi){let r,a=ze.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return s.BYTE;if(n===fh)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===_i)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===gh)return s.ALPHA;if(n===xh)return s.RGB;if(n===Ci)return s.RGBA;if(n===es)return s.DEPTH_COMPONENT;if(n===rs)return s.DEPTH_STENCIL;if(n===Ml)return s.RED;if(n===bl)return s.RED_INTEGER;if(n===Ts)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===wl)return s.RGBA_INTEGER;if(n===za||n===ka||n===Ha||n===Ga)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===El||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Va||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Wa||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Fi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,x=typeof XRWebGLBinding<"u",g=new Hh,m={},w=e.getContextAttributes(),I=null,E=null,D=[],C=[],y=new jt,R=null,W=null,P=new Xn;P.viewport=new pn;let k=new Xn;k.viewport=new pn;let X=[P,k],K=new dl,O=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let wt=D[st];return wt===void 0&&(wt=new wr,D[st]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(st){let wt=D[st];return wt===void 0&&(wt=new wr,D[st]=wt),wt.getGripSpace()},this.getHand=function(st){let wt=D[st];return wt===void 0&&(wt=new wr,D[st]=wt),wt.getHandSpace()};function rt(st){let wt=C.indexOf(st.inputSource);if(wt===-1)return;let Ct=D[wt];Ct!==void 0&&(Ct.update(st.inputSource,st.frame,c||a),Ct.dispatchEvent({type:st.type,data:st.inputSource}))}function it(){i.removeEventListener("select",rt),i.removeEventListener("selectstart",rt),i.removeEventListener("selectend",rt),i.removeEventListener("squeeze",rt),i.removeEventListener("squeezestart",rt),i.removeEventListener("squeezeend",rt),i.removeEventListener("end",it),i.removeEventListener("inputsourceschange",Mt);for(let st=0;st<D.length;st++){let wt=C[st];wt!==null&&(C[st]=null,D[st].disconnect(wt))}O=null,tt=null,g.reset();for(let st in m)delete m[st];if(t.setRenderTarget(I),u=null,p=null,f=null,i=null,E=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),W!==null){let st=W.camera;st.fov=W.fov,st.zoom=W.zoom,st.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",rt),i.addEventListener("selectstart",rt),i.addEventListener("selectend",rt),i.addEventListener("squeeze",rt),i.addEventListener("squeezestart",rt),i.addEventListener("squeezeend",rt),i.addEventListener("end",it),i.addEventListener("inputsourceschange",Mt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ut=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=w.stencil?rs:es,Ut=w.stencil?Ys:Ri);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(zt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new wn(p.textureWidth,p.textureHeight,{format:Ci,type:ai,depthTexture:new ns(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new wn(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Mt(st){for(let wt=0;wt<st.removed.length;wt++){let Ct=st.removed[wt],Ut=C.indexOf(Ct);Ut>=0&&(C[Ut]=null,D[Ut].disconnect(Ct))}for(let wt=0;wt<st.added.length;wt++){let Ct=st.added[wt],Ut=C.indexOf(Ct);if(Ut===-1){for(let zt=0;zt<D.length;zt++)if(zt>=C.length){C.push(Ct),Ut=zt;break}else if(C[zt]===null){C[zt]=Ct,Ut=zt;break}if(Ut===-1)break}let mt=D[Ut];mt&&mt.connect(Ct)}}function at(st,wt){wt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(wt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let wt=st.near,Ct=st.far;g.texture!==null&&(g.depthNear>0&&(wt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),K.near=k.near=P.near=wt,K.far=k.far=P.far=Ct,(O!==K.near||tt!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),O=K.near,tt=K.far),K.layers.mask=st.layers.mask|6,P.layers.mask=K.layers.mask&-5,k.layers.mask=K.layers.mask&-3;let Ut=st.parent,mt=K.cameras;at(K,Ut);for(let zt=0;zt<mt.length;zt++)at(mt[zt],Ut);K.projectionMatrix.copy(P.projectionMatrix),K.projectionMatrixInverse.copy(P.projectionMatrixInverse),W===null&&st.isPerspectiveCamera&&(W={camera:st,fov:st.fov,zoom:st.zoom}),vt(st,K,Ut)};function vt(st,wt,Ct){Ct===null?st.matrix.copy(wt.matrixWorld):(st.matrix.copy(Ct.matrixWorld),st.matrix.invert(),st.matrix.multiply(wt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(wt.projectionMatrix),st.projectionMatrixInverse.copy(wt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=ca*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(st){l=st,p!==null&&(p.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(st){return m[st]};let Tt=null;function Ft(st,wt){if(h=wt.getViewerPose(c||a),d=wt,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let Ut=!1;Ct.length!==K.cameras.length&&(K.cameras.length=0,Ut=!0);for(let Et=0;Et<Ct.length;Et++){let qt=Ct[Et],re=null;if(u!==null)re=u.getViewport(qt);else{let De=f.getViewSubImage(p,qt);re=De.viewport,Et===0&&(t.setRenderTargetTextures(E,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(E))}let ee=X[Et];ee===void 0&&(ee=new Xn,ee.layers.enable(Et),ee.viewport=new pn,X[Et]=ee),ee.matrix.fromArray(qt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(qt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(re.x,re.y,re.width,re.height),Et===0&&(K.matrix.copy(ee.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ut===!0&&K.cameras.push(ee)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Et=f.getDepthInformation(Ct[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,i.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<Ct.length;Et++){let qt=Ct[Et].camera;if(qt){let re=m[qt];re||(re=new ya,m[qt]=re);let ee=f.getCameraImage(qt);re.sourceTexture=ee}}}}for(let Ct=0;Ct<D.length;Ct++){let Ut=C[Ct],mt=D[Ct];Ut!==null&&mt!==void 0&&mt.update(Ut,wt,c||a)}Tt&&Tt(st,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),d=null}let ft=new qd;ft.setAnimationLoop(Ft),this.setAnimationLoop=function(st){Tt=st},this.dispose=function(){}}},c_=new Ze,nf=new Se;nf.set(-1,0,0,0,1,0,0,0,1);function h_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,w,I,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&u(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,w,I):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=t.get(m),I=w.envMap,E=w.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=I*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,w){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u_(s,t,e,n){let i={},r={};function a(w,I){let E=I.program;n.uniformBlockBinding(w,E,i[w.id])}function o(w,I){let E=i[w.id];E===void 0&&(d(w),E=l(w),i[w.id]=E,w.addEventListener("dispose",g));let D=I.program;n.updateUBOMapping(w,D);let C=t.render.frame;r[w.id]!==C&&(c(w),r[w.id]=C)}function l(w){let I=s.createBuffer(),E=w.__size,D=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,E,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(w){let I=i[w.id],E=w.uniforms,D=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let C=0,y=E.length;C<y;C++){let R=E[C];if(Array.isArray(R))for(let W=0,P=R.length;W<P;W++)h(R[W],C,W,D);else h(R,C,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,I,E,D){if(p(w,I,E,D)===!0){let C=w.__offset,y=w.value;if(Array.isArray(y)){let R=0;for(let W=0;W<y.length;W++){let P=y[W],k=x(P,!0);f(P,w.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}function f(w,I,E){typeof w=="number"||typeof w=="boolean"?I[E]=w:w.isMatrix3?(I[E]=w.elements[0],I[E+1]=w.elements[1],I[E+2]=w.elements[2],I[E+3]=0,I[E+4]=w.elements[3],I[E+5]=w.elements[4],I[E+6]=w.elements[5],I[E+7]=0,I[E+8]=w.elements[6],I[E+9]=w.elements[7],I[E+10]=w.elements[8],I[E+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-E),E):w.toArray(I,E)}function p(w,I,E,D){let C=w.value,y=I+"_"+E;if(Array.isArray(C)){D[y]===void 0&&(D[y]=[]);let R=D[y],W=!1;for(let P=0;P<C.length;P++)u(C[P],R,P)===!0&&(W=!0);return W}return u(C,D,y)}function u(w,I,E){if(I[E]===void 0)return typeof w=="number"||typeof w=="boolean"?I[E]=w:ArrayBuffer.isView(w)?I[E]=w.slice():I[E]=w.clone(),!0;{let D=I[E];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return I[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function d(w){let I=w.uniforms,E=0,D=16;for(let y=0,R=I.length;y<R;y++){let W=Array.isArray(I[y])?I[y]:[I[y]];for(let P=0,k=W.length;P<k;P++){let X=W[P],K=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(I[y])||Array.isArray(X.value),tt=E;for(let it=0,Mt=K.length;it<Mt;it++){let at=K[it],vt=x(at,O),Tt=E%D,Ft=Tt%vt.boundary,ft=Tt+Ft;E+=Ft,ft!==0&&D-ft<vt.storage&&(E+=D-ft),it===0&&(tt=E),E+=vt.storage}let rt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new rt((E-tt)/Float32Array.BYTES_PER_ELEMENT),X.__offset=tt}}let C=E%D;return C>0&&(E+=D-C),w.__size=E,w.__cache={},this}function x(w,I){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):me("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(w){let I=w.target;I.removeEventListener("dispose",g),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function m(){for(let w in i)s.deleteBuffer(i[w]);i={},r={}}return{bind:a,update:o,dispose:m}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function f_(){return Gi===null&&(Gi=new ma(d_,16,16,Ts,Ln),Gi.name="DFG_LUT",Gi.minFilter=ei,Gi.magFilter=ei,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var sc=class{constructor(t={}){let{canvas:e=pd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=ai}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=u,g=new Set([wl,Sl,bl]),m=new Set([ai,Ri,Fr,Ys,vl,yl]),w=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,C=null,y=[],R=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,X=null,K=null,O=null,tt=null;this._outputColorSpace=kn;let rt=0,it=0,Mt=null,at=-1,vt=null,Tt=new pn,Ft=new pn,ft=null,st=new Jt(0),wt=0,Ct=e.width,Ut=e.height,mt=1,zt=null,ge=null,Et=new pn(0,0,Ct,Ut),qt=new pn(0,0,Ct,Ut),re=!1,ee=new _s,De=new Yo,we=!1,Ee=!1,Ae=new Ze,Fe=new $,Ce=new pn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function be(){return Mt===null?mt:1}let J=n;function Rn(A,_){return e.getContext(A,_)}let qe,We,ct,_e,Qt,ne,L,T,et,It,_t,kt,At,q,dt,Pt,B,xt,pt,Vt,Bt,Xt,Z;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),J===null){let _="webgl2";if(J=Rn(_,A),J===null)throw Rn(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ye("WebGLRenderer: "+A.message),A}function pe(){qe=new wg(J),qe.init(),Bt=new a_(J,qe),We=new fg(J,qe,t,Bt),ct=new s_(J,qe),We.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),K=J.createFramebuffer(),O=J.createFramebuffer(),tt=J.createFramebuffer(),_e=new Ag(J),Qt=new Wx,ne=new r_(J,qe,ct,Qt,We,Bt,_e),L=new Sg(P),T=new Cp(J),Xt=new ug(J,T),et=new Tg(J,T,_e,Xt),It=new Cg(J,et,T,Xt,_e),xt=new Rg(J,We,ne),dt=new pg(Qt),_t=new Vx(P,L,qe,We,Xt,dt),kt=new h_(P,Qt),At=new qx,q=new Qx(qe),B=new hg(P,L,ct,It,d,l),Pt=new i_(P,It,We),Z=new u_(J,_e,We,ct),pt=new dg(J,qe,_e),Vt=new Eg(J,qe,_e),_e.programs=_t.programs,P.capabilities=We,P.extensions=qe,P.properties=Qt,P.renderLists=At,P.shadowMap=Pt,P.state=ct,P.info=_e}x!==ai&&(W=new Ig(x,e.width,e.height,o,i,r));let Rt=new Gh(P,J);this.xr=Rt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A!==void 0&&(mt=A,this.setSize(Ct,Ut,!1))},this.getSize=function(A){return A.set(Ct,Ut)},this.setSize=function(A,_,v=!0){if(Rt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=A,Ut=_,e.width=Math.floor(A*mt),e.height=Math.floor(_*mt),v===!0&&(e.style.width=A+"px",e.style.height=_+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,A,_)},this.getDrawingBufferSize=function(A){return A.set(Ct*mt,Ut*mt).floor()},this.setDrawingBufferSize=function(A,_,v){Ct=A,Ut=_,mt=v,e.width=Math.floor(A*v),e.height=Math.floor(_*v),this.setViewport(0,0,A,_)},this.setEffects=function(A){if(x===ai){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let _=0;_<A.length;_++)if(A[_].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Tt)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,_,v,b){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,_,v,b),ct.viewport(Tt.copy(Et).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(qt)},this.setScissor=function(A,_,v,b){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,_,v,b),ct.scissor(Ft.copy(qt).multiplyScalar(be()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){ct.setScissorTest(re=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,_=!0,v=!0){let b=0;if(A){let M=!1;if(Mt!==null){let F=Mt.texture.format;M=g.has(F)}if(M){let F=Mt.texture.type,U=m.has(F),H=B.getClearColor(),G=B.getClearAlpha(),z=H.r,V=H.g,Y=H.b;U?(w[0]=z,w[1]=V,w[2]=Y,w[3]=G,J.clearBufferuiv(J.COLOR,0,w)):(I[0]=z,I[1]=V,I[2]=Y,I[3]=G,J.clearBufferiv(J.COLOR,0,I))}else b|=J.COLOR_BUFFER_BIT}_&&(b|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),v&&(b|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&J.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),B.dispose(),At.dispose(),q.dispose(),ne.dispose(),Qt.dispose(),L.dispose(),It.dispose(),et.dispose(),Xt.dispose(),Z.dispose(),_t.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Rs),Rt.removeEventListener("sessionend",Ii),Qn.stop()};function ie(A){A.preventDefault(),la("WebGLRenderer: Context Lost."),k=!0}function ae(){la("WebGLRenderer: Context Restored."),k=!1;let A=_e.autoReset,_=Pt.enabled,v=Pt.autoUpdate,b=Pt.needsUpdate,M=Pt.type;pe(),_e.autoReset=A,Pt.enabled=_,Pt.autoUpdate=v,Pt.needsUpdate=b,Pt.type=M}function Nt(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){let _=A.target;_.removeEventListener("dispose",He),yn(_)}function yn(A){Bn(A),Qt.remove(A)}function Bn(A){let _=Qt.get(A).programs;_!==void 0&&(_.forEach(function(v){_t.releaseProgram(v)}),A.isShaderMaterial&&_t.releaseShaderCache(A))}this.renderBufferDirect=function(A,_,v,b,M,F){_===null&&(_=Ht);let U=M.isMesh&&M.matrixWorld.determinantAffine()<0,H=Cs(A,_,v,b,M);ct.setMaterial(b,U);let G=v.index,z=1;if(b.wireframe===!0){if(G=et.getWireframeAttribute(v),G===void 0)return;z=2}let V=v.drawRange,Y=v.attributes.position,j=V.start*z,gt=(V.start+V.count)*z;F!==null&&(j=Math.max(j,F.start*z),gt=Math.min(gt,(F.start+F.count)*z)),G!==null?(j=Math.max(j,0),gt=Math.min(gt,G.count)):Y!=null&&(j=Math.max(j,0),gt=Math.min(gt,Y.count));let yt=gt-j;if(yt<0||yt===1/0)return;Xt.setup(M,b,H,v,G);let ot,bt=pt;if(G!==null&&(ot=T.get(G),bt=Vt,bt.setIndex(ot)),M.isMesh)b.wireframe===!0?(ct.setLineWidth(b.wireframeLinewidth*be()),bt.setMode(J.LINES)):bt.setMode(J.TRIANGLES);else if(M.isLine){let St=b.linewidth;St===void 0&&(St=1),ct.setLineWidth(St*be()),M.isLineSegments?bt.setMode(J.LINES):M.isLineLoop?bt.setMode(J.LINE_LOOP):bt.setMode(J.LINE_STRIP)}else M.isPoints?bt.setMode(J.POINTS):M.isSprite&&bt.setMode(J.TRIANGLES);if(M.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))bt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let St=M._multiDrawStarts,lt=M._multiDrawCounts,Gt=M._multiDrawCount,Dt=G?T.get(G).bytesPerElement:1,$t=Qt.get(b).currentProgram.getUniforms();for(let Wt=0;Wt<Gt;Wt++)$t.setValue(J,"_gl_DrawID",Wt),bt.render(St[Wt]/Dt,lt[Wt])}else if(M.isInstancedMesh)bt.renderInstances(j,yt,M.count);else if(v.isInstancedBufferGeometry){let St=v._maxInstanceCount!==void 0?v._maxInstanceCount:1/0,lt=Math.min(v.instanceCount,St);bt.renderInstances(j,yt,lt)}else bt.render(j,yt)};function vi(A,_,v,b){X!==null&&A.isNodeMaterial&&X.setObject(b,A),we===!0&&dt.setState(A,v,!1),A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,bn(A,_,b),A.side=Ss,A.needsUpdate=!0,bn(A,_,b),A.side=In):bn(A,_,b)}this.compile=function(A,_,v=null){v===null&&(v=A),X!==null&&X.renderStart(A,_,v),C=q.get(v),C.init(_),R.push(C),v.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),A!==v&&A.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),C.setupLights(),X!==null&&X.updateLights(C.state.lightsArray),Ee=this.localClippingEnabled,we=dt.init(this.clippingPlanes,Ee),we===!0&&dt.setGlobalState(this.clippingPlanes,_),X!==null&&Pt.render(C.state.shadowsArray,v,_);let b=new Set;return A.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let F=M.material;if(F)if(Array.isArray(F))for(let U=0;U<F.length;U++){let H=F[U];vi(H,v,_,M),b.add(H)}else vi(F,v,_,M),b.add(F)}),C=R.pop(),X!==null&&X.renderEnd(),b},this.compileAsync=function(A,_,v=null){let b=this.compile(A,_,v);return new Promise(M=>{function F(){if(b.forEach(function(U){let G=Qt.get(U).currentProgram;(G===void 0||G.isReady())&&b.delete(U)}),b.size===0){M(A);return}setTimeout(F,10)}qe.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let Un=null;function si(A){Un&&Un(A)}function Rs(){Qn.stop()}function Ii(){Qn.start()}let Qn=new qd;Qn.setAnimationLoop(si),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){Un=A,Rt.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},Rt.addEventListener("sessionstart",Rs),Rt.addEventListener("sessionend",Ii),this.render=function(A,_){if(_!==void 0&&_.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;X!==null&&X.renderStart(A,_);let v=Rt.enabled===!0&&Rt.isPresenting===!0,b=W!==null&&(Mt===null||v)&&W.begin(P,Mt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(_),_=Rt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,_,Mt),C=q.get(A,R.length),C.init(_),C.state.textureUnits=ne.getTextureUnits(),R.push(C),Ae.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?De.setFromArrayCamera(_):ee.setFromProjectionMatrix(Ae,mi,_.reversedDepth),Ee=this.localClippingEnabled,we=dt.init(this.clippingPlanes,Ee),D=At.get(A,y.length),D.init(),y.push(D),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let U=P.xr.getDepthSensingMesh();U!==null&&ls(U,_,-1/0,P.sortObjects)}ls(A,_,0,P.sortObjects),D.finish(),X!==null&&X.updateLights(C.state.lightsArray),P.sortObjects===!0&&D.sort(zt,ge),Pe=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Pe&&B.addToRenderList(D,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&dt.beginShadows();let M=C.state.shadowsArray;if(Pt.render(M,A,_),we===!0&&dt.endShadows(),(b&&W.hasRenderPass())===!1){let U=D.opaque,H=D.transmissive;if(C.setupLights(),_.isArrayCamera){let G=_.cameras;if(H.length>0)for(let z=0,V=G.length;z<V;z++){let Y=G[z];an(U,H,A,Y)}Pe&&B.render(A);for(let z=0,V=G.length;z<V;z++){let Y=G[z];li(D,A,Y,Y.viewport)}}else H.length>0&&an(U,H,A,_),Pe&&B.render(A),li(D,A,_)}Mt!==null&&it===0&&(ne.updateMultisampleRenderTarget(Mt),ne.updateRenderTargetMipmap(Mt)),b&&W.end(P),A.isScene===!0&&A.onAfterRender(P,A,_),Xt.resetDefaultState(),at=-1,vt=null,R.pop(),R.length>0?(C=R[R.length-1],ne.setTextureUnits(C.state.textureUnits),we===!0&&dt.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,X!==null&&X.renderEnd()};function ls(A,_,v,b){if(A.visible===!1)return;if(A.layers.test(_.layers)){if(A.isGroup)v=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(_);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let U=_.isArrayCamera?De:ee;if(!A.frustumCulled||A.intersectsFrustum(U)){b&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ae);let H=It.update(A),G=A.material;G.visible&&D.push(A,H,G,v,Ce.z,null,_)}}else if(A.isMesh||A.isLine||A.isPoints){let U=_.isArrayCamera?De:ee;if(!A.frustumCulled||A.intersectsFrustum(U)){let H=It.update(A),G=A.material;if(b&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),Ce.copy(H.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(Ae)),Array.isArray(G)){let z=H.groups;for(let V=0,Y=z.length;V<Y;V++){let j=z[V],gt=G[j.materialIndex];gt&&gt.visible&&D.push(A,H,gt,v,Ce.z,j,_)}}else G.visible&&D.push(A,H,G,v,Ce.z,null,_)}}}let F=A.children;for(let U=0,H=F.length;U<H;U++)ls(F[U],_,v,b)}function li(A,_,v,b){let{opaque:M,transmissive:F,transparent:U}=A;C.setupLightsView(v),we===!0&&dt.setGlobalState(P.clippingPlanes,v),b&&ct.viewport(Tt.copy(b)),M.length>0&&je(M,_,v),F.length>0&&je(F,_,v),U.length>0&&je(U,_,v),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function an(A,_,v,b){if((v.isScene===!0?v.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[b.id]===void 0){let j=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[b.id]=new wn(1,1,{generateMipmaps:!0,type:j?Ln:ai,minFilter:ss,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let F=C.state.transmissionRenderTarget[b.id],U=b.viewport||Tt;F.setSize(U.z*P.transmissionResolutionScale,U.w*P.transmissionResolutionScale);let H=P.getRenderTarget(),G=P.getActiveCubeFace(),z=P.getActiveMipmapLevel();P.setRenderTarget(F),P.getClearColor(st),wt=P.getClearAlpha(),wt<1&&P.setClearColor(16777215,.5),P.clear(),Pe&&B.render(v);let V=P.toneMapping;P.toneMapping=Hi;let Y=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),C.setupLightsView(b),we===!0&&dt.setGlobalState(P.clippingPlanes,b),je(A,v,b),ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F),qe.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let gt=0,yt=_.length;gt<yt;gt++){let ot=_[gt],{object:bt,geometry:St,material:lt,group:Gt}=ot;if(lt.side===In&&bt.layers.test(b.layers)){let Dt=lt.side;lt.side=Pn,lt.needsUpdate=!0,ri(bt,v,b,St,lt,Gt),lt.side=Dt,lt.needsUpdate=!0,j=!0}}j===!0&&(ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F))}P.setRenderTarget(H,G,z),P.setClearColor(st,wt),Y!==void 0&&(b.viewport=Y),P.toneMapping=V}function je(A,_,v){let b=_.isScene===!0?_.overrideMaterial:null;for(let M=0,F=A.length;M<F;M++){let U=A[M],{object:H,geometry:G,group:z}=U,V=U.material;V.allowOverride===!0&&b!==null&&(V=b),H.layers.test(v.layers)&&ri(H,_,v,G,V,z)}}function ri(A,_,v,b,M,F){X!==null&&M.isNodeMaterial&&X.setObject(A,M),A.onBeforeRender(P,_,v,b,M,F),A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),M.onBeforeRender(P,_,v,b,A,F),M.transparent===!0&&M.side===In&&M.forceSinglePass===!1?(M.side=Pn,M.needsUpdate=!0,P.renderBufferDirect(v,_,b,M,A,F),M.side=Ss,M.needsUpdate=!0,P.renderBufferDirect(v,_,b,M,A,F),M.side=In):P.renderBufferDirect(v,_,b,M,A,F),A.onAfterRender(P,_,v,b,M,F)}function Li(A){let _=0;for(let v of A)v.texture!==null&&_++;return _}function bn(A,_,v){_.isScene!==!0&&(_=Ht);let b=Qt.get(A),M=C.state.lights,F=C.state.shadowsArray,U=M.state.version,H=_t.getParameters(A,M.state,F,_,v,C.state.lightProbeGridArray),G=_t.getProgramCacheKey(H),z=b.programs;b.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?_.environment:null,b.fog=_.fog;let V=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;b.envMap=L.get(A.envMap||b.environment,V),b.envMapRotation=b.environment!==null&&A.envMap===null?_.environmentRotation:A.envMapRotation,z===void 0&&(A.addEventListener("dispose",He),z=new Map,b.programs=z,b.programVariants=new Map);let Y=z.get(G);if(Y!==void 0){if(b.currentProgram===Y&&b.lightsStateVersion===U)return Wi(A,H),Y}else H.uniforms=_t.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,v,H),A.onBeforeCompile(H,P),Y=_t.acquireProgram(H,G),z.set(G,Y),b.uniforms=H.uniforms;let j=b.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(j.clippingPlanes=dt.uniform),Wi(A,H),b.needsLights=yi(A),b.lightsStateVersion=U,b.needsLights&&(j.ambientLightColor.value=M.state.ambient,j.lightProbe.value=M.state.probe,j.sunLights.value=M.state.sun,j.sunLightShadows.value=M.state.sunShadow,j.directionalLights.value=M.state.directional,j.directionalLightShadows.value=M.state.directionalShadow,j.spotLights.value=M.state.spot,j.spotLightShadows.value=M.state.spotShadow,j.rectAreaLights.value=M.state.rectArea,j.ltc_1.value=M.state.rectAreaLTC1,j.ltc_2.value=M.state.rectAreaLTC2,j.pointLights.value=M.state.point,j.pointLightShadows.value=M.state.pointShadow,j.hemisphereLights.value=M.state.hemi,j.sunShadowMatrix.value=M.state.sunShadowMatrix,j.sunShadowCascade.value=M.state.sunShadowCascade,j.directionalShadowMatrix.value=M.state.directionalShadowMatrix,j.spotLightMatrix.value=M.state.spotLightMatrix,j.spotLightMap.value=M.state.spotLightMap,j.pointShadowMatrix.value=M.state.pointShadowMatrix),b.numLightProbeGrids=Li(C.state.lightProbeGridArray),b.currentProgram=Y,b.uniformsList=null,Y}function Je(A,_,v,b,M){let F=Qt.get(A),U=F.currentProgram.id+","+b+","+M,H=F.programVariants.get(U);return H===void 0?(H=bn(A,_,v),F.programVariants.set(U,H)):(F.currentProgram=H,F.uniformsList=null,F.outputColorSpace=b,F.toneMapping=M),H}function Xr(A){if(A.uniformsList===null){let _=A.currentProgram.getUniforms();A.uniformsList=Or.seqWithValue(_.seq,A.uniforms)}return A.uniformsList}function Wi(A,_){let v=Qt.get(A);v.outputColorSpace=_.outputColorSpace,v.batching=_.batching,v.batchingColor=_.batchingColor,v.instancing=_.instancing,v.instancingColor=_.instancingColor,v.instancingMorph=_.instancingMorph,v.skinning=_.skinning,v.morphTargets=_.morphTargets,v.morphNormals=_.morphNormals,v.morphColors=_.morphColors,v.morphTargetsCount=_.morphTargetsCount,v.numClippingPlanes=_.numClippingPlanes,v.numIntersection=_.numClipIntersection,v.vertexAlphas=_.vertexAlphas,v.vertexTangents=_.vertexTangents,v.toneMapping=_.toneMapping}function Cs(A,_,v,b,M){_.isScene!==!0&&(_=Ht),ne.resetTextureUnits();let F=_.fog,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,H=Mt===null?P.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ze.workingColorSpace,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=L.get(b.envMap||U,G),V=b.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,Y=!!v.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),j=!!v.morphAttributes.position,gt=!!v.morphAttributes.normal,yt=!!v.morphAttributes.color,ot=Hi;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ot=P.toneMapping);let bt=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,St=bt!==void 0?bt.length:0,lt=Qt.get(b),Gt=C.state.lights;if(we===!0&&(Ee===!0||A!==vt)){let Le=A===vt&&b.id===at;dt.setState(b,A,Le)}let Dt=!1,$t=!1;b.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==Gt.state.version||M.isBatchedMesh&&lt.batching===!1||!M.isBatchedMesh&&lt.batching===!0||M.isBatchedMesh&&lt.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&lt.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&lt.instancing===!1||!M.isInstancedMesh&&lt.instancing===!0||M.isSkinnedMesh&&lt.skinning===!1||!M.isSkinnedMesh&&lt.skinning===!0||M.isInstancedMesh&&lt.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&lt.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&lt.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&lt.instancingMorph===!1&&M.morphTexture!==null||lt.envMap!==z||b.fog===!0&&lt.fog!==F||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==dt.numPlanes||lt.numIntersection!==dt.numIntersection)||lt.vertexAlphas!==V||lt.vertexTangents!==Y||lt.morphTargets!==j||lt.morphNormals!==gt||lt.morphColors!==yt||lt.morphTargetsCount!==St||lt.numLightProbeGrids!==Li(C.state.lightProbeGridArray)?Dt=!0:(lt.outputColorSpace!==H||lt.toneMapping!==ot)&&($t=!0):(Dt=!0,lt.__version=b.version);let Wt=lt.currentProgram;(Dt===!0||$t===!0)&&(Wt=$t===!0?Je(b,_,M,H,ot):bn(b,_,M),X&&b.isNodeMaterial&&X.onUpdateProgram(b,Wt,lt));let oe=!1,le=!1,xe=!1,te=Wt.getUniforms(),Ie=lt.uniforms;if(ct.useProgram(Wt.program)&&(oe=!0,le=!0,xe=!0),b.id!==at&&(at=b.id,le=!0),oe||vt!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),te.setValue(J,"projectionMatrix",A.projectionMatrix),te.setValue(J,"viewMatrix",A.matrixWorldInverse);let ce=te.map.cameraPosition;ce!==void 0&&ce.setValue(J,Fe.setFromMatrixPosition(A.matrixWorld)),We.logarithmicDepthBuffer&&te.setValue(J,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&te.setValue(J,"isOrthographic",A.isOrthographicCamera===!0),vt!==A&&(vt=A,le=!0,xe=!0)}if(lt.needsLights&&(Gt.state.sunShadowMap.length>0&&te.setValue(J,"sunShadowMap",Gt.state.sunShadowMap,ne),Gt.state.directionalShadowMap.length>0&&te.setValue(J,"directionalShadowMap",Gt.state.directionalShadowMap,ne),Gt.state.spotShadowMap.length>0&&te.setValue(J,"spotShadowMap",Gt.state.spotShadowMap,ne),Gt.state.pointShadowMap.length>0&&te.setValue(J,"pointShadowMap",Gt.state.pointShadowMap,ne)),M.isSkinnedMesh){te.setOptional(J,M,"bindMatrix"),te.setOptional(J,M,"bindMatrixInverse");let Le=M.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),te.setValue(J,"boneTexture",Le.boneTexture,ne))}M.isBatchedMesh&&(te.setOptional(J,M,"batchingTexture"),te.setValue(J,"batchingTexture",M._matricesTexture,ne),te.setOptional(J,M,"batchingIdTexture"),te.setValue(J,"batchingIdTexture",M._indirectTexture,ne),te.setOptional(J,M,"batchingColorTexture"),M._colorsTexture!==null&&te.setValue(J,"batchingColorTexture",M._colorsTexture,ne));let tn=v.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&xt.update(M,v,Wt),(le||lt.receiveShadow!==M.receiveShadow)&&(lt.receiveShadow=M.receiveShadow,te.setValue(J,"receiveShadow",M.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&_.environment!==null&&(Ie.envMapIntensity.value=_.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=f_()),le){if(te.setValue(J,"toneMappingExposure",P.toneMappingExposure),lt.needsLights&&Xi(Ie,xe),F&&b.fog===!0&&kt.refreshFogUniforms(Ie,F),kt.refreshMaterialUniforms(Ie,b,mt,Ut,C.state.transmissionRenderTarget[A.id]),lt.needsLights&&lt.numLightProbeGrids>0){let Le=E,ce=0;for(let ve of C.state.lightProbeGridArray)ve.texture!==null&&(Le.textures[ce]=ve.texture,Le.min[ce]=ve.boundingBox.min,Le.max[ce]=ve.boundingBox.max,Le.resolution[ce]=ve.resolution,ce++);for(let ve in Le)Le[ve].length=ce;Ie.probesSH.value=Le.textures,Ie.probesMin.value=Le.min,Ie.probesMax.value=Le.max,Ie.probesResolution.value=Le.resolution}Or.upload(J,Xr(lt),Ie,ne)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Or.upload(J,Xr(lt),Ie,ne),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&te.setValue(J,"center",M.center),te.setValue(J,"modelViewMatrix",M.modelViewMatrix),te.setValue(J,"normalMatrix",M.normalMatrix),te.setValue(J,"modelMatrix",M.matrixWorld),b.uniformsGroups!==void 0){let Le=b.uniformsGroups;for(let ce=0,ve=Le.length;ce<ve;ce++){let Mn=Le[ce];Z.update(Mn,Wt),Z.bind(Mn,Wt)}}return Wt}function Xi(A,_){A.ambientLightColor.needsUpdate=_,A.lightProbe.needsUpdate=_,A.sunLights.needsUpdate=_,A.sunLightShadows.needsUpdate=_,A.directionalLights.needsUpdate=_,A.directionalLightShadows.needsUpdate=_,A.pointLights.needsUpdate=_,A.pointLightShadows.needsUpdate=_,A.spotLights.needsUpdate=_,A.spotLightShadows.needsUpdate=_,A.rectAreaLights.needsUpdate=_,A.hemisphereLights.needsUpdate=_}function yi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(A,_,v){let b=Qt.get(A);b.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Qt.get(A.texture).__webglTexture=_,Qt.get(A.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:v,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,_){let v=Qt.get(A);v.__webglFramebuffer=_,v.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(A,_=0,v=0){Mt=A,rt=_,it=v;let b=null,M=!1,F=!1;if(A){let H=Qt.get(A);if(H.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(J.FRAMEBUFFER,H.__webglFramebuffer),Tt.copy(A.viewport),Ft.copy(A.scissor),ft=A.scissorTest,ct.viewport(Tt),ct.scissor(Ft),ct.setScissorTest(ft),at=-1;return}else if(H.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(H.__hasExternalTextures)ne.rebindTextures(A,Qt.get(A.texture).__webglTexture,Qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let V=A.depthTexture;if(H.__boundDepthTexture!==V){if(V!==null&&Qt.has(V)&&(A.width!==V.image.width||A.height!==V.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let G=A.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(F=!0);let z=Qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(z[_])?b=z[_][v]:b=z[_],M=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?b=Qt.get(A).__webglMultisampledFramebuffer:Array.isArray(z)?b=z[v]:b=z,Tt.copy(A.viewport),Ft.copy(A.scissor),ft=A.scissorTest}else Tt.copy(Et).multiplyScalar(mt).floor(),Ft.copy(qt).multiplyScalar(mt).floor(),ft=re;if(v!==0&&(b=K),ct.bindFramebuffer(J.FRAMEBUFFER,b)&&ct.drawBuffers(A,b),ct.viewport(Tt),ct.scissor(Ft),ct.setScissorTest(ft),M){let H=Qt.get(A.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+_,H.__webglTexture,v)}else if(F){let H=_;for(let G=0;G<A.textures.length;G++){let z=Qt.get(A.textures[G]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G,z.__webglTexture,v,H)}}else if(A!==null&&v!==0){let H=Qt.get(A.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,H.__webglTexture,v)}at=-1};function ci(A){let _=Qt.get(A);return(_.__readFormat!==A.format||_.__readType!==A.type)&&(_.__readFormat=A.format,_.__readType=A.type,_.__formatReadable=We.textureFormatReadable(A.format),_.__typeReadable=We.textureTypeReadable(A.type)),_}this.readRenderTargetPixels=function(A,_,v,b,M,F,U,H=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let G=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&U!==void 0&&(G=G[U],Array.isArray(G)&&(G=G[0])),G){ct.bindFramebuffer(J.FRAMEBUFFER,G);try{let z=A.textures[H],V=z.format,Y=z.type;A.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+H);let j=ci(z);if(j.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(j.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=A.width-b&&v>=0&&v<=A.height-M&&J.readPixels(_,v,b,M,Bt.convert(V),Bt.convert(Y),F)}finally{let z=Mt!==null?Qt.get(Mt).__webglFramebuffer:null;ct.bindFramebuffer(J.FRAMEBUFFER,z)}}},this.readRenderTargetPixelsAsync=async function(A,_,v,b,M,F,U,H=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let G=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&U!==void 0&&(G=G[U],Array.isArray(G)&&(G=G[0])),G)if(_>=0&&_<=A.width-b&&v>=0&&v<=A.height-M){ct.bindFramebuffer(J.FRAMEBUFFER,G);let z=A.textures[H],V=z.format,Y=z.type;A.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+H);let j=ci(z);if(j.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(j.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,gt),J.bufferData(J.PIXEL_PACK_BUFFER,F.byteLength,J.STREAM_READ),J.readPixels(_,v,b,M,Bt.convert(V),Bt.convert(Y),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let yt=Mt!==null?Qt.get(Mt).__webglFramebuffer:null;ct.bindFramebuffer(J.FRAMEBUFFER,yt);let ot=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await gd(J,ot,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,gt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,F),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(gt),J.deleteSync(ot),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,_=null,v=0){let b=Math.pow(2,-v),M=Math.floor(A.image.width*b),F=Math.floor(A.image.height*b),U=_!==null?_.x:0,H=_!==null?_.y:0;ne.setTexture2D(A,0),J.copyTexSubImage2D(J.TEXTURE_2D,v,0,0,U,H,M,F),ct.unbindTexture()},this.copyTextureToTexture=function(A,_,v=null,b=null,M=0,F=0){let U,H,G,z,V,Y,j,gt,yt,ot=A.isCompressedTexture?A.mipmaps[F]:A.image;if(v!==null)U=v.max.x-v.min.x,H=v.max.y-v.min.y,G=v.isBox3?v.max.z-v.min.z:1,z=v.min.x,V=v.min.y,Y=v.isBox3?v.min.z:0;else{let te=Math.pow(2,-M);U=Math.floor(ot.width*te),H=Math.floor(ot.height*te),A.isDataArrayTexture?G=ot.depth:A.isData3DTexture?G=Math.floor(ot.depth*te):G=1,z=0,V=0,Y=0}b!==null?(j=b.x,gt=b.y,yt=b.z):(j=0,gt=0,yt=0);let bt=Bt.convert(_.format),St=Bt.convert(_.type),lt;_.isData3DTexture?(ne.setTexture3D(_,0),lt=J.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(ne.setTexture2DArray(_,0),lt=J.TEXTURE_2D_ARRAY):(ne.setTexture2D(_,0),lt=J.TEXTURE_2D),ct.activeTexture(J.TEXTURE0),ct.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),ct.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),ct.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let Gt=ct.getParameter(J.UNPACK_ROW_LENGTH),Dt=ct.getParameter(J.UNPACK_IMAGE_HEIGHT),$t=ct.getParameter(J.UNPACK_SKIP_PIXELS),Wt=ct.getParameter(J.UNPACK_SKIP_ROWS),oe=ct.getParameter(J.UNPACK_SKIP_IMAGES);ct.pixelStorei(J.UNPACK_ROW_LENGTH,ot.width),ct.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ot.height),ct.pixelStorei(J.UNPACK_SKIP_PIXELS,z),ct.pixelStorei(J.UNPACK_SKIP_ROWS,V),ct.pixelStorei(J.UNPACK_SKIP_IMAGES,Y);let le=A.isDataArrayTexture||A.isData3DTexture,xe=_.isDataArrayTexture||_.isData3DTexture;if(A.isDepthTexture){let te=Qt.get(A),Ie=Qt.get(_),tn=Qt.get(te.__renderTarget),Le=Qt.get(Ie.__renderTarget);ct.bindFramebuffer(J.READ_FRAMEBUFFER,tn.__webglFramebuffer),ct.bindFramebuffer(J.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ce=0;ce<G;ce++)le&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(A).__webglTexture,M,Y+ce),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(_).__webglTexture,F,yt+ce)),J.blitFramebuffer(z,V,z+U,V+H,j,gt,j+U,gt+H,J.DEPTH_BUFFER_BIT,J.NEAREST);ct.bindFramebuffer(J.READ_FRAMEBUFFER,null),ct.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(M!==0||A.isRenderTargetTexture||Qt.has(A)){let te=Qt.get(A),Ie=Qt.get(_);ct.bindFramebuffer(J.READ_FRAMEBUFFER,O),ct.bindFramebuffer(J.DRAW_FRAMEBUFFER,tt);for(let tn=0;tn<G;tn++)le?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.__webglTexture,M,Y+tn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,te.__webglTexture,M),xe?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ie.__webglTexture,F,yt+tn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ie.__webglTexture,F),M!==0?J.blitFramebuffer(z,V,z+U,V+H,j,gt,j+U,gt+H,J.COLOR_BUFFER_BIT,J.NEAREST):xe?J.copyTexSubImage3D(lt,F,j,gt,yt+tn,z,V,U,H):J.copyTexSubImage2D(lt,F,j,gt,z,V,U,H);ct.bindFramebuffer(J.READ_FRAMEBUFFER,null),ct.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else xe?A.isDataTexture||A.isData3DTexture?J.texSubImage3D(lt,F,j,gt,yt,U,H,G,bt,St,ot.data):_.isCompressedArrayTexture?J.compressedTexSubImage3D(lt,F,j,gt,yt,U,H,G,bt,ot.data):J.texSubImage3D(lt,F,j,gt,yt,U,H,G,bt,St,ot):A.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,F,j,gt,U,H,bt,St,ot.data):A.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,F,j,gt,ot.width,ot.height,bt,ot.data):J.texSubImage2D(J.TEXTURE_2D,F,j,gt,U,H,bt,St,ot);ct.pixelStorei(J.UNPACK_ROW_LENGTH,Gt),ct.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Dt),ct.pixelStorei(J.UNPACK_SKIP_PIXELS,$t),ct.pixelStorei(J.UNPACK_SKIP_ROWS,Wt),ct.pixelStorei(J.UNPACK_SKIP_IMAGES,oe),F===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&J.generateMipmap(lt),ct.unbindTexture()},this.initRenderTarget=function(A){Qt.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){rt=0,it=0,Mt=null,ct.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},p_=new Gs(-1,1,1,-1,0,1),Vh=class extends Qe{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},m_=new Vh,As=class{constructor(t){this._mesh=new se(m_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,p_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var oc=class extends fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=as.clone(t.uniforms),this.material=new mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new As(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=class extends fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},lc=class extends fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var cc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new jt);this._width=n.width,this._height=n.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(kr),this.copyPass.material.blending=is,this.timer=new Ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(a instanceof Ka?n=!0:a instanceof lc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hc=class extends fi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Jt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var sf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hr=class s extends fi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new jt(t.x,t.y):new jt(256,256),this.clearColor=new Jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,a,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new wn(r,a,{type:Ln,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new wn(r,a,{type:Ln,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=sf;this.highPassUniforms=as.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new jt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=as.clone(kr.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader,premultipliedAlpha:!0,blending:Yn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Jt,this._oldClearAlpha=1,this._basic=new ln,this._fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new jt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new mn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new jt(.5,.5)},direction:{value:new jt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hr.BlurDirectionX=new jt(1,0);Hr.BlurDirectionY=new jt(0,1);var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var uc=class extends fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=as.clone(Qa.uniforms),this.material=new Pr({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===La?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ua&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ue=(s,t,e)=>s<t?t:s>e?e:s,Ge=(s,t,e)=>s+(t-s)*e,xn=(s,t,e)=>{let n=ue((e-s)/(t-s),0,1);return n*n*(3-2*n)},Me=Math.PI*2,Gr=(s,t)=>{let e=(t-s)%Me;return e>Math.PI&&(e-=Me),e<-Math.PI&&(e+=Me),e},os=Math.hypot;function oi(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fc(s){let t=oi(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,d=h&255,x=n[e[e[u]+d]],g=n[e[e[u+1]+d]],m=n[e[e[u]+d+1]],w=n[e[e[u+1]+d+1]],I=i(f),E=i(p);return Ge(Ge(x,g,I),Ge(m,w,I),E)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,d=1,x=0;for(let g=0;g<c;g++)p+=r(o*d+g*17.3,l*d-g*9.1)*u,x+=u,u*=f,d*=h;return p/x}return{n2:r,fbm:a}}var dc=new Jt;function gn(s){return dc.set(s),[dc.r,dc.g,dc.b]}var sn=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?gn(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,d=r/2,x=a/2,g=(I,E,D)=>[t+I*f+D*p,e+E,n-I*p+D*f],m=(I,E,D)=>[I*f+D*p,E,-I*p+D*f],w=[[[u,-d,-x],[u,-d,x],[u,d,x],[u,d,-x],[1,0,0],a,r],[[-u,-d,x],[-u,-d,-x],[-u,d,-x],[-u,d,x],[-1,0,0],a,r],[[-u,d,-x],[u,d,-x],[u,d,x],[-u,d,x],[0,1,0],i,a],[[-u,-d,x],[u,-d,x],[u,-d,-x],[-u,-d,-x],[0,-1,0],i,a],[[u,-d,x],[-u,-d,x],[-u,d,x],[u,d,x],[0,0,1],i,r],[[-u,-d,-x],[u,-d,-x],[u,d,-x],[-u,d,-x],[0,0,-1],i,r]];for(let[I,E,D,C,y,R,W]of w){let P=m(...y),k=c?1/c:0,X=[I,E,D,C].map((K,O)=>{let tt=g(...K);return this.vert(tt[0],tt[1],tt[2],P[0],P[1],P[2],h,[0,R*k,R*k,0][O],[0,0,W*k,W*k][O])});this.quad(X[0],X[3],X[2],X[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?gn(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let d=0;d<=o;d++){let x=d/o*Me,g=Math.cos(x),m=Math.sin(x);this.vert(t+g*i,e,n+m*i,g*u,p*u,m*u,h,d/o,0),this.vert(t+g*r,e+a,n+m*r,g*u,p*u,m*u,h,d/o,1)}for(let d=0;d<o;d++){let x=f+d*2;this.quad(x,x+2,x+3,x+1)}if(c&&r>.001){let d=this.vert(t,e+a,n,0,1,0,h);for(let x=0;x<o;x++){let g=x/o*Me,m=(x+1)/o*Me,w=this.vert(t+Math.cos(g)*r,e+a,n+Math.sin(g)*r,0,1,0,h),I=this.vert(t+Math.cos(m)*r,e+a,n+Math.sin(m)*r,0,1,0,h);this.tri(d,I,w)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?gn(o):o,p=oi(l*977+13),u=Math.max(3,c-2),d=this.vc,x=[];for(let g=0;g<=u;g++)for(let m=0;m<c;m++){let w=g/u*Math.PI,I=m/c*Me,E=1+(p()-.5)*h*(g===0||g===u?0:1);x.push([t+Math.sin(w)*Math.cos(I)*i*E,e+Math.cos(w)*r*E,n+Math.sin(w)*Math.sin(I)*a*E])}for(let g=0;g<u;g++)for(let m=0;m<c;m++){let w=g*c+m,I=g*c+(m+1)%c,E=(g+1)*c+(m+1)%c,D=(g+1)*c+m,C=[x[w],x[I],x[E],x[D]],y=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],R=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],W=y[1]*R[2]-y[2]*R[1],P=y[2]*R[0]-y[0]*R[2],k=y[0]*R[1]-y[1]*R[0],X=Math.hypot(W,P,k)||1;W/=X,P/=X,k/=X;let K=(x[w][0]-t)*W+(x[w][1]-e)*P+(x[w][2]-n)*k;K<0&&(W=-W,P=-P,k=-k);let O=C.map(tt=>this.vert(tt[0],tt[1],tt[2],W,P,k,f));K<0?this.quad(O[3],O[2],O[1],O[0]):this.quad(O[0],O[1],O[2],O[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?gn(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,d=r/2+c,x=i>=r,g=(W,P,k)=>[t+W*f+k*p,e+P,n-W*p+k*f],m=x?[-u,a,0]:[0,a,-d],w=x?[u,a,0]:[0,a,d],I=[-u,0,-d],E=[u,0,-d],D=[u,0,d],C=[-u,0,d],y=[t,e+a/3,n],R=(W,P,k)=>{let X=g(...W),K=g(...P),O=g(...k),tt=(K[1]-X[1])*(O[2]-X[2])-(K[2]-X[2])*(O[1]-X[1]),rt=(K[2]-X[2])*(O[0]-X[0])-(K[0]-X[0])*(O[2]-X[2]),it=(K[0]-X[0])*(O[1]-X[1])-(K[1]-X[1])*(O[0]-X[0]);if(tt*(X[0]-y[0])+rt*(X[1]-y[1])+it*(X[2]-y[2])<0){let at=K;K=O,O=at,tt=-tt,rt=-rt,it=-it}let Mt=Math.hypot(tt,rt,it)||1;tt/=Mt,rt/=Mt,it/=Mt,this.tri(this.vert(X[0],X[1],X[2],tt,rt,it,h),this.vert(K[0],K[1],K[2],tt,rt,it,h),this.vert(O[0],O[1],O[2],tt,rt,it,h))};x?(R(I,E,w),R(I,w,m),R(C,m,w),R(C,w,D),R(I,m,C),R(E,D,w)):(R(I,m,w),R(I,w,C),R(E,w,m),R(E,D,w),R(I,E,m),R(C,w,D))}build(t={}){let e=new Qe;return e.setAttribute("position",new Re(this.p,3)),e.setAttribute("normal",new Re(this.n,3)),e.setAttribute("color",new Re(this.c,3)),e.setAttribute("uv",new Re(this.uv,2)),e.setIndex(this.vc>65535?new Os(this.i,1):new Fs(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function ii(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Bs(i);return a.colorSpace=n.linear?Pi:kn,n.repeat!==!1&&(a.wrapS=a.wrapT=xs),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var pc=0,g_=1500,Vr=()=>new Promise(s=>setTimeout(s,0));async function rf(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=fc(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new An,mats:{},items:{},loops:{}};function r(_,v){let b=os(_,v)/g_,M=Math.atan2(v,_),F=1+.16*n.n2(Math.cos(M)*1.7+3,Math.sin(M)*1.7)+.07*n.n2(Math.cos(M)*5,Math.sin(M)*5+9),U=b*F,H=xn(1.02,.72,U),G=Math.pow(xn(.62,.04,U),1.25),z=n.fbm(_*.0016+10,v*.0016+4,4)*.5+.5,V=n.fbm(_*.008,v*.008,3)*.5+.5,Y=1-Math.abs(n.fbm(_*.0021+3,v*.0021,4)),j=H*(13+z*40+V*9)+G*(110+230*Y*Y);return j-=(1-H)*46,j}i.baseH=r;let a=(_,v,b,M)=>{let F=Math.max(6,r(_,v)*.7+4);return i.plateaus.push({x:_,z:v,r:b,fade:M,y:F}),F},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,450,240);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(_,v)=>{let b=r(_,v);for(let M of i.plateaus){let F=os(_-M.x,v-M.z);F<M.r+M.fade&&(b=Ge(b,M.y,1-xn(M.r,M.r+M.fade,F)))}return b};function h(_,v,b={}){let M=!!b.closed,F=new ks(v.map(yt=>new $(yt[0],0,yt[1])),M,"centripetal"),U=F.getLength(),H=Math.max(12,Math.round(U/4)),G=F.getSpacedPoints(H);M&&G.pop();let z=G.length,V=new Float32Array(z),Y=b.flat!=null?z:Math.max(2,Math.round((b.smoothLen||90)/4));for(let yt=0;yt<z;yt++){if(b.flat!=null){V[yt]=b.flat;continue}let ot=0,bt=0;for(let St=-Y;St<=Y;St++){let lt=yt+St;M?lt=(lt%z+z)%z:lt=ue(lt,0,z-1),ot+=c(G[lt].x,G[lt].z),bt++}V[yt]=Math.max(b.minY!=null?b.minY:3,ot/bt)}let j=(b.grade||.16)*4;for(let yt=0;yt<3;yt++){for(let ot=1;ot<z;ot++)V[ot]=ue(V[ot],V[ot-1]-j,V[ot-1]+j);for(let ot=z-2;ot>=0;ot--)V[ot]=ue(V[ot],V[ot+1]-j,V[ot+1]+j);M&&(V[0]=(V[0]+V[z-1])/2,V[z-1]=V[0])}if(b.flat==null){let ot=Float32Array.from(V),bt=!M;for(let St=0;St<8;St++){let lt=Float32Array.from(V);for(let Gt=0;Gt<z;Gt++){if(bt&&(Gt<2||Gt>z-3))continue;let Dt=0;for(let $t=-5;$t<=5;$t++){let Wt=Gt+$t;Wt=M?(Wt%z+z)%z:ue(Wt,0,z-1),Dt+=lt[Wt]}V[Gt]=Dt/11}}}if(b.pin){let yt=Math.min(40,z>>1);for(let ot=0;ot<yt;ot++){let bt=1-ot/yt,St=bt*bt;b.pin[0]!=null&&(V[ot]=Ge(V[ot],b.pin[0],St)),b.pin[1]!=null&&(V[z-1-ot]=Ge(V[z-1-ot],b.pin[1],St))}}let gt={id:_,name:b.name||_,closed:M,width:b.width||12,shoulder:b.shoulder||26,surface:b.surface||"asphalt",pts:G,ys:V,m:z,len:U,kerbs:!!b.kerbs,lines:b.lines!==!1,idx:i.roads.length,s:new Float32Array(z)};for(let yt=1;yt<z;yt++)gt.s[yt]=gt.s[yt-1]+Math.hypot(G[yt].x-G[yt-1].x,G[yt].z-G[yt-1].z);return i.roads.push(gt),gt}function f(_){for(let v=1700;v>300;v-=5)if(r(Math.cos(_)*v,Math.sin(_)*v)>=18)return v;return 900}let p=84,u=Array.from({length:p},(_,v)=>f(v/p*Me)-55);for(let _=0;_<4;_++)u=u.map((v,b)=>(u[(b+p-1)%p]+v*2+u[(b+1)%p])/4);let d=h("hwy",u.map((_,v)=>{let b=v/p*Me,M=28*n.n2(v*.33,7.7);return[Math.cos(b)*(_+M),Math.sin(b)*(_+M)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),x=(_,v,b,M)=>M.map(([F,U])=>[_+F*Math.cos(b)-U*Math.sin(b),v+F*Math.sin(b)+U*Math.cos(b)]),g=[];for(let _=0;_<40;_++){let v=_/40*Me,b=1+.3*Math.sin(2*v+.6)+.17*Math.sin(3*v+2.1)+.06*Math.sin(5*v+.3)+.03*Math.sin(7*v);g.push([Math.cos(v)*180*b*1.55,Math.sin(v)*180*b*.95])}let m=[];for(let _=0;_<=46;_++){let v=_/46,b=230+(u[0]-200)*Math.pow(Math.abs(2*v-1),1.15),M=(214+161*v+13*Math.sin(v*Math.PI*9)*(.4+.6*Math.sin(v*Math.PI)))*Math.PI/180;m.push([Math.cos(M)*b,Math.sin(M)*b])}{let _=new ks(x(o.x,o.z,o.rot,g).map(z=>new $(z[0],0,z[1])),!0,"centripetal").getSpacedPoints(300);_.pop();let v=720,b=new Float32Array(v).fill(0);for(let z of _){let V=Math.floor((Math.atan2(z.z-o.z,z.x-o.x)+Me)%Me/Me*v);b[V]=Math.max(b[V],Math.hypot(z.x-o.x,z.z-o.z))}for(let z=0;z<4;z++)for(let V=0;V<v;V++)if(!b[V]){let Y=b[(V+v-1)%v],j=b[(V+1)%v];b[V]=Y&&j?(Y+j)/2:Y||j}let M=(z,V)=>{let Y=(Math.atan2(V-o.z,z-o.x)+Me)%Me/Me*v,j=Math.floor(Y)%v,gt=Y-Math.floor(Y);return Ge(b[j],b[(j+1)%v],gt)},F=105,U=new ks(m.map(z=>new $(z[0],0,z[1])),!1,"centripetal").getSpacedPoints(360).map(z=>[z.x,z.z]),H=()=>{for(let z=1;z<U.length-1;z++){let V=U[z][0]-o.x,Y=U[z][1]-o.z,j=Math.hypot(V,Y)||1,gt=M(U[z][0],U[z][1])+F;j<gt&&(U[z][0]=o.x+V/j*gt,U[z][1]=o.z+Y/j*gt)}};for(let z=0;z<80;z++){H();let V=U.map(Y=>Y.slice());for(let Y=1;Y<U.length-1;Y++)U[Y][0]=(V[Y-1][0]+V[Y][0]*2+V[Y+1][0])/4,U[Y][1]=(V[Y-1][1]+V[Y][1]*2+V[Y+1][1])/4}let G=z=>{let V=U.map(Y=>Y.slice());for(let Y=1;Y<U.length-1;Y++)U[Y][0]+=((V[Y-1][0]+V[Y+1][0])/2-V[Y][0])*z,U[Y][1]+=((V[Y-1][1]+V[Y+1][1])/2-V[Y][1])*z};for(let z=0;z<60;z++)G(.5);H();for(let z=0;z<12;z++)G(.5);m.length=0;for(let z=0;z<U.length;z+=5)m.push(U[z]);(U.length-1)%5&&m.push(U[U.length-1])}let w=(_,v)=>{let b=1e9,M=0;for(let F=0;F<d.m;F++){let U=(d.pts[F].x-_)**2+(d.pts[F].z-v)**2;U<b&&(b=U,M=F)}return M};{let _=w(m[0][0],m[0][1]),v=w(m[m.length-1][0],m[m.length-1][1]);m.unshift([d.pts[_].x,d.pts[_].z]),m.push([d.pts[v].x,d.pts[v].z])}let I=h("pass",m,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[d.ys[w(m[0][0],m[0][1])],d.ys[w(m[m.length-1][0],m[m.length-1][1])]]}),E=h("auto",x(o.x,o.z,o.rot,g),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,C=210,y=55,R=[[-D+y,-C],[D-y,-C],[D,-C+y],[D,C-y],[D-y,C],[-D+y,C],[-D,C-y],[-D,-C+y]],W=h("town",x(l.x,l.z,l.rot,R),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),P=[h("townH",x(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",x(l.x,l.z,l.rot,[[-60,-C],[-60,0],[-60,C]]),{width:12,flat:l.y,shoulder:20}),h("townV2",x(l.x,l.z,l.rot,[[170,-C],[170,0],[170,C]]),{width:11,flat:l.y,shoulder:20})],k={x:-560,z:-150},X=[];for(let _=0;_<28;_++){let v=_/28*Me,b=1+.32*Math.sin(2*v+1)+.2*Math.sin(3*v+.4)+.12*Math.sin(6*v);X.push([k.x+Math.cos(v)*185*b*1.2,k.z+Math.sin(v)*185*b])}let K=h("rally",X,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),O=(_,v,b)=>{let M=1e18,F=0,U=0;for(let H=0;H<_.m;H+=3)for(let G=0;G<v.m;G+=3){if(b&&Math.hypot(v.pts[G].x-b[0],v.pts[G].z-b[1])<500)continue;let z=(_.pts[H].x-v.pts[G].x)**2+(_.pts[H].z-v.pts[G].z)**2;z<M&&(M=z,F=H,U=G)}return[F,U]};function tt(_,v,b,M={}){let[F,U]=O(v,b,M.avoid),H=v.pts[F],G=b.pts[U],z=G.x-H.x,V=G.z-H.z,Y=Math.hypot(z,V)||1,j=-V/Y,gt=z/Y,yt=[[H.x,H.z],[H.x+z*.33+j*Y*.06,H.z+V*.33+gt*Y*.06],[H.x+z*.66-j*Y*.05,H.z+V*.66-gt*Y*.05],[G.x,G.z]];return h(_,yt,{width:11,name:M.name||_,smoothLen:60,pin:[v.ys[F],b.ys[U]],shoulder:22})}tt("spurAuto",E,d,{name:"Via dell'Autodromo"}),tt("spurTown",W,d,{name:"Via del Centro"}),tt("spurRally",K,d,{name:"Via del Bosco"}),tt("spurTown2",W,d,{name:"Via del Porto",avoid:[d.pts[O(W,d)[1]].x,d.pts[O(W,d)[1]].z]}),i.loops={hwy:d,pass:I,auto:E,town:W,rally:K};let rt=i.roads.reduce((_,v)=>_+v.m,0),it=new Float32Array(rt),Mt=new Float32Array(rt),at=new Float32Array(rt),vt=new Float32Array(rt),Tt=new Float32Array(rt),Ft=new Uint8Array(rt),ft=new Int32Array(rt),st=new Float32Array(rt);{let _=0;for(let v of i.roads){v.base=_;for(let b=0;b<v.m;b++,_++)it[_]=v.pts[b].x,Mt[_]=v.pts[b].z,at[_]=v.ys[b],vt[_]=v.width/2,Tt[_]=v.shoulder,Ft[_]=v.idx,st[_]=v.s[b],ft[_]=b<v.m-1?_+1:v.closed?v.base:-1}}let wt=48,Ct=new Map,Ut=(_,v)=>_*4096+v;for(let _=0;_<rt;_++){let v=Math.floor(it[_]/wt),b=Math.floor(Mt[_]/wt);for(let M=-1;M<=1;M++)for(let F=-1;F<=1;F++){let U=Ut(v+M,b+F),H=Ct.get(U);H||Ct.set(U,H=[]),H.push(_)}}let mt={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function zt(_,v){let b=Ct.get(Ut(Math.floor(_/wt),Math.floor(v/wt)));if(!b)return mt.d=1e9,mt.road=-1,mt;let M=1e18,F=-1,U=0;for(let z=0;z<b.length;z++){let V=b[z],Y=ft[V],j=it[V],gt=Mt[V],yt=0,ot=j,bt=gt;if(Y>=0){let lt=it[Y]-j,Gt=Mt[Y]-gt,Dt=lt*lt+Gt*Gt||1;yt=ue(((_-j)*lt+(v-gt)*Gt)/Dt,0,1),ot=j+lt*yt,bt=gt+Gt*yt}let St=(ot-_)**2+(bt-v)**2;St<M&&(M=St,F=V,U=yt)}let H=ft[F],G=H>=0?Ge(at[F],at[H],U):at[F];if(mt.d=Math.sqrt(M),mt.y=G,mt.hw=vt[F],mt.sh=Tt[F],mt.road=Ft[F],mt.s=st[F]+(H>=0?(st[H]>st[F]?st[H]-st[F]:4)*U:0),H>=0){let z=it[H]-it[F],V=Mt[H]-Mt[F],Y=Math.hypot(z,V)||1;mt.tx=z/Y,mt.tz=V/Y}else mt.tx=0,mt.tz=1;return mt}i.near=zt;function ge(_,v){let b=0;for(let M of i.ramps){let F=_-M.x,U=v-M.z,H=F*M.fx+U*M.fz,G=-F*M.fz+U*M.fx;H<0||H>M.len||Math.abs(G)>M.w||(b=Math.max(b,M.h*Math.pow(H/M.len,1.25)*xn(M.w,M.w*.78,Math.abs(G))))}return b}i.ramps.length=0,i.rampH=ge;function Et(_,v){let b=r(_,v);for(let F of i.plateaus){let U=os(_-F.x,v-F.z);U<F.r+F.fade&&(b=Ge(b,F.y,1-xn(F.r,F.r+F.fade,U)))}let M=zt(_,v);return M.road>=0&&M.d<M.hw+M.sh&&(b=Ge(b,M.y,1-xn(M.hw+.6,M.hw+M.sh,M.d))),i.ramps.length&&!i.skipRamps&&(b+=ge(_,v)),b}i.H=Et,i.roadAt=zt;function qt(_,v,b=2.6,M=16,F=5.5){let U=Math.floor(v*_.m)%_.m,H=_.pts[U],G=_.pts[(U+2)%_.m],z=G.x-H.x,V=G.z-H.z,Y=Math.hypot(z,V),j={x:H.x,z:H.z,fx:z/Y,fz:V/Y,len:M,h:b,w:F,y:_.ys[U],road:_.id,i:U};return i.ramps.push(j),j}qt(d,.08),qt(d,.52,3,18),qt(E,.02,2.4,14),qt(I,.5,2.4,14),i.items.jumps=i.ramps.map((_,v)=>({id:"j"+v,x:_.x,z:_.z,fx:_.fx,fz:_.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][v]})),t(.08,"Shaping the island"),await Vr(),i.skipRamps=!0;let re=e==="low"?300:e==="med"?360:420,ee=3300,De=ee/re,we=new Hn(ee,ee,re,re);we.rotateX(-Math.PI/2);let Ee=we.attributes.position,Ae=new Float32Array(Ee.count*3),Fe=new Float32Array(Ee.count),Ce=fc(99),Ht={sand:gn("#dccb97"),wet:gn("#b8a374"),g1:gn("#6a9a3a"),g2:gn("#527f30"),g3:gn("#7aa044"),dry:gn("#a3a352"),rock:gn("#837c72"),rock2:gn("#6a645c"),snow:gn("#eef3f6"),grav:gn("#8b8374"),shallow:gn("#2fa7a8"),deep:gn("#0a3d5e"),dirt:gn("#7d6446"),plaza:gn("#a39b8e")},Pe=(_,v,b,M)=>(M[0]=Ge(_[0],v[0],b),M[1]=Ge(_[1],v[1],b),M[2]=Ge(_[2],v[2],b),M),be=[0,0,0],J=[0,0,0];for(let _=0;_<Ee.count;_++){let v=Ee.getX(_),b=Ee.getZ(_),M=Et(v,b),F=mt.road>=0?mt:null,U=0;F&&F.d<F.hw+9&&(U=1-xn(F.hw+1,F.hw+9,F.d)),Fe[_]=M,Ee.setY(_,M-.5*U*(M>pc+1?1:0))}we.computeVertexNormals();let Rn=we.attributes.normal;for(let _=0;_<Ee.count;_++){let v=Ee.getX(_),b=Ee.getZ(_),M=Fe[_],F=1-Rn.getY(_),U=Ce.fbm(v*.012,b*.012,3)*.5+.5,H=Ce.n2(v*.05,b*.05)*.5+.5,G;M<pc-14?G=Ht.deep:M<pc?G=Pe(Ht.shallow,Ht.deep,xn(0,-14,M)*1,be):M<4.5?G=Pe(Ht.wet,Ht.sand,xn(0,2.2,M),be):(G=Pe(Ht.g1,Ht.g2,U,be),Pe(G,Ht.g3,H*.5,be),G=be,M>30&&Pe(be,Ht.dry,xn(30,120,M)*.8,be),Pe(be,Ht.sand,(1-xn(4.5,11,M))*.7,be),(F>.12||M>150)&&Pe(be,U>.5?Ht.rock:Ht.rock2,Math.max(xn(.1,.32,F),xn(140,220,M)),be),M>250&&Pe(be,Ht.snow,xn(250,290,M)*(1-xn(.2,.5,F)*.6),be));let z=i.near(v,b);if(z.road>=0){let j=1-xn(z.hw+.5,z.hw+5,z.d);j>0&&(Pe(G,z.road===i.loops.rally.idx?Ht.dirt:Ht.grav,j*.85,J),G=J)}let V=i.plateaus[1];if(V&&os(v-V.x,b-V.z)<300){let j=1-xn(230,320,os(v-V.x,b-V.z));Pe(G,Ht.plaza,j*.5,J),G=J}let Y=.93+H*.14;Ae[_*3]=G[0]*Y,Ae[_*3+1]=G[1]*Y,Ae[_*3+2]=G[2]*Y}we.setAttribute("color",new en(Ae,3));let qe=we.attributes.uv;for(let _=0;_<qe.count;_++)qe.setXY(_,Ee.getX(_)/14,Ee.getZ(_)/14);let We=ii(256,256,(_,v,b)=>{_.fillStyle="#fff",_.fillRect(0,0,v,b);let M=oi(5);for(let F=0;F<4200;F++){let U=200+M()*55|0,H=M()*v,G=M()*b;_.fillStyle=`rgba(${U-40},${U-20},${U-60},.35)`,_.fillRect(H,G,1+M()*2,2+M()*4)}for(let F=0;F<1500;F++)_.fillStyle=`rgba(255,255,255,${M()*.4})`,_.fillRect(M()*v,M()*b,1+M()*3,1+M()*3)}),ct=new $e({vertexColors:!0,map:We,roughness:.96,metalness:0}),_e=new se(we,ct);_e.receiveShadow=!0,_e.name="terrain",i.group.add(_e),i.mats.terrain=ct,i.skipRamps=!1,t(.3,"Paving the roads"),await Vr();let Qt=ii(256,512,(_,v,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,v,b);let M=oi(11);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*v,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.18)",_.fillRect(v*.28,0,v*.12,b),_.fillRect(v*.6,0,v*.12,b),_.fillStyle="#e8e8e2",_.fillRect(v*.03,0,v*.022,b),_.fillRect(v*.948,0,v*.022,b),_.fillStyle="#e8e8e2";for(let F=0;F<2;F++)_.fillRect(v*.494,F*b/2,v*.014,b*.24)}),ne=ii(256,512,(_,v,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,v,b);let M=oi(12);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*v,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.16)",_.fillRect(v*.28,0,v*.12,b),_.fillRect(v*.6,0,v*.12,b)}),L=ii(256,512,(_,v,b)=>{_.fillStyle="#7a5f42",_.fillRect(0,0,v,b);let M=oi(13);for(let F=0;F<9e3;F++){let U=90+M()*60|0;_.fillStyle=`rgba(${U+20},${U},${U-30},.55)`,_.fillRect(M()*v,M()*b,1+M()*3,1+M()*3)}_.fillStyle="rgba(40,25,10,.35)",_.fillRect(v*.26,0,v*.13,b),_.fillRect(v*.61,0,v*.13,b),_.fillStyle="rgba(110,130,60,.25)",_.fillRect(v*.46,0,v*.08,b)}),T=ii(16,64,(_,v,b)=>{_.fillStyle="#d8232a",_.fillRect(0,0,v,b/2),_.fillStyle="#f4f4f0",_.fillRect(0,b/2,v,b/2)});for(let _ of[Qt,ne,L])_.anisotropy=8;let et={asphalt:new $e({map:Qt,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new $e({map:ne,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new $e({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new $e({map:T,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=et;function It(_,v,b,M,F,U){let H=_.m,G=_.closed?H+1:H,z=new Float32Array(G*6),V=new Float32Array(G*4),Y=[];for(let ot=0;ot<G;ot++){let bt=ot%H,St=_.pts[bt],lt=_.pts[(bt+1)%H],Gt=_.pts[(bt-1+H)%H],Dt=lt.x-Gt.x,$t=lt.z-Gt.z;!_.closed&&bt===0&&(Dt=lt.x-St.x,$t=lt.z-St.z),!_.closed&&bt===H-1&&(Dt=St.x-Gt.x,$t=St.z-Gt.z);let Wt=Math.hypot(Dt,$t)||1;Dt/=Wt,$t/=Wt;let oe=-$t,le=Dt,xe=_.ys[bt]+M;z.set([St.x+oe*v,xe,St.z+le*v,St.x+oe*b,xe,St.z+le*b],ot*6);let te=ot<H?_.s[ot]:_.s[H-1]+Math.hypot(_.pts[0].x-_.pts[H-1].x,_.pts[0].z-_.pts[H-1].z);if(V.set([0,te/U,1,te/U],ot*4),ot<G-1){let Ie=ot*2;Y.push(Ie,Ie+1,Ie+2,Ie+1,Ie+3,Ie+2)}}let j=new Qe;j.setAttribute("position",new en(z,3)),j.setAttribute("uv",new en(V,2)),j.setIndex(Y),j.computeVertexNormals();let gt=j.attributes.normal;for(let ot=0;ot<gt.count;ot++)gt.getY(ot)<0&&gt.setXYZ(ot,-gt.getX(ot),-gt.getY(ot),-gt.getZ(ot));let yt=new se(j,F);return yt.receiveShadow=!0,yt}i.roadMeshes=[];for(let _ of i.roads){let v=_.width/2,b=_.surface==="dirt"?et.dirt:_.lines?et.asphalt:et.plain,M=It(_,-v,v,.06+_.idx*.004,b,12);i.group.add(M),i.roadMeshes.push(M),_.kerbs&&(i.group.add(It(_,-v-1.5,-v,.07,et.kerb,3)),i.group.add(It(_,v,v+1.5,.07,et.kerb,3)))}{let _=new sn;for(let v of i.ramps){let b=Math.atan2(v.fx,v.fz),M=v.fx,F=v.fz,U=-v.fz,H=v.fx,G=v.w*.78,z=v.y+.06,V=8,Y=(yt,ot,bt)=>[v.x+M*yt+U*ot,z+bt,v.z+F*yt+H*ot],j=yt=>v.h*Math.pow(yt/v.len,1.25),gt=(yt,ot,bt,St,lt)=>{let Gt=[ot[0]-yt[0],ot[1]-yt[1],ot[2]-yt[2]],Dt=[St[0]-yt[0],St[1]-yt[1],St[2]-yt[2]],$t=[Gt[1]*Dt[2]-Gt[2]*Dt[1],Gt[2]*Dt[0]-Gt[0]*Dt[2],Gt[0]*Dt[1]-Gt[1]*Dt[0]],Wt=Math.hypot(...$t)||1;$t=$t.map(le=>le/Wt);let oe=[yt,ot,bt,St].map(le=>_.vert(le[0],le[1],le[2],$t[0],$t[1],$t[2],lt));_.quad(oe[0],oe[1],oe[2],oe[3])};for(let yt=0;yt<V;yt++){let ot=v.len*yt/V,bt=v.len*(yt+1)/V,St=yt%2?gn("#1c1c20"):gn("#ffc21a");gt(Y(ot,-G,j(ot)),Y(ot,G,j(ot)),Y(bt,G,j(bt)),Y(bt,-G,j(bt)),St),gt(Y(ot,G,0),Y(bt,G,0),Y(bt,G,j(bt)),Y(ot,G,j(ot)),gn("#2a2a30")),gt(Y(bt,-G,0),Y(ot,-G,0),Y(ot,-G,j(ot)),Y(bt,-G,j(bt)),gn("#2a2a30"))}gt(Y(v.len,G,0),Y(v.len,-G,0),Y(v.len,-G,v.h),Y(v.len,G,v.h),gn("#c9252b"))}if(_.vc){let v=new se(_.build(),new $e({vertexColors:!0,roughness:.6}));v.castShadow=!0,v.receiveShadow=!0,i.group.add(v)}}{let _=new sn;_.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),_.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let v=new sn;v.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),v.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),v.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let b=[],M=[];for(let H of i.roads){if(H.surface==="dirt")continue;let G=H.width/2+1.2;for(let z=0;z<H.m;z+=6){let V=H.pts[z],Y=H.pts[(z+1)%H.m],j=Y.x-V.x,gt=Y.z-V.z,yt=Math.hypot(j,gt)||1,ot=-gt/yt,bt=j/yt;for(let St of[-1,1])b.push([V.x+ot*G*St,Et(V.x+ot*G*St,V.z+bt*G*St)-.05,V.z+bt*G*St,Math.atan2(-bt*St,ot*St)]);z%24===0&&(H.id.startsWith("town")||H.id==="auto"||H.id==="hwy"&&z%48===0)&&M.push([V.x+ot*(G+.8),Et(V.x+ot*(G+.8),V.z+bt*(G+.8))-.05,V.z+bt*(G+.8),Math.atan2(bt,-ot)])}}let F=(H,G,z,V)=>{let Y=new Ai(H.build(),z,G.length),j=new nn;return G.forEach((gt,yt)=>{j.position.set(gt[0],gt[1],gt[2]),j.rotation.set(0,gt[3],0),j.updateMatrix(),Y.setMatrixAt(yt,j.matrix)}),Y.castShadow=V,Y.frustumCulled=!1,i.group.add(Y),Y},U=new $e({vertexColors:!0,roughness:.7,metalness:.2});F(_,b,U,!1),i.lampMesh=F(v,M,U,!1),i.lamps=M}t(.45,"Planting trees"),await Vr();let _t=24,kt=(_,v)=>Math.floor(_/_t)*8192+Math.floor(v/_t);function At(_,v,b,M){let F=kt(_,v),U=i.colliders.get(F);U||i.colliders.set(F,U=[]),U.push([_,v,b,M?1:0])}i.collide=function(_,v,b,M){M.n=0;for(let F=-1;F<=1;F++)for(let U=-1;U<=1;U++){let H=i.colliders.get(kt(_+F*_t,v+U*_t));if(H)for(let G of H){let z=_-G[0],V=v-G[1],Y=Math.hypot(z,V),j=G[2]+b;if(Y<j&&Y>.001)return M.n++,M.x=z/Y,M.z=V/Y,M.pen=j-Y,M.tree=G[3],!0}}return!1};let q=oi(777),dt=new sn,Pt=new sn,B=new sn,xt=new sn,pt=new sn,Vt=new sn;dt.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let _=0;_<4;_++)dt.cyl(0,1.6+_*1.9,0,2.5-_*.5,.15,3.6,7,_%2?"#2e5a34":"#386840");Pt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Pt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Pt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Pt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),B.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let _=0;_<7;_++){let v=_/7*Me;for(let b=0;b<3;b++){let M=.8+b*.9,F=7.4-b*.45;B.box(Math.cos(v)*M,F,Math.sin(v)*M,1.8,.07,.5,-v,"#3f8a3f")}}Vt.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),Vt.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),xt.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),xt.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),pt.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),pt.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Bt=new $e({vertexColors:!0,roughness:.92,metalness:0}),Xt={value:0};i.treeTime=Xt,Bt.onBeforeCompile=_=>{_.uniforms.uTime=Xt,_.vertexShader=`uniform float uTime;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Bt;let Z={pine:[dt,1],broad:[Pt,.9],palm:[B,1],cyp:[Vt,1],bush:[xt,1],rock:[pt,1]},pe=400,Rt=new Map,ie=e==="low"?.45:e==="med"?.75:1;function ae(_,v,b,M,F,U){let H=Math.floor((v+1650)/pe),G=Math.floor((b+1650)/pe),z=H*100+G,V=Rt.get(z);V||Rt.set(z,V={}),(V[_]=V[_]||[]).push([v,b,M,F,U])}let Nt=(_,v,b)=>{let M=zt(_,v);return M.road>=0&&M.d<M.hw+b},He=Math.round(14e3*ie),yn=0;for(let _=0;_<He;_++){let v=(q()*2-1)*1550,b=(q()*2-1)*1550,M=Et(v,b);if(M<1.6||Nt(v,b,8))continue;let F=!0;for(let j of i.plateaus)if(os(v-j.x,b-j.z)<j.r*.8&&q()<.96){F=!1;break}if(!F)continue;let U=Et(v+3,b);if(Math.abs(U-M)/3>.7){q()<.5&&M>20&&ae("rock",v,b,.8+q()*1.6,q()*Me,.8+q()*.4);continue}let G=n.fbm(v*.004+40,b*.004,3)*.5+.5,z=q(),V=null;if(M<11)z<.08*(1.2-M/11)?V="palm":z<.2&&(V="bush");else if(M<120){let j=xn(.42,.62,G);z<.62*j+.03?V=G>.55&&z<.18?"cyp":q()<.45?"pine":"broad":z<.62*j+.12?V="bush":z>.995&&(V="rock")}else M<230&&(z<.22*xn(230,120,M)+.02?V="pine":z>.97&&(V="rock"));if(!V)continue;let Y=V==="bush"?.7+q()*.9:V==="rock"?.7+q()*1.8:.85+q()*.65;ae(V,v,b,Y,q()*Me,.82+q()*.3),yn++,V==="pine"||V==="broad"||V==="palm"||V==="cyp"?At(v,b,.55*Y,!0):V==="rock"&&At(v,b,1.2*Y,!1)}let Bn=(_,v,b)=>{for(let M of je){let F=_-M[0],U=v-M[1];if(Math.abs(F)>30||Math.abs(U)>30)continue;let H=Math.cos(M[4]),G=Math.sin(M[4]);if(Math.abs(F*H-U*G)<M[2]/2+b&&Math.abs(F*G+U*H)<M[3]/2+b)return!0}return!1};function vi(){let _=new nn,v=new Jt,b={};for(let[M,F]of Rt)for(let U in F){let H=F[U].filter(V=>!Nt(V[0],V[1],1.6)&&!Bn(V[0],V[1],4)),[G]=Z[U],z=new Ai(b[U]||(b[U]=G.build()),Bt,H.length);H.forEach((V,Y)=>{let[j,gt,yt,ot,bt]=V;_.position.set(j,Et(j,gt)-.15,gt),_.rotation.set(0,ot,0),_.scale.set(yt,yt*(.9+(bt-.8)*.5),yt),_.updateMatrix(),z.setMatrixAt(Y,_.matrix),v.setRGB(bt,bt*(.95+ot%1*.1),bt*.95),z.setColorAt(Y,v)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),z.computeBoundingSphere(),z.castShadow=U!=="bush",z.receiveShadow=!1,i.group.add(z)}}i.treeCount=yn,t(.62,"Building the town"),await Vr();let Un=ii(128,128,(_,v,b)=>{_.fillStyle="#fff",_.fillRect(0,0,v,b);for(let M=0;M<2;M++)for(let F=0;F<2;F++)_.fillStyle="#34445a",_.fillRect(14+M*56,22+F*56,34,34),_.fillStyle="#4a6080",_.fillRect(16+M*56,24+F*56,30,14),_.fillStyle="#e8e4da",_.fillRect(12+M*56,56+F*56-1,38,4)}),si=ii(128,128,(_,v,b)=>{_.fillStyle="#000",_.fillRect(0,0,v,b);let M=oi(3);for(let F=0;F<2;F++)for(let U=0;U<2;U++)M()<.55&&(_.fillStyle="#ffd68a",_.fillRect(16+F*56,24+U*56,30,30))}),Rs=new $e({vertexColors:!0,map:Un,emissiveMap:si,emissive:new Jt("#ffcf88"),emissiveIntensity:0,roughness:.85}),Ii=new $e({vertexColors:!0,roughness:.8});i.mats.windows=Rs;let Qn=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],ls=["#b4533a","#a64a34","#c0603f","#8c4030"];i.items.land=[];let li=new sn,an=new sn,je=[];function ri(_,v,b,M,F,U){{let bt=Math.cos(U),St=Math.sin(U),lt=4;for(let Gt=-1;Gt<=1;Gt+=.5)for(let Dt=-1;Dt<=1;Dt+=.5){let $t=Gt*(b/2+lt),Wt=Dt*(M/2+lt),oe=i.near(_+$t*bt+Wt*St,v-$t*St+Wt*bt);if(oe.road>=0&&oe.d<oe.hw+2.5)return!1}}let H=-1e9,G=1e9;{let bt=Math.cos(U),St=Math.sin(U);for(let lt=-1;lt<=1;lt+=.5)for(let Gt=-1;Gt<=1;Gt+=.5){let Dt=lt*b/2,$t=Gt*M/2,Wt=Et(_+Dt*bt+$t*St,v-Dt*St+$t*bt);Wt>H&&(H=Wt),Wt<G&&(G=Wt)}}if(H-G>3.2)return!1;let z=H,V=F*3.3+.6,Y=Qn[q()*Qn.length|0],j=ls[q()*ls.length|0],gt=G-.7,yt=z+V-.3;li.box(_,(gt+yt)/2,v,b,yt-gt,M,U,Y,6.6),an.roof(_,z+V-.35,v,b,M,2+q()*1.4,U,j,.45),je.push([_,v,b,M,U]);{let bt=Math.cos(U),St=Math.sin(U),lt=(Wt,oe)=>[_+Wt*bt+oe*St,v-Wt*St+oe*bt],Gt=["#c9252b","#2f6fb0","#2e8b57","#e0a21b","#8a3cff"],Dt=Gt[q()*Gt.length|0];if(b>11&&F>=1)for(let Wt of[-1,1]){let[oe,le]=lt(0,Wt*(M/2+.9));an.box(oe,z+3.3,le,b*.8,.22,1.9,U,Dt)}let $t=lt(b*.22,M*.12);if(an.box($t[0],z+V+.9,$t[1],1.1,3.2,1.1,U,"#6b5a50"),F>=3){let Wt=lt(-b*.2,-M*.15);an.box(Wt[0],z+V+.7,Wt[1],2.6,1.6,2.6,U,"#7d7f86"),an.cyl(Wt[0]+2.4,z+V,Wt[1],1.1,1.1,2.2,10,"#9a7a52")}}let ot=Math.max(1,Math.round(Math.max(b,M)/8));for(let bt=0;bt<ot;bt++){let St=(bt+.5)/ot-.5,lt=Math.cos(U)*(b>=M?St*b:0)+Math.sin(U)*(b>=M?0:St*M),Gt=-Math.sin(U)*(b>=M?St*b:0)+Math.cos(U)*(b>=M?0:St*M);At(_+lt,v+Gt,Math.min(b,M)*.5+1.5,!1)}}{let _=Math.cos(l.rot),v=Math.sin(l.rot),b=(z,V)=>[l.x+z*_-V*v,l.z+z*v+V*_],M=[-D,-60,170,D],F=[-C,0,C];for(let z=0;z<M.length-1;z++)for(let V=0;V<F.length-1;V++){let Y=M[z]+15,j=M[z+1]-15,gt=F[V]+15,yt=F[V+1]-15;for(let ot=Y;ot<j-14;ot+=24+q()*8)for(let bt of[gt+8,yt-8]){if(q()<.12)continue;let[St,lt]=b(ot+11,bt);ri(St,lt,16+q()*6,12+q()*5,1+(q()*4|0),-l.rot)}for(let ot=gt+28;ot<yt-30;ot+=24+q()*8)for(let bt of[Y+8,j-8]){if(q()<.15)continue;let[St,lt]=b(bt,ot+11);ri(St,lt,12+q()*4,16+q()*6,1+(q()*4|0),-l.rot)}if(q()<.7){let[ot,bt]=b((Y+j)/2,(gt+yt)/2);for(let St=0;St<5;St++){let lt=ot+(q()-.5)*30,Gt=bt+(q()-.5)*20;ae("broad",lt,Gt,.8+q()*.4,q()*Me,.9),At(lt,Gt,.6,!0)}}}let[U,H]=b(55,108),G=Et(U,H);li.box(U,G+17,H,8,34,8,0,"#e4d4b2",8),an.roof(U,G+34,H,8,8,7,0,"#9a3f2c",.6),an.box(U,G+30.5,H,5,3,5,0,"#b8a888"),At(U,H,6,!1),i.items.tower=[U,H]}for(let _=0;_<26;_++)for(let v=0;v<30;v++){let b=q()*Me,M=300+q()*950,F=Math.cos(b)*M,U=Math.sin(b)*M,H=Et(F,U);if(!(H<9||H>90||Nt(F,U,20))&&!i.plateaus.some(G=>os(F-G.x,U-G.z)<G.r+40)&&!(Math.abs(Et(F+6,U)-H)>2||Math.abs(Et(F,U+6)-H)>2)){ri(F,U,11+q()*4,8+q()*3,1+(q()<.3?1:0),q()*Me);for(let G=0;G<4;G++)ae("cyp",F+12+G*4,U+12,1,0,1);break}}{let _=Math.cos(l.rot),v=Math.sin(l.rot),b=(U,H)=>[l.x+U*_-H*v,l.z+U*v+H*_],M=[-D,-60,170,D],F=[-C,0,C];for(let U=0;U<3;U++)for(let H=0;H<2;H++){let G=M[U]+50,z=M[U+1]-50,V=F[H]+55,Y=F[H+1]-55,j=U===1?1:0;for(let gt=G;gt<z-10;gt+=34+q()*8)for(let yt=V;yt<Y-10;yt+=36+q()*8){if(q()<.15)continue;let[ot,bt]=b(gt+8,yt+8);Math.hypot(ot-i.items.tower[0],bt-i.items.tower[1])<26||ri(ot,bt,15+q()*8,14+q()*8,j?3+(q()*6|0):1+(q()*4|0),-l.rot)}}{let[U,H]=b(55,-108),G=Et(U,H);an.cyl(U,G,H,7.5,7.5,.9,24,"#bdb6a6"),an.cyl(U,G+.9,H,6.4,6.4,.2,24,"#4a9bd0"),an.cyl(U,G,H,1.6,1,3.6,12,"#cfc8b8"),an.cyl(U,G+3.4,H,3.2,3.2,.4,16,"#cfc8b8"),an.cyl(U,G+3.8,H,.5,.2,1.6,8,"#cfc8b8"),At(U,H,8.5,!1),i.items.land.push({id:"fountain",name:"Piazza della Fontana",x:U,z:H})}for(let U of i.roads)if(U.id.startsWith("town"))for(let H=4;H<U.m-2;H+=6){let G=U.pts[H],z=U.pts[(H+1)%U.m],V=z.x-G.x,Y=z.z-G.z,j=Math.hypot(V,Y)||1,gt=-Y/j,yt=V/j,ot=U.width/2+4.2;for(let bt of[-1,1]){let St=G.x+gt*ot*bt,lt=G.z+yt*ot*bt;je.some(Gt=>Math.abs(Gt[0]-St)<14&&Math.abs(Gt[1]-lt)<14&&(()=>{let Dt=St-Gt[0],$t=lt-Gt[1],Wt=Math.cos(Gt[4]),oe=Math.sin(Gt[4]);return Math.abs(Dt*Wt-$t*oe)<Gt[2]/2+1.5&&Math.abs(Dt*oe+$t*Wt)<Gt[3]/2+1.5})())||(q()<.7?(ae("broad",St,lt,.65+q()*.25,q()*Me,.9),At(St,lt,.5,!0)):an.box(St,Et(St,lt)+.5,lt,.5,.9,2.2,Math.atan2(gt,yt),"#6b4a2e"))}}}{let _=[.07,.19,.31,.46,.62,.78,.9];for(let v of _){let b=Math.floor(v*d.m),M=d.pts[b],F=d.pts[(b+3)%d.m],U=F.x-M.x,H=F.z-M.z,G=Math.hypot(U,H)||1,z=U/G,V=H/G,Y=-M.x,j=-M.z,gt=Math.hypot(Y,j)||1,yt=-V,ot=z;yt*Y+ot*j<0&&(yt=-yt,ot=-ot);let bt=Math.atan2(z,V),St=0;for(let lt=-4;lt<=4&&St<12;lt++)for(let Gt of[0,1]){let Dt=24+Gt*22+q()*6,$t=M.x+z*lt*17+yt*Dt,Wt=M.z+V*lt*17+ot*Dt,oe=Et($t,Wt);if(oe<4||oe>95||i.plateaus.some(xe=>os($t-xe.x,Wt-xe.z)<xe.r+30)||Math.abs(Et($t+7,Wt)-oe)>2.4||Math.abs(Et($t,Wt+7)-oe)>2.4||q()<.18)continue;let le=je.length;ri($t,Wt,8+q()*5,8+q()*4,1+(q()<.35?1:0),bt+(q()-.5)*.25),je.length>le&&(St++,q()<.6&&ae("cyp",$t+6,Wt+6,.9,0,1))}St>2&&i.items.land.push({id:"vil"+v,name:["Borgo Rosa","San Dueck","Porto Vecchio","Casa Mare","Le Dune","Villa Sole","Monte Alto"][_.indexOf(v)],x:M.x+yt*40,z:M.z+ot*40})}}{let _=new sn;for(let Y of[.14,.4,.68,.86]){let j=Math.floor(Y*d.m),gt=d.pts[j],yt=d.pts[(j+3)%d.m],ot=yt.x-gt.x,bt=yt.z-gt.z,St=Math.hypot(ot,bt)||1,lt=ot/St,Gt=bt/St,Dt=Math.atan2(lt,Gt),$t=-Gt,Wt=lt;$t*-gt.x+Wt*-gt.z<0&&($t=-$t,Wt=-Wt);let oe=d.width/2+16,le=gt.x+$t*oe,xe=gt.z+Wt*oe,te=Et(le,xe);if(te<4||Math.abs(Et(le+8,xe)-te)>2||Math.abs(Et(le,xe+8)-te)>2)continue;let Ie=Math.cos(Dt),tn=Math.sin(Dt),Le=(ce,ve)=>[le+ce*Ie+ve*tn,xe-ce*tn+ve*Ie];{let ce=d.width/2,ve=ce+(oe-ce)/2+4,Mn=gt.x+$t*ve,Cn=gt.z+Wt*ve;_.box(Mn,te-1.2,Cn,oe-ce+8,2.9,24,Dt,"#4a4c52")}for(let[ce,ve]of[[-7,-3],[7,-3],[-7,3],[7,3]]){let[Mn,Cn]=Le(ce,ve);_.box(Mn,te+2.6,Cn,.5,5.2,.5,Dt,"#e8e8e8")}_.box(le,te+5.4,xe,17,.5,9,Dt,"#e8e8e8"),_.box(le,te+5.75,xe,17.2,.3,9.2,Dt,"#c9252b");for(let ce of[-3.5,3.5]){let[ve,Mn]=Le(ce,0);_.box(ve,te+.6,Mn,.9,1.2,1.8,Dt,"#d8d8d8"),_.box(ve,te+1,Mn,.95,.5,1.4,Dt,"#e0a21b")}{let[ce,ve]=Le(0,11);_.box(ce,te+2,ve,14,4,6,Dt,"#e9e1cc"),_.box(ce,te+4.2,ve,14.6,.5,6.6,Dt,"#c9252b"),_.box(ce,te+1.4,ve-0,12,1.6,.2+6.05,Dt,"#4a6a88"),At(ce,ve,6,!1)}{let[ce,ve]=Le(-12,0);_.box(ce,te+5,ve,.5,10,.5,Dt,"#555"),_.box(ce,te+10,ve,3,3.4,.5,Dt,"#c9252b")}i.items.land.push({id:"gas"+Y,name:"Stazione di servizio",x:le,z:xe})}let v=["puffs-tennis","boing-shampoo","grape-expectations","shirt-happens","duecks-cars"],b=18,M=b*640/1840,F={},U=new Ta,H=[4,2,0,3,1],G=Y=>F[Y]||(F[Y]=(()=>{let j=U.load(new URL("img/billboards/"+Y+".webp",document.baseURI).href);return j.colorSpace=kn,j.anisotropy=8,new $e({map:j,emissiveMap:j,emissive:16777215,emissiveIntensity:.55,roughness:.85,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})());i.adMat=G;let z=0;for(let Y=0;Y<18;Y++){let j=(Y+.37)/18,gt=Math.floor(j*d.m),yt=d.pts[gt],ot=d.pts[(gt+3)%d.m],bt=ot.x-yt.x,St=ot.z-yt.z,lt=Math.hypot(bt,St)||1,Gt=bt/lt,Dt=St/lt,$t=-Dt,Wt=Gt;q()<.5&&($t=-$t,Wt=-Wt);let oe=d.width/2+15+q()*3,le=yt.x+$t*oe,xe=yt.z+Wt*oe,te=Et(le,xe);if(te<3||Nt(le,xe,8))continue;q();let Ie=Math.cos(.45),tn=Math.sin(.45),Le=-Gt*Ie-$t*tn,ce=-Dt*Ie-Wt*tn,ve=Math.atan2(Le,ce),Mn=ce,Cn=-Le,Gn=[-1,1].map(on=>Et(le+Mn*b/2*on,xe+Cn*b/2*on));if(Math.abs(Gn[0]-te)>4||Math.abs(Gn[1]-te)>4||Nt(le+Mn*b/2,xe+Cn*b/2,6)||Nt(le-Mn*b/2,xe-Cn*b/2,6))continue;let qi=Math.max(te,Gn[0],Gn[1]),jn=qi+5.2+M/2,hn=v[H[z%5]%5];z++;for(let on of[-1,1]){let un=le+Mn*5.6*on,Tn=xe+Cn*5.6*on;_.box(un,(jn-M/2+Et(un,Tn)-1)/2,Tn,.55,jn-M/2-Et(un,Tn)+1,.55,ve,"#3b3e46")}_.box(le,jn,xe,b+.9,M+.9,.5,ve,"#23262c"),_.box(le,jn-M/2-.55,xe,b+.9,.3,1.4,ve,"#4a4d55");for(let on of[1,-1]){let un=new se(new Hn(b,M),G(hn));un.position.set(le+Le*.36*on,jn,xe+ce*.36*on),un.rotation.y=ve+(on>0?0:Math.PI),i.group.add(un)}At(le,xe,1.2,!1)}{let Y=oi(4242),j=E.width/2,gt=E.m,yt=["puffs-tennis","boing-shampoo","grape-expectations","shirt-happens","duecks-cars"],ot=["#c9252b","#f2c230","#2f6fb0","#2e8b57"],bt=lt=>{let Gt=E.pts[(lt%gt+gt)%gt],Dt=E.pts[((lt+1)%gt+gt)%gt],$t=Dt.x-Gt.x,Wt=Dt.z-Gt.z,oe=Math.hypot($t,Wt)||1;return[$t/oe,Wt/oe]},St=(lt,Gt)=>{let Dt=zt(lt,Gt);return Dt.road>=0&&Dt.road!==E.idx&&Dt.d<Dt.hw+14};for(let lt=0;lt<gt;lt+=2){let Gt=E.pts[lt],[Dt,$t]=bt(lt),Wt=-$t,oe=Dt,le=Math.atan2(Dt,$t),xe=E.ys[lt],[te,Ie]=bt(lt-4),[tn,Le]=bt(lt+4),ce=tn-te,ve=Le-Ie,Mn=Math.hypot(ce,ve),Cn=Mn>.3,Gn=Cn?-ce/Mn:0,qi=Cn?-ve/Mn:0,jn=lt/2%2;for(let hn of[-1,1]){let on=Ke=>Gt.x+Wt*Ke*hn,un=Ke=>Gt.z+oe*Ke*hn;if(St(on(j+7.5),un(j+7.5)))continue;let Tn=Cn&&Wt*hn*Gn+oe*hn*qi>.4;if(_.box(on(j+7.5),xe+.45,un(j+7.5),.45,.9,8.1,le,"#c4c7cc"),_.box(on(j+7.5),xe+.95,un(j+7.5),.5,.18,8.1,le,jn?"#d23a34":"#f2f2f2"),Tn)for(let Ke=0;Ke<3;Ke++){let zn=j+4.6,Di=Gt.x+Wt*zn*hn+Dt*(Ke*2.6-2.6),Yi=Gt.z+oe*zn*hn+$t*(Ke*2.6-2.6);for(let Mi=0;Mi<3;Mi++)_.cyl(Di,xe+Mi*.55,Yi,.62,.62,.55,10,Mi===2?(Ke+lt)%2?"#d23a34":"#f2f2f2":"#1b1c20")}if(!Cn&&lt%18===6&&hn>0==((lt/18|0)%2===0)){let Ke=j+12,zn=on(Ke),Di=un(Ke),Yi=-Wt*hn,Mi=-oe*hn,cs=Math.atan2(Yi,Mi),hs=14,Js=hs*640/1840;if(!St(zn,Di)&&i.adMat){for(let Ks of[-5.5,5.5])_.box(zn+Dt*Ks,xe+1.2,Di+$t*Ks,.4,2.4,.4,cs,"#3b3e46");_.box(zn,xe+2.4+Js/2,Di,hs+.7,Js+.7,.4,cs,"#23262c");let qr=new se(new Hn(hs,Js),i.adMat(yt[(lt/18|0)%5]));qr.position.set(zn+Yi*.3,xe+2.4+Js/2,Di+Mi*.3),qr.rotation.y=cs,i.group.add(qr)}}if(lt%22===4){let Ke=j+11,zn=on(Ke),Di=un(Ke);_.box(zn,xe+3.5,Di,.22,7,.22,le,"#dcdcdc"),_.box(zn+Dt*1.3,xe+6.3,Di+$t*1.3,.06,1.5,2.5,le,ot[((lt/22|0)+(hn>0?1:0))%4])}}if(lt%3===0&&Y()<.6){let hn=Y()<.5?-1:1,on=j+16+Y()*44,un=(Y()-.5)*10,Tn=Gt.x+Wt*on*hn+Dt*un,Ke=Gt.z+oe*on*hn+$t*un;!Nt(Tn,Ke,15)&&Math.abs(Et(Tn+5,Ke)-Et(Tn,Ke))<2.5&&Math.abs(Et(Tn,Ke+5)-Et(Tn,Ke))<2.5&&(ae(Y()<.6?"broad":"cyp",Tn,Ke,.8+Y()*.6,Y()*Me,.9+Y()*.2),At(Tn,Ke,.5,!0))}}{for(let ce=2;ce<=17;ce+=2){let ve=E.pts[ce],[Mn,Cn]=bt(ce),Gn=-Cn,qi=Mn,jn=Math.atan2(Mn,Cn),hn=E.ys[ce],on=j+22,un=ve.x+Gn*on*-1,Tn=ve.z+qi*on*-1,Ke=ve.x+Gn*(on-4.7)*-1,zn=ve.z+qi*(on-4.7)*-1;_.box(un,hn+2.4,Tn,9,4.8,8.2,jn,"#e9e1cc"),_.box(un,hn+5,Tn,10,.5,9.2,jn,"#c9252b"),_.box(un,hn+6.3,Tn,7,2.2,6,jn,"#cfd8e0"),_.box(Ke,hn+1.7,zn,.3,3.4,6.2,jn,"#2a2d34"),_.box(Ke,hn+3.7,zn,.4,.5,7.2,jn,ot[ce/2%4]),(ce-2)%4===0&&At(un,Tn,6,!1)}let $t=E.pts[20],[Wt,oe]=bt(20),le=-oe,xe=Wt,te=$t.x+le*(j+22)*-1,Ie=$t.z+xe*(j+22)*-1,tn=E.ys[20],Le=Math.atan2(Wt,oe);_.box(te,tn+7,Ie,6,14,6,Le,"#e9e1cc"),_.box(te,tn+14.8,Ie,8,.6,8,Le,"#c9252b"),_.box(te,tn+12.2,Ie,6.4,2.6,6.4,Le,"#4a6a88"),At(te,Ie,4.5,!1)}}{let Y=Math.PI*.55,j=1700;for(;j>300&&!(r(Math.cos(Y)*j,Math.sin(Y)*j)>=1);j-=3);let gt=Math.cos(Y)*(j-60),yt=Math.sin(Y)*(j-60),ot=Y+Math.PI/2,bt=["#c9252b","#2f6fb0","#e0a21b","#2e8b57","#d8d8d0","#8a3cff"],St=Math.cos(ot),lt=Math.sin(ot),Gt=($t,Wt)=>[gt+$t*St+Wt*lt,yt-$t*lt+Wt*St],Dt=Et(gt,yt);if(Dt>1&&!Nt(gt,yt,40)){for(let oe=0;oe<6;oe++)for(let le=0;le<3;le++){let xe=(q()*3|0)+1;for(let te=0;te<xe;te++){let[Ie,tn]=Gt(oe*6.4-16,le*2.9-8);_.box(Ie,Dt+1.4+te*2.7,tn,6.1,2.6,2.5,ot,bt[q()*bt.length|0])}}At(...Gt(0,-6),14,!1);for(let oe of[-1,1]){let[le,xe]=Gt(-22,oe*9);_.box(le,Dt+9,xe,1,18,1,ot,"#f2c230")}let[$t,Wt]=Gt(-22,0);_.box($t,Dt+18,Wt,1.2,1.2,28,ot+Math.PI/2,"#f2c230"),i.items.land.push({id:"harbour",name:"Porto Container",x:gt,z:yt})}}let V=new se(_.build(),new $e({vertexColors:!0,roughness:.7}));V.castShadow=!0,V.receiveShadow=!0,i.group.add(V)}let Li=new se(li.build(),Rs);Li.castShadow=!0,Li.receiveShadow=!0,i.group.add(Li),Ii.side=In;let bn=new se(an.build(),Ii);bn.castShadow=!0,i.group.add(bn),vi(),t(.75,"Raising landmarks"),await Vr();let Je=new sn,Xr=[];{let v=1700;for(;v>300&&!(r(Math.cos(.25)*v,Math.sin(.25)*v)>=5);v-=3);let b=Math.cos(.25)*(v-6),M=Math.sin(.25)*(v-6),F=Math.max(Et(b,M),3);for(let U=0;U<6;U++)Je.cyl(b,F+U*6.5,M,5.2-U*.42,4.8-U*.42,6.5,12,U%2?"#f4f4f0":"#c9252b");Je.cyl(b,F+39,M,4.2,4.2,1,12,"#2a2a30"),Je.cyl(b,F+40,M,2.6,2.6,4,12,"#ffe9a0"),Je.cyl(b,F+44,M,4,.2,2.4,12,"#c9252b"),At(b,M,5.5,!1),i.items.lighthouse=[b,F+42,M],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:b,z:M})}{let _=0,v=0,b=-1;for(let F=0;F<4e3;F++){let U=(q()-.5)*700,H=(q()-.5)*700,G=r(U,H);G>b&&(b=G,_=U,v=H)}let M=b;for(let F=0;F<10;F++){let U=6-F*.45;Je.box(_,M+F*5+2.5,v,U,5,U,0,F%2?"#dcdcdc":"#c9252b")}Je.cyl(_,M+50,v,.4,.1,14,6,"#aaaaaa"),Je.box(_+6,M+1.5,v,7,3,7,.3,"#8a8478"),At(_,v,4,!1),i.items.tower2=[_,M+62,v],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:_,z:v}),i.items.summit=[_,M,v]}for(let _=0;_<400;_++){let v=q()*Me,b=500+q()*600,M=Math.cos(v)*b,F=Math.sin(v)*b,U=Et(M,F);if(!(U<25||U>80||Nt(M,F,25)||Math.abs(Et(M+8,F)-U)>3)){Je.cyl(M,U-1,F,4.3,2.6,15,12,"#efe6d2"),Je.cyl(M,U+14,F,3.4,.1,3.4,12,"#8c4030"),Je.cyl(M,U+5.5,F,3.55,3.55,.35,12,"#8a6a46"),Je.box(M,U+1.2,F+4,1.7,2.5,.35,0,"#4a3322"),Je.box(M,U+8,F+3,.9,1.3,.35,0,"#3a3a44"),Je.box(M,U+11,F+2.8,.8,1.1,.35,0,"#3a3a44"),At(M,F,4.5,!1),i.items.windmill=[M,U+12,F],i.items.land.push({id:"windmill",name:"Il Mulino",x:M,z:F});break}}{for(let U=0;U<600;U++){let H=q()*Me,G=700+q()*400,z=Math.cos(H)*G,V=Math.sin(H)*G,Y=Et(z,V);if(!(Y<30||Y>70||Nt(z,V,30)||Math.abs(Et(z+14,V)-Y)>2||Math.abs(Et(z,V+14)-Y)>2)){ri(z,V,26,14,3,.4),Je.box(z+17,Y+1,V+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:z,z:V});break}}let _=Math.PI*.55,v=1700;for(;v>300&&!(r(Math.cos(_)*v,Math.sin(_)*v)>=1);v-=3);let b=Math.cos(_)*v,M=Math.sin(_)*v,F=Math.atan2(Math.sin(_),Math.cos(_));for(let U=0;U<14;U++)Je.box(b+Math.cos(_)*U*3,1,M+Math.sin(_)*U*3,3,.4,5,-F+Math.PI/2,"#8a6a46"),U%3===0&&Je.cyl(b+Math.cos(_)*U*3+2,-1,M+Math.sin(_)*U*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:b,z:M})}let Wi=new se(Je.build(),new $e({vertexColors:!0,roughness:.75}));if(Wi.castShadow=!0,Wi.receiveShadow=!0,i.group.add(Wi),i.items.windmill){let[_,v,b]=i.items.windmill,M=new An,F=new $e({color:7031342,roughness:.8}),U=new $e({color:15985880,roughness:.9,side:In});for(let z=0;z<4;z++){let V=new An;V.rotation.z=z*Math.PI/2;let Y=new se(new xi(.5,10.5,.3),F);Y.position.y=5.5;let j=new se(new xi(2.2,7.4,.08),U);j.position.set(1.35,6.2,.08),j.rotation.y=.28;for(let gt of[Y,j])gt.castShadow=!0,V.add(gt);M.add(V)}let H=new se(new ni(.8,.8,1.4,10).rotateX(Math.PI/2),F);H.castShadow=!0,M.add(H);let G=new An;G.position.set(_,v,b+3.3),G.add(M),i.group.add(G),i.windmillBlades=M}{let _=new sn,v=E.pts[0],b=E.pts[3],M=b.x-v.x,F=b.z-v.z,U=Math.atan2(M,F),H=E.ys[0],G=Math.cos(U),z=-Math.sin(U),V=E.width/2+3;for(let St of[-1,1])_.box(v.x+G*V*St,H+4.5,v.z+z*V*St,1.2,9,1.2,U,"#2a2d34");_.box(v.x,H+9.2,v.z,V*2+1.2,1.8,1.4,U,"#c9252b"),_.box(v.x,H+8.2,v.z,V*2+1,.4,1.2,U,"#f4f4f0");for(let St=0;St<3;St++){let lt=E.pts[12+St*9].x,Gt=E.pts[12+St*9].z}let Y=E.pts[10],j=E.pts[11],gt=Math.atan2(j.x-Y.x,j.z-Y.z),yt=Math.cos(gt),ot=-Math.sin(gt);for(let St=0;St<6;St++)_.box(Y.x+yt*(-V-12-St*2.2),H+1+St*1.3,Y.z+ot*(-V-12-St*2.2),2.2,2+St*1.3,46,gt,St%2?"#2f5fa8":"#c9252b");let bt=new se(_.build(),new $e({vertexColors:!0,roughness:.6}));bt.castShadow=!0,i.group.add(bt),i.startGantry=[v.x,H,v.z];for(let St=0;St<6;St++)for(let lt=0;lt<46;lt+=2);At(Y.x+yt*(-V-16),Y.z+ot*(-V-16),6,!1)}let Cs=(()=>{let v=new Float32Array(65536),b=fc(31);for(let G=0;G<256;G++)for(let z=0;z<256;z++){let V=z/256*Me,Y=G/256*Me;v[G*256+z]=b.fbm(Math.cos(V)*2.2+5,Math.sin(V)*2.2+Math.cos(Y)*2.2,4)+b.fbm(Math.sin(Y)*2.6,Math.cos(Y)*2.6+Math.sin(V)*1.7,3)*.6}let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),U=F.createImageData(256,256);for(let G=0;G<256;G++)for(let z=0;z<256;z++){let V=v[G*256+(z+1)%256]-v[G*256+(z+256-1)%256],Y=v[(G+1)%256*256+z]-v[(G+256-1)%256*256+z],j=Math.hypot(V*6,Y*6,1),gt=(G*256+z)*4;U.data[gt]=(V*6/j*.5+.5)*255,U.data[gt+1]=(Y*6/j*.5+.5)*255,U.data[gt+2]=(1/j*.5+.5)*255,U.data[gt+3]=255}F.putImageData(U,0,0);let H=new Bs(M);return H.wrapS=H.wrapT=xs,H.repeat.set(220,220),H.anisotropy=8,H})(),Xi=Cs.clone();Xi.repeat.set(70,70),Xi.needsUpdate=!0;let yi=new vs({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:Cs,normalScale:new jt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),ci=new se(new Hn(14e3,14e3),yi);ci.rotation.x=-Math.PI/2,ci.position.y=pc,ci.receiveShadow=!0,i.group.add(ci),i.sea=ci,i.mats.sea=yi,i.seaTex=[Cs,Xi];let A=new se(new Hn(14e3,14e3),new ln({color:535360}));A.rotation.x=-Math.PI/2,A.position.y=-60,i.group.add(A),t(.9,"Placing the events"),await Vr();{let _=Math.floor(d.m*.285),v=d.pts[_],b=d.pts[_+3];i.spawn={x:v.x,z:v.z,yaw:Math.atan2(b.x-v.x,b.z-v.z)}}i.size=ee,i.near=zt;{let _={};for(let[v,b]of i.colliders){let M=b.filter(F=>{let U=i.near(F[0],F[1]);return!(U.road>=0&&U.d<U.hw+F[2]+2.2)});M.length?_[v]=M:i.colliders.delete(v),M.length&&i.colliders.set(v,M)}}return i.addCollider=At,i}var rn=s=>new Jt(s),x_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",__=`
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
}`;function af(s,t){let e={uSun:{value:new $(0,1,0)},uMoon:{value:new $(0,-1,0)},uZen:{value:rn("#2f6fc4")},uHor:{value:rn("#9cc7ee")},uCloudLit:{value:rn("#ffffff")},uCloudDark:{value:rn("#8a94a8")},uSunCol:{value:rn("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new mn({uniforms:e,vertexShader:x_,fragmentShader:__,side:Pn,depthWrite:!1,depthTest:!1,fog:!1}),i=new se(new Cr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new Us,a=new se(new Cr(100,32,16),n);r.add(a);let o=new Br(t),l=null,c="",h={night:[rn("#03050d"),rn("#080d1c")],dusk:[rn("#27386a"),rn("#ff8a52")],day:[rn("#2a68c0"),rn("#a6cdf0")]};function f(p,u,d,x,g,m){e.uTime.value+=x;let w=(p-6)/24*Me,I=Math.cos(w),E=Math.sin(w),D=new $(I*.82,E,I*.57).normalize(),C=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let y=xn(-.06,.32,C),R=ue(1-Math.abs(C-.02)/.2,0,1),W=1-xn(-.22,.02,C),P=new Jt().copy(h.night[0]).lerp(h.dusk[0],1-W).lerp(h.day[0],y),k=new Jt().copy(h.night[1]).lerp(h.dusk[1],ue(1-W,0,1)*(1-y*.55)).lerp(h.day[1],y);k.lerp(rn("#ff7f45"),R*.45*(1-d*.7));let X=rn("#7d8794").multiplyScalar(.25+.75*y);P.lerp(X,d*.75),k.lerp(X.clone().multiplyScalar(1.15),d*.8),e.uZen.value.copy(P),e.uHor.value.copy(k),e.uNight.value=W,e.uCloud.value=u,e.uRain.value=d,e.uSunCol.value.copy(rn("#ffe6b8")).lerp(rn("#ff9a55"),ue(1-C*3.2,0,1)),e.uCloudLit.value.copy(rn("#ffffff")).lerp(rn("#ffb27a"),R*.8).multiplyScalar(.15+.85*y+.12*W),e.uCloudDark.value.copy(rn("#7e889c")).lerp(rn("#6a4a5a"),R*.5).multiplyScalar(.12+.88*y+.05*W),i.position.copy(g);let K=Math.round(p*3)+"|"+Math.round(d*4)+"|"+Math.round(u*3);if(m||K!==c){c=K;let O=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,O&&O.dispose()}return{sun:D,e:C,day:y,dusk:R,night:W,zen:P,hor:k}}return{update:f,uniforms:e,dome:i}}function of(s,t,e){let n=new Pa(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new Ea(11192575,4866096,.35);s.add(a),s.fog=new da(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=Vs;let o=150/i,l=new $;function c(h,f,p){let u=h.e>-.1,d=u?h.sun:h.sun.clone().multiplyScalar(-1),x=3.4*xn(-.04,.3,h.e)*(1-f*.65),g=.95*h.night*(1-f*.4);n.intensity=Math.max(x,g)+1e-4,n.color.copy(rn("#fff0d6")).lerp(rn("#ff9d5c"),ue(1-h.e*3.4,0,1)*(u?1:0)).lerp(rn("#ff7a3a"),ue(1-h.e*7,0,1)*(u?.6:0)).lerp(rn("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(d,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(rn("#ffffff"),.45*(1-h.dusk)).lerp(rn("#ff9a6a"),h.dusk*.55),a.groundColor.copy(rn("#4a4030")).lerp(rn("#6a3a24"),h.dusk*.6).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=Ge(150,40,f),s.fog.far=Ge(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var v_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,y_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",ja=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new Qe;i.setAttribute("position",new en(this.pos,3).setUsage(Es)),i.setAttribute("aSize",new en(this.size,1).setUsage(Es)),i.setAttribute("aAlpha",new en(this.alpha,1).setUsage(Es)),i.setAttribute("aColor",new en(this.color,3).setUsage(Es)),this.uniforms={uScale:{value:600}},this.mat=new mn({uniforms:this.uniforms,vertexShader:v_,fragmentShader:y_,transparent:!0,depthWrite:!1,blending:n?Yn:ws}),this.pts=new xa(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let d=this.head;this.head=(this.head+1)%this.max,this.pos[d*3]=t,this.pos[d*3+1]=e,this.pos[d*3+2]=n,this.vel[d*3]=i,this.vel[d*3+1]=r,this.vel[d*3+2]=a,this.life[d]=o,this.max_[d]=o,this.s0[d]=l,this.s1[d]=c,this.a0[d]=f,this.grav[d]=p,this.drag[d]=u,this.color[d*3]=h[0],this.color[d*3+1]=h[1],this.color[d*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Ge(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},mc=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new Qe;i.setAttribute("position",new en(this.p,3).setUsage(Es)),i.setAttribute("color",new en(this.c,4).setUsage(Es)),i.setIndex(n),this.geo=i,this.mesh=new se(i,new ln({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,d=c.hx*o,x=-a*o,g=r*o;this.p.set([c.x-u,c.y+.04,c.z-d,c.x+u,c.y+.04,c.z+d,e-x,n+.04,i-g,e+x,n+.04,i+g],f);for(let m=0;m<4;m++)this.c[p+m*4]=.02,this.c[p+m*4+1]=.02,this.c[p+m*4+2]=.03,this.c[p+m*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function lf(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=oi(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new Qe;r.setAttribute("position",new en(e,3)),r.setAttribute("aEnd",new en(n,1));let a={uTime:{value:0},uCam:{value:new $},uRain:{value:0},uVel:{value:new $}},o=new mn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new ga(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function hf(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][p]);let d=cf(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function cf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new en(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let x=h.getComponent(p,d);o.setComponent(p+f,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Zn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],df=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],ff=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tires",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],to=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),Xh=(s,t)=>s.speed*to(t||[]).eng;var _n={};function M_(){if(_n.ok)return _n;let s=(e,n)=>{let i=new ni(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};_n.tireM=new $e({color:1381655,roughness:.92,metalness:0}),_n.rimM=new $e({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),_n.discM=new $e({color:526346,roughness:.5,metalness:.4}),_n.glassM=new vs({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),_n.trimM=new Sa({vertexColors:!0}),_n.headM=new ln({color:new Jt(1.6,1.55,1.3),toneMapped:!1}),_n.arch=new ln({color:328966}),_n.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new jt(o,l*n));n<0&&r.reverse();let a=new Ma(r,i);return a.rotateZ(-Math.PI/2),a};return _n.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(_n.wg[a])return _n.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let g=0;g<p;g++){let m=new xi(l*.34,o*.82,o*(r?.2:.14));m.translate(i*l*.72,o*.5,0),m.rotateX(g/p*Me),f.push(m)}let u=new ni(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let d=hf(f.map(g=>{let m=g.index?g.toNonIndexed():g;return m.deleteAttribute("uv"),m})),x=new ni(o*.82,o*.82,.035,26);return x.rotateZ(Math.PI/2),x.translate(-i*l*.1,0,0),_n.wg[a]={tire:c,rim:d,disc:x},_n.wg[a]},_n.rubber=new $e({color:1710620,roughness:.9,metalness:0}),_n.alloy=new $e({color:12173514,roughness:.22,metalness:.95,side:In}),_n.caliper=new $e({color:14163996,roughness:.5,metalness:.2}),_n.discM=new $e({color:5593182,roughness:.45,metalness:.8}),_n.archIn=new ln({color:328966,side:Pn}),_n.glow=ii(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),_n.beam=ii(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),_n.ok=!0,_n}function xc(s,t,e={}){let n=M_(),i=new An,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new ln({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new vs({color:new Jt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,d=l*.56,x=s.spoiler>=3,g=(qt,re,ee)=>{let De=(we,Ee,Ae,Fe)=>{let Ce=re[we],Ht=re[Ee],Pe=re[Ae],be=re[Fe],J=Ht[0]-Ce[0],Rn=Ht[1]-Ce[1],qe=Ht[2]-Ce[2],We=be[0]-Ce[0],ct=be[1]-Ce[1],_e=be[2]-Ce[2],Qt=Rn*_e-qe*ct,ne=qe*We-J*_e,L=J*ct-Rn*We,T=Math.hypot(Qt,ne,L)||1;Qt/=T,ne/=T,L/=T;let et=(Ce[0]+Pe[0])/2,It=(Ce[1]+Pe[1])/2,_t=(Ce[2]+Pe[2])/2,kt=re.reduce((Pt,B)=>Pt+B[0],0)/8,At=re.reduce((Pt,B)=>Pt+B[1],0)/8,q=re.reduce((Pt,B)=>Pt+B[2],0)/8;(et-kt)*Qt+(It-At)*ne+(_t-q)*L<0&&(Qt=-Qt,ne=-ne,L=-L,[Ee,Fe]=[Fe,Ee]);let dt=[we,Ee,Ae,Fe].map(Pt=>qt.vert(re[Pt][0],re[Pt][1],re[Pt][2],Qt,ne,L,ee));qt.quad(dt[0],dt[1],dt[2],dt[3])};De(0,1,2,3),De(4,5,6,7),De(0,1,5,4),De(1,2,6,5),De(2,3,7,6),De(3,0,4,7)},m=(qt,re,ee,De,we,Ee,Ae,Fe,Ce=0)=>[[-ee,Ae,qt],[ee,Ae,qt],[ee,Ae,re],[-ee,Ae,re],[-Ee,Fe,De],[Ee,Fe,De],[Ee,Fe,we],[-Ee,Fe,we]],w=new sn,I="#ffffff";g(w,m(-a,a,o*.98,-a,a-.07,o*.94,u,d),I),g(w,m(a*.35,a,o*.97,a*.35,a-.05,o*.9,d-.02,d+.05-(x?.12:.03)),I);let E=-a*.08-(x?.1:0),D=s.cabLen/2,C=l,y=d+.04,R=new sn;g(R,m(E-D-.18,E+D+.42,o*.9,E-D+.12,E+D-.28-(x?.25:0),o*.74,y,C),"#0d1118");let P=new sn;P.box(0,C+.025,E-.05-(x?.05:0),o*1.42,.06,E+D-.28-(x?.25:0)-(E-D+.12)+.28,0,I);let k=new se(w.build(),p);k.geometry.deleteAttribute("color"),k.castShadow=!f,i.add(k);let X=new se(R.build(),f?p:n.glassM);X.geometry.deleteAttribute("color"),X.castShadow=!f,i.add(X);let K=new se(P.build(),p);K.geometry.deleteAttribute("color"),K.castShadow=!f,i.add(K);let O=f?p:n.trimM,tt=new sn,rt="#0e0f12",it="#2a2d33",Mt="#b8bec8",at=d;tt.box(0,u+.05,a-.06,o*1.96,.13,.16,0,rt),tt.box(0,u+.08,-a+.06,o*1.96,.16,.16,0,rt),tt.box(0,u-.02,a+.02,o*1.9,.05,.3,0,it),tt.box(0,u+.04,0,o*2,.1,r*.78,0,rt),tt.box(0,d-.17,a+.005,o*.8,.16,.04,0,it);for(let qt=0;qt<3;qt++)tt.box(0,d-.2+qt*.05,a+.025,o*.7,.012,.01,0,Mt);for(let qt of[-1,1])tt.box(qt*o*.7,u+.05,-a-.05,.12,.12,.2,0,Mt),tt.box(qt*(o*.88+.06),y+.02,E+D*.82,.13,.1,.17,0,rt);if(s.spoiler>=1){let qt=s.spoiler===1?.12:.34+.04*s.spoiler,re=o*(s.spoiler===1?1.5:1.9);for(let ee of[-1,1])tt.box(ee*o*.62,d+qt*.45,-a+.3,.07,qt,.18,0,rt);tt.box(0,d+qt*.9,-a+.3,re,.05,.3,0,rt)}let vt=new se(tt.build(),O);i.add(vt);let Tt=new sn;for(let qt of[-1,1])Tt.box(qt*o*.66,d-.07,a+.012,o*.5,.075,.05,0,I),Tt.box(qt*o*.66,d-.17,a+.01,o*.34,.03,.05,0,I);x&&Tt.box(0,d-.07,a+.015,o*.5,.025,.04,0,I);let Ft=new se(Tt.build(),f?p:n.headM);i.add(Ft);let ft=f?p:new ln({color:new Jt(.7,.02,.02),toneMapped:!1}),st=new sn;st.box(0,d-.05,-a-.012,o*1.7,.06,.04,0,I);for(let qt of[-1,1])st.box(qt*o*.72,d-.12,-a-.012,o*.46,.1,.04,0,I);let wt=new se(st.build(),ft);i.add(wt);let Ct=new sn;Ct.box(0,u+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new se(Ct.build(),O));let Ut=[];if(!f){let qt=(ee,De,we,Ee,Ae,Fe,Ce,Ht)=>{let Pe=new se(new Hn(we,Ee),new ln({map:ee,color:De,transparent:!0,opacity:0,depthWrite:!1,blending:Yn,toneMapped:!1,side:In,fog:!1}));return Pe.position.set(Ae,Fe,Ce),Pe.rotation.set(Ht,0,0),Pe.renderOrder=3,i.add(Pe),Pe},re=new Jt(t).multiplyScalar(1.6);Ut.push([qt(n.glow,re,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let ee of[-1,1])Ut.push([qt(n.beam,new Jt(1,.96,.82),2.6,15,ee*o*.58,.55,a+7.2,-Math.PI/2),.5]),Ut.push([qt(n.glow,new Jt(1,.95,.8),1.2,1.2,ee*o*.62,at-.36,a+.2,0),.8]),Ut.push([qt(n.glow,new Jt(1,.08,.05),1.4,.9,ee*o*.7,at-.15,-a-.15,0),.9,1])}let mt=[],zt=r*.34,ge=o*.99-h*.5+.09;for(let qt of[1,-1])for(let re of[1,-1]){let ee=re*zt*(re>0?1.04:1),De=new An,we=new An;De.position.set(qt*ge,c,ee),De.add(we);let Ee=n.getWheel(c,h,qt,s.spoiler>=2),Ae=new se(Ee.tire,f?p:n.rubber),Fe=new se(Ee.rim,f?p:n.alloy);if(Ae.castShadow=!f,we.add(Ae,Fe),!f){we.add(new se(Ee.disc,n.discM));let Ce=new se(new xi(.07,c*.55,c*.5),n.caliper);Ce.position.set(-qt*h*.1,0,c*.42),De.add(Ce);let Ht=new se(new zs(c*1.2,28),n.arch);Ht.rotation.y=qt*Math.PI/2,Ht.position.set(qt*(o*.99+.012),c,ee),i.add(Ht)}i.add(De),mt.push({pivot:De,spin:we,front:re>0,x:qt*ge,z:ee,r:c})}return{group:i,wheels:mt,wr:c,body:p,tail:ft,def:s,setBrake(qt){f||ft.color.setRGB(.55+qt*2.4,.02+qt*.05,.02+qt*.05)},setLights(qt){f||n.headM.color.setScalar(qt?2.6:.9)},setNight(qt,re){for(let[ee,De,we]of Ut)ee.material.opacity=qt*De*(we?.5+re:1)},setColor(qt){f||p.color.set(qt).multiplyScalar(.92)},dispose(){}}}var uf={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},Wh=26,gc=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=to(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),d=n.near(this.x,this.z),x=d.road>=0&&d.d<d.hw+1.3;this.onRoad=x;let g="grass";x?g=n.roads[d.road].surface:this.y<2.3&&this.grounded&&(g="sand"),this.surf=g;let m=uf[g]||uf.grass,w=m[0]*r.grip*a.tyr;(g==="asphalt"||g==="dirt")&&i.rain&&(w*=1-.3*i.rain),this.grounded||(w=.04);let I=!!e.hand,E=e.thr||0,D=e.brk||0,C=E-D,y=r.gk*a.tyr*m[0]*(this.grounded?1:.05)*((g==="asphalt"||g==="dirt")&&i.rain?1-.28*i.rain:1),R=1+(a.nit-1)*.4,W=o*(this.boost?1.5+.05*(a.nit-1)/.3:1)*(g==="grass"?.9:g==="sand"?.8:1);this.boost=!1;let P=Math.sin(this.yaw),k=Math.cos(this.yaw),X=r.L*.36,K=r.W*.45,O=n.H(this.x+P*X,this.z+k*X),tt=n.H(this.x-P*X,this.z-k*X),rt=n.H(this.x+k*K,this.z-P*K),it=n.H(this.x-k*K,this.z+P*K),Mt=(O-tt)/(2*X),at=(rt-it)/(2*K),vt=Math.hypot(f,p),Tt=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,Tt=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(g==="asphalt"||g==="dirt")&&(I||E>0&&Math.abs(e.steer)>.9&&vt>W*.6)){this.drift=!0,this.dT=0;let mt=Math.atan2(this.vx,this.vz);this.slipA=Gr(mt,this.yaw)-e.steer*.18}let Ft=ue(y/r.gk*1.1+.1,.3,1);if(this.drift){let mt=vt,zt=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let ge=-this.steer*1.25*ue(mt/10,0,1);zt+=ge*t;let Et=-this.steer*.7;this.slipA+=(Et-this.slipA)*Math.min(1,t*(Math.abs(Et)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=zt+this.slipA,this.yr=ge,C>0?mt+=(r.acc*.6+Tt*30*R)*C*Math.max(0,1-mt/W)*t:C<0&&(mt-=14*-C*t),mt-=(1+Math.abs(this.slipA)*2)*t,I&&(mt-=2.5*t),mt=Math.max(0,mt),this.vx=Math.sin(zt)*mt,this.vz=Math.cos(zt)*mt,(mt<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),P=Math.sin(this.yaw),k=Math.cos(this.yaw),f=this.vx*P+this.vz*k,p=this.vx*k-this.vz*P,this.driftAng=Math.abs(this.slipA)}else{C>0?f<-.5?f+=22*C*t:f+=r.acc*(this.boost?2.6*R:1)*Ft*C*t*Math.max(0,1-f/W)*(1.3-.3*ue(f/W,0,1))+Tt*32*R*t*ue(1.15-f/W,0,1):C<0?f>.5?f+=r.brake*.8*C*t*ue(Ft+.3,.5,1):f=Math.max(-10,f+6*C*t):f*=Math.max(0,1-.5*t),I&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+m[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?Mt*Wh*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=Mt*Wh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let mt=Math.abs(f),zt=-this.steer*ue(f/6,-1,1)*2.1*(1-.5*ue(mt/W,0,1))*(I?1.35:1);this.grounded?(this.yr=zt,this.yaw+=zt*t):this.yaw+=this.yr*t*.6,P=Math.sin(this.yaw),k=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(I?1.1:r.gk*a.tyr*m[0]*(i.rain&&g!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*P+p*k,this.vz=f*k-p*P}let ft=P*Mt+k*at,st=k*Mt-P*at,wt=Math.hypot(ft,st);if(wt>.85&&this.grounded){let mt=(wt-.85)*40*t/wt;this.vx-=ft*mt,this.vz-=st*mt}this.accel=C>0?r.acc*C*Math.max(0,1-f/W):C<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let Ct=this.rq;this.impact=0;for(let mt=0;mt<2;mt++)if(n.collide(this.x,this.z,r.W*.5+.05,Ct)){this.x+=Ct.x*Ct.pen,this.z+=Ct.z*Ct.pen;let zt=this.vx*Ct.x+this.vz*Ct.z;if(zt<0){let ge=Ct.tree?.12:.28;this.vx-=(1+ge)*zt*Ct.x,this.vz-=(1+ge)*zt*Ct.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-zt),this.yr+=(Math.random()-.5)*Math.min(2,-zt*.08)}}let Ut=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=Wh*t,this.y+=this.vy*t,this.y<=Ut){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let mt=(Ut-this.gPrev)/t||0;isFinite(mt)||(mt=0),this.y=Ut,this.vy=mt>4&&this.rampT>0?Math.min(mt*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>Ut+.5||this.y>Ut+.2&&this.vy>4:this.y>Ut+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=Ut,this.vy=0):this.grounded=!0;if(this.gPrev=Ut,this.wh[0]=O,this.wh[1]=tt,this.wh[2]=rt,this.wh[3]=it,this.sl=Mt,this.sw=at,Ut<-.35&&this.y<.2&&(this.water=!0),x&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let mt=Math.atan2(d.tx,d.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-mt)<0?mt+Math.PI:mt,y:Ut}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(g==="asphalt"||g==="dirt"),this.rpm=ue(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=ue(-this.yr*this.fwd*.004,-.05,.05),c=ue(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%Me;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var pf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],bc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function qh(s,t){let e=s.roads.find(x=>x.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let x=Math.floor(t.f0*n);for(let g=0;g<n;g++)r.push((x+g)%n);r.push(r[0])}else{let x=Math.floor(t.f0*n),g=Math.min(n-1,Math.floor(t.f1*n));for(let m=x;m<=g;m++)r.push(m)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let x=0;x<a;x++){let g=e.pts[r[x]];o[x]=g.x,l[x]=g.z,c[x]=e.ys[r[x]],x&&(h[x]=h[x-1]+Math.hypot(o[x]-o[x-1],l[x]-l[x-1]))}for(let x=0;x<a;x++){let g=Math.max(0,x-1),m=Math.min(a-1,x+1),w=o[m]-o[g],I=l[m]-l[g];i&&(x===0||x===a-1)&&(w=o[1]-o[a-2],I=l[1]-l[a-2]);let E=Math.hypot(w,I)||1;f[x]=w/E,p[x]=I/E}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},d=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=d,u.cps=[];for(let x=0;x<d;x++){let g=(x+1)/d*u.len,m=Jn(u,g,0);u.cps.push({x:m.x,z:m.z,y:m.y,yaw:m.yaw,tx:Math.sin(m.yaw),tz:Math.cos(m.yaw)})}if(u.total=d*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let x=(u.len-u.s0)/d;u.cps=[];for(let g=0;g<d;g++){let m=Jn(u,u.s0+(g+1)*x,0);u.cps.push({x:m.x,z:m.z,y:m.y,yaw:m.yaw,tx:Math.sin(m.yaw),tz:Math.cos(m.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function Jn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=ue(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,d=s.n-1;for(;d-u>1;){let x=u+d>>1;s.S[x]<=t?u=x:d=x}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=ue((t-s.S[i])/a,0,1),l=Ge(s.TX[i],s.TX[r],o),c=Ge(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:Ge(s.X[i],s.X[r],o)+f*e,z:Ge(s.Z[i],s.Z[r],o)+p*e,y:Ge(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Yh(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),d=Math.atan2(s.TX[p],s.TZ[p]),x=Math.abs(d-u);x>Math.PI&&(x=Me-x);let g=s.S[p]-s.S[f];g<0&&(g+=s.len),g=g||1,o[h]=x/g}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function b_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function mf(s,t){let e=qh(s,t),n=e.road.surface==="dirt",i=Yh(e,n?42:66,n?22:38,17,30),r=b_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var _c=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=Jn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%Me-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=Jn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=Jn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=ue(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%Me;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},vc=8,yc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/vc;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:vc,ms:t,car:e,color:n,p:this.a.slice()}}},Mc=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||vc,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=Ge(n[c],n[h],l)/10,e.z=Ge(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%Me-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%Me;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function gf(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||vc,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function xf(s){let t=oi(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(x,g,m)=>{let w=s.near(x,g);return!(w.d<w.hw+m)},i=s.roads.find(x=>x.id==="hwy"),r=s.roads.find(x=>x.id==="pass"),a=s.roads.find(x=>x.id==="auto"),o=s.roads.find(x=>x.id==="town"),l=s.roads.find(x=>x.id==="rally"),c=(x,g,m=0)=>{let w=Math.floor(g*x.m)%x.m,I=x.pts[w],E=x.pts[(w+1)%x.m],D=E.x-I.x,C=E.z-I.z,y=Math.hypot(D,C)||1;return[I.x-C/y*m,I.z+D/y*m]},h=(x,g,m)=>e.coins.push({x,z:g,y:s.H(x,g)+1.3,tag:m});for(let x=0;x<8;x++){let[g,m]=c(i,.03+x*.12,x%2?2:-2);h(g,m,"coast")}for(let x=0;x<5;x++){let[g,m]=c(r,.1+x*.19,0);h(g,m,"pass")}for(let x=0;x<3;x++){let[g,m]=c(l,.1+x*.3,0);h(g,m,"rally")}for(let x=0;x<3;x++){let[g,m]=c(a,.15+x*.3,0);h(g,m,"auto")}for(let x=0;x<3;x++){let[g,m]=c(o,.12+x*.3,0);h(g,m,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let x=t()*Me,g=250+t()*1300,m=Math.cos(x)*g,w=Math.sin(x)*g,I=s.H(m,w);I<3||I>120||!n(m,w,14)||h(m,w,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[x,g,m]of p){let w=Math.floor(g*x.m),I=x.pts[w],E=x.pts[w+1],D=E.x-I.x,C=E.z-I.z,y=Math.hypot(D,C);e.traps.push({id:"t"+e.traps.length,name:m,x:I.x,z:I.z,y:x.ys[w],tx:D/y,tz:C/y,hw:x.width/2})}let u=(x,g,m,w)=>{let I=null,E=-1;for(let D=0;D<400;D++){let C=t()*Me,y=Math.sqrt(t())*m,R=x+Math.cos(C)*y,W=g+Math.sin(C)*y,P=s.H(R,W),k=!0,X=1e9;for(let O=0;O<8;O++){let tt=s.H(R+Math.cos(O*.785)*w,W+Math.sin(O*.785)*w);Math.abs(tt-P)>1.3&&(k=!1);let rt=s.near(R+Math.cos(O*.785)*w,W+Math.sin(O*.785)*w);X=Math.min(X,rt.d-rt.hw)}if(!k)continue;let K=X;K>E&&P>3&&(E=K,I=[R,W])}return I},d=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[x,g,m,w,I]of d){let E=u(x,g,m,w);E&&e.zones.push({id:"z"+e.zones.length,name:I,x:E[0],z:E[1],r:w,y:s.H(E[0],E[1])})}for(let x of s.items.land||[])e.marks.push({id:x.id,name:x.name,x:x.x,z:x.z});return e}function _f(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let ft=0;ft<o.length;ft++)o[ft]=Math.random()*2-1;let l=()=>{let ft=t.createBufferSource();return ft.buffer=a,ft.loop=!0,ft.start(),ft},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let d=t.createGain(),x=t.createGain(),g=t.createGain();d.gain.value=.5,x.gain.value=.22,g.gain.value=.5,c.connect(d).connect(p),h.connect(x).connect(p),f.connect(g).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let m=l(),w=t.createBiquadFilter(),I=t.createGain();w.type="bandpass",w.frequency.value=1500,w.Q.value=3,I.gain.value=0,m.connect(w).connect(I).connect(n);let E=l(),D=t.createBiquadFilter(),C=t.createGain();D.type="lowpass",D.frequency.value=400,C.gain.value=0,E.connect(D).connect(C).connect(n);let y=l(),R=t.createBiquadFilter(),W=t.createGain();R.type="highpass",R.frequency.value=1800,W.gain.value=0,y.connect(R).connect(W).connect(n);let P=l(),k=t.createBiquadFilter(),X=t.createGain();k.type="lowpass",k.frequency.value=220,X.gain.value=0,P.connect(k).connect(X).connect(n);let K={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(ft){K.muted=ft,e.gain.setTargetAtTime(ft?0:.8,t.currentTime,.05)},setMusic(ft){i.gain.setTargetAtTime(ft*.6,t.currentTime,.1)},setSfx(ft){n.gain.setTargetAtTime(ft,t.currentTime,.1)},update(ft,st,wt,Ct,Ut,mt,zt,ge){let Et=t.currentTime,qt=(46+ft*150)*(ge||1);c.frequency.setTargetAtTime(qt,Et,.03),h.frequency.setTargetAtTime(qt*.5,Et,.03),f.frequency.setTargetAtTime(qt*1.5,Et,.03),p.frequency.setTargetAtTime(380+ft*1300+st*900,Et,.05),u.gain.setTargetAtTime(zt?.13+st*.1:0,Et,.06),I.gain.setTargetAtTime(zt?Math.min(.22,Ct*.25):0,Et,.04),w.frequency.setTargetAtTime(1100+Ct*900,Et,.1),C.gain.setTargetAtTime(zt?Math.min(.2,wt*wt*45e-6):0,Et,.1),D.frequency.setTargetAtTime(300+wt*18,Et,.1),W.gain.setTargetAtTime(Ut?.12:0,Et,.05),X.gain.setTargetAtTime(zt&&mt!=="asphalt"?Math.min(.25,wt*.005):zt?Math.min(.06,wt*.0012):0,Et,.1),k.frequency.setTargetAtTime(mt==="asphalt"?160:420,Et,.2)},tone(ft,st=.15,wt="sine",Ct=.25,Ut=0,mt=0){let zt=t.currentTime+mt,ge=t.createOscillator(),Et=t.createGain();ge.type=wt,ge.frequency.setValueAtTime(ft,zt),Ut&&ge.frequency.exponentialRampToValueAtTime(Math.max(30,ft+Ut),zt+st),Et.gain.setValueAtTime(Ct,zt),Et.gain.exponentialRampToValueAtTime(.001,zt+st),ge.connect(Et).connect(n),ge.start(zt),ge.stop(zt+st+.05)},hit(ft){let st=t.currentTime,wt=t.createBufferSource(),Ct=t.createBiquadFilter(),Ut=t.createGain();wt.buffer=a,Ct.type="lowpass",Ct.frequency.value=600+ft*60,Ut.gain.setValueAtTime(Math.min(.7,.1+ft*.04),st),Ut.gain.exponentialRampToValueAtTime(.001,st+.35),wt.connect(Ct).connect(Ut).connect(n),wt.start(st,Math.random()),wt.stop(st+.4),K.tone(90,.25,"sine",Math.min(.5,.1+ft*.03),-50)},coin(){K.tone(1318,.09,"square",.12),K.tone(1760,.22,"square",.12,0,.08)},cp(){K.tone(880,.12,"triangle",.22),K.tone(1320,.18,"triangle",.18,0,.07)},beep(ft){K.tone(ft?1100:600,ft?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((ft,st)=>K.tone(ft,.25,"triangle",.2,0,st*.11))},splash(){let ft=t.currentTime,st=t.createBufferSource(),wt=t.createBiquadFilter(),Ct=t.createGain();st.buffer=a,wt.type="bandpass",wt.frequency.value=900,Ct.gain.setValueAtTime(.4,ft),Ct.gain.exponentialRampToValueAtTime(.001,ft+.8),st.connect(wt).connect(Ct).connect(n),st.start(ft,Math.random()),st.stop(ft+.9)},land(ft){K.tone(70,.3,"sine",Math.min(.5,ft*.03),-30)}},O=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],tt=-1,rt=0,it=0,Mt=0,at=ft=>440*Math.pow(2,(ft-69)/12);function vt(ft,st,wt,Ct,Ut,mt){let zt=t.createOscillator(),ge=t.createGain(),Et=t.createBiquadFilter();zt.type=Ct,zt.frequency.value=ft,Et.type="lowpass",Et.frequency.value=2200,ge.gain.setValueAtTime(1e-4,st),ge.gain.linearRampToValueAtTime(Ut,st+.01),ge.gain.exponentialRampToValueAtTime(1e-4,st+wt),zt.connect(Et).connect(ge).connect(mt),zt.start(st),zt.stop(st+wt+.05)}function Tt(ft,st){let wt=t.createBufferSource(),Ct=t.createBiquadFilter(),Ut=t.createGain();wt.buffer=a,st==="k"?(Ct.type="lowpass",Ct.frequency.value=140,Ut.gain.setValueAtTime(.8,ft),Ut.gain.exponentialRampToValueAtTime(.001,ft+.18),vt(60,ft,.16,"sine",.6,i)):(Ct.type="highpass",Ct.frequency.value=7e3,Ut.gain.setValueAtTime(.15,ft),Ut.gain.exponentialRampToValueAtTime(.001,ft+.05)),wt.connect(Ct).connect(Ut).connect(i),wt.start(ft,Math.random()),wt.stop(ft+.25)}function Ft(){if(tt<0)return;let ft=O[tt],st=60/ft.bpm/4;for(;it<t.currentTime+.2;){let wt=Math.floor(rt/16)%4,Ct=ft.prog[wt],Ut=rt%16,mt=ft.root+Ct;ft.kick&&Ut%4===0&&Tt(it,"k"),(Ut%2===1||ft.bpm>100&&Ut%2===0)&&Tt(it,"h"),(Ut%4===0||Ut%8===6)&&vt(at(mt-12),it,st*3,"sawtooth",.22,i);let zt=[0,2,1,3,2,4,3,1][Ut%8]%ft.scale.length;if(Ut%2===0&&vt(at(mt+12+ft.scale[zt]),it,st*1.8,ft.wave,.07,i),Ut===0)for(let ge of[0,7,12])vt(at(mt+ge),it,st*15,"triangle",.05,i);it+=st,rt++}}return K.station=()=>tt,K.stations=O.map(ft=>ft.name),K.tune=ft=>{tt=ft,rt=0,it=t.currentTime+.1,clearInterval(Mt),ft>=0&&(Mt=setInterval(Ft,40))},K.dispose=()=>{clearInterval(Mt);try{t.close().catch(()=>{})}catch{}},K}var S_=`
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
`;function vf(){if(document.getElementById("drvcss"))return;let s=document.createElement("style");s.id="drvcss",s.textContent=S_,document.head.appendChild(s)}function yf(s){s.innerHTML=`<canvas class="main"></canvas><div class="vig"></div><div class="nitrofx"></div>
  <div class="hud off"><div class="topl"></div><div class="top"></div><div class="mini"><canvas width="392" height="392"></canvas></div><canvas class="speedo" width="600" height="400"></canvas>
  <div class="center"></div><div class="toasts"></div><div class="botl"></div></div>
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var Kn=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},Mf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),vn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),w_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function bf(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let f=e.createLinearGradient(r-o,a,r+o,a);f.addColorStop(0,"#ffcc33"),f.addColorStop(.7,"#ff8a1f"),f.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":f,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let p=0;p<=20;p++){let u=l+(c-l)*p/20;e.beginPath(),e.moveTo(r+Math.cos(u)*(o-20),a+Math.sin(u)*(o-20)),e.lineTo(r+Math.cos(u)*(o-(p%5?27:34)),a+Math.sin(u)*(o-(p%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function Sf(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${vn(s.line)}</div></div>`}function wf(s,t){let e=s.map(n=>`<div class="card"><div class="t">${vn(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${w_(n.medal)}</span><span>Best ${Kn(n.best)}</span></div><p>${vn(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${vn(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function Tf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${vn(i.name)}</td><td>${vn(i.car)}</td><td>${Kn(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${vn(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${Kn(s.par.gold)} &nbsp; <span class="medal m2"></span>${Kn(s.par.silver)} &nbsp; <span class="medal m1"></span>${Kn(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${Kn(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+Kn(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function Ef(s){let t=Zn.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(f,p)=>`<div class="bar"><i style="width:${Math.round(100*f/p)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${vn(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${vn(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=Zn.find(a=>a.id===s.car),n=s.lv,i=ff.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=df.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${vn(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function Af(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function Wr(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function Rf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${vn(e.name)}</td><td>${e.ms==null?"DNF":Kn(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${vn(s.title)}</h2><div class="tag">${vn(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(vn).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function Cf(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${vn(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+vn(t.note):""}</div></div>`).join("")}</div></div>`}var T_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},E_=[.3,.6,1.2],A_=[1,.55,.32,.18,.1,.05],Pf="dueckDriveGhosts1",If=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Ob(s,t){vf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=yf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Zn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},T_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(N,S)=>{n.lb.style.width=Math.round(N*100)+"%",S&&(n.lt.textContent=S)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new sc({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=Xs,p.setClearColor(10274798);let u=new Us,d=new Xn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(N=>setTimeout(N,30));let x=await rf({quality:h,progress:(N,S)=>o(.05+N*.6,S)});u.add(x.group),o(.7,"Painting the sky\u2026"),await new Promise(N=>setTimeout(N,10));let g=af(u,p),m=of(u,p,h),w=new cc(p,new wn(4,4,{type:Ln,samples:h==="high"?4:h==="med"?2:0})),I=new hc(u,d),E=new Hr(new jt(256,256),.5,.55,.88),D=new uc;w.addPass(I),w.addPass(E),w.addPass(D);let C=h!=="low",y=0,R=()=>{let N=e.clientWidth||innerWidth,S=e.clientHeight||innerHeight,Q=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(Q),p.setSize(N,S,!1),w.setPixelRatio(Q),w.setSize(N,S),d.aspect=N/S,d.updateProjectionMatrix()};R(),addEventListener("resize",R),o(.78,"Wheeling out the cars\u2026");let W=N=>Zn.find(S=>S.id===N)||Zn[0],P=null,k=null,X=()=>{k&&u.remove(k.group);let N=W(i.car),S=i.cars[N.id]||i.cars.pico;k=xc(N,S.color||N.color),u.add(k.group);let Q=P;return P=new gc(N,k,S.lv),Q&&P.reset(x,Q.x,Q.z,Q.yaw),P};X(),P.reset(x,x.spawn.x,x.spawn.z,x.spawn.yaw);let K=new Ca(16773328,0,120,.5,.65,1.4);K.position.set(0,.8,1.5),u.add(K),u.add(K.target);let O=ii(128,128,(N,S,Q)=>{let ut=N.createRadialGradient(S/2,Q/2,0,S/2,Q/2,S/2);ut.addColorStop(0,"rgba(255,230,170,0.9)"),ut.addColorStop(.35,"rgba(255,200,120,0.28)"),ut.addColorStop(1,"rgba(255,190,100,0)"),N.fillStyle=ut,N.fillRect(0,0,S,Q)},{repeat:!1}),tt=(x.lamps||[]).length,rt=null,it=null;if(tt){let N=new Ai(new Hn(1.2,.7).rotateX(Math.PI/2),new ln({color:new Jt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),tt),S=new Ai(new Hn(1,1).rotateX(-Math.PI/2),new ln({map:O,transparent:!0,depthWrite:!1,blending:Yn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),tt),Q=new nn;x.lamps.forEach((ut,Kt)=>{let Ot=ut[0]+Math.cos(ut[3])*1.7,nt=ut[2]-Math.sin(ut[3])*1.7;Q.position.set(Ot,ut[1]+6.9,nt),Q.rotation.set(0,ut[3],0),Q.scale.set(1,1,1),Q.updateMatrix(),N.setMatrixAt(Kt,Q.matrix),Q.position.set(Ot,ut[1]+.1,nt),Q.scale.set(26,1,26),Q.rotation.set(0,0,0),Q.updateMatrix(),S.setMatrixAt(Kt,Q.matrix)}),N.frustumCulled=!1,S.frustumCulled=!1,N.visible=!1,S.visible=!1,u.add(N,S),rt=N,it=S}let Mt=new ja(u,700,!1),at=new ja(u,500,!0),vt=new mc(u,2200),Tt=lf(u,h==="low"?1200:2600),Ft={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let ft=xf(x),st=new ni(.62,.62,.13,20).rotateX(Math.PI/2),wt=new Ai(st,new $e({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),ft.coins.length);wt.frustumCulled=!1,u.add(wt);let Ct=new Ai(new ni(.1,.1,40,6,1,!0),new ln({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:Yn}),ft.coins.length);Ct.frustumCulled=!1,u.add(Ct);let Ut=(N,S=.5)=>new mn({transparent:!0,depthWrite:!1,blending:Yn,side:In,uniforms:{uC:{value:new Jt(N)},uO:{value:S},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let N=new sn;for(let Q of ft.traps){let ut=-Q.tz,Kt=Q.tx,Ot=Math.atan2(Q.tx,Q.tz);for(let nt of[-1,1])N.box(Q.x+ut*nt*(Q.hw+1.6),Q.y+3.6,Q.z+Kt*nt*(Q.hw+1.6),.5,7.2,.5,Ot,"#3b4252");N.box(Q.x,Q.y+7.1,Q.z,(Q.hw+1.6)*2+.6,.9,.7,Ot,"#2b303c"),N.box(Q.x,Q.y+7.1,Q.z,(Q.hw+1.6)*2-1,.5,.78,Ot,"#ffb020")}let S=new se(N.build(),new $e({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));S.castShadow=!0,u.add(S)}let mt=new ln({color:16742938,transparent:!0,opacity:.8,blending:Yn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let N of ft.zones){let S=new se(new ba(N.r-.7,N.r,72).rotateX(-Math.PI/2),mt);S.position.set(N.x,N.y+.1,N.z),u.add(S);let Q=new se(new zs(N.r-.7,48).rotateX(-Math.PI/2),new ln({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:Yn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Q.position.set(N.x,N.y+.08,N.z),u.add(Q);let ut=Ut(16742938,.35);for(let Kt=0;Kt<4;Kt++){let Ot=Kt*Math.PI/2,nt=new se(new ni(.5,.5,60,8,1,!0).translate(0,30,0),ut);nt.position.set(N.x+Math.cos(Ot)*N.r,N.y,N.z+Math.sin(Ot)*N.r),u.add(nt)}}o(.9,"Laying out the events\u2026");let zt=pf.map(N=>{let S=qh(x,N),Q=mf(x,N),ut=Jn(S,S.closed?0:S.s0,0);return{def:N,P:S,par:Q,start:ut,km:(S.closed?S.len*S.laps:S.len-S.s0)/1e3,laps:S.closed?N.laps:1,type:N.type}}),ge=(N,S)=>{let Q=ii(512,128,(Kt,Ot,nt)=>{Kt.clearRect(0,0,Ot,nt),Kt.fillStyle="rgba(8,12,22,.78)",Kt.fillRect(0,20,Ot,88),Kt.fillStyle=S,Kt.fillRect(0,20,10,88),Kt.font="italic 900 40px Segoe UI,system-ui,sans-serif",Kt.fillStyle="#fff",Kt.textAlign="center",Kt.fillText(N,Ot/2+6,76)},{repeat:!1}),ut=new pa(new Er({map:Q,depthTest:!1,transparent:!0,fog:!1}));return ut.scale.set(26,6.5,1),ut.renderOrder=20,ut},Et=zt.map(N=>{let S=new An,Q=N.def.tier===3?16734778:N.def.tier===2?16753194:3790591,ut=Ut(Q,.6),Kt=new se(new ni(1.3,1.3,220,18,1,!0).translate(0,110,0),ut);S.add(Kt);let Ot=new se(new Hs(N.P.hw+1.5,.45,8,48),new ln({color:Q,toneMapped:!1}));Ot.rotation.y=N.start.yaw,Ot.position.y=0,S.add(Ot);let nt=ge(N.def.name,"#"+new Jt(Q).getHexString());return nt.position.y=24,S.add(nt),S.position.set(N.start.x,N.start.y,N.start.z),u.add(S),{g:S,bm:ut,ring:Ot,lb:nt,e:N}}),qt=N=>{let S=new An,Q=Ut(N,.7);S.add(new se(new ni(1.2,1.2,150,12,1,!0).translate(0,75,0),Q));let ut=new se(new Hs(8,.5,8,48),new ln({color:N,toneMapped:!1}));return S.add(ut),S.visible=!1,u.add(S),{g:S,ring:ut,bm:Q,c:N}},re=ii(128,128,(N,S,Q)=>{N.clearRect(0,0,S,Q),N.lineJoin="miter";for(let[ut,Kt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])N.strokeStyle=Kt,N.lineWidth=ut,N.beginPath(),N.moveTo(34,18),N.lineTo(88,64),N.lineTo(34,110),N.stroke()}),ee=Array.from({length:8},()=>new ln({map:re,transparent:!0,depthWrite:!1,blending:Yn,toneMapped:!1,side:In,opacity:0})),De=new Hn(7.5,7.5),we=[0,1].map(()=>{let N=new An;N.visible=!1;let S=[];for(let Q=0;Q<8;Q++){let ut=new se(De,ee[Q]);ut.frustumCulled=!1,N.add(ut),S.push(ut)}return u.add(N),{g:N,arr:S}});function Ee(N){let S=[],Kt=Math.floor(N.len/6),Ot=null,nt=ht=>Jn(N,ht,0).yaw;for(let ht=0;ht<=Kt;ht++){let Lt=ht*6,Yt=Gr(nt(Lt-28),nt(Lt+28)),fe=Math.abs(Yt);fe>.34?((!Ot||Math.sign(Yt)!==Ot.sg)&&(Ot&&S.push(Ot),Ot={sg:Math.sign(Yt),best:0,s:Lt,s0:Lt,s1:Lt}),Ot.s1=Lt,fe>Ot.best&&(Ot.best=fe,Ot.s=Lt)):Ot&&(S.push(Ot),Ot=null)}return Ot&&S.push(Ot),S.map(ht=>{let Lt=Jn(N,ht.s,0),Yt=Jn(N,ht.s-24,0),fe=[Math.sin(Yt.yaw),Math.cos(Yt.yaw)];return{s:ht.s,s0:ht.s0,s1:ht.s1,x:Lt.x,z:Lt.z,din:fe,left:ht.sg>0,mag:ht.best}})}function Ae(){if(!Z||Z.state==="done"||!Z.P){for(let Ot of we)Ot.g.visible=!1;return}let N=Z.P;N.corners||(N.corners=Ee(N));let S=N.s0+Z.prog,Q=N.closed?(S%N.len+N.len)%N.len:S,ut=[];for(let Ot of N.corners){let nt=Ot.s-Q;N.closed&&nt<-20&&(nt+=N.len),nt>-12&&nt<230&&ut.push([nt,Ot])}ut.sort((Ot,nt)=>Ot[0]-nt[0]);let Kt=At*1.3;for(let Ot=0;Ot<2;Ot++){let nt=we[Ot],ht=ut[Ot];if(!ht){nt.g.visible=!1;continue}let Lt=ht[1],Yt=ht[0],fe=N.hw,he=Lt.left,Ne=Math.max(0,Lt.s1-Lt.s0),ke=ue(Math.round(Ne/9)+3,4,8),Oe=(Ne+14)/(ke-1),Te=(Ot===0?1:.6)*ue((230-Yt)/80,0,1)*ue((Yt+12)/14,0,1);nt.g.visible=!0;for(let de=0;de<8;de++){let Ve=nt.arr[de];if(de>=ke){Ve.visible=!1;continue}Ve.visible=!0;let dn=Lt.s0-7+de*Oe;N.closed?dn=(dn%N.len+N.len)%N.len:dn=ue(dn,0,N.len);let fn=Jn(N,dn,0),Xe=Math.sin(fn.yaw),Sn=Math.cos(fn.yaw),bi=he?-Sn:Sn,eo=he?Xe:-Xe,Yr=fe+4.2,$r=fn.x+bi*Yr,no=fn.z+eo*Yr,zf=x.H($r,no)+3.4;Ve.position.set($r,zf,no),Ve.rotation.set(0,Math.atan2(-Xe,-Sn),0),Ve.scale.set(he?-1:1,1,1);let kf=((Kt-de*.15)%1+1)%1;ee[de].opacity=Te*(.55+.7*Math.pow(1-kf,2.5))}}}let Fe=[qt(16765754),qt(3790591),qt(3790591),qt(16777215)],Ce=(N,S,Q,ut)=>{if(!S){N.g.visible=!1;return}N.g.visible=!0,N.g.position.set(S.x,S.y,S.z),N.ring.rotation.y=S.yaw+Math.PI/2*0,N.ring.geometry.dispose(),N.ring.geometry=new Hs(Q+1.5,.45,8,48),ut!=null&&(N.ring.material.color.set(ut),N.bm.uniforms.uC.value.set(ut))},Ht=null,Pe=()=>{Ht?Ht.resume():(Ht=_f(),Ht&&(Ht.setMusic(a().music),Ht.setSfx(a().sfx),Ht.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(N=>setTimeout(N,10));let be=512,J=document.createElement("canvas");J.width=J.height=be;{let N=J.getContext("2d"),S=N.createImageData(be,be),Q=x.size,ut=S.data;for(let Ot=0;Ot<be;Ot++)for(let nt=0;nt<be;nt++){let ht=(nt/be-.5)*Q,Lt=(Ot/be-.5)*Q,Yt=x.H(ht,Lt),fe=x.H(ht+14,Lt)-x.H(ht-14,Lt),he=ue(1+fe*.05,.6,1.4),Ne,ke,Oe;if(Yt<0){let de=ue(-Yt/40,0,1);Ne=Ge(40,10,de),ke=Ge(110,40,de),Oe=Ge(150,80,de)}else if(Yt<3)Ne=206,ke=190,Oe=140;else if(Yt<140){let de=Yt/140;Ne=Ge(80,60,de)*he,ke=Ge(130,96,de)*he,Oe=Ge(70,62,de)*he}else{let de=ue((Yt-140)/200,0,1);Ne=Ge(110,235,de)*he,ke=Ge(105,235,de)*he,Oe=Ge(98,240,de)*he}let Te=(Ot*be+nt)*4;ut[Te]=Ne,ut[Te+1]=ke,ut[Te+2]=Oe,ut[Te+3]=255}N.putImageData(S,0,0);let Kt=(Ot,nt)=>[(Ot/Q+.5)*be,(nt/Q+.5)*be];for(let Ot of x.roads)N.beginPath(),Ot.pts.forEach((nt,ht)=>{let[Lt,Yt]=Kt(nt.x,nt.z);ht?N.lineTo(Lt,Yt):N.moveTo(Lt,Yt)}),Ot.closed&&N.closePath(),N.lineWidth=Ot.id==="hwy"?3.2:2.2,N.strokeStyle=Ot.surface==="dirt"?"#b58a50":Ot.id==="hwy"?"#ffffff":"#e8e8e8",N.lineJoin="round",N.stroke()}let Rn=n.mini.getContext("2d"),qe=n.mini.width,We=(N,S)=>[(N/x.size+.5)*be,(S/x.size+.5)*be],ct="menu",_e="home",Qt="roam",ne=!1,L=null,T=a().tod==="auto"?17.2:+a().tod,et=0,It=a().weather==="auto"?0:+a().weather,_t=120,kt=0,At=0,q=0,dt=P.yaw,Pt=62,B=new $,xt=new $,pt=.8,Vt={thr:0,brk:0,steer:0,hand:0,nitro:0},Bt={},Xt={on:!1},Z=null,pe={rows:[],state:"load"},Rt={diff:"norm",ghost:"none",ttEvent:null},ie=null,ae=null,Nt=0,He=0,yn=0,Bn=0,vi=null,Un=0,si=null,Rs=0,Ii=0,Qn=14,ls=0,li=new Set(i.found),an=new Set(i.coins),je=(N,S="")=>{let Q=document.createElement("div");for(Q.className="tt "+S,Q.innerHTML=N,n.toasts.appendChild(Q),setTimeout(()=>Q.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},ri=(N,S,Q,ut=1400)=>{n.center.innerHTML=`<div class="big ${Q?"sm":""}">${N}</div>${S?`<div class="sub">${S}</div>`:""}`,Ii=ut/1e3},Li=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],bn=N=>s.fmt(N),Je=()=>{i.coins=[...an],i.found=[...li],s.save()},Xr=(N,S)=>{S>(i[N]||0)&&(i[N]=S)},Wi=()=>{try{return JSON.parse(localStorage.getItem(Pf)||"{}")}catch{return{}}},Cs=(N,S)=>{try{let Q=Wi();Q[N]=S,localStorage.setItem(Pf,JSON.stringify(Q))}catch{}},Xi=N=>Wi()[N]||null,yi=s.net,ci=()=>!!(yi&&yi.ready&&yi.ready());async function A(N){if(pe={rows:[],state:ci()?"load":"off"},!ci())return pe;try{pe={rows:((await yi.call("GET","/api/drive/board?track="+encodeURIComponent(N))).rows||[]).map(Q=>({pid:Q.pid,name:Q.name,car:Q.car,ms:Q.ms,me:!!Q.me})),state:"ok"}}catch{pe={rows:[],state:"err"}}return pe}let _=n.menu;function v(N,S,Q){ct=ct==="menu"||ct==="paused"?ct:"menu",_e=N,_.className="menu on"+(Q?" clear":""),_.innerHTML=S}function b(){_.className="menu",_.innerHTML="",_e=""}let M=()=>`Cash ${bn(s.money())} \xB7 ${i.coins.length}/${ft.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,F=()=>{ct="menu",ot(!1),v("home",Sf({line:M()}),!0)},U=()=>{let N=zt.map(S=>({id:S.def.id,name:S.def.name,blurb:S.def.blurb,km:S.km,laps:S.laps,type:S.type,medal:i.medals[S.def.id]||0,best:i.best[S.def.id+":tt"]}));v("events",wf(N,{diff:Rt.diff,diffs:bc,diffName:bc.find(S=>S.id===Rt.diff).name,carName:W(i.car).name}))},H=async N=>{let S=zt.find(ut=>ut.def.id===N);Rt.ttEvent=N;let Q=()=>v("tt",Tf({id:N,name:S.def.name,par:S.par,best:i.best[N+":tt"],hasLocal:!!Xi(N)},pe,Rt));pe={rows:[],state:ci()?"load":"off"},Q(),await A(N),_e==="tt"&&Q()},G=()=>{let N=W(i.car),S=i.cars[N.id];return{owned:Object.fromEntries(Zn.map(Q=>[Q.id,!!i.cars[Q.id]])),car:i.car,money:s.money(),prices:Zn.map(Q=>s.price(Q.price)),fmt:bn,lv:S.lv,upPrice:[0,1,2].map(Q=>s.price([3e3*(1+N.price[1]/400),60+180*(S.lv[Q]+1)**1.6*(1+N.price[1]/800)])),color:S.color}},z=()=>v("garage",Ef(G()),!1),V=()=>v("settings",Af(a())),Y=()=>{let N=Object.values(i.medals).reduce((Q,ut)=>Q+ut,0),S=[{name:"Event medals",n:N,of:zt.length*3},{name:"Coins",n:i.coins.length,of:ft.coins.length},{name:"Landmarks found",n:li.size,of:ft.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:ft.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:ft.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:x.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Zn.length},{name:"Races won",n:Object.values(i.wins).reduce((Q,ut)=>Q+ut,0),of:Math.max(zt.length,1),note:i.races+" started"}];S.forEach(Q=>{Q.of=Math.max(Q.of,Q.n,1)}),v("progress",Cf({items:S,total:S.reduce((Q,ut)=>Q+ut.n,0),max:S.reduce((Q,ut)=>Q+ut.of,0)}))},j=()=>{ct="paused",v("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let N=_.querySelector("canvas"),S=N.getContext("2d"),Q=720/be;S.drawImage(J,0,0,720,720);let ut=(nt,ht)=>{let[Lt,Yt]=We(nt,ht);return[Lt*Q,Yt*Q]};S.font="700 13px Segoe UI",S.textAlign="center";for(let nt of zt){let[ht,Lt]=ut(nt.start.x,nt.start.z);S.fillStyle=nt.def.tier===3?"#ff5a3a":nt.def.tier===2?"#ffa22a":"#39d6ff",S.beginPath(),S.arc(ht,Lt,7,0,Me),S.fill(),S.strokeStyle="#fff",S.lineWidth=2,S.stroke(),S.fillStyle="#fff",S.strokeStyle="#000",S.lineWidth=3,S.strokeText(nt.def.name,ht,Lt-12),S.fillText(nt.def.name,ht,Lt-12)}for(let nt of ft.marks){let[ht,Lt]=ut(nt.x,nt.z);S.fillStyle=li.has(nt.id)?"#9cff9c":"#ffffff55",S.fillRect(ht-4,Lt-4,8,8),li.has(nt.id)&&(S.fillStyle="#fff",S.strokeStyle="#000",S.strokeText(nt.name,ht,Lt-8),S.fillText(nt.name,ht,Lt-8))}for(let nt of ft.zones){let[ht,Lt]=ut(nt.x,nt.z);S.fillStyle="#ff7a1a",S.beginPath(),S.arc(ht,Lt,5,0,Me),S.fill()}ft.coins.forEach((nt,ht)=>{if(an.has(ht))return;let[Lt,Yt]=ut(nt.x,nt.z);S.fillStyle="#ffd24a",S.fillRect(Lt-2,Yt-2,4,4)});let[Kt,Ot]=ut(P.x,P.z);S.save(),S.translate(Kt,Ot),S.rotate(-P.yaw+Math.PI),S.fillStyle="#ff2d55",S.strokeStyle="#fff",S.lineWidth=2,S.beginPath(),S.moveTo(0,-11),S.lineTo(8,9),S.lineTo(0,5),S.lineTo(-8,9),S.closePath(),S.fill(),S.stroke(),S.restore()},gt=()=>{ct==="menu"||ct==="paused"||(Qt=ct,ct="paused",v("pause",Wr(ct==="paused"&&!!Z),!0),_.classList.remove("clear"),_.innerHTML=Wr(!!Z))},yt=()=>{b(),ct=Qt||"roam",ot(!0)},ot=N=>{n.hud.classList.toggle("off",!N||ne)};function bt(N){n.fade.style.opacity=1,setTimeout(()=>{N(),n.fade.style.opacity=0},380)}function St(){Pe(),b(),bt(()=>{Gt(),ct="roam",ot(!0),Qn=14})}function lt(N){Pe();let S=zt.find(Q=>Q.def.id===N);b(),bt(()=>{Gt();let Q=Jn(S.P,S.P.closed?-14:S.P.s0-14,0);P.reset(x,Q.x,Q.z,Q.yaw),$t(),ct="roam",ot(!0)})}function Gt(){if(Z){for(let N of Z.bots)u.remove(N.model.group);Z.gh&&u.remove(Z.gh.model.group),Z=null}for(let N of Fe)N.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function Dt(){}let $t=()=>{dt=P.yaw,B.set(P.x-Math.sin(dt)*7,P.y+3,P.z-Math.cos(dt)*7)};async function Wt(N,S){Pe();let Q=zt.find(Xe=>Xe.def.id===N),ut=Q.P,Kt=bc.find(Xe=>Xe.id===Rt.diff),Ot=Q.def;b();let nt=null;if(S==="tt"&&Rt.ghost!=="none"){if(Rt.ghost==="mine")nt=Xi(N);else if(Rt.ghost==="world"||/^pid:/.test(Rt.ghost))try{let Xe=Rt.ghost==="world"?(pe.rows[0]||{}).pid:Rt.ghost.slice(4);Xe!=null&&(nt=(await yi.call("GET","/api/drive/ghost?track="+encodeURIComponent(N)+"&pid="+encodeURIComponent(Xe))).data||null)}catch{je("Couldn't fetch that ghost","red")}nt&&!(nt.p&&nt.p.length>12)&&(nt=null)}n.fade.style.opacity=1,await new Promise(Xe=>setTimeout(Xe,380)),Gt(),i.races++,Ot.tod!=null&&a().tod==="auto"&&(T=Ot.tod),a().weather==="auto"&&(It=0);let ht=Xh(W(i.car),P.lv),Lt=ut.road.surface==="dirt",Yt=S==="race"?5:0,fe=[];Z={def:Ot,e:Q,P:ut,kind:S,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:fe,gh:null,rec:new yc,lapT:0,laps:[],splits:[],diff:Kt,prog:0,rank:1,over:0,ghT:null,ghData:nt};let he=Lt?22:38,Ne=Yh(ut,ht*.97*(Lt?.8:1),he,W(i.car).acc*.9,30),ke=Zn.filter(Xe=>Xe.speed<=Xh(W(i.car),P.lv)*1.2),Oe=6,Te=3,de=0,Ve=Xe=>{let Sn=Xe>>1,bi=Xe&1?2.7:-2.7;return{s:ut.s0-8-Sn*9.5,off:bi}};for(let Xe=0;Xe<Oe;Xe++){if(Xe===Te)continue;if(fe.length>=Yt)break;let Sn=Ve(Xe),bi=ke[Math.floor(Math.random()*ke.length)]||Zn[0],eo=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Yr=eo[(de*3+1)%eo.length],$r=xc(bi,Yr);u.add($r.group);let no=new _c(ut,$r,{name:If[de%If.length],skill:Kt.pace*(1-de*.012)*(.985+Math.random()*.02),lane:Sn.off,s0:Sn.s,color:Yr,def:bi});fe.push(no),de++}Z.bots=fe;let dn=Ve(Te),fn=Jn(ut,dn.s,dn.off);if(P.reset(x,fn.x,fn.z,fn.yaw),P.nitro=1,$t(),nt){let Xe=xc(W(Zn[nt.car]?Zn[nt.car].id:i.car),"#66f0ff",{ghost:!0});u.add(Xe.group),Z.gh=new Mc(nt,Xe),Z.ghT=oe(nt,ut),Xe.group.visible=!0}Ce(Fe[3],Jn(ut,ut.closed?0:ut.s0,0),ut.hw,16777215),ct="event",ot(!0),n.fade.style.opacity=0,ae={id:N,kind:S},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',le(),Ht&&Ht.beep(!1)}function oe(N,S){let Q=[],ut=N.p.length/3,Kt=N.hz||8,Ot=0;for(let nt=0;nt<S.total;nt++){let ht=S.cps[nt%S.K],Lt=S.hw+9,Yt=-1;for(let fe=Ot;fe<ut;fe++)if(Math.hypot(N.p[fe*3]/10-ht.x,N.p[fe*3+1]/10-ht.z)<Lt){Yt=fe;break}Yt<0?Q.push(null):(Q.push(Yt/Kt),Ot=Yt+1)}return Q}function le(){if(!Z)return;let N=Z.P,S=N.hw,Q=Z.cp<N.total?N.cps[Z.cp%N.K]:null,ut=Z.cp+1<N.total?N.cps[(Z.cp+1)%N.K]:null;Ce(Fe[0],Q,S,Z.cp===N.total-1?16777215:16765754),Ce(Fe[1],ut,S,Z.cp+1===N.total-1?16777215:3790591),Fe[2].g.visible=!1,Z.state!=="count"&&(Fe[3].g.visible=!1),Q&&Fe[0].ring.scale.setScalar(1)}function xe(N){let S=Z.P;if(Z.state==="count"){let Q=Math.ceil(Z.cd);Z.cd-=N;let ut=Math.ceil(Z.cd);Z.cd<=0?(Z.state="go",Z.t=0,Z.rec.start(),Fe[3].g.visible=!1,ri("GO!",""),Ht&&Ht.beep(!0)):ut!==Q&&ut<=3&&ut>0&&(ri(String(ut),Z.def.name,!1,900),Ht&&Ht.beep(!1));for(let Kt of Z.bots)Kt.step(N,x,1,!1);return Z.gh&&Z.gh.update(0,N,x),!1}if(Z.state==="go"||Z.state==="done"){Z.state==="go"&&(Z.t+=N);let Q=Z.prog;for(let ut of Z.bots){let Kt=ut.s-S.s0,Ot=Kt-Q,nt=Z.diff.id==="hard"?1:ue(1-Ot/700,.94,1.07);ut.step(N,x,Z.kind==="race"?nt:1,Z.state==="go"||!0)}if(Z.state==="go"){Z.rec.tick(N,P.x,P.z,P.yaw),Z.gh&&Z.gh.update(Z.t,N,x);for(let he of Z.bots){let Ne=P.x-he.x,ke=P.z-he.z,Oe=Math.hypot(Ne,ke);if(Oe<3.1&&Oe>.01&&Math.abs(P.y-he.y)<2){let Te=Ne/Oe,de=ke/Oe,Ve=3.1-Oe;P.x+=Te*Ve*.75,P.z+=de*Ve*.75;let dn=(P.vx-Math.sin(he.yaw)*he.v)*Te+(P.vz-Math.cos(he.yaw)*he.v)*de;if(dn<0){P.vx-=1.25*dn*Te*.55,P.vz-=1.25*dn*de*.55,he.hit=.7,dn<-3&&Ht&&Ht.hit(-dn),q=Math.max(q,Math.min(.6,-dn*.05));for(let fn=0;fn<6;fn++)at.emit(he.x+Te*1.5,he.y+.6,he.z+de*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ut=S.cps[Z.cp%S.K],Kt=S.hw+9;if(Math.hypot(P.x-ut.x,P.z-ut.z)<Kt){Z.cp++;let he=Z.t;Ht&&Ht.cp();let Ne=null;if(Z.ghT&&Z.ghT[Z.cp-1]!=null&&(Ne=(he-Z.ghT[Z.cp-1])*1e3),Z.splits.push(he),Z.cp%S.K===0&&S.closed&&Z.cp<S.total){let ke=he-Z.lapT;Z.lapT=he,Z.laps.push(ke),je(`Lap ${Z.cp/S.K} \xB7 ${Kn(ke*1e3)}`,"cyan")}else Z.cp<S.total&&ri(Ne!=null?`<span class="${Ne<=0?"good":"bad"}">${Mf(Ne)}</span>`:"Checkpoint","",!0,1e3);if(Z.cp>=S.total)return te(),!0;le()}let nt=S.cps[Z.cp%S.K],ht=Z.cp?S.cps[(Z.cp-1)%S.K]:{x:Jn(S,S.closed?0:S.s0,0).x,z:Jn(S,S.closed?0:S.s0,0).z},Lt=Math.hypot(nt.x-ht.x,nt.z-ht.z)||1,Yt=Math.hypot(P.x-nt.x,P.z-nt.z);Z.prog=Z.cp*S.seg+ue(1-Yt/Lt,0,1)*S.seg;let fe=1;for(let he of Z.bots)(!he.done&&he.s-S.s0>Z.prog||he.done)&&fe++;Z.rank=fe}}return!1}function te(){let N=Z.P,S=Z.def,Q=Math.round(Z.t*1e3);Z.state="done",Z.finalMs=Q,Fe[0].g.visible=Fe[1].g.visible=!1;let ut=[],Kt,Ot=S.name,nt=Z.kind==="race"?"Race \xB7 "+Z.diff.name:"Time trial",ht=S.id+":"+Z.kind,Lt=i.best[ht],Yt=Lt==null||Q<Lt;Yt&&(i.best[ht]=Q);let fe=null,he=0;if(Z.kind==="race"){let Ne=Z.bots.map(Te=>({name:Te.name,ms:Te.done?Math.round(Te.finish*1e3):null,est:Math.round((Z.t+Math.max(0,N.endS-Te.s)/Math.max(12,Te.v||20))*1e3)})),ke=[{name:"You",ms:Q,me:!0},...Ne.map(Te=>({name:Te.name,ms:Te.ms!=null&&Te.ms<Q?Te.ms:Te.est>Q?Te.est:Te.est+Q}))].sort((Te,de)=>Te.ms-de.ms),Oe=ke.findIndex(Te=>Te.me)+1;fe=ke.map(Te=>({name:Te.name,ms:Te.ms,me:Te.me})),Kt=["1st","2nd","3rd","4th","5th","6th"][Oe-1]+(Oe===1?" \u{1F3C6}":""),he=s.pay(S.pay*(A_[Oe-1]||.03)*Z.diff.mult),ut.push(`Time ${Kn(Q)}${Yt&&Lt!=null?" \xB7 personal best!":""}`,`Prize ${bn(he)}`),Oe===1&&(i.wins[S.id]=(i.wins[S.id]||0)+1)}else{let Ne=Z.e.par,ke=Q<=Ne.gold?3:Q<=Ne.silver?2:Q<=Ne.bronze?1:0,Oe=i.medals[S.id]||0;Kt=Kn(Q),ut.push(ke?["Bronze","Silver","Gold"][ke-1]+" medal"+(Yt&&Lt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+Kn(Ne.bronze));let Te=0;for(let de=Oe+1;de<=ke;de++)Te+=E_[de-1]*S.pay;if(ke>Oe&&(i.medals[S.id]=ke),he=s.pay(S.pay*.12+Te),ut.push(`Reward ${bn(he)}${ke>Oe?" (medal bonus!)":""}`),ke>Oe&&Ht&&Ht.medal(),Yt){let de=Z.rec.data(Q,Math.max(0,Zn.findIndex(Ve=>Ve.id===i.car)),i.cars[i.car].color);gf(de,Q)&&(Cs(S.id,de),Ie(S.id,Q,de))}if(Z.ghT&&Z.gh){let de=Z.gh.d.ms;ut.push(Q<de?`Beat the ghost by ${((de-Q)/1e3).toFixed(2)}s`:`Ghost won by ${((Q-de)/1e3).toFixed(2)}s`)}}s.save(),Je(),ie={title:Ot,sub:nt,big:Kt,lines:ut,rows:fe},setTimeout(()=>{ct==="event"&&Z&&Z.state==="done"&&(ct="paused",Qt="roam",v("results",Rf(Object.assign({next:null},ie)),!1))},1800),ri(Z.kind==="race"?"FINISH!":Kn(Q),"")}async function Ie(N,S,Q){if(ci())try{let ut=await yi.call("POST","/api/drive/ghost",{track:N,ms:S,car:W(i.car).name,data:Q});ut&&ut.improved&&je(`\u{1F30D} World rank #${ut.rank} on ${vn(zt.find(Kt=>Kt.def.id===N).def.name)}`,"gold")}catch{}}let tn=N=>{if(["INPUT","SELECT","TEXTAREA"].includes(N.target.tagName))return;let S=N.key.toLowerCase();Bt[S]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(S)&&N.preventDefault(),!N.repeat&&ve(S)},Le=N=>{Bt[N.key.toLowerCase()]=!1};addEventListener("keydown",tn,!0),addEventListener("keyup",Le,!0);let ce=()=>{for(let N in Bt)Bt[N]=!1;(ct==="roam"||ct==="event")&&gt()};addEventListener("blur",ce);function ve(N){if(Pe(),N==="escape"){ct==="menu"?_e!=="home"&&F():ct==="paused"?_e==="pause"||_e==="results"?_e==="pause"&&yt():(_e==="map"||_e==="settings"||_e==="events"||_e==="garage"||_e==="progress"||_e==="tt")&&(Z||ct==="paused")&&(v("pause",Wr(!!Z),!0),_.classList.remove("clear")):ct==="roam"||ct==="event"?gt():ct==="photo"&&Cn();return}if(ct==="roam"||ct==="event")if(N==="c")kt=(kt+1)%3,je(["Chase camera","Close camera","Hood camera"][kt]);else if(N==="m")Qt=ct,ct="paused",j();else if(N==="h")ne=!ne,ot(!0);else if(N==="p")Mn();else if(N==="n"){if(Ht){let S=(Ht.station()+2)%4-1;Ht.tune(S),a().station=S,je(S<0?"Radio off":"\u{1F4FB} "+Ht.stations[S],"cyan")}}else if(N==="r"){if(ct==="event"&&Z&&Z.state==="count")return;P.respawn(x),P.vx=P.vz=0,$t()}else N==="enter"&&ct==="roam"&&hn()&&(Qt="roam",ct="paused",U());else ct==="photo"?N==="p"&&Cn():ct==="paused"&&N==="m"&&_e==="map"&&v("pause",Wr(!!Z),!0)}function Mn(){L={a:dt+Math.PI,e:.18,d:7},Qt=ct,ct="photo",ot(!1),je("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function Cn(){L=null,ct=Qt==="event"&&Z?"event":"roam",ot(!0)}let Gn=null;n.canvas.addEventListener("mousedown",N=>{Gn=[N.clientX,N.clientY]}),addEventListener("mouseup",()=>{Gn=null}),addEventListener("mousemove",N=>{Gn&&L&&(L.a-=(N.clientX-Gn[0])*.005,L.e=ue(L.e+(N.clientY-Gn[1])*.004,-.05,1.3),Gn=[N.clientX,N.clientY])}),n.canvas.addEventListener("wheel",N=>{L&&(L.d=ue(L.d+N.deltaY*.01,3,24),N.preventDefault())},{passive:!1});let qi={};function jn(N){let S=Bt,Q=S.w||S.arrowup?1:0,ut=S.s||S.arrowdown?1:0,Kt=(S.a||S.arrowleft?-1:0)+(S.d||S.arrowright?1:0),Ot=S[" "]?1:0,nt=S.shift?1:0,ht=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Lt=>Lt&&Lt.connected);if(ht){let Lt=ht.axes[0]||0;Math.abs(Lt)>.12&&(Kt=ue(Lt*1.15,-1,1));let Yt=ht.buttons[7]?ht.buttons[7].value:0,fe=ht.buttons[6]?ht.buttons[6].value:0;Yt>.05&&(Q=Yt),fe>.05&&(ut=fe),ht.buttons[0]&&ht.buttons[0].pressed&&(Ot=1),(ht.buttons[2]&&ht.buttons[2].pressed||ht.buttons[5]&&ht.buttons[5].pressed)&&(nt=1);let he=(Ne,ke)=>{let Oe=ht.buttons[Ne]&&ht.buttons[Ne].pressed;Oe&&!qi[Ne]&&ke(),qi[Ne]=Oe};he(9,()=>ve("escape")),he(3,()=>ve("r")),he(4,()=>ve("c")),he(8,()=>ve("m"))}if(a().assist==="1"&&!ht){let Lt=P.speed;Kt*=1/(1+Lt*.006)}Vt.thr=Q,Vt.brk=ut,Vt.steer=Kt,Vt.hand=Ot,Vt.nitro=nt}let hn=()=>{for(let N of Et)if(Math.hypot(P.x-N.e.start.x,P.z-N.e.start.z)<16)return N;return null},on=(N,S,Q)=>{switch(N){case"roam":St();break;case"events":Pe(),U();break;case"garage":Pe(),z();break;case"settings":V();break;case"progress":Y();break;case"quit":Qh(),s.close();break;case"back":ct==="paused"&&(Qt==="roam"||Qt==="event")&&_e!=="home"?(v("pause",Wr(!!Z),!0),_.classList.remove("clear")):F();break;case"diff":Rt.diff=S.id,U();break;case"race":Wt(S.id,"race");break;case"tt":Rt.ghost=Xi(S.id)?"mine":"none",H(S.id);break;case"ghostsel":Rt.ghost=S.id,H(Rt.ttEvent);break;case"ghost":Rt.ghost="pid:"+S.pid,je("Ghost selected","cyan"),Wt(Rt.ttEvent,"tt");break;case"ttgo":Wt(S.id,"tt");break;case"travel":lt(S.id);break;case"resume":yt();break;case"restart":ae&&Wt(ae.id,ae.kind);break;case"retry":ae&&Wt(ae.id,ae.kind);break;case"abandon":b(),Gt(),ct="roam",ot(!0);break;case"map":j();break;case"drive":{i.car=S.id;let ut=i.cars[S.id];X(),P.setUpgrades(ut.lv),Je(),z();break}case"buy":{let ut=Zn.find(Ot=>Ot.id===S.id),Kt=s.price(ut.price);s.spend(Kt)&&(i.cars[ut.id]={lv:[0,0,0],color:ut.color},i.car=ut.id,X(),Je(),Ht&&Ht.medal(),je("\u{1F697} "+ut.name+" is yours!","gold")),z();break}case"upgrade":{let ut=+S.id,Kt=G(),Ot=i.cars[i.car];Ot.lv[ut]<3&&s.spend(Kt.upPrice[ut])&&(Ot.lv[ut]++,P.setUpgrades(Ot.lv),Je(),Ht&&Ht.cp()),z();break}case"paint":{i.cars[i.car].color=S.id,k.setColor(S.id),Je(),z();break}}};_.addEventListener("click",N=>{let S=N.target.closest("[data-act]");S&&(Pe(),on(S.dataset.act,S.dataset,S))}),_.addEventListener("input",un),_.addEventListener("change",un);function un(N){let S=N.target.dataset&&N.target.dataset.set;if(!S)return;let Q=N.target.value;(S==="music"||S==="sfx")&&(Q=+Q),a()[S]=Q,S==="music"&&Ht&&Ht.setMusic(Q),S==="sfx"&&Ht&&Ht.setSfx(Q),S==="station"&&(a().station=+Q,Ht&&Ht.tune(+Q)),S==="tod"&&(T=Q==="auto"?T:+Q),S==="weather"&&(It=Q==="auto"?0:+Q),S==="q"&&Tn(Q),s.save()}function Tn(N){h=N==="auto"?c<=4?"med":"high":N,C=h!=="low"&&Ke,f=1,R(),p.shadowMap.enabled=h!=="low",m.sun.castShadow=h!=="low",u.traverse(S=>{S.material&&(Array.isArray(S.material)?S.material:[S.material]).forEach(ut=>ut.needsUpdate=!0)})}let Ke=!0,zn=new $,Di=new $(0,1,0),Yi=0,Mi=0,cs=0,hs=0;function Js(N){if(P.boost)for(let S of[-1,1]){P.pt(S*P.def.W*.36,.3,-P.def.L/2-.1,Ft);let Q=-1,ut=Math.sin(P.yaw),Kt=Math.cos(P.yaw);at.emit(Ft.x,Ft.y,Ft.z,ut*Q*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,Kt*Q*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function qr(N){let S=P,Q=Math.sin(S.yaw),ut=Math.cos(S.yaw),Kt=S.speed,Ot=S.def.W*.46,nt=-S.def.L*.3,ht=Math.abs(S.slip),Lt=S.grounded&&S.surf!=="asphalt"&&Kt>6;for(let Yt=0;Yt<2;Yt++){let fe=Yt?1:-1;S.pt(fe*Ot,.05,nt,Ft);let he="r"+Yt;if(S.grounded&&ht>2.6&&Kt>8&&(S.surf==="asphalt"||S.surf==="dirt")?vt.mark(he,Ft.x,Ft.y,Ft.z,Q,ut,.17,S.surf==="dirt"?.35:ue(ht*.1,.25,.7)):vt.release(he),S.grounded&&(ht>3&&Kt>8&&S.surf==="asphalt"||Ks&&Kt>10)&&Math.random()<N*60*ue(ht*.12,.2,.8)&&Mt.emit(Ft.x,Ft.y+.2,Ft.z,(Math.random()-.5)*2-S.vx*.05,.8+Math.random(),(Math.random()-.5)*2-S.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Lt&&Math.random()<N*60*ue(Kt/40,.2,1)){let Ne=S.surf==="sand"?[.85,.75,.55]:S.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];Mt.emit(Ft.x,Ft.y+.2,Ft.z,(Math.random()-.5)*3-S.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-S.vz*.08,1.1,.7,2.8,Ne,.4,-.2,.96)}et>.3&&S.grounded&&Kt>12&&S.surf==="asphalt"&&Math.random()<N*40&&Mt.emit(Ft.x,Ft.y+.1,Ft.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(S.impact>5){for(let Yt=0;Yt<10;Yt++)at.emit(S.x,S.y+.7,S.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);Ht&&Ht.hit(S.impact),q=Math.max(q,Math.min(.9,S.impact*.07))}if(S.landed>6){Ht&&Ht.land(S.landed),q=Math.max(q,Math.min(.7,S.landed*.03));for(let Yt=0;Yt<8;Yt++)Mt.emit(S.x+(Math.random()-.5)*3,S.y+.2,S.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);S.landed=0}Js(N)}let Ks=!1;function Lf(N){let S=P,Q=At,ut=Df,Kt=0;for(let nt=0;nt<ft.coins.length;nt++){let ht=ft.coins[nt];if(an.has(nt))ut.position.set(0,-999,0),ut.scale.setScalar(1e-4);else{ut.position.set(ht.x,ht.y+Math.sin(Q*2+nt)*.15,ht.z),ut.rotation.set(0,Q*2.4+nt,0),ut.scale.setScalar(1);let Yt=S.x-ht.x,fe=S.z-ht.z;if(Yt*Yt+fe*fe<16&&Math.abs(S.y+1-ht.y)<4){an.add(nt);let he=s.pay(1.5);if(ls=1,Ht&&Ht.coin(),je(`\u{1FA99} Coin ${an.size}/${ft.coins.length} \xB7 +${bn(he)}`,"gold"),an.size===ft.coins.length){let Ne=s.pay(120);je(`\u{1F3C6} All coins found! +${bn(Ne)}`,"gold"),Ht&&Ht.medal()}Je()}}ut.updateMatrix(),wt.setMatrixAt(nt,ut.matrix);let Lt=ut.scale.x;ut.rotation.set(0,0,0),ut.position.y+=20,ut.scale.set(Lt,Lt,Lt),ut.updateMatrix(),Ct.setMatrixAt(nt,ut.matrix),Kt++}wt.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0;for(let nt of ft.marks)if(!li.has(nt.id)&&Math.hypot(S.x-nt.x,S.z-nt.z)<75){li.add(nt.id);let ht=s.pay(14);Ht&&Ht.medal(),je(`\u{1F4CD} Discovered ${vn(nt.name)} \xB7 +${bn(ht)}`,"gold"),Je()}Rs-=N;for(let nt of ft.traps){let ht=S.x-nt.x,Lt=S.z-nt.z,Yt=ht*nt.tx+Lt*nt.tz;if(Math.abs(-ht*nt.tz+Lt*nt.tx)<nt.hw+1&&Math.abs(Yt)<2.2&&S.grounded&&!nt.hit){nt.hit=!0;let he=S.speed,Ne=i.traps[nt.id]||0,ke=he*3.6,Oe=ke>=230?3:ke>=190?2:ke>=150?1:0,Te=Ne*3.6>=230?3:Ne*3.6>=190?2:Ne*3.6>=150?1:0;n.nfx.style.opacity=0,Nf();let de=0;Oe>Te&&(de=s.pay(10*(Oe-Te))),he>Ne&&(i.traps[nt.id]=he),je(`\u{1F4F8} ${vn(nt.name)}: ${Math.round(he*Li()[1])} ${Li()[0]} ${"\u2605".repeat(Oe)}${"\u2606".repeat(3-Oe)}${de?" \xB7 +"+bn(de):""}`,"cyan"),Ht&&Ht.cp(),Je()}Math.abs(Yt)>12&&(nt.hit=!1)}if(S.drifting)He+=N,Nt+=N*Math.abs(S.slip)*Math.min(S.speed,40)*(1+He*.3)*.9,Bn=0,S.nitro=Math.min(1,S.nitro+N*.06);else if(Nt>0){if(Bn+=N,S.impact>4||!S.grounded&&Bn>.4)Nt=0,He=0,Bn=0;else if(Bn>1.1){if(Nt>250){if(yn+=Nt,vi)Un+=Nt;else{let nt=s.pay(Nt/500);je(`\u{1F300} Drift ${Math.round(Nt)} pts \xB7 +${bn(nt)}`,"cyan")}Xr("driftBest",Math.round(Nt))}Nt=0,He=0,Bn=0}}let Ot=null;for(let nt of ft.zones)Math.hypot(S.x-nt.x,S.z-nt.z)<nt.r&&(Ot=nt);if(Ot&&!vi)vi=Ot,Un=0,je(`\u{1F300} ${vn(Ot.name)} \u2014 drift for points! Best ${Math.round(i.zones[Ot.id]||0)}`,"cyan");else if(!Ot&&vi){let nt=vi;vi=null,Nt>250&&(Un+=Nt,Nt=0);let ht=i.zones[nt.id]||0;if(Un>300){let Lt=Un>=16e3?3:Un>=8e3?2:Un>=3e3?1:0,Yt=ht>=16e3?3:ht>=8e3?2:ht>=3e3?1:0,fe=s.pay(Un/600+20*Math.max(0,Lt-Yt));Un>ht&&(i.zones[nt.id]=Math.round(Un)),je(`\u{1F300} ${vn(nt.name)}: ${Math.round(Un)} pts ${"\u2605".repeat(Lt)}${"\u2606".repeat(3-Lt)} \xB7 +${bn(fe)}`,"gold"),Je()}Un=0}if(!S.grounded&&!si&&S.airT>.12&&(si={x:S.x,z:S.z,t:0}),si&&(si.t+=N,S.grounded)){let nt=Math.hypot(S.x-si.x,S.z-si.z);if(si.t>.7&&nt>22){let ht=null,Lt=60;for(let Yt of x.items.jumps){let fe=Math.hypot(si.x-Yt.x,si.z-Yt.z);fe<Lt&&(Lt=fe,ht=Yt)}if(ht){let Yt=i.jumps[ht.id]||0,fe=0;nt>Yt+3&&(i.jumps[ht.id]=nt,fe=s.pay(6+nt/8)),je(`\u{1F680} ${vn(ht.name)}: ${Math.round(nt)} m air${fe?" \xB7 +"+bn(fe):""}`,"gold"),Je()}else je(`\u{1F680} ${Math.round(nt)} m air`,"cyan")}si=null}}let Df=new nn,Qs=document.createElement("div");Qs.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(Qs);let Nf=()=>{Qs.style.transition="none",Qs.style.opacity=.7,requestAnimationFrame(()=>{Qs.style.transition="opacity .45s",Qs.style.opacity=0})},us=new $;function Uf(N){let S=P,Q=S.speed;if(ct==="menu"||ct==="paused"&&(_e==="garage"||_e==="home"||_e==="events"||_e==="tt"||_e==="results"&&!1)){pt+=N*.28;let Lt=7.2+(_e==="garage"?.6:.8),Yt=pt+(_e==="garage"?.9:0);us.set(S.x+Math.sin(Yt)*Lt,S.y+1.9+Math.sin(pt*.5)*.35,S.z+Math.cos(Yt)*Lt),B.lerp(us,Math.min(1,N*3)),xt.set(S.x,S.y+.7,S.z),d.position.copy(B),d.lookAt(xt),Pt+=(48-Pt)*Math.min(1,N*4),d.fov=Pt,d.updateProjectionMatrix();return}if(ct==="photo"&&L){us.set(S.x+Math.sin(L.a)*Math.cos(L.e)*L.d,S.y+1+Math.sin(L.e)*L.d,S.z+Math.cos(L.a)*Math.cos(L.e)*L.d),B.lerp(us,Math.min(1,N*8)),d.position.copy(B),d.lookAt(S.x,S.y+.8,S.z),Pt+=(45-Pt)*Math.min(1,N*5),d.fov=Pt,d.updateProjectionMatrix();return}let ut=Q>4?Math.atan2(S.vx,S.vz):S.yaw,Kt=S.yaw+Gr(S.yaw,ut)*(S.fwd>0?.5:0);dt+=Gr(dt,Kt)*Math.min(1,N*(Q>5?4.2:2));let Ot=S.boost?1:0,nt=(kt===2?74:60)+ue(Q,0,90)*.26+Ot*11;Pt+=(nt-Pt)*Math.min(1,N*3);let ht=0;if(a().shake==="1"&&(ht=q*.35+(S.grounded?ue(Q/80,0,1)*(S.surf==="asphalt"?.008:.05):0)+Ot*.02),q=Math.max(0,q-N*2.2),kt===2){S.pt(0,S.def.H*.95,S.def.L*.12,Ft),d.position.set(Ft.x,Ft.y,Ft.z);let Lt=zn.set(Math.sin(S.yaw)*30,0,Math.cos(S.yaw)*30).add(d.position);Lt.y+=-S.pitch*14,d.lookAt(Lt),d.rotateZ(-S.roll*.6),k.group.visible=!1}else{k.group.visible=!0;let Lt=(kt===1?5:6.6)+ue(Q*.018,0,1.6)+Ot*.6,Yt=(kt===1?1.7:2.3)+ue(Q*.004,0,.5);us.set(S.x-Math.sin(dt)*Lt,S.y+Yt,S.z-Math.cos(dt)*Lt),B.x+=(us.x-B.x)*Math.min(1,N*14),B.z+=(us.z-B.z)*Math.min(1,N*14),B.y+=(us.y-B.y)*Math.min(1,N*6);let fe=x.H(B.x,B.z)+.9;B.y<fe&&(B.y=fe),d.position.copy(B),xt.set(S.x+Math.sin(dt)*3.5,S.y+1.1+(kt===1?.2:.5),S.z+Math.cos(dt)*3.5),d.lookAt(xt)}ht>.001&&(d.position.x+=(Math.random()-.5)*ht,d.position.y+=(Math.random()-.5)*ht,d.position.z+=(Math.random()-.5)*ht),d.fov=Pt,d.updateProjectionMatrix()}function Ff(N){let S=P,[Q,ut]=Li(),Kt=ue(S.speed/(S.def.speed*to(S.lv).eng),0,1.1)*5.4,Ot=Math.min(6,1+Math.floor(Kt));bf(n.speedo,{speed:S.speed*ut,unit:Q,rpm:Kt%1*.8+.2+(S.boost?.1:0),nitro:S.nitro,boost:S.boost,gear:S.fwd<-.6?"R":S.speed<.6?"N":String(Ot),drift:Nt>60?Math.round(Nt):0}),n.nfx.style.opacity=S.boost?1:0,n.vig.style.opacity=.3+ue(S.speed/90,0,.5);let nt=Rn,ht=qe,Lt=ht/2/330*(be/x.size)*(x.size/1)/1;nt.setTransform(1,0,0,1,0,0),nt.clearRect(0,0,ht,ht),nt.save(),nt.translate(ht/2,ht/2),nt.rotate(S.yaw+Math.PI);let Yt=ht/2/330,fe=be/x.size;nt.scale(Yt/fe,Yt/fe);let[he,Ne]=We(S.x,S.z);nt.translate(-he,-Ne),nt.drawImage(J,0,0);let ke=1/(Yt/fe),Oe=(Ve,dn,fn,Xe)=>{let[Sn,bi]=We(Ve,dn);nt.fillStyle=Xe,nt.beginPath(),nt.arc(Sn,bi,fn*ke*1,0,Me),nt.fill()};if(Z&&Z.state!=="done"){let Ve=Z.P;nt.beginPath();for(let fn=0;fn<Ve.n;fn+=2){let[Xe,Sn]=We(Ve.X[fn],Ve.Z[fn]);fn?nt.lineTo(Xe,Sn):nt.moveTo(Xe,Sn)}nt.lineWidth=6*ke,nt.strokeStyle="rgba(255,214,58,.9)",nt.stroke();let dn=Ve.cps[Z.cp%Ve.K];Z.cp<Ve.total&&Oe(dn.x,dn.z,8,"#fff");for(let fn of Z.bots)Oe(fn.x,fn.z,6,"#ff4d4d");Z.gh&&Z.gh._o&&Oe(Z.gh._o.x,Z.gh._o.z,6,"#66f0ff")}else{for(let Ve of Et)Oe(Ve.e.start.x,Ve.e.start.z,9,Ve.e.def.tier===3?"#ff5a3a":Ve.e.def.tier===2?"#ffa22a":"#39d6ff");ft.coins.forEach((Ve,dn)=>{!an.has(dn)&&Math.hypot(Ve.x-S.x,Ve.z-S.z)<330&&Oe(Ve.x,Ve.z,4,"#ffd24a")})}if(nt.restore(),nt.fillStyle="#ff2d55",nt.strokeStyle="#fff",nt.lineWidth=2,nt.beginPath(),nt.moveTo(ht/2,ht/2-14),nt.lineTo(ht/2+10,ht/2+11),nt.lineTo(ht/2,ht/2+6),nt.lineTo(ht/2-10,ht/2+11),nt.closePath(),nt.fill(),nt.stroke(),Z&&Z.state!=="count"||Z&&Z.state==="count"){let Ve=n.topl.querySelector(".pos b"),dn=n.topl.querySelector(".lap b"),fn=n.topl.querySelector(".tim b"),Xe=n.topl.querySelector(".tim .d");if(Ve){let Sn=Z.P;Ve.textContent=Z.kind==="race"?Z.rank+" / "+(Z.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=Z.kind==="race"?"Position":"Time trial",dn.textContent=Sn.closed?Math.min(Sn.laps,Math.floor(Z.cp/Sn.K)+1)+" / "+Sn.laps:"CP "+Math.min(Z.cp+1,Sn.total)+"/"+Sn.total,fn.textContent=Kn(Z.state==="done"?Z.finalMs:Z.t*1e3);let bi=i.best[Z.def.id+":"+Z.kind];Xe.innerHTML=bi!=null?"Best "+Kn(bi):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${bn(s.money())}</div><div class="chip">\u{1FA99} ${an.size}/${ft.coins.length}</div>`+(Ht&&Ht.station()>=0?`<div class="chip">\u{1F4FB} ${Ht.stations[Ht.station()]}</div>`:"");let Te=ct==="roam"?hn():null,de="";Te?de=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${vn(Te.e.def.name)}\u201D</div>`:Qn>0&&ct==="roam"&&(de="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==de&&(n.botl.dataset.h=de,n.botl.innerHTML=de),n.botl.style.opacity=de?1:0}function $h(N){a().tod==="auto"?T=(T+N*(24/900))%24:T=+a().tod,a().weather==="auto"?(_t-=N,_t<=0&&(_t=80+Math.random()*160,It=Math.random()<.3?.4+Math.random()*.6:0)):It=+a().weather,et+=(It-et)*Math.min(1,N*.25)}let Zh=performance.now(),Jh=!0,Sc=0,Of=0;function Kh(N){if(!Jh)return;Sc=requestAnimationFrame(Kh);let S=Math.min(.05,(N-Zh)/1e3);if(Zh=N,At+=S,Of++,Yi+=S,Mi++,Yi>4){let ht=Mi/Yi;Yi=0,Mi=0,a().q==="auto"&&ct!=="menu"&&(ht<30?(cs++,cs>=2&&(cs=0,f>.65?(f=Math.max(.6,f-.15),R()):C?C=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,m.sun.castShadow=!1,u.traverse(Lt=>{Lt.material&&(Array.isArray(Lt.material)?Lt.material:[Lt.material]).forEach(fe=>fe.needsUpdate=!0)})))):cs=0)}let Q=ct==="roam"||ct==="event";jn(S);let ut=ct==="event"&&Z&&(Z.state==="count"||Z.state==="done");if($h(S),Q||ct==="menu"||ct==="paused"||ct==="photo"){if(Q){let ht=ut?Z.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:Vt;if(P.brakeOn=ht.brk>0&&P.fwd>1||ht.hand?1:0,Ks=ht.brk>.8&&P.fwd>20&&P.grounded,ct==="event"&&Z&&Z.state==="count")P.sync(S);else{let Lt=P.x,Yt=P.z;P.step(S,ht,x,{rain:et,noNitro:!1}),i.odo+=Math.hypot(P.x-Lt,P.z-Yt)}if(P.water){Ht&&Ht.splash();for(let Yt=0;Yt<24;Yt++)at.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);je("\u{1F30A} Splash! Back on the road","cyan");let Lt=P.lastSafe;P.reset(x,Lt.x,Lt.z,Lt.yaw),$t()}if(ct==="event"&&Z&&xe(S),Lf(S),qr(S),Qn>0&&(Qn-=S*(P.speed>5?1:.2)),Ii>0&&(Ii-=S,Ii<=0&&(n.center.innerHTML="")),hs+=S,hs>.033&&(hs=0,ne||Ff(S)),Ht){let Lt=ue(P.speed/(P.def.speed*to(P.lv).eng),0,1.1)*5.4;Ht.update(Lt%1*.8+.2+(P.boost?.12:0),Vt.thr,P.speed,P.grounded?ue((Math.abs(P.slip)-2)/8,0,1)+(Ks?.4:0):0,P.boost,P.surf,!ut||!0,1)}}else if(ct==="paused"||ct==="menu"){if(P.sync(S),Ht&&Ht.update(.2,0,0,0,!1,"asphalt",!1),ct==="paused"&&Z&&Z.state==="done")for(let ht of Z.bots)ht.step(S,x,1,!0);ct==="menu"&&hs++}ct==="photo"&&P.sync(S)}let Kt=.28+et*.55,Ot=g.update(T,Kt,et,S,d.position,!1);m.update(Ot,et,zn.set(P.x,P.y,P.z));let nt=Ot.night;x.mats.windows&&"emissiveIntensity"in x.mats.windows&&(x.mats.windows.emissiveIntensity=nt*1.4),rt&&(rt.visible=it.visible=nt>.25,it.material.opacity=ue((nt-.2)*.9,0,.7));{let ht=ue((nt-.15)*1.5+(et>.5?.4:0),0,1);if(k.setLights(ht>.3),k.setNight(ht,P.brakeOn),Z)for(let Lt of Z.bots)Lt.model.setLights(ht>.3),Lt.model.setNight(ht,0)}K.intensity=ue((nt-.2)*1.4,0,1)*1800,K.intensity>0&&(P.pt(0,.7,2,Ft),K.position.set(Ft.x,Ft.y,Ft.z),P.pt(0,.2,40,Ft),K.target.position.set(Ft.x,Ft.y,Ft.z),K.target.updateMatrixWorld()),x.seaTex&&x.seaTex.forEach((ht,Lt)=>{ht.offset.x=At*(Lt?-.004:.003),ht.offset.y=At*(Lt?.002:.004)}),x.treeTime.value=At,x.windmillBlades&&(x.windmillBlades.rotation.z=At*.6);for(let ht of Et)ht.bm.uniforms.uT.value=At,ht.ring.rotation.z=At*.5,ht.g.visible=(ct!=="event"||!Z)&&ct!=="menu",ht.lb.visible=Math.hypot(P.x-ht.e.start.x,P.z-ht.e.start.z)<1400,ht.lb.scale.setScalar(Math.max(1,Math.hypot(d.position.x-ht.e.start.x,d.position.z-ht.e.start.z)/160));for(let ht of Fe)ht.bm.uniforms.uT.value=At;if(Ae(),Uf(S),Mt.update(S,d.fov,p.domElement.height),at.update(S,d.fov,p.domElement.height),Tt.update(At,d.position,et,zn.set(P.vx,P.vy,P.vz)),C&&Ke){if(w.render(),y<4&&(y++,y===4)){let ht=p.getContext(),Lt=new Uint8Array(8);ht.readPixels(Math.floor(ht.drawingBufferWidth/2),Math.floor(ht.drawingBufferHeight/2),1,1,ht.RGBA,ht.UNSIGNED_BYTE,Lt),Lt[3]===0&&(Ke=!1,C=!1)}}else p.render(u,d)}let Bf=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),F(),ct="menu"};$h(0),g.update(T,.3,0,0,d.position,!0),$t(),d.position.copy(B);try{p.compile(u,d)}catch{}Sc=requestAnimationFrame(Kh),Bf();function Qh(){Jh=!1,cancelAnimationFrame(Sc),removeEventListener("keydown",tn,!0),removeEventListener("keyup",Le,!0),removeEventListener("resize",R),removeEventListener("blur",ce),Ht&&Ht.dispose();try{p.dispose(),w.dispose()}catch{}e.remove(),s.save()}return{destroy:Qh,debug:{W:x,scene:u,camera:d,player:P,renderer:p,comp:w,get ev(){return Z},startEvent:Wt,startRoam:St,act:on,EV:zt,COL:ft,setTod:N=>{T=N,a().tod=String(N)},get mode(){return ct},keys:Bt,openGarage:z,openEvents:U,sky:g,lights:m,onKey:ve,get photo(){return L}}}}export{Ob as boot};
