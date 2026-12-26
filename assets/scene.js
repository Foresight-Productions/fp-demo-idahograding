(()=>{var gl=0,$a=1,_l=2;var ts=1,xl=2,wi=3,Mn=0,It=1,cn=2,hn=0,Kn=1,Ka=2,Qa=3,ja=4,vl=5;var Dn=100,yl=101,Ml=102,Sl=103,bl=104,El=200,Tl=201,Al=202,wl=203,Vs=204,ks=205,Cl=206,Rl=207,Il=208,Pl=209,Ll=210,Dl=211,Nl=212,Ul=213,Fl=214,Gs=0,Hs=1,Ws=2,Qn=3,Xs=4,qs=5,Ys=6,Zs=7,eo=0,Ol=1,Bl=2,Jt=0,to=1,no=2,io=3,ns=4,so=5,ro=6,ao=7;var oo=300,zn=301,ti=302,Sr=303,br=304,is=306,Js=1e3,sn=1001,$s=1002,yt=1003,zl=1004;var ss=1005;var gt=1006,Er=1007;var Vn=1008;var zt=1009,lo=1010,co=1011,Ci=1012,Tr=1013,$t=1014,Kt=1015,un=1016,Ar=1017,wr=1018,Ri=1020,ho=35902,uo=35899,fo=1021,po=1022,Wt=1023,rn=1026,kn=1027,mo=1028,Cr=1029,Gn=1030,Rr=1031;var Ir=1033,rs=33776,as=33777,os=33778,ls=33779,Pr=35840,Lr=35841,Dr=35842,Nr=35843,Ur=36196,Fr=37492,Or=37496,Br=37488,zr=37489,cs=37490,Vr=37491,kr=37808,Gr=37809,Hr=37810,Wr=37811,Xr=37812,qr=37813,Yr=37814,Zr=37815,Jr=37816,$r=37817,Kr=37818,Qr=37819,jr=37820,ea=37821,ta=36492,na=36494,ia=36495,sa=36283,ra=36284,hs=36285,aa=36286;var Bi=2300,Ks=2301,Bs=2302,Ga=2303,Ha=2400,Wa=2401,Xa=2402;var Vl=3200;var go=0,kl=1,Qt="",wt="srgb",zi="srgb-linear",Vi="linear",$e="srgb";var Jn=7680;var qa=519,Gl=512,Hl=513,Wl=514,oa=515,Xl=516,ql=517,la=518,Yl=519,Ya=35044;var _o="300 es",Zt=2e3,ki=2001;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zl(){let i=yi("canvas");return i.style.display="block",i}var Ko={},Mi=null;function xo(...i){let e="THREE."+i.shift();Mi?Mi("log",e,...i):console.log(e,...i)}function Jl(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Jl(i);let e="THREE."+i.shift();if(Mi)Mi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=Jl(i);let e="THREE."+i.shift();if(Mi)Mi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in Ko||(Ko[e]=!0,Ce(...i))}function $l(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kl={[Gs]:Hs,[Ws]:Ys,[Xs]:Zs,[Qn]:qs,[Hs]:Gs,[Ys]:Ws,[Zs]:Xs,[qs]:Qn},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var va=Math.PI/180,js=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e){return(i%e+e)%e}function ya(i,e,t){return(1-t)*i+t*e}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bo=class bo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bo.prototype.isVector2=!0;var qe=bo,on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],x=r[a+2],S=r[a+3];if(d!==S||l!==h||c!==m||u!==x){let p=l*h+c*m+u*x+d*S;p<0&&(h=-h,m=-m,x=-x,S=-S,p=-p);let f=1-o;if(p<.9995){let M=Math.acos(p),T=Math.sin(M);f=Math.sin(f*M)/T,o=Math.sin(o*M)/T,l=l*f+h*o,c=c*f+m*o,u=u*f+x*o,d=d*f+S*o}else{l=l*f+h*o,c=c*f+m*o,u=u*f+x*o,d=d*f+S*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*m-c*h,e[t+1]=l*x+u*h+c*d-o*m,e[t+2]=c*x+u*m+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"YZX":this._x=h*u*d+c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d-h*m*x;break;case"XZY":this._x=h*u*d-c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d+h*m*x;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eo=class Eo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eo.prototype.isVector3=!0;var k=Eo,Ma=new k,Qo=new on,To=class To{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],x=n[8],S=s[0],p=s[3],f=s[6],M=s[1],T=s[4],E=s[7],R=s[2],b=s[5],I=s[8];return r[0]=a*S+o*M+l*R,r[3]=a*p+o*T+l*b,r[6]=a*f+o*E+l*I,r[1]=c*S+u*M+d*R,r[4]=c*p+u*T+d*b,r[7]=c*f+u*E+d*I,r[2]=h*S+m*M+x*R,r[5]=h*p+m*T+x*b,r[8]=h*f+m*E+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,x=t*d+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=d*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};To.prototype.isMatrix3=!0;var Ne=To,Sa=new Ne,jo=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qc(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?Vi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:Vi,toXYZ:jo,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:jo,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var ke=qc();function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ai,er=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=yi("canvas")),ai.width=e.width,ai.height=e.height;let s=ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yn(t[n]/255)*255):t[n]=yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yc=0,Si=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?er.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Zc=0,Ea=new k,Ct=class i extends an{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=sn,s=sn,r=gt,a=Vn,o=Wt,l=zt,c=i.DEFAULT_ANISOTROPY,u=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=us(),this.name="",this.source=new Si(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=oo;Ct.DEFAULT_ANISOTROPY=1;var Ao=class Ao{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],x=l[9],S=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(m+1)/2,R=(f+1)/2,b=(u+h)/4,I=(d+S)/4,_=(x+p)/4;return T>E&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=I/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=_/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-x)*(p-x)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(d-S)/M,this.z=(h-u)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ao.prototype.isVector4=!0;var ct=Ao,tr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Ct(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Si(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gi=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nr=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class Mr{constructor(e,t,n,s,r,a,o,l,c,u,d,h,m,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,S,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,S,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=x,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),a=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,x=o*u,S=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,x=c*u,S=c*d;t[0]=h+S*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,x=c*u,S=c*d;t[0]=h-S*o,t[4]=-a*d,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,x=o*u,S=o*d;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=S-h*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+x,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*l,m=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=o*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jc,e,$c)}lookAt(e,t,n){let s=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),An.crossVectors(n,Nt),An.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),An.crossVectors(n,Nt)),An.normalize(),xs.crossVectors(Nt,An),s[0]=An.x,s[4]=xs.x,s[8]=Nt.x,s[1]=An.y,s[5]=xs.y,s[9]=Nt.y,s[2]=An.z,s[6]=xs.z,s[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],x=n[2],S=n[6],p=n[10],f=n[14],M=n[3],T=n[7],E=n[11],R=n[15],b=s[0],I=s[4],_=s[8],A=s[12],N=s[1],w=s[5],F=s[9],H=s[13],X=s[2],D=s[6],V=s[10],z=s[14],Q=s[3],j=s[7],ce=s[11],ve=s[15];return r[0]=a*b+o*N+l*X+c*Q,r[4]=a*I+o*w+l*D+c*j,r[8]=a*_+o*F+l*V+c*ce,r[12]=a*A+o*H+l*z+c*ve,r[1]=u*b+d*N+h*X+m*Q,r[5]=u*I+d*w+h*D+m*j,r[9]=u*_+d*F+h*V+m*ce,r[13]=u*A+d*H+h*z+m*ve,r[2]=x*b+S*N+p*X+f*Q,r[6]=x*I+S*w+p*D+f*j,r[10]=x*_+S*F+p*V+f*ce,r[14]=x*A+S*H+p*z+f*ve,r[3]=M*b+T*N+E*X+R*Q,r[7]=M*I+T*w+E*D+R*j,r[11]=M*_+T*F+E*V+R*ce,r[15]=M*A+T*H+E*z+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],S=e[7],p=e[11],f=e[15],M=l*m-c*h,T=o*m-c*d,E=o*h-l*d,R=a*m-c*u,b=a*h-l*u,I=a*d-o*u;return t*(S*M-p*T+f*E)-n*(x*M-p*R+f*b)+s*(x*T-S*R+f*I)-r*(x*E-S*b+p*I)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],S=e[13],p=e[14],f=e[15],M=t*o-n*a,T=t*l-s*a,E=t*c-r*a,R=n*l-s*o,b=n*c-r*o,I=s*c-r*l,_=u*S-d*x,A=u*p-h*x,N=u*f-m*x,w=d*p-h*S,F=d*f-m*S,H=h*f-m*p,X=M*H-T*F+E*w+R*N-b*A+I*_;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/X;return e[0]=(o*H-l*F+c*w)*D,e[1]=(s*F-n*H-r*w)*D,e[2]=(S*I-p*b+f*R)*D,e[3]=(h*b-d*I-m*R)*D,e[4]=(l*N-a*H-c*A)*D,e[5]=(t*H-s*N+r*A)*D,e[6]=(p*E-x*I-f*T)*D,e[7]=(u*I-h*E+m*T)*D,e[8]=(a*F-o*N+c*_)*D,e[9]=(n*N-t*F-r*_)*D,e[10]=(x*b-S*E+f*M)*D,e[11]=(d*E-u*b-m*M)*D,e[12]=(o*A-a*w-l*_)*D,e[13]=(t*w-n*A+s*_)*D,e[14]=(S*T-x*R-p*M)*D,e[15]=(u*R-d*T+h*M)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,x=r*d,S=a*u,p=a*d,f=o*d,M=l*c,T=l*u,E=l*d,R=n.x,b=n.y,I=n.z;return s[0]=(1-(S+f))*R,s[1]=(m+E)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(m-E)*b,s[5]=(1-(h+f))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(x+T)*I,s[9]=(p-M)*I,s[10]=(1-(h+S))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oi.set(s[0],s[1],s[2]).length(),o=oi.set(s[4],s[5],s[6]).length(),l=oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xt.copy(this);let c=1/a,u=1/o,d=1/l;return Xt.elements[0]*=c,Xt.elements[1]*=c,Xt.elements[2]*=c,Xt.elements[4]*=u,Xt.elements[5]*=u,Xt.elements[6]*=u,Xt.elements[8]*=d,Xt.elements[9]*=d,Xt.elements[10]*=d,t.setFromRotationMatrix(Xt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zt,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===Zt)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ki)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zt,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===Zt)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===ki)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Mr.prototype.isMatrix4=!0;var pt=Mr,oi=new k,Xt=new pt,Jc=new k(0,0,0),$c=new k(1,1,1),An=new k,xs=new k,Nt=new k,tl=new pt,nl=new on,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Hi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kc=0,il=new k,li=new on,mn=new pt,vs=new k,Ni=new k,Qc=new k,jc=new on,sl=new k(1,0,0),rl=new k(0,1,0),al=new k(0,0,1),ol={type:"added"},eh={type:"removed"},ci={type:"childadded",child:null},Ta={type:"childremoved",child:null},Ht=class i extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Nn,n=new on,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ne}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vs.copy(e):vs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Ni,vs,this.up):mn.lookAt(vs,Ni,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),li.setFromRotationMatrix(mn),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),ci.child=e,this.dispatchEvent(ci),ci.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eh),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,Qc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new k(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},th={type:"move"},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),f=this._getHandJoint(c,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(th)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ke.workingColorSpace){if(e=Xc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Aa(a,r,e+1/3),this.g=Aa(a,r,e),this.b=Aa(a,r,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Ql[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ke.workingToColorSpace(bt.copy(this),e),Math.round(He(bt.r*255,0,255))*65536+Math.round(He(bt.g*255,0,255))*256+Math.round(He(bt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(bt.copy(this),t);let n=bt.r,s=bt.g,r=bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=wt){ke.workingToColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,s=bt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(ys);let n=ya(wn.h,ys.h,t),s=ya(wn.s,ys.s,t),r=ya(wn.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new Ze;Ze.NAMES=Ql;var Wi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qt=new k,gn=new k,wa=new k,_n=new k,hi=new k,ui=new k,ll=new k,Ca=new k,Ra=new k,Ia=new k,Pa=new ct,La=new ct,Da=new ct,Ln=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qt.subVectors(e,t),s.cross(qt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qt.subVectors(s,t),gn.subVectors(n,t),wa.subVectors(e,t);let a=qt.dot(qt),o=qt.dot(gn),l=qt.dot(wa),c=gn.dot(gn),u=gn.dot(wa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pa.setScalar(0),La.setScalar(0),Da.setScalar(0),Pa.fromBufferAttribute(e,t),La.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pa,r.x),a.addScaledVector(La,r.y),a.addScaledVector(Da,r.z),a}static isFrontFacing(e,t,n,s){return qt.subVectors(n,t),gn.subVectors(e,t),qt.cross(gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),qt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hi.subVectors(s,n),ui.subVectors(r,n),Ca.subVectors(e,n);let l=hi.dot(Ca),c=ui.dot(Ca);if(l<=0&&c<=0)return t.copy(n);Ra.subVectors(e,s);let u=hi.dot(Ra),d=ui.dot(Ra);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(hi,a);Ia.subVectors(e,r);let m=hi.dot(Ia),x=ui.dot(Ia);if(x>=0&&m<=x)return t.copy(r);let S=m*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ui,o);let p=u*x-m*d;if(p<=0&&d-u>=0&&m-x>=0)return ll.subVectors(r,s),o=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(ll,o);let f=1/(p+S+h);return a=S*f,o=h*f,t.copy(n).addScaledVector(hi,a).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(r,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ui),Ss.subVectors(this.max,Ui),di.subVectors(e.a,Ui),fi.subVectors(e.b,Ui),pi.subVectors(e.c,Ui),Cn.subVectors(fi,di),Rn.subVectors(pi,fi),Xn.subVectors(di,pi);let t=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Xn.y,Xn.x,0];return!Na(t,di,fi,pi,Ss)||(t=[1,0,0,0,1,0,0,0,1],!Na(t,di,fi,pi,Ss))?!1:(bs.crossVectors(Cn,Rn),t=[bs.x,bs.y,bs.z],Na(t,di,fi,pi,Ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xn=[new k,new k,new k,new k,new k,new k,new k,new k],Yt=new k,Ms=new Un,di=new k,fi=new k,pi=new k,Cn=new k,Rn=new k,Xn=new k,Ui=new k,Ss=new k,bs=new k,qn=new k;function Na(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);let o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=n.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ft=new k,Es=new qe,nh=0,Ft=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ya,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ya&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Xi=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qi=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},ih=new Un,Fi=new k,Ua=new k,Ei=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ih.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fi.subVectors(e,this.center);let t=Fi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fi.copy(e.center).add(Ua)),this.expandByPoint(Fi.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sh=0,kt=new pt,Fa=new Ht,mi=new k,Ut=new Un,Oi=new Un,vt=new k,ln=class i extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?qi:Xi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ut.min,Oi.min),Ut.expandByPoint(vt),vt.addVectors(Ut.max,Oi.max),Ut.expandByPoint(vt)):(Ut.expandByPoint(Oi.min),Ut.expandByPoint(Oi.max))}Ut.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vt.fromBufferAttribute(o,c),l&&(mi.fromBufferAttribute(e,c),vt.add(mi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new k,l[_]=new k;let c=new k,u=new k,d=new k,h=new qe,m=new qe,x=new qe,S=new k,p=new k;function f(_,A,N){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),h.fromBufferAttribute(r,_),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),u.sub(c),d.sub(c),m.sub(h),x.sub(h);let w=1/(m.x*x.y-x.x*m.y);isFinite(w)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(w),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(w),o[_].add(S),o[A].add(S),o[N].add(S),l[_].add(p),l[A].add(p),l[N].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,A=M.length;_<A;++_){let N=M[_],w=N.start,F=N.count;for(let H=w,X=w+F;H<X;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let T=new k,E=new k,R=new k,b=new k;function I(_){R.fromBufferAttribute(s,_),b.copy(R);let A=o[_];T.copy(A),T.sub(R.multiplyScalar(R.dot(A))).normalize(),E.crossVectors(b,A);let w=E.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,w)}for(let _=0,A=M.length;_<A;++_){let N=M[_],w=N.start,F=N.count;for(let H=w,X=w+F;H<X;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),S=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,x=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*u;for(let f=0;f<u;f++)h[x++]=c[m++]}return new Ft(h,u,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=0,jn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Kn,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vs,this.blendDst=ks,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kn&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vs&&(n.blendSrc=this.blendSrc),this.blendDst!==ks&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vn=new k,Oa=new k,Ts=new k,In=new k,Ba=new k,As=new k,za=new k,ir=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oa.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ts),o=In.dot(this.direction),l=-In.dot(Ts),c=In.lengthSq(),u=Math.abs(1-a*a),d,h,m,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let S=1/u;d*=S,h*=S,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oa).addScaledVector(Ts,h),m}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,s,r){Ba.subVectors(t,e),As.subVectors(n,e),za.crossVectors(Ba,As);let a=this.direction.dot(za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,e);let l=o*this.direction.dot(As.crossVectors(In,As));if(l<0)return null;let c=o*this.direction.dot(Ba.cross(In));if(c<0||l+c>a)return null;let u=-o*In.dot(za);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cl=new pt,Yn=new ir,ws=new Ei,hl=new k,Cs=new k,Rs=new k,Is=new k,Va=new k,Ps=new k,ul=new k,Ls=new k,Lt=class extends Ht{constructor(e=new ln,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Va.fromBufferAttribute(d,e),a?Ps.addScaledVector(Va,u):Ps.addScaledVector(Va.sub(t),u))}t.add(Ps)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),Yn.copy(e.ray).recast(e.near),!(ws.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(ws,hl)===null||Yn.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(cl.copy(r).invert(),Yn.copy(e.ray).applyMatrix4(cl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let p=h[x],f=a[p.materialIndex],M=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,R=T;E<R;E+=3){let b=o.getX(E),I=o.getX(E+1),_=o.getX(E+2);s=Ds(this,f,e,n,c,u,d,b,I,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let p=x,f=S;p<f;p+=3){let M=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);s=Ds(this,a,e,n,c,u,d,M,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let p=h[x],f=a[p.materialIndex],M=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,R=T;E<R;E+=3){let b=E,I=E+1,_=E+2;s=Ds(this,f,e,n,c,u,d,b,I,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=x,f=S;p<f;p+=3){let M=p,T=p+1,E=p+2;s=Ds(this,a,e,n,c,u,d,M,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ah(i,e,t,n,s,r,a,o){let l;if(e.side===It?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Mn,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ls);return c<t.near||c>t.far?null:{distance:c,point:Ls.clone(),object:i}}function Ds(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Cs),i.getVertexPosition(l,Rs),i.getVertexPosition(c,Is);let u=ah(i,e,t,n,Cs,Rs,Is,ul);if(u){let d=new k;Ln.getBarycoord(ul,Cs,Rs,Is,d),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new qe)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new qe)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ln.getNormal(Cs,Rs,Is,h.normal),u.face=h,u.barycoord=d}return u}var sr=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,u=yt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ka=new k,oh=new k,lh=new Ne,nn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ka.subVectors(n,t).cross(oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ka),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lh.getNormalMatrix(e),s=this.coplanarPoint(ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new Ei,ch=new qe(.5,.5),Ns=new k,Zi=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],S=r[9],p=r[10],f=r[11],M=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,m-u,f-x,R-M).normalize(),s[1].setComponents(c+a,m+u,f+x,R+M).normalize(),s[2].setComponents(c+o,m+d,f+S,R+T).normalize(),s[3].setComponents(c-o,m-d,f-S,R-T).normalize(),n)s[4].setComponents(l,h,p,E).normalize(),s[5].setComponents(c-l,m-h,f-p,R-E).normalize();else if(s[4].setComponents(c-l,m-h,f-p,R-E).normalize(),t===Zt)s[5].setComponents(c+l,m+h,f+p,R+E).normalize();else if(t===ki)s[5].setComponents(l,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){Zn.center.set(0,0,0);let t=ch.distanceTo(e.center);return Zn.radius=.7071067811865476+t,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ns.x=s.normal.x>0?e.max.x:e.min.x,Ns.y=s.normal.y>0?e.max.y:e.min.y,Ns.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends Ct{constructor(e=[],t=zn,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Sn=class extends Ct{constructor(e,t,n=$t,s,r,a,o=yt,l=yt,c,u=rn,d=1){if(u!==rn&&u!==kn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rr=class extends Sn{constructor(e,t=$t,n=zn,s,r,a=yt,o=yt,l,c=rn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$i=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(d,2));function x(S,p,f,M,T,E,R,b,I,_,A){let N=E/I,w=R/_,F=E/2,H=R/2,X=b/2,D=I+1,V=_+1,z=0,Q=0,j=new k;for(let ce=0;ce<V;ce++){let ve=ce*w-H;for(let Se=0;Se<D;Se++){let Ge=Se*N-F;j[S]=Ge*M,j[p]=ve*T,j[f]=X,c.push(j.x,j.y,j.z),j[S]=0,j[p]=0,j[f]=b>0?1:-1,u.push(j.x,j.y,j.z),d.push(Se/I),d.push(1-ce/_),z+=1}}for(let ce=0;ce<_;ce++)for(let ve=0;ve<I;ve++){let Se=h+ve+D*ce,Ge=h+ve+D*(ce+1),Je=h+(ve+1)+D*(ce+1),Re=h+(ve+1)+D*ce;l.push(Se,Ge,Re),l.push(Ge,Je,Re),Q+=6}o.addGroup(m,Q,A),m+=Q,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ei=class i extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],x=[],S=[],p=[];for(let f=0;f<u;f++){let M=f*h-a;for(let T=0;T<c;T++){let E=T*d-r;x.push(E,-M,0),S.push(0,0,1),p.push(T/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let T=M+c*f,E=M+c*(f+1),R=M+1+c*(f+1),b=M+1+c*f;m.push(T,E,b),m.push(E,R,b)}this.setIndex(m),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(S,3)),this.setAttribute("uv",new Gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dl(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=ni(i[t]);for(let s in n)e[s]=n[s]}return e}function dl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var jl={clone:ni,merge:Tt},uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uh,this.fragmentShader=dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ni(e.uniforms),this.uniformsGroups=hh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var or=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lr=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Fn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ha,endingEnd:Ha}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wa:r=e,o=2*t-n;break;case Xa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wa:a=e,l=2*n-t;break;case Xa:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),S=x*x,p=S*x,f=-h*p+2*h*S-h*x,M=(1+h)*p+(-1.5-2*h)*S+(-.5+h)*x+1,T=(-1-m)*p+(1.5+m)*S+.5*x,E=m*p-m*S;for(let R=0;R!==o;++R)r[R]=f*a[u+R]+M*a[c+R]+T*a[l+R]+E*a[d+R];return r}},hr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ur=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dr=class extends Fn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let S=(n-t)/(s-t),p=1-S;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*S;return r}let m=o*2,x=e-1;for(let S=0;S!==o;++S){let p=a[c+S],f=a[l+S],M=x*m+S*2,T=h[M],E=h[M+1],R=e*m+S*2,b=d[R],I=d[R+1],_=(n-t)/(s-t),A,N,w,F,H;for(let X=0;X<8;X++){A=_*_,N=A*_,w=1-_,F=w*w,H=F*w;let V=H*t+3*F*_*T+3*w*A*b+N*s-n;if(Math.abs(V)<1e-10)break;let z=3*F*(T-t)+6*w*_*(b-T)+3*A*(s-b);if(Math.abs(z)<1e-10)break;_=_-V/z,_=Math.max(0,Math.min(1,_))}r[S]=H*p+3*F*_*E+3*w*A*I+N*f}return r}},Bt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Bi:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Bs:t=this.InterpolantFactoryMethodSmooth;break;case Ga:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bi;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Bs;case this.InterpolantFactoryMethodBezier:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wc(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bs,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let x=0;x!==n;++x){let S=t[d+x];if(S!==t[h+x]||S!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bt.prototype.ValueTypeName="";Bt.prototype.TimeBufferType=Float32Array;Bt.prototype.ValueBufferType=Float32Array;Bt.prototype.DefaultInterpolation=Ks;var On=class extends Bt{constructor(e,t,n){super(e,t,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Bi;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Bt{constructor(e,t,n,s){super(e,t,n,s)}};fr.prototype.ValueTypeName="color";var pr=class extends Bt{constructor(e,t,n,s){super(e,t,n,s)}};pr.prototype.ValueTypeName="number";var mr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ki=class extends Bt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mr(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Bt{constructor(e,t,n){super(e,t,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Bi;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Bt{constructor(e,t,n,s){super(e,t,n,s)}};gr.prototype.ValueTypeName="vector";var zs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fl(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _r=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ec=new _r,Ai=class{constructor(e){this.manager=e!==void 0?e:ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi=new WeakMap,xr=class extends Ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=gi.get(a);d===void 0&&(d=[],gi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=yi("img");function l(){u(),t&&t(this);let d=gi.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}gi.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),zs.remove(`image:${e}`);let h=gi.get(this)||[];for(let m=0;m<h.length;m++){let x=h[m];x.onError&&x.onError(d)}gi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zs.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Qi=class extends Ai{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,a=new xr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Fs=new k,Os=new on,tn=new k,ji=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Zt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fs,Os,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Os,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Fs,Os,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Os,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pn=new k,pl=new qe,ml=new qe,Et=class extends ji{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,pl,ml),t.subVectors(ml,pl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var es=class extends ji{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _i=-90,xi=1,vr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Et(_i,xi,e,t);s.layers=this.layers,this.add(s);let r=new Et(_i,xi,e,t);r.layers=this.layers,this.add(r);let a=new Et(_i,xi,e,t);a.layers=this.layers,this.add(a);let o=new Et(_i,xi,e,t);o.layers=this.layers,this.add(o);let l=new Et(_i,xi,e,t);l.layers=this.layers,this.add(l);let c=new Et(_i,xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},yr=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yo="\\[\\]\\.:\\/",fh=new RegExp("["+yo+"]","g"),Mo="[^"+yo+"]",ph="[^"+yo.replace("\\.","")+"]",mh=/((?:WC+[\/:])*)/.source.replace("WC",Mo),gh=/(WCOD+)?/.source.replace("WCOD",ph),_h=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mo),xh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mo),vh=new RegExp("^"+mh+gh+_h+xh+"$"),yh=["material","materials","bones","map"],Za=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fh,"")}static parseTrackName(e){let t=vh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Za;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vm=new Float32Array(1);var wo=class wo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wo.prototype.isMatrix2=!0;var Ja=wo;function So(i,e,t,n){let s=Mh(n);switch(t){case fo:return i*e;case mo:return i*e/s.components*s.byteLength;case Cr:return i*e/s.components*s.byteLength;case Gn:return i*e*2/s.components*s.byteLength;case Rr:return i*e*2/s.components*s.byteLength;case po:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case Ir:return i*e*4/s.components*s.byteLength;case rs:case as:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case os:case ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lr:case Nr:return Math.max(i,16)*Math.max(e,8)/4;case Pr:case Dr:return Math.max(i,8)*Math.max(e,8)/2;case Ur:case Fr:case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case cs:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $r:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sa:case ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hs:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mh(i){switch(i){case zt:case lo:return{byteLength:1,components:1};case Ci:case co:case un:return{byteLength:2,components:1};case Ar:case wr:return{byteLength:2,components:4};case $t:case Tr:case Kt:return{byteLength:4,components:1};case ho:case uo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function bc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bh(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<d.length;m++){let x=d[h],S=d[m];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++h,d[h]=S)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){let S=d[m];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Th=`#ifdef USE_ALPHAHASH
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
#endif`,Ah=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ch=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ih=`#ifdef USE_AOMAP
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
#endif`,Ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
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
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oh=`#ifdef USE_IRIDESCENCE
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
#endif`,Bh=`#ifdef USE_BUMPMAP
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
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Zh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,au=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uu=`#ifdef USE_GRADIENTMAP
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
}`,du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,gu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Su=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,bu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Au=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ru=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nu=`#if defined( USE_POINTS_UV )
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
#endif`,Uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`#ifdef USE_MORPHTARGETS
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
#endif`,ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yu=`#ifdef USE_NORMALMAP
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
#endif`,Zu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ju=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,od=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,hd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ud=`#ifdef USE_SKINNING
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
#endif`,dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,md=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_d=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xd=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vd=`#ifdef USE_TRANSMISSION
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Td=`uniform sampler2D t2D;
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`#include <common>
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
}`,Pd=`#if DEPTH_PACKING == 3200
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
}`,Ld=`#define DISTANCE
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
}`,Dd=`#define DISTANCE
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
void main () {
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,zd=`uniform vec3 diffuse;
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
}`,Vd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Gd=`#define MATCAP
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
}`,Hd=`#define MATCAP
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
}`,Wd=`#define NORMAL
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
}`,Xd=`#define NORMAL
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
}`,qd=`#define PHONG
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
}`,Yd=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Zd=`#define STANDARD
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
}`,Jd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,$d=`#define TOON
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
}`,Kd=`#define TOON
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
}`,Qd=`uniform float size;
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
}`,jd=`uniform vec3 diffuse;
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
}`,ef=`#include <common>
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
}`,tf=`uniform vec3 color;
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
}`,nf=`uniform float rotation;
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
}`,sf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Eh,alphahash_pars_fragment:Th,alphamap_fragment:Ah,alphamap_pars_fragment:wh,alphatest_fragment:Ch,alphatest_pars_fragment:Rh,aomap_fragment:Ih,aomap_pars_fragment:Ph,batching_pars_vertex:Lh,batching_vertex:Dh,begin_vertex:Nh,beginnormal_vertex:Uh,bsdfs:Fh,iridescence_fragment:Oh,bumpmap_pars_fragment:Bh,clipping_planes_fragment:zh,clipping_planes_pars_fragment:Vh,clipping_planes_pars_vertex:kh,clipping_planes_vertex:Gh,color_fragment:Hh,color_pars_fragment:Wh,color_pars_vertex:Xh,color_vertex:qh,common:Yh,cube_uv_reflection_fragment:Zh,defaultnormal_vertex:Jh,displacementmap_pars_vertex:$h,displacementmap_vertex:Kh,emissivemap_fragment:Qh,emissivemap_pars_fragment:jh,colorspace_fragment:eu,colorspace_pars_fragment:tu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:su,envmap_pars_vertex:ru,envmap_physical_pars_fragment:gu,envmap_vertex:au,fog_vertex:ou,fog_pars_vertex:lu,fog_fragment:cu,fog_pars_fragment:hu,gradientmap_pars_fragment:uu,lightmap_pars_fragment:du,lights_lambert_fragment:fu,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:_u,lights_toon_pars_fragment:xu,lights_phong_fragment:vu,lights_phong_pars_fragment:yu,lights_physical_fragment:Mu,lights_physical_pars_fragment:Su,lights_fragment_begin:bu,lights_fragment_maps:Eu,lights_fragment_end:Tu,lightprobes_pars_fragment:Au,logdepthbuf_fragment:wu,logdepthbuf_pars_fragment:Cu,logdepthbuf_pars_vertex:Ru,logdepthbuf_vertex:Iu,map_fragment:Pu,map_pars_fragment:Lu,map_particle_fragment:Du,map_particle_pars_fragment:Nu,metalnessmap_fragment:Uu,metalnessmap_pars_fragment:Fu,morphinstance_vertex:Ou,morphcolor_vertex:Bu,morphnormal_vertex:zu,morphtarget_pars_vertex:Vu,morphtarget_vertex:ku,normal_fragment_begin:Gu,normal_fragment_maps:Hu,normal_pars_fragment:Wu,normal_pars_vertex:Xu,normal_vertex:qu,normalmap_pars_fragment:Yu,clearcoat_normal_fragment_begin:Zu,clearcoat_normal_fragment_maps:Ju,clearcoat_pars_fragment:$u,iridescence_pars_fragment:Ku,opaque_fragment:Qu,packing:ju,premultiplied_alpha_fragment:ed,project_vertex:td,dithering_fragment:nd,dithering_pars_fragment:id,roughnessmap_fragment:sd,roughnessmap_pars_fragment:rd,shadowmap_pars_fragment:ad,shadowmap_pars_vertex:od,shadowmap_vertex:ld,shadowmask_pars_fragment:cd,skinbase_vertex:hd,skinning_pars_vertex:ud,skinning_vertex:dd,skinnormal_vertex:fd,specularmap_fragment:pd,specularmap_pars_fragment:md,tonemapping_fragment:gd,tonemapping_pars_fragment:_d,transmission_fragment:xd,transmission_pars_fragment:vd,uv_pars_fragment:yd,uv_pars_vertex:Md,uv_vertex:Sd,worldpos_vertex:bd,background_vert:Ed,background_frag:Td,backgroundCube_vert:Ad,backgroundCube_frag:wd,cube_vert:Cd,cube_frag:Rd,depth_vert:Id,depth_frag:Pd,distance_vert:Ld,distance_frag:Dd,equirect_vert:Nd,equirect_frag:Ud,linedashed_vert:Fd,linedashed_frag:Od,meshbasic_vert:Bd,meshbasic_frag:zd,meshlambert_vert:Vd,meshlambert_frag:kd,meshmatcap_vert:Gd,meshmatcap_frag:Hd,meshnormal_vert:Wd,meshnormal_frag:Xd,meshphong_vert:qd,meshphong_frag:Yd,meshphysical_vert:Zd,meshphysical_frag:Jd,meshtoon_vert:$d,meshtoon_frag:Kd,points_vert:Qd,points_frag:jd,shadow_vert:ef,shadow_frag:tf,sprite_vert:nf,sprite_frag:sf},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},fn={basic:{uniforms:Tt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Tt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Tt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Tt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Tt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Tt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Tt([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Tt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Tt([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Tt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Tt([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Tt([ue.common,ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Tt([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};fn.physical={uniforms:Tt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ca={r:0,b:0,g:0},rf=new pt,Ec=new Ne;Ec.set(-1,0,0,0,1,0,0,0,1);function af(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function m(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let E=M.backgroundBlurriness>0;T=e.get(T,E)}return T}function x(M){let T=!1,E=m(M);E===null?p(a,o):E&&E.isColor&&(p(E,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,T){let E=m(T);E&&(E.isCubeTexture||E.mapping===is)?(c===void 0&&(c=new Lt(new Ti(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:ni(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rf.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ec),c.material.toneMapped=ke.getTransfer(E.colorSpace)!==$e,(u!==E||d!==E.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Lt(new ei(2,2),new Rt({name:"BackgroundMaterial",uniforms:ni(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ke.getTransfer(E.colorSpace)!==$e,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,T){M.getRGB(ca,vo(i)),t.buffers.color.setClear(ca.r,ca.g,ca.b,T,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:x,addToRenderList:S,dispose:f}}function of(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,F,H,X,D){let V=!1,z=d(w,X,H,F);r!==z&&(r=z,c(r.object)),V=m(w,X,H,D),V&&x(w,X,H,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,E(w,F,H,X),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,F,H,X){let D=X.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let z=w.isInstancedMesh===!0?w.id:0,Q=V[z];Q===void 0&&(Q={},V[z]=Q);let j=Q[H.id];j===void 0&&(j={},Q[H.id]=j);let ce=j[D];return ce===void 0&&(ce=h(l()),j[D]=ce),ce}function h(w){let F=[],H=[],X=[];for(let D=0;D<t;D++)F[D]=0,H[D]=0,X[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:X,object:w,attributes:{},index:null}}function m(w,F,H,X){let D=r.attributes,V=F.attributes,z=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let ve=D[j],Se=V[j];if(Se===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==X}function x(w,F,H,X){let D={},V=F.attributes,z=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let ve=V[j];ve===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),D[j]=Se,z++}r.attributes=D,r.attributesNum=z,r.index=X}function S(){let w=r.newAttributes;for(let F=0,H=w.length;F<H;F++)w[F]=0}function p(w){f(w,0)}function f(w,F){let H=r.newAttributes,X=r.enabledAttributes,D=r.attributeDivisors;H[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),D[w]!==F&&(i.vertexAttribDivisor(w,F),D[w]=F)}function M(){let w=r.newAttributes,F=r.enabledAttributes;for(let H=0,X=F.length;H<X;H++)F[H]!==w[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function T(w,F,H,X,D,V,z){z===!0?i.vertexAttribIPointer(w,F,H,D,V):i.vertexAttribPointer(w,F,H,X,D,V)}function E(w,F,H,X){S();let D=X.attributes,V=H.getAttributes(),z=F.defaultAttributeValues;for(let Q in V){let j=V[Q];if(j.location>=0){let ce=D[Q];if(ce===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),ce!==void 0){let ve=ce.normalized,Se=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;let Je=Ge.buffer,Re=Ge.type,Y=Ge.bytesPerElement,le=Re===i.INT||Re===i.UNSIGNED_INT||ce.gpuType===Tr;if(ce.isInterleavedBufferAttribute){let ie=ce.data,Ae=ie.stride,Pe=ce.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<j.locationSize;we++)f(j.location+we,ie.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<j.locationSize;we++)p(j.location+we);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let we=0;we<j.locationSize;we++)T(j.location+we,Se/j.locationSize,Re,ve,Ae*Y,(Pe+Se/j.locationSize*we)*Y,le)}else{if(ce.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)f(j.location+ie,ce.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ie=0;ie<j.locationSize;ie++)T(j.location+ie,Se/j.locationSize,Re,ve,Se*Y,Se/j.locationSize*ie*Y,le)}}else if(z!==void 0){let ve=z[Q];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(j.location,ve);break;case 3:i.vertexAttrib3fv(j.location,ve);break;case 4:i.vertexAttrib4fv(j.location,ve);break;default:i.vertexAttrib1fv(j.location,ve)}}}}M()}function R(){A();for(let w in n){let F=n[w];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let F=n[w.id];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[w.id]}function I(w){for(let F in n){let H=n[F];for(let X in H){let D=H[X];if(D[w.id]===void 0)continue;let V=D[w.id];for(let z in V)u(V[z].object),delete V[z];delete D[w.id]}}}function _(w){for(let F in n){let H=n[F],X=w.isInstancedMesh===!0?w.id:0,D=H[X];if(D!==void 0){for(let V in D){let z=D[V];for(let Q in z)u(z[Q].object),delete z[Q];delete D[V]}delete H[X],Object.keys(H).length===0&&delete n[F]}}}function A(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:I,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function lf(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Wt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let _=I===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==zt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kt&&!_)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:b}}function hf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new nn,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let x=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,T=M*4,E=f.clippingState||null;l.value=E,E=u(x,h,T,m);for(let R=0;R!==T;++R)E[R]=t[R];f.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,x){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let f=m+S*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,E=m;T!==S;++T,E+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Hn=4,tc=[.125,.215,.35,.446,.526,.582],ii=20,uf=256,ds=new es,nc=new Ze,Co=null,Ro=0,Io=0,Po=!1,df=new k,ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=df}=r;Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Co,Ro,Io),this._renderer.xr.enabled=Po,e.scissorTest=!1,Ii(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zn||e.mapping===ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:un,format:Wt,colorSpace:zi,depthBuffer:!1},s=ic(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ff(r)),this._blurMaterial=mf(r,e,t),this._ggxMaterial=pf(r,e,t)}return s}_compileMaterial(e){let t=new Lt(new ln,e);this._renderer.compile(t,ds)}_sceneToCubeUV(e,t,n,s,r){let l=new Et(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,m=d.toneMapping;d.getClearColor(nc),d.toneMapping=Jt,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Lt(new Ti,new Yi({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,p=S.material,f=!1,M=e.background;M?M.isColor&&(p.color.copy(M),e.background=null,f=!0):(p.color.copy(nc),f=!0);for(let T=0;T<6;T++){let E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let R=this._cubeSize;Ii(s,E*R,T>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(S,l),d.render(e,l)}d.toneMapping=m,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zn||e.mapping===ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ii(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ds)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,m=d*h,{_lodMax:x}=this,S=this._sizeLods[n],p=3*S*(n>x-Hn?n-x+Hn:0),f=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,Ii(r,p,f,3*S,2*S),s.setRenderTarget(r),s.render(o,ds),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Ii(e,p,f,3*S,2*S),s.setRenderTarget(e),s.render(o,ds)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ii-1),S=r/x,p=isFinite(r)?1+Math.floor(u*S):ii;p>ii&&Ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ii}`);let f=[],M=0;for(let I=0;I<ii;++I){let _=I/S,A=Math.exp(-_*_/2);f.push(A),I===0?M+=A:I<p&&(M+=2*A)}for(let I=0;I<f.length;I++)f[I]=f[I]/M;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=x,h.mipInt.value=T-n;let E=this._sizeLods[s],R=3*E*(s>T-Hn?s-T+Hn:0),b=4*(this._cubeSize-E);Ii(t,R,b,3*E,2*E),l.setRenderTarget(t),l.render(d,ds)}};function ff(i){let e=[],t=[],n=[],s=i,r=i-Hn+1+tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Hn?l=tc[a-i+Hn-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,S=3,p=2,f=1,M=new Float32Array(S*x*m),T=new Float32Array(p*x*m),E=new Float32Array(f*x*m);for(let b=0;b<m;b++){let I=b%3*2/3-1,_=b>2?0:-1,A=[I,_,0,I+2/3,_,0,I+2/3,_+1,0,I,_,0,I+2/3,_+1,0,I,_+1,0];M.set(A,S*x*b),T.set(h,p*x*b);let N=[b,b,b,b,b,b];E.set(N,f*x*b)}let R=new ln;R.setAttribute("position",new Ft(M,S)),R.setAttribute("uv",new Ft(T,p)),R.setAttribute("faceIndex",new Ft(E,f)),n.push(new Lt(R,null)),s>Hn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ic(i,e,t){let n=new Ot(i,e,t);return n.texture.mapping=is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ii(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pf(i,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:uf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function mf(i,e,t){let n=new Float32Array(ii),s=new k(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function sc(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function rc(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function pa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var da=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ji(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:hn});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=gt),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function gf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Sr||m===br)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let S=new da(x.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,x=m===Sr||m===br,S=m===zn||m===ti;if(x||S){let p=t.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new ua(i)),p=x?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return x&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new ua(i)),p=x?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===Sr?h.mapping=zn:m===br&&(h.mapping=ti),h}function l(h){let m=0,x=6;for(let S=0;S<x;S++)h[S]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _f(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function xf(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function c(d){let h=[],m=d.index,x=d.attributes.position,S=0;if(x===void 0)return;if(m!==null){let M=m.array;S=m.version;for(let T=0,E=M.length;T<E;T+=3){let R=M[T+0],b=M[T+1],I=M[T+2];h.push(R,b,b,I,I,R)}}else{let M=x.array;S=x.version;for(let T=0,E=M.length/3-1;T<E;T+=3){let R=T+0,b=T+1,I=T+2;h.push(R,b,b,I,I,R)}}let p=new(x.count>=65535?qi:Xi)(h,1);p.version=S;let f=r.get(d);f&&e.remove(f),r.set(d,p)}function u(d){let h=r.get(d);if(h){let m=d.index;m!==null&&h.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function vf(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let S=0;for(let p=0;p<m;p++)S+=h[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mf(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let A=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;m===!0&&(T=1),x===!0&&(T=2),S===!0&&(T=3);let E=o.attributes.position.count*T,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*R*4*d),I=new Gi(b,E,R,d);I.type=Kt,I.needsUpdate=!0;let _=T*4;for(let N=0;N<d;N++){let w=p[N],F=f[N],H=M[N],X=E*R*4*N;for(let D=0;D<w.count;D++){let V=D*_;m===!0&&(s.fromBufferAttribute(w,D),b[X+V+0]=s.x,b[X+V+1]=s.y,b[X+V+2]=s.z,b[X+V+3]=0),x===!0&&(s.fromBufferAttribute(F,D),b[X+V+4]=s.x,b[X+V+5]=s.y,b[X+V+6]=s.z,b[X+V+7]=0),S===!0&&(s.fromBufferAttribute(H,D),b[X+V+8]=s.x,b[X+V+9]=s.y,b[X+V+10]=s.z,b[X+V+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:I,size:new qe(E,R)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Sf(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var bf={[to]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[ns]:"ACES_FILMIC_TONE_MAPPING",[ro]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[so]:"CUSTOM_TONE_MAPPING"};function Ef(i,e,t,n,s){let r=new Ot(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Sn(e,t):void 0}),a=new Ot(e,t,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=new ln;o.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let l=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Lt(o,l),u=new es(-1,1,1,-1,0,1),d=null,h=null,m=!1,x,S=null,p=[],f=!1;this.setSize=function(M,T){r.setSize(M,T),a.setSize(M,T);for(let E=0;E<p.length;E++){let R=p[E];R.setSize&&R.setSize(M,T)}},this.setEffects=function(M){p=M,f=p.length>0&&p[0].isRenderPass===!0;let T=r.width,E=r.height;for(let R=0;R<p.length;R++){let b=p[R];b.setSize&&b.setSize(T,E)}},this.begin=function(M,T){if(m||M.toneMapping===Jt&&p.length===0)return!1;if(S=T,T!==null){let E=T.width,R=T.height;(r.width!==E||r.height!==R)&&this.setSize(E,R)}return f===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=Jt,!0},this.hasRenderPass=function(){return f},this.end=function(M,T){M.toneMapping=x,m=!0;let E=r,R=a;for(let b=0;b<p.length;b++){let I=p[b];if(I.enabled!==!1&&(I.render(M,R,E,T),I.needsSwap!==!1)){let _=E;E=R,R=_}}if(d!==M.outputColorSpace||h!==M.toneMapping){d=M.outputColorSpace,h=M.toneMapping,l.defines={},ke.getTransfer(d)===$e&&(l.defines.SRGB_TRANSFER="");let b=bf[h];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(S),M.render(c,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Tc=new Ct,No=new Sn(1,1),Ac=new Gi,wc=new nr,Cc=new Ji,ac=[],oc=[],lc=new Float32Array(16),cc=new Float32Array(9),hc=new Float32Array(4);function Li(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ac[s];if(r===void 0&&(r=new Float32Array(s),ac[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ma(i,e){let t=oc[e];t===void 0&&(t=new Int32Array(e),oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Af(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function wf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Cf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Rf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;hc.set(n),i.uniformMatrix2fv(this.addr,!1,hc),xt(t,n)}}function If(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;cc.set(n),i.uniformMatrix3fv(this.addr,!1,cc),xt(t,n)}}function Pf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;lc.set(n),i.uniformMatrix4fv(this.addr,!1,lc),xt(t,n)}}function Lf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Df(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Nf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Uf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function Ff(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Of(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Bf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function zf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Vf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(No.compareFunction=t.isReversedDepthBuffer()?la:oa,r=No):r=Tc,t.setTexture2D(e||r,s)}function kf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wc,s)}function Gf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cc,s)}function Hf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function Wf(i){switch(i){case 5126:return Tf;case 35664:return Af;case 35665:return wf;case 35666:return Cf;case 35674:return Rf;case 35675:return If;case 35676:return Pf;case 5124:case 35670:return Lf;case 35667:case 35671:return Df;case 35668:case 35672:return Nf;case 35669:case 35673:return Uf;case 5125:return Ff;case 36294:return Of;case 36295:return Bf;case 36296:return zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Vf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Hf}}function Xf(i,e){i.uniform1fv(this.addr,e)}function qf(i,e){let t=Li(e,this.size,2);i.uniform2fv(this.addr,t)}function Yf(i,e){let t=Li(e,this.size,3);i.uniform3fv(this.addr,t)}function Zf(i,e){let t=Li(e,this.size,4);i.uniform4fv(this.addr,t)}function Jf(i,e){let t=Li(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $f(i,e){let t=Li(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kf(i,e){let t=Li(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qf(i,e){i.uniform1iv(this.addr,e)}function jf(i,e){i.uniform2iv(this.addr,e)}function ep(i,e){i.uniform3iv(this.addr,e)}function tp(i,e){i.uniform4iv(this.addr,e)}function np(i,e){i.uniform1uiv(this.addr,e)}function ip(i,e){i.uniform2uiv(this.addr,e)}function sp(i,e){i.uniform3uiv(this.addr,e)}function rp(i,e){i.uniform4uiv(this.addr,e)}function ap(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=No:a=Tc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function op(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wc,r[a])}function lp(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cc,r[a])}function cp(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ac,r[a])}function hp(i){switch(i){case 5126:return Xf;case 35664:return qf;case 35665:return Yf;case 35666:return Zf;case 35674:return Jf;case 35675:return $f;case 35676:return Kf;case 5124:case 35670:return Qf;case 35667:case 35671:return jf;case 35668:case 35672:return ep;case 35669:case 35673:return tp;case 5125:return np;case 36294:return ip;case 36295:return sp;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}var Uo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wf(t.type)}},Fo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hp(t.type)}},Oo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lo=/(\w+)(\])?(\[|\.)?/g;function uc(i,e){i.seq.push(e),i.map[e.id]=e}function up(i,e,t){let n=i.name,s=n.length;for(Lo.lastIndex=0;;){let r=Lo.exec(n),a=Lo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uc(t,c===void 0?new Uo(o,i,e):new Fo(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Oo(o),uc(t,d)),t=d}}}var Pi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);up(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dp=37297,fp=0;function pp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fc=new Ne;function mp(i){ke._getMatrix(fc,ke.workingColorSpace,i);let e=`mat3( ${fc.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(i)){case Vi:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pp(i.getShaderSource(e),o)}else return r}function gp(i,e){let t=mp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var _p={[to]:"Linear",[no]:"Reinhard",[io]:"Cineon",[ns]:"ACESFilmic",[ro]:"AgX",[ao]:"Neutral",[so]:"Custom"};function xp(i,e){let t=_p[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ha=new k;function vp(){ke.getLuminanceCoefficients(ha);let i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Mp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ps(i){return i!==""}function mc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(i){return i.replace(bp,Tp)}var Ep=new Map;function Tp(i,e){let t=Be[e];if(t===void 0){let n=Ep.get(e);if(n!==void 0)t=Be[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bo(t)}var Ap=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Ap,wp)}function wp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Cp={[ts]:"SHADOWMAP_TYPE_PCF",[wi]:"SHADOWMAP_TYPE_VSM"};function Rp(i){return Cp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ip={[zn]:"ENVMAP_TYPE_CUBE",[ti]:"ENVMAP_TYPE_CUBE",[is]:"ENVMAP_TYPE_CUBE_UV"};function Pp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ip[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Lp={[ti]:"ENVMAP_MODE_REFRACTION"};function Dp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Np={[eo]:"ENVMAP_BLENDING_MULTIPLY",[Ol]:"ENVMAP_BLENDING_MIX",[Bl]:"ENVMAP_BLENDING_ADD"};function Up(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Np[i.combine]||"ENVMAP_BLENDING_NONE"}function Fp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Op(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Rp(t),c=Pp(t),u=Dp(t),d=Up(t),h=Fp(t),m=yp(t),x=Mp(r),S=s.createProgram(),p,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ps).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(p=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jt?"#define TONE_MAPPING":"",t.toneMapping!==Jt?Be.tonemapping_pars_fragment:"",t.toneMapping!==Jt?xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,gp("linearToOutputTexel",t.outputColorSpace),vp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),a=Bo(a),a=mc(a,t),a=gc(a,t),o=Bo(o),o=mc(o,t),o=gc(o,t),a=_c(a),o=_c(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===_o?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=M+p+a,E=M+f+o,R=dc(s,s.VERTEX_SHADER,T),b=dc(s,s.FRAGMENT_SHADER,E);s.attachShader(S,R),s.attachShader(S,b),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function I(w){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(S)||"",H=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(b)||"",D=F.trim(),V=H.trim(),z=X.trim(),Q=!0,j=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,R,b);else{let ce=pc(s,R,"vertex"),ve=pc(s,b,"fragment");Ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+ce+`
`+ve)}else D!==""?Ce("WebGLProgram: Program Info Log:",D):(V===""||z==="")&&(j=!1);j&&(w.diagnostics={runnable:Q,programLog:D,vertexShader:{log:V,prefix:p},fragmentShader:{log:z,prefix:f}})}s.deleteShader(R),s.deleteShader(b),_=new Pi(s,S),A=Sp(s,S)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(S,dp)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fp++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=R,this.fragmentShader=b,this}var Bp=0,zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vo(e),t.set(e,n)),n}},Vo=class{constructor(e){this.id=Bp++,this.code=e,this.usedTimes=0}};function zp(i){return i===Gn||i===cs||i===hs}function Vp(i,e,t,n,s,r){let a=new Hi,o=new zo,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,A,N,w,F,H){let X=w.fog,D=F.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||V,z),j=Q&&Q.mapping===is?Q.image.height:null,ce=m[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Ce("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let ve=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Se=ve!==void 0?ve.length:0,Ge=0;D.morphAttributes.position!==void 0&&(Ge=1),D.morphAttributes.normal!==void 0&&(Ge=2),D.morphAttributes.color!==void 0&&(Ge=3);let Je,Re,Y,le;if(ce){let Ue=fn[ce];Je=Ue.vertexShader,Re=Ue.fragmentShader}else Je=_.vertexShader,Re=_.fragmentShader,o.update(_),Y=o.getVertexShaderID(_),le=o.getFragmentShaderID(_);let ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,se=!!_.map,ye=!!_.matcap,We=!!Q,je=!!_.aoMap,Le=!!_.lightMap,at=!!_.bumpMap,nt=!!_.normalMap,At=!!_.displacementMap,P=!!_.emissiveMap,mt=!!_.metalnessMap,Ve=!!_.roughnessMap,it=_.anisotropy>0,he=_.clearcoat>0,ot=_.dispersion>0,y=_.iridescence>0,g=_.sheen>0,U=_.transmission>0,Z=it&&!!_.anisotropyMap,K=he&&!!_.clearcoatMap,ee=he&&!!_.clearcoatNormalMap,oe=he&&!!_.clearcoatRoughnessMap,W=y&&!!_.iridescenceMap,J=y&&!!_.iridescenceThicknessMap,pe=g&&!!_.sheenColorMap,_e=g&&!!_.sheenRoughnessMap,re=!!_.specularMap,te=!!_.specularColorMap,De=!!_.specularIntensityMap,Oe=U&&!!_.transmissionMap,Ye=U&&!!_.thicknessMap,C=!!_.gradientMap,ne=!!_.alphaMap,q=_.alphaTest>0,me=!!_.alphaHash,ae=!!_.extensions,$=Jt;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&($=i.toneMapping);let be={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:Re,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:ye,envMap:We,envMapMode:We&&Q.mapping,envMapCubeUVHeight:j,aoMap:je,lightMap:Le,bumpMap:at,normalMap:nt,displacementMap:At,emissiveMap:P,normalMapObjectSpace:nt&&_.normalMapType===kl,normalMapTangentSpace:nt&&_.normalMapType===go,packedNormalMap:nt&&_.normalMapType===go&&zp(_.normalMap.format),metalnessMap:mt,roughnessMap:Ve,anisotropy:it,anisotropyMap:Z,clearcoat:he,clearcoatMap:K,clearcoatNormalMap:ee,clearcoatRoughnessMap:oe,dispersion:ot,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:J,sheen:g,sheenColorMap:pe,sheenRoughnessMap:_e,specularMap:re,specularColorMap:te,specularIntensityMap:De,transmission:U,transmissionMap:Oe,thicknessMap:Ye,gradientMap:C,opaque:_.transparent===!1&&_.blending===Kn&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:me,combine:_.combine,mapUv:se&&x(_.map.channel),aoMapUv:je&&x(_.aoMap.channel),lightMapUv:Le&&x(_.lightMap.channel),bumpMapUv:at&&x(_.bumpMap.channel),normalMapUv:nt&&x(_.normalMap.channel),displacementMapUv:At&&x(_.displacementMap.channel),emissiveMapUv:P&&x(_.emissiveMap.channel),metalnessMapUv:mt&&x(_.metalnessMap.channel),roughnessMapUv:Ve&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:K&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(_.sheenRoughnessMap.channel),specularMapUv:re&&x(_.specularMap.channel),specularColorMapUv:te&&x(_.specularColorMap.channel),specularIntensityMapUv:De&&x(_.specularIntensityMap.channel),transmissionMapUv:Oe&&x(_.transmissionMap.channel),thicknessMapUv:Ye&&x(_.thicknessMap.channel),alphaMapUv:ne&&x(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(nt||it),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(se||ne),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:P&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===It,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)A.push(N),A.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(f(A,_),M(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function f(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function M(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function T(_){let A=m[_.type],N;if(A){let w=fn[A];N=jl.clone(w.uniforms)}else N=_.uniforms;return N}function E(_,A){let N=u.get(A);return N!==void 0?++N.usedTimes:(N=new Op(i,A,_,s),c.push(N),u.set(A,N)),N}function R(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function I(){o.dispose()}return{getParameters:S,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:I}}function kp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,S,p,f){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:p,group:f},i[e]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=x,M.materialVariant=a(h),M.groupOrder=S,M.renderOrder=h.renderOrder,M.z=p,M.group=f),e++,M}function l(h,m,x,S,p,f){let M=o(h,m,x,S,p,f);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):t.push(M)}function c(h,m,x,S,p,f){let M=o(h,m,x,S,p,f);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,m){t.length>1&&t.sort(h||Gp),n.length>1&&n.sort(m||vc),s.length>1&&s.sort(m||vc)}function d(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Hp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yc,i.set(n,[a])):s>=r.length?(a=new yc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Xp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qp=0;function Yp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zp(i){let e=new Wp,t=Xp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new pt,a=new pt;function o(c){let u=0,d=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,x=0,S=0,p=0,f=0,M=0,T=0,E=0,R=0,b=0,I=0;c.sort(Yp);for(let A=0,N=c.length;A<N;A++){let w=c[A],F=w.color,H=w.intensity,X=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Gn?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=F.r*H,d+=F.g*H,h+=F.b*H;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],H);I++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,Q=t.get(w);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=V,m++}else if(w.isSpotLight){let V=e.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[S]=V;let z=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,z.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[S]=z.matrix,w.castShadow){let Q=t.get(w);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=D,E++}S++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=V,p++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let z=w.shadow,Q=t.get(w);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,Q.shadowCameraNear=z.camera.near,Q.shadowCameraFar=z.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=D,n.pointShadowMatrix[x]=w.shadow.matrix,T++}n.point[x]=V,x++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(H),V.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[f]=V,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==m||_.pointLength!==x||_.spotLength!==S||_.rectAreaLength!==p||_.hemiLength!==f||_.numDirectionalShadows!==M||_.numPointShadows!==T||_.numSpotShadows!==E||_.numSpotMaps!==R||_.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=p,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,_.directionalLength=m,_.pointLength=x,_.spotLength=S,_.rectAreaLength=p,_.hemiLength=f,_.numDirectionalShadows=M,_.numPointShadows=T,_.numSpotShadows=E,_.numSpotMaps=R,_.numLightProbes=I,n.version=qp++)}function l(c,u){let d=0,h=0,m=0,x=0,S=0,p=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let T=c[f];if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(T.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),h++}else if(T.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),S++}}}return{setup:o,setupView:l,state:n}}function Mc(i){let e=new Zp(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Jp(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mc(i),e.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kp=`uniform sampler2D shadow_pass;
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
}`,Qp=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],jp=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Sc=new pt,fs=new k,Do=new k;function em(i,e,t){let n=new Zi,s=new qe,r=new qe,a=new ct,o=new or,l=new lr,c={},u=t.maxTextureSize,d={[Mn]:It,[It]:Mn,[cn]:cn},h=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:$p,fragmentShader:Kp}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new ln;x.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Lt(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let f=this.type;this.render=function(b,I,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===xl&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ts);let A=i.getRenderTarget(),N=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=f!==this.type;H&&I.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(D=>D.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,D=b.length;X<D;X++){let V=b[X],z=V.shadow;if(z===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wi){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ot(s.x,s.y,{format:Gn,type:un,minFilter:gt,magFilter:gt,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Sn(s.x,s.y,Kt),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=rn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else V.isPointLight?(z.map=new da(s.x),z.map.depthTexture=new rr(s.x,$t)):(z.map=new Ot(s.x,s.y),z.map.depthTexture=new Sn(s.x,s.y,$t)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=rn,this.type===ts?(z.map.depthTexture.compareFunction=j?la:oa,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}let ce=z.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<ce;ve++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(z.map),i.clear());let Se=z.getViewport(ve);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),F.viewport(a)}if(V.isPointLight){let Se=z.camera,Ge=z.matrix,Je=V.distance||Se.far;Je!==Se.far&&(Se.far=Je,Se.updateProjectionMatrix()),fs.setFromMatrixPosition(V.matrixWorld),Se.position.copy(fs),Do.copy(Se.position),Do.add(Qp[ve]),Se.up.copy(jp[ve]),Se.lookAt(Do),Se.updateMatrixWorld(),Ge.makeTranslation(-fs.x,-fs.y,-fs.z),Sc.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Sc,Se.coordinateSystem,Se.reversedDepth)}else z.updateMatrices(V);n=z.getFrustum(),E(I,_,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===wi&&M(z,_),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(A,N,w)};function M(b,I){let _=e.update(S);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ot(s.x,s.y,{format:Gn,type:un})),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(I,null,_,h,S,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(I,null,_,m,S,null)}function T(b,I,_,A){let N=null,w=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)N=w;else if(N=_.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=N.uuid,H=I.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let D=X[H];D===void 0&&(D=N.clone(),X[H]=D,I.addEventListener("dispose",R)),N=D}if(N.visible=I.visible,N.wireframe=I.wireframe,A===wi?N.side=I.shadowSide!==null?I.shadowSide:I.side:N.side=I.shadowSide!==null?I.shadowSide:d[I.side],N.alphaMap=I.alphaMap,N.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,N.map=I.map,N.clipShadows=I.clipShadows,N.clippingPlanes=I.clippingPlanes,N.clipIntersection=I.clipIntersection,N.displacementMap=I.displacementMap,N.displacementScale=I.displacementScale,N.displacementBias=I.displacementBias,N.wireframeLinewidth=I.wireframeLinewidth,N.linewidth=I.linewidth,_.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let F=i.properties.get(N);F.light=_}return N}function E(b,I,_,A,N){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===wi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let H=e.update(b),X=b.material;if(Array.isArray(X)){let D=H.groups;for(let V=0,z=D.length;V<z;V++){let Q=D[V],j=X[Q.materialIndex];if(j&&j.visible){let ce=T(b,j,A,N);b.onBeforeShadow(i,b,I,_,H,ce,Q),i.renderBufferDirect(_,null,H,ce,b,Q),b.onAfterShadow(i,b,I,_,H,ce,Q)}}}else if(X.visible){let D=T(b,X,A,N);b.onBeforeShadow(i,b,I,_,H,D,null),i.renderBufferDirect(_,null,H,D,b,null),b.onAfterShadow(i,b,I,_,H,D,null)}}let F=b.children;for(let H=0,X=F.length;H<X;H++)E(F[H],I,_,A,N)}function R(b){b.target.removeEventListener("dispose",R);for(let _ in c){let A=c[_],N=b.target.uuid;N in A&&(A[N].dispose(),delete A[N])}}}function tm(i,e){function t(){let C=!1,ne=new ct,q=null,me=new ct(0,0,0,0);return{setMask:function(ae){q!==ae&&!C&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){C=ae},setClear:function(ae,$,be,Ue,ht){ht===!0&&(ae*=Ue,$*=Ue,be*=Ue),ne.set(ae,$,be,Ue),me.equals(ne)===!1&&(i.clearColor(ae,$,be,Ue),me.copy(ne))},reset:function(){C=!1,q=null,me.set(-1,0,0,0)}}}function n(){let C=!1,ne=!1,q=null,me=null,ae=null;return{setReversed:function($){if(ne!==$){let be=e.get("EXT_clip_control");$?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=$;let Ue=ae;ae=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function($){$?ie(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function($){q!==$&&!C&&(i.depthMask($),q=$)},setFunc:function($){if(ne&&($=Kl[$]),me!==$){switch($){case Gs:i.depthFunc(i.NEVER);break;case Hs:i.depthFunc(i.ALWAYS);break;case Ws:i.depthFunc(i.LESS);break;case Qn:i.depthFunc(i.LEQUAL);break;case Xs:i.depthFunc(i.EQUAL);break;case qs:i.depthFunc(i.GEQUAL);break;case Ys:i.depthFunc(i.GREATER);break;case Zs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=$}},setLocked:function($){C=$},setClear:function($){ae!==$&&(ae=$,ne&&($=1-$),i.clearDepth($))},reset:function(){C=!1,q=null,me=null,ae=null,ne=!1}}}function s(){let C=!1,ne=null,q=null,me=null,ae=null,$=null,be=null,Ue=null,ht=null;return{setTest:function(Ke){C||(Ke?ie(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!C&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,pn,jt){(q!==Ke||me!==pn||ae!==jt)&&(i.stencilFunc(Ke,pn,jt),q=Ke,me=pn,ae=jt)},setOp:function(Ke,pn,jt){($!==Ke||be!==pn||Ue!==jt)&&(i.stencilOp(Ke,pn,jt),$=Ke,be=pn,Ue=jt)},setLocked:function(Ke){C=Ke},setClear:function(Ke){ht!==Ke&&(i.clearStencil(Ke),ht=Ke)},reset:function(){C=!1,ne=null,q=null,me=null,ae=null,$=null,be=null,Ue=null,ht=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},m=new WeakMap,x=[],S=null,p=!1,f=null,M=null,T=null,E=null,R=null,b=null,I=null,_=new Ze(0,0,0),A=0,N=!1,w=null,F=null,H=null,X=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=Q>=2);let ce=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Je=new ct().fromArray(Se),Re=new ct().fromArray(Ge);function Y(C,ne,q,me){let ae=new Uint8Array(4),$=i.createTexture();i.bindTexture(C,$),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return $}let le={};le[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Qn),at(!1),nt($a),ie(i.CULL_FACE),je(hn);function ie(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ae(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Pe(C,ne){return h[C]!==ne?(i.bindFramebuffer(C,ne),h[C]=ne,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(C,ne){let q=x,me=!1;if(C){q=m.get(ne),q===void 0&&(q=[],m.set(ne,q));let ae=C.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let $=0,be=ae.length;$<be;$++)q[$]=i.COLOR_ATTACHMENT0+$;q.length=ae.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function se(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let ye={[Dn]:i.FUNC_ADD,[yl]:i.FUNC_SUBTRACT,[Ml]:i.FUNC_REVERSE_SUBTRACT};ye[Sl]=i.MIN,ye[bl]=i.MAX;let We={[El]:i.ZERO,[Tl]:i.ONE,[Al]:i.SRC_COLOR,[Vs]:i.SRC_ALPHA,[Ll]:i.SRC_ALPHA_SATURATE,[Il]:i.DST_COLOR,[Cl]:i.DST_ALPHA,[wl]:i.ONE_MINUS_SRC_COLOR,[ks]:i.ONE_MINUS_SRC_ALPHA,[Pl]:i.ONE_MINUS_DST_COLOR,[Rl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Nl]:i.ONE_MINUS_CONSTANT_COLOR,[Ul]:i.CONSTANT_ALPHA,[Fl]:i.ONE_MINUS_CONSTANT_ALPHA};function je(C,ne,q,me,ae,$,be,Ue,ht,Ke){if(C===hn){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),C!==vl){if(C!==f||Ke!==N){if((M!==Dn||R!==Dn)&&(i.blendEquation(i.FUNC_ADD),M=Dn,R=Dn),Ke)switch(C){case Kn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",C);break}else switch(C){case Kn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qa:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",C);break}T=null,E=null,b=null,I=null,_.set(0,0,0),A=0,f=C,N=Ke}return}ae=ae||ne,$=$||q,be=be||me,(ne!==M||ae!==R)&&(i.blendEquationSeparate(ye[ne],ye[ae]),M=ne,R=ae),(q!==T||me!==E||$!==b||be!==I)&&(i.blendFuncSeparate(We[q],We[me],We[$],We[be]),T=q,E=me,b=$,I=be),(Ue.equals(_)===!1||ht!==A)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ht),_.copy(Ue),A=ht),f=C,N=!1}function Le(C,ne){C.side===cn?Ae(i.CULL_FACE):ie(i.CULL_FACE);let q=C.side===It;ne&&(q=!q),at(q),C.blending===Kn&&C.transparent===!1?je(hn):je(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),P(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(C){w!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),w=C)}function nt(C){C!==gl?(ie(i.CULL_FACE),C!==F&&(C===$a?i.cullFace(i.BACK):C===_l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),F=C}function At(C){C!==H&&(z&&i.lineWidth(C),H=C)}function P(C,ne,q){C?(ie(i.POLYGON_OFFSET_FILL),(X!==ne||D!==q)&&(X=ne,D=q,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,q))):Ae(i.POLYGON_OFFSET_FILL)}function mt(C){C?ie(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Ve(C){C===void 0&&(C=i.TEXTURE0+V-1),ce!==C&&(i.activeTexture(C),ce=C)}function it(C,ne,q){q===void 0&&(ce===null?q=i.TEXTURE0+V-1:q=ce);let me=ve[q];me===void 0&&(me={type:void 0,texture:void 0},ve[q]=me),(me.type!==C||me.texture!==ne)&&(ce!==q&&(i.activeTexture(q),ce=q),i.bindTexture(C,ne||le[C]),me.type=C,me.texture=ne)}function he(){let C=ve[ce];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function g(){try{i.texSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function U(){try{i.texSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function ee(){try{i.texStorage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function oe(){try{i.texStorage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function W(){try{i.texImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function J(){try{i.texImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function pe(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function _e(C,ne){d[C]!==ne&&(i.pixelStorei(C,ne),d[C]=ne)}function re(C){Je.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Je.copy(C))}function te(C){Re.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Re.copy(C))}function De(C,ne){let q=c.get(ne);q===void 0&&(q=new WeakMap,c.set(ne,q));let me=q.get(C);me===void 0&&(me=i.getUniformBlockIndex(ne,C.name),q.set(C,me))}function Oe(C,ne){let me=c.get(ne).get(C);l.get(ne)!==me&&(i.uniformBlockBinding(ne,me,C.__bindingPointIndex),l.set(ne,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ce=null,ve={},h={},m=new WeakMap,x=[],S=null,p=!1,f=null,M=null,T=null,E=null,R=null,b=null,I=null,_=new Ze(0,0,0),A=0,N=!1,w=null,F=null,H=null,X=null,D=null,Je.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:Pe,drawBuffers:we,useProgram:se,setBlending:je,setMaterial:Le,setFlipSided:at,setCullFace:nt,setLineWidth:At,setPolygonOffset:P,setScissorTest:mt,activeTexture:Ve,bindTexture:it,unbindTexture:he,compressedTexImage2D:ot,compressedTexImage3D:y,texImage2D:W,texImage3D:J,pixelStorei:_e,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:ee,texStorage3D:oe,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:Z,compressedTexSubImage3D:K,scissor:re,viewport:te,reset:Ye}}function nm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set,h,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(y,g){return x?new OffscreenCanvas(y,g):yi("canvas")}function p(y,g,U){let Z=1,K=ot(y);if((K.width>U||K.height>U)&&(Z=U/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ee=Math.floor(Z*K.width),oe=Math.floor(Z*K.height);h===void 0&&(h=S(ee,oe));let W=g?S(ee,oe):h;return W.width=ee,W.height=oe,W.getContext("2d").drawImage(y,0,0,ee,oe),Ce("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ee+"x"+oe+")."),W}else return"data"in y&&Ce("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),y;return y}function f(y){return y.generateMipmaps}function M(y){i.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,g,U,Z,K,ee=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=g;if(g===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.R16_EXT),U===i.SHORT&&oe&&(W=oe.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),g===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.RG16_EXT),U===i.SHORT&&oe&&(W=oe.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&oe&&(W=oe.RGB16_EXT),U===i.SHORT&&oe&&(W=oe.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),g===i.RGBA){let J=ee?Vi:ke.getTransfer(K);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=J===$e?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.RGBA16_EXT),U===i.SHORT&&oe&&(W=oe.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function R(y,g){let U;return y?g===null||g===$t||g===Ri?U=i.DEPTH24_STENCIL8:g===Kt?U=i.DEPTH32F_STENCIL8:g===Ci&&(U=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===$t||g===Ri?U=i.DEPTH_COMPONENT24:g===Kt?U=i.DEPTH_COMPONENT32F:g===Ci&&(U=i.DEPTH_COMPONENT16),U}function b(y,g){return f(y)===!0||y.isFramebufferTexture&&y.minFilter!==yt&&y.minFilter!==gt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function I(y){let g=y.target;g.removeEventListener("dispose",I),A(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&d.delete(g)}function _(y){let g=y.target;g.removeEventListener("dispose",_),w(g)}function A(y){let g=n.get(y);if(g.__webglInit===void 0)return;let U=y.source,Z=m.get(U);if(Z){let K=Z[g.__cacheKey];K.usedTimes--,K.usedTimes===0&&N(y),Object.keys(Z).length===0&&m.delete(U)}n.remove(y)}function N(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let U=y.source,Z=m.get(U);delete Z[g.__cacheKey],a.memory.textures--}function w(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let K=0;K<g.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(g.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=y.textures;for(let Z=0,K=U.length;Z<K;Z++){let ee=n.get(U[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(U[Z])}n.remove(y)}let F=0;function H(){F=0}function X(){return F}function D(y){F=y}function V(){let y=F;return y>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),F+=1,y}function z(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function Q(y,g){let U=n.get(y);if(y.isVideoTexture&&it(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&U.__version!==y.version){let Z=y.image;if(Z===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(U,y,g);return}}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function j(y,g){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Ae(U,y,g);return}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function ce(y,g){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Ae(U,y,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function ve(y,g){let U=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&U.__version!==y.version){Pe(U,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let Se={[Js]:i.REPEAT,[sn]:i.CLAMP_TO_EDGE,[$s]:i.MIRRORED_REPEAT},Ge={[yt]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[ss]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[Er]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Je={[Gl]:i.NEVER,[Yl]:i.ALWAYS,[Hl]:i.LESS,[oa]:i.LEQUAL,[Wl]:i.EQUAL,[la]:i.GEQUAL,[Xl]:i.GREATER,[ql]:i.NOTEQUAL};function Re(y,g){if(g.type===Kt&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===gt||g.magFilter===Er||g.magFilter===ss||g.magFilter===Vn||g.minFilter===gt||g.minFilter===Er||g.minFilter===ss||g.minFilter===Vn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Se[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Se[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Se[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Ge[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Ge[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Je[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===yt||g.minFilter!==ss&&g.minFilter!==Vn||g.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Y(y,g){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",I));let Z=g.source,K=m.get(Z);K===void 0&&(K={},m.set(Z,K));let ee=z(g);if(ee!==y.__cacheKey){K[ee]===void 0&&(K[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[ee].usedTimes++;let oe=K[y.__cacheKey];oe!==void 0&&(K[y.__cacheKey].usedTimes--,oe.usedTimes===0&&N(g)),y.__cacheKey=ee,y.__webglTexture=K[ee].texture}return U}function le(y,g,U){return Math.floor(Math.floor(y/U)/g)}function ie(y,g,U,Z){let ee=y.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,Z,g.data);else{ee.sort((_e,re)=>_e.start-re.start);let oe=0;for(let _e=1;_e<ee.length;_e++){let re=ee[oe],te=ee[_e],De=re.start+re.count,Oe=le(te.start,g.width,4),Ye=le(re.start,g.width,4);te.start<=De+1&&Oe===Ye&&le(te.start+te.count-1,g.width,4)===Oe?re.count=Math.max(re.count,te.start+te.count-re.start):(++oe,ee[oe]=te)}ee.length=oe+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let _e=0,re=ee.length;_e<re;_e++){let te=ee[_e],De=Math.floor(te.start/4),Oe=Math.ceil(te.count/4),Ye=De%g.width,C=Math.floor(De/g.width),ne=Oe,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,Ye,C,ne,q,U,Z,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Ae(y,g,U){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let K=Y(y,g),ee=g.source;t.bindTexture(Z,y.__webglTexture,i.TEXTURE0+U);let oe=n.get(ee);if(ee.version!==oe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=ke.getPrimaries(ke.workingColorSpace),me=g.colorSpace===Qt?null:ke.getPrimaries(g.colorSpace),ae=g.colorSpace===Qt||q===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let J=p(g.image,!1,s.maxTextureSize);J=he(g,J);let pe=r.convert(g.format,g.colorSpace),_e=r.convert(g.type),re=E(g.internalFormat,pe,_e,g.normalized,g.colorSpace,g.isVideoTexture);Re(Z,g);let te,De=g.mipmaps,Oe=g.isVideoTexture!==!0,Ye=oe.__version===void 0||K===!0,C=ee.dataReady,ne=b(g,J);if(g.isDepthTexture)re=R(g.format===kn,g.type),Ye&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,re,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,pe,_e,null));else if(g.isDataTexture)if(De.length>0){Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data);g.generateMipmaps=!1}else Oe?(Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,J.width,J.height),C&&ie(g,J,pe,_e)):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,pe,_e,J.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,De[0].width,De[0].height,J.depth);for(let q=0,me=De.length;q<me;q++)if(te=De[q],g.format!==Wt)if(pe!==null)if(Oe){if(C)if(g.layerUpdates.size>0){let ae=So(te.width,te.height,g.format,g.type);for(let $ of g.layerUpdates){let be=te.data.subarray($*ae/te.data.BYTES_PER_ELEMENT,($+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,$,te.width,te.height,1,pe,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,J.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,J.depth,0,te.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,J.depth,pe,_e,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,J.depth,0,pe,_e,te.data)}else{Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],g.format!==Wt?pe!==null?Oe?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,te.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data)}else if(g.isDataArrayTexture)if(Oe){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,J.width,J.height,J.depth),C)if(g.layerUpdates.size>0){let q=So(J.width,J.height,g.format,g.type);for(let me of g.layerUpdates){let ae=J.data.subarray(me*q/J.data.BYTES_PER_ELEMENT,(me+1)*q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,J.width,J.height,1,pe,_e,ae)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,_e,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,J.width,J.height,J.depth,0,pe,_e,J.data);else if(g.isData3DTexture)Oe?(Ye&&t.texStorage3D(i.TEXTURE_3D,ne,re,J.width,J.height,J.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,_e,J.data)):t.texImage3D(i.TEXTURE_3D,0,re,J.width,J.height,J.depth,0,pe,_e,J.data);else if(g.isFramebufferTexture){if(Ye)if(Oe)t.texStorage2D(i.TEXTURE_2D,ne,re,J.width,J.height);else{let q=J.width,me=J.height;for(let ae=0;ae<ne;ae++)t.texImage2D(i.TEXTURE_2D,ae,re,q,me,0,pe,_e,null),q>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),J.parentNode!==q){q.appendChild(J),d.add(g),q.onpaint=Ue=>{let ht=Ue.changedElements;for(let Ke of d)ht.includes(Ke.image)&&(Ke.needsUpdate=!0)},q.requestPaint();return}let me=0,ae=i.RGBA,$=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,ae,$,be,J),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Oe&&Ye){let q=ot(De[0]);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,_e,te):t.texImage2D(i.TEXTURE_2D,q,re,pe,_e,te);g.generateMipmaps=!1}else if(Oe){if(Ye){let q=ot(J);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,_e,J)}else t.texImage2D(i.TEXTURE_2D,0,re,pe,_e,J);f(g)&&M(Z),oe.__version=ee.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Pe(y,g,U){if(g.image.length!==6)return;let Z=Y(y,g),K=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+U);let ee=n.get(K);if(K.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+U);let oe=ke.getPrimaries(ke.workingColorSpace),W=g.colorSpace===Qt?null:ke.getPrimaries(g.colorSpace),J=g.colorSpace===Qt||oe===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,re=[];for(let $=0;$<6;$++)!pe&&!_e?re[$]=p(g.image[$],!0,s.maxCubemapSize):re[$]=_e?g.image[$].image:g.image[$],re[$]=he(g,re[$]);let te=re[0],De=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),Ye=E(g.internalFormat,De,Oe,g.normalized,g.colorSpace),C=g.isVideoTexture!==!0,ne=ee.__version===void 0||Z===!0,q=K.dataReady,me=b(g,te);Re(i.TEXTURE_CUBE_MAP,g);let ae;if(pe){C&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,te.width,te.height);for(let $=0;$<6;$++){ae=re[$].mipmaps;for(let be=0;be<ae.length;be++){let Ue=ae[be];g.format!==Wt?De!==null?C?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,Ue.width,Ue.height,De,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,Ye,Ue.width,Ue.height,0,Ue.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,Ue.width,Ue.height,De,Oe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,Ye,Ue.width,Ue.height,0,De,Oe,Ue.data)}}}else{if(ae=g.mipmaps,C&&ne){ae.length>0&&me++;let $=ot(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(_e){C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,re[$].width,re[$].height,De,Oe,re[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,re[$].width,re[$].height,0,De,Oe,re[$].data);for(let be=0;be<ae.length;be++){let ht=ae[be].image[$].image;C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,ht.width,ht.height,De,Oe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,Ye,ht.width,ht.height,0,De,Oe,ht.data)}}else{C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,De,Oe,re[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,De,Oe,re[$]);for(let be=0;be<ae.length;be++){let Ue=ae[be];C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,De,Oe,Ue.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,Ye,De,Oe,Ue.image[$])}}}f(g)&&M(i.TEXTURE_CUBE_MAP),ee.__version=K.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function we(y,g,U,Z,K,ee){let oe=r.convert(U.format,U.colorSpace),W=r.convert(U.type),J=E(U.internalFormat,oe,W,U.normalized,U.colorSpace),pe=n.get(g),_e=n.get(U);if(_e.__renderTarget=g,!pe.__hasExternalTextures){let re=Math.max(1,g.width>>ee),te=Math.max(1,g.height>>ee);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ee,J,re,te,g.depth,0,oe,W,null):t.texImage2D(K,ee,J,re,te,0,oe,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,_e.__webglTexture,0,mt(g)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,_e.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(y,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let Z=g.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,ee=R(g.stencilBuffer,K),oe=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(g),ee,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,y)}else{let Z=g.textures;for(let K=0;K<Z.length;K++){let ee=Z[K],oe=r.convert(ee.format,ee.colorSpace),W=r.convert(ee.type),J=E(ee.internalFormat,oe,W,ee.normalized,ee.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(g),J,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(g),J,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,J,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(y,g,U){let Z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(g.depthTexture);if(K.__renderTarget=g,(!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z){if(K.__webglInit===void 0&&(K.__webglInit=!0,g.depthTexture.addEventListener("dispose",I)),K.__webglTexture===void 0){K.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g.depthTexture);let pe=r.convert(g.depthTexture.format),_e=r.convert(g.depthTexture.type),re;g.depthTexture.format===rn?re=i.DEPTH_COMPONENT24:g.depthTexture.format===kn&&(re=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,re,g.width,g.height,0,pe,_e,null)}}else Q(g.depthTexture,0);let ee=K.__webglTexture,oe=mt(g),W=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,J=g.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===rn)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,ee,0);else if(g.depthTexture.format===kn)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,ee,0);else throw new Error("Unknown depthTexture format")}function We(y){let g=n.get(y),U=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let Z=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let K=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),g.__depthDisposeCallback=K}g.__boundDepthTexture=Z}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)ye(g.__webglFramebuffer[Z],y,Z);else{let Z=y.texture.mipmaps;Z&&Z.length>0?ye(g.__webglFramebuffer[0],y,0):ye(g.__webglFramebuffer,y,0)}else if(U){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),se(g.__webglDepthbuffer[Z],y,!1);else{let K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}}else{let Z=y.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,y,!1);else{let K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(y,g,U){let Z=n.get(y);g!==void 0&&we(Z.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&We(y)}function Le(y){let g=y.texture,U=n.get(y),Z=n.get(g);y.addEventListener("dispose",_);let K=y.textures,ee=y.isWebGLCubeRenderTarget===!0,oe=K.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),ee){U.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[W]=[];for(let J=0;J<g.mipmaps.length;J++)U.__webglFramebuffer[W][J]=i.createFramebuffer()}else U.__webglFramebuffer[W]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)U.__webglFramebuffer[W]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(oe)for(let W=0,J=K.length;W<J;W++){let pe=n.get(K[W]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Ve(y)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let W=0;W<K.length;W++){let J=K[W];U.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[W]);let pe=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),re=E(J.internalFormat,pe,_e,J.normalized,J.colorSpace,y.isXRRenderTarget===!0),te=mt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,U.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),se(U.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)we(U.__webglFramebuffer[W][J],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else we(U.__webglFramebuffer[W],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);f(g)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let W=0,J=K.length;W<J;W++){let pe=K[W],_e=n.get(pe),re=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(re=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,_e.__webglTexture),Re(re,pe),we(U.__webglFramebuffer,y,pe,i.COLOR_ATTACHMENT0+W,re,0),f(pe)&&M(re)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Z.__webglTexture),Re(W,g),g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)we(U.__webglFramebuffer[J],y,g,i.COLOR_ATTACHMENT0,W,J);else we(U.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,W,0);f(g)&&M(W),t.unbindTexture()}y.depthBuffer&&We(y)}function at(y){let g=y.textures;for(let U=0,Z=g.length;U<Z;U++){let K=g[U];if(f(K)){let ee=T(y),oe=n.get(K).__webglTexture;t.bindTexture(ee,oe),M(ee),t.unbindTexture()}}}let nt=[],At=[];function P(y){if(y.samples>0){if(Ve(y)===!1){let g=y.textures,U=y.width,Z=y.height,K=i.COLOR_BUFFER_BIT,ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(y),W=g.length>1;if(W)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let J=y.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,U,Z,0,0,U,Z,K,i.NEAREST),l===!0&&(nt.length=0,At.length=0,nt.push(i.COLOR_ATTACHMENT0+pe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(nt.push(ee),At.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,At)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function mt(y){return Math.min(s.maxSamples,y.samples)}function Ve(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function it(y){let g=a.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function he(y,g){let U=y.colorSpace,Z=y.format,K=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||U!==zi&&U!==Qt&&(ke.getTransfer(U)===$e?(Z!==Wt||K!==zt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",U)),g}function ot(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=D,this.setTexture2D=Q,this.setTexture2DArray=j,this.setTexture3D=ce,this.setTextureCube=ve,this.rebindTextures=je,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function im(i,e){function t(n,s=Qt){let r,a=ke.getTransfer(s);if(n===zt)return i.UNSIGNED_BYTE;if(n===Ar)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ho)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lo)return i.BYTE;if(n===co)return i.SHORT;if(n===Ci)return i.UNSIGNED_SHORT;if(n===Tr)return i.INT;if(n===$t)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===fo)return i.ALPHA;if(n===po)return i.RGB;if(n===Wt)return i.RGBA;if(n===rn)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===Gn)return i.RG;if(n===Rr)return i.RG_INTEGER;if(n===Ir)return i.RGBA_INTEGER;if(n===rs||n===as||n===os||n===ls)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pr||n===Lr||n===Dr||n===Nr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ur||n===Fr||n===Or||n===Br||n===zr||n===cs||n===Vr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ur||n===Fr)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Or)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Br)return r.COMPRESSED_R11_EAC;if(n===zr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cs)return r.COMPRESSED_RG11_EAC;if(n===Vr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kr||n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===Yr||n===Zr||n===Jr||n===$r||n===Kr||n===Qr||n===jr||n===ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$r)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===na||n===ia)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sa||n===ra||n===hs||n===aa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rm=`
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

}`,ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $i(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:sm,fragmentShader:rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Go=class extends an{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,x=null,S=typeof XRWebGLBinding<"u",p=new ko,f={},M=t.getContextAttributes(),T=null,E=null,R=[],b=[],I=new qe,_=null,A=new Et;A.viewport=new ct;let N=new Et;N.viewport=new ct;let w=[A,N],F=new yr,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=R[Y];return le===void 0&&(le=new bi,R[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=R[Y];return le===void 0&&(le=new bi,R[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=R[Y];return le===void 0&&(le=new bi,R[Y]=le),le.getHandSpace()};function D(Y){let le=b.indexOf(Y.inputSource);if(le===-1)return;let ie=R[le];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,c||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<R.length;Y++){let le=b[Y];le!==null&&(b[Y]=null,R[Y].disconnect(le))}H=null,X=null,p.reset();for(let Y in f)delete f[Y];e.setRenderTarget(T),m=null,h=null,d=null,s=null,E=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(I),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Ae=null,Pe=null;M.depth&&(Pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?kn:rn,Ae=M.stencil?Ri:$t);let we={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(we),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Ot(h.textureWidth,h.textureHeight,{format:Wt,type:zt,depthTexture:new Sn(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Ot(m.framebufferWidth,m.framebufferHeight,{format:Wt,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Y){for(let le=0;le<Y.removed.length;le++){let ie=Y.removed[le],Ae=b.indexOf(ie);Ae>=0&&(b[Ae]=null,R[Ae].disconnect(ie))}for(let le=0;le<Y.added.length;le++){let ie=Y.added[le],Ae=b.indexOf(ie);if(Ae===-1){for(let we=0;we<R.length;we++)if(we>=b.length){b.push(ie),Ae=we;break}else if(b[we]===null){b[we]=ie,Ae=we;break}if(Ae===-1)break}let Pe=R[Ae];Pe&&Pe.connect(ie)}}let Q=new k,j=new k;function ce(Y,le,ie){Q.setFromMatrixPosition(le.matrixWorld),j.setFromMatrixPosition(ie.matrixWorld);let Ae=Q.distanceTo(j),Pe=le.projectionMatrix.elements,we=ie.projectionMatrix.elements,se=Pe[14]/(Pe[10]-1),ye=Pe[14]/(Pe[10]+1),We=(Pe[9]+1)/Pe[5],je=(Pe[9]-1)/Pe[5],Le=(Pe[8]-1)/Pe[0],at=(we[8]+1)/we[0],nt=se*Le,At=se*at,P=Ae/(-Le+at),mt=P*-Le;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(P),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ve=se+P,it=ye+P,he=nt-mt,ot=At+(Ae-mt),y=We*ye/it*Ve,g=je*ye/it*Ve;Y.projectionMatrix.makePerspective(he,ot,y,g,Ve,it),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ve(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let le=Y.near,ie=Y.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),F.near=N.near=A.near=le,F.far=N.far=A.far=ie,(H!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=Y.layers.mask|6,A.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Ae=Y.parent,Pe=F.cameras;ve(F,Ae);for(let we=0;we<Pe.length;we++)ve(Pe[we],Ae);Pe.length===2?ce(F,A,N):F.projectionMatrix.copy(A.projectionMatrix),Se(Y,F,Ae)};function Se(Y,le,ie){ie===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return f[Y]};let Ge=null;function Je(Y,le){if(u=le.getViewerPose(c||a),x=le,u!==null){let ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ae=!1;ie.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let ye=0;ye<ie.length;ye++){let We=ie[ye],je=null;if(m!==null)je=m.getViewport(We);else{let at=d.getViewSubImage(h,We);je=at.viewport,ye===0&&(e.setRenderTargetTextures(E,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(E))}let Le=w[ye];Le===void 0&&(Le=new Et,Le.layers.enable(ye),Le.viewport=new ct,w[ye]=Le),Le.matrix.fromArray(We.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(We.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(je.x,je.y,je.width,je.height),ye===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Le)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let ye=d.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,s.renderState)}if(Pe&&Pe.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ie.length;ye++){let We=ie[ye].camera;if(We){let je=f[We];je||(je=new $i,f[We]=je);let Le=d.getCameraImage(We);je.sourceTexture=Le}}}}for(let ie=0;ie<R.length;ie++){let Ae=b[ie],Pe=R[ie];Ae!==null&&Pe!==void 0&&Pe.update(Ae,le,c||a)}Ge&&Ge(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}let Re=new bc;Re.setAnimationLoop(Je),this.setAnimationLoop=function(Y){Ge=Y},this.dispose=function(){}}},am=new pt,Rc=new Ne;Rc.set(-1,0,0,0,1,0,0,0,1);function om(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,vo(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,T,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,M,T):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===It&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===It&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=e.get(f),T=M.envMap,E=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(am.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rc),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=T*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===It&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let M=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){let E=T.program;n.uniformBlockBinding(M,E)}function c(M,T){let E=s[M.id];E===void 0&&(x(M),E=u(M),s[M.id]=E,M.addEventListener("dispose",p));let R=T.program;n.updateUBOMapping(M,R);let b=e.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function u(M){let T=d();M.__bindingPointIndex=T;let E=i.createBuffer(),R=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let T=s[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,I=E.length;b<I;b++){let _=Array.isArray(E[b])?E[b]:[E[b]];for(let A=0,N=_.length;A<N;A++){let w=_[A];if(m(w,b,A,R)===!0){let F=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],X=0;for(let D=0;D<H.length;D++){let V=H[D],z=S(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+X,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):ArrayBuffer.isView(V)?w.__data.set(new V.constructor(V.buffer,V.byteOffset,w.__data.length)):(V.toArray(w.__data,X),X+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,T,E,R){let b=M.value,I=T+"_"+E;if(R[I]===void 0)return typeof b=="number"||typeof b=="boolean"?R[I]=b:ArrayBuffer.isView(b)?R[I]=b.slice():R[I]=b.clone(),!0;{let _=R[I];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return R[I]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}function x(M){let T=M.uniforms,E=0,R=16;for(let I=0,_=T.length;I<_;I++){let A=Array.isArray(T[I])?T[I]:[T[I]];for(let N=0,w=A.length;N<w;N++){let F=A[N],H=Array.isArray(F.value)?F.value:[F.value];for(let X=0,D=H.length;X<D;X++){let V=H[X],z=S(V),Q=E%R,j=Q%z.boundary,ce=Q+j;E+=j,ce!==0&&R-ce<z.storage&&(E+=R-ce),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=E,E+=z.storage}}}let b=E%R;return b>0&&(E+=R-b),M.__size=E,M.__cache={},this}function S(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",M),T}function p(M){let T=M.target;T.removeEventListener("dispose",p);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var cm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function hm(){return dn===null&&(dn=new sr(cm,16,16,Gn,un),dn.name="DFG_LUT",dn.minFilter=gt,dn.magFilter=gt,dn.wrapS=sn,dn.wrapT=sn,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var fa=class{constructor(e={}){let{canvas:t=Zl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=zt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=m,p=new Set([Ir,Rr,Cr]),f=new Set([zt,$t,Ci,Ri,Ar,wr]),M=new Uint32Array(4),T=new Int32Array(4),E=new k,R=null,b=null,I=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,w=!1,F=null;this._outputColorSpace=wt;let H=0,X=0,D=null,V=-1,z=null,Q=new ct,j=new ct,ce=null,ve=new Ze(0),Se=0,Ge=t.width,Je=t.height,Re=1,Y=null,le=null,ie=new ct(0,0,Ge,Je),Ae=new ct(0,0,Ge,Je),Pe=!1,we=new Zi,se=!1,ye=!1,We=new pt,je=new k,Le=new ct,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function At(){return D===null?Re:1}let P=n;function mt(v,L){return t.getContext(v,L)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),P===null){let L="webgl2";if(P=mt(L,v),P===null)throw mt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Ie("WebGLRenderer: "+v.message),v}let Ve,it,he,ot,y,g,U,Z,K,ee,oe,W,J,pe,_e,re,te,De,Oe,Ye,C,ne,q;function me(){Ve=new _f(P),Ve.init(),C=new im(P,Ve),it=new cf(P,Ve,e,C),he=new tm(P,Ve),it.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),ot=new yf(P),y=new kp,g=new nm(P,Ve,he,y,it,C,ot),U=new gf(N),Z=new bh(P),ne=new of(P,Z),K=new xf(P,Z,ot,ne),ee=new Sf(P,K,Z,ne,ot),De=new Mf(P,it,g),_e=new hf(y),oe=new Vp(N,U,Ve,it,ne,_e),W=new om(N,y),J=new Hp,pe=new Jp(Ve),te=new af(N,U,he,ee,x,l),re=new em(N,ee,it),q=new lm(P,ot,it,he),Oe=new lf(P,Ve,ot),Ye=new vf(P,Ve,ot),ot.programs=oe.programs,N.capabilities=it,N.extensions=Ve,N.properties=y,N.renderLists=J,N.shadowMap=re,N.state=he,N.info=ot}me(),S!==zt&&(A=new Ef(S,t.width,t.height,s,r));let ae=new Go(N,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=Ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(v){v!==void 0&&(Re=v,this.setSize(Ge,Je,!1))},this.getSize=function(v){return v.set(Ge,Je)},this.setSize=function(v,L,G=!0){if(ae.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=v,Je=L,t.width=Math.floor(v*Re),t.height=Math.floor(L*Re),G===!0&&(t.style.width=v+"px",t.style.height=L+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Ge*Re,Je*Re).floor()},this.setDrawingBufferSize=function(v,L,G){Ge=v,Je=L,Re=G,t.width=Math.floor(v*G),t.height=Math.floor(L*G),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(S===zt){Ie("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ce("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Q)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,L,G,O){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,L,G,O),he.viewport(Q.copy(ie).multiplyScalar(Re).round())},this.getScissor=function(v){return v.copy(Ae)},this.setScissor=function(v,L,G,O){v.isVector4?Ae.set(v.x,v.y,v.z,v.w):Ae.set(v,L,G,O),he.scissor(j.copy(Ae).multiplyScalar(Re).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){he.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){le=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,G=!0){let O=0;if(v){let B=!1;if(D!==null){let fe=D.texture.format;B=p.has(fe)}if(B){let fe=D.texture.type,xe=f.has(fe),de=te.getClearColor(),Me=te.getClearAlpha(),Ee=de.r,Fe=de.g,ze=de.b;xe?(M[0]=Ee,M[1]=Fe,M[2]=ze,M[3]=Me,P.clearBufferuiv(P.COLOR,0,M)):(T[0]=Ee,T[1]=Fe,T[2]=ze,T[3]=Me,P.clearBufferiv(P.COLOR,0,T))}else O|=P.COLOR_BUFFER_BIT}L&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),te.dispose(),J.dispose(),pe.dispose(),y.dispose(),U.dispose(),ee.dispose(),ne.dispose(),q.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ho),ae.removeEventListener("sessionend",Wo),Wn.stop()};function $(v){v.preventDefault(),xo("WebGLRenderer: Context Lost."),w=!0}function be(){xo("WebGLRenderer: Context Restored."),w=!1;let v=ot.autoReset,L=re.enabled,G=re.autoUpdate,O=re.needsUpdate,B=re.type;me(),ot.autoReset=v,re.enabled=L,re.autoUpdate=G,re.needsUpdate=O,re.type=B}function Ue(v){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ht(v){let L=v.target;L.removeEventListener("dispose",ht),Ke(L)}function Ke(v){pn(v),y.remove(v)}function pn(v){let L=y.get(v).programs;L!==void 0&&(L.forEach(function(G){oe.releaseProgram(G)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,G,O,B,fe){L===null&&(L=at);let xe=B.isMesh&&B.matrixWorld.determinant()<0,de=Oc(v,L,G,O,B);he.setMaterial(O,xe);let Me=G.index,Ee=1;if(O.wireframe===!0){if(Me=K.getWireframeAttribute(G),Me===void 0)return;Ee=2}let Fe=G.drawRange,ze=G.attributes.position,Te=Fe.start*Ee,Qe=(Fe.start+Fe.count)*Ee;fe!==null&&(Te=Math.max(Te,fe.start*Ee),Qe=Math.min(Qe,(fe.start+fe.count)*Ee)),Me!==null?(Te=Math.max(Te,0),Qe=Math.min(Qe,Me.count)):ze!=null&&(Te=Math.max(Te,0),Qe=Math.min(Qe,ze.count));let ut=Qe-Te;if(ut<0||ut===1/0)return;ne.setup(B,O,de,G,Me);let lt,et=Oe;if(Me!==null&&(lt=Z.get(Me),et=Ye,et.setIndex(lt)),B.isMesh)O.wireframe===!0?(he.setLineWidth(O.wireframeLinewidth*At()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(B.isLine){let Mt=O.linewidth;Mt===void 0&&(Mt=1),he.setLineWidth(Mt*At()),B.isLineSegments?et.setMode(P.LINES):B.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else B.isPoints?et.setMode(P.POINTS):B.isSprite&&et.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Mt=B._multiDrawStarts,ge=B._multiDrawCounts,Dt=B._multiDrawCount,Xe=Me?Z.get(Me).bytesPerElement:1,Vt=y.get(O).currentProgram.getUniforms();for(let en=0;en<Dt;en++)Vt.setValue(P,"_gl_DrawID",en),et.render(Mt[en]/Xe,ge[en])}else if(B.isInstancedMesh)et.renderInstances(Te,ut,B.count);else if(G.isInstancedBufferGeometry){let Mt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,Mt);et.renderInstances(Te,ut,ge)}else et.render(Te,ut)};function jt(v,L,G){v.transparent===!0&&v.side===cn&&v.forceSinglePass===!1?(v.side=It,v.needsUpdate=!0,_s(v,L,G),v.side=Mn,v.needsUpdate=!0,_s(v,L,G),v.side=cn):_s(v,L,G)}this.compile=function(v,L,G=null){G===null&&(G=v),b=pe.get(G),b.init(L),_.push(b),G.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),v!==G&&v.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights();let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let fe=B.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){let de=fe[xe];jt(de,G,B),O.add(de)}else jt(fe,G,B),O.add(fe)}),b=_.pop(),O},this.compileAsync=function(v,L,G=null){let O=this.compile(v,L,G);return new Promise(B=>{function fe(){if(O.forEach(function(xe){y.get(xe).currentProgram.isReady()&&O.delete(xe)}),O.size===0){B(v);return}setTimeout(fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let _a=null;function Uc(v){_a&&_a(v)}function Ho(){Wn.stop()}function Wo(){Wn.start()}let Wn=new bc;Wn.setAnimationLoop(Uc),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(v){_a=v,ae.setAnimationLoop(v),v===null?Wn.stop():Wn.start()},ae.addEventListener("sessionstart",Ho),ae.addEventListener("sessionend",Wo),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;F!==null&&F.renderStart(v,L);let G=ae.enabled===!0&&ae.isPresenting===!0,O=A!==null&&(D===null||G)&&A.begin(N,D);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(N,v,L,D),b=pe.get(v,_.length),b.init(L),b.state.textureUnits=g.getTextureUnits(),_.push(b),We.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),we.setFromProjectionMatrix(We,Zt,L.reversedDepth),ye=this.localClippingEnabled,se=_e.init(this.clippingPlanes,ye),R=J.get(v,I.length),R.init(),I.push(R),ae.enabled===!0&&ae.isPresenting===!0){let xe=N.xr.getDepthSensingMesh();xe!==null&&xa(xe,L,-1/0,N.sortObjects)}xa(v,L,0,N.sortObjects),R.finish(),N.sortObjects===!0&&R.sort(Y,le),nt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,nt&&te.addToRenderList(R,v),this.info.render.frame++,se===!0&&_e.beginShadows();let B=b.state.shadowsArray;if(re.render(B,v,L),se===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(O&&A.hasRenderPass())===!1){let xe=R.opaque,de=R.transmissive;if(b.setupLights(),L.isArrayCamera){let Me=L.cameras;if(de.length>0)for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){let ze=Me[Ee];qo(xe,de,v,ze)}nt&&te.render(v);for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){let ze=Me[Ee];Xo(R,v,ze,ze.viewport)}}else de.length>0&&qo(xe,de,v,L),nt&&te.render(v),Xo(R,v,L)}D!==null&&X===0&&(g.updateMultisampleRenderTarget(D),g.updateRenderTargetMipmap(D)),O&&A.end(N),v.isScene===!0&&v.onAfterRender(N,v,L),ne.resetDefaultState(),V=-1,z=null,_.pop(),_.length>0?(b=_[_.length-1],g.setTextureUnits(b.state.textureUnits),se===!0&&_e.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,F!==null&&F.renderEnd()};function xa(v,L,G,O){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)b.pushLightProbeGrid(v);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||we.intersectsSprite(v)){O&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(We);let xe=ee.update(v),de=v.material;de.visible&&R.push(v,xe,de,G,Le.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||we.intersectsObject(v))){let xe=ee.update(v),de=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Le.copy(xe.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(We)),Array.isArray(de)){let Me=xe.groups;for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){let ze=Me[Ee],Te=de[ze.materialIndex];Te&&Te.visible&&R.push(v,xe,Te,G,Le.z,ze)}}else de.visible&&R.push(v,xe,de,G,Le.z,null)}}let fe=v.children;for(let xe=0,de=fe.length;xe<de;xe++)xa(fe[xe],L,G,O)}function Xo(v,L,G,O){let{opaque:B,transmissive:fe,transparent:xe}=v;b.setupLightsView(G),se===!0&&_e.setGlobalState(N.clippingPlanes,G),O&&he.viewport(Q.copy(O)),B.length>0&&gs(B,L,G),fe.length>0&&gs(fe,L,G),xe.length>0&&gs(xe,L,G),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function qo(v,L,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){let Te=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new Ot(1,1,{generateMipmaps:!0,type:Te?un:zt,minFilter:Vn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let fe=b.state.transmissionRenderTarget[O.id],xe=O.viewport||Q;fe.setSize(xe.z*N.transmissionResolutionScale,xe.w*N.transmissionResolutionScale);let de=N.getRenderTarget(),Me=N.getActiveCubeFace(),Ee=N.getActiveMipmapLevel();N.setRenderTarget(fe),N.getClearColor(ve),Se=N.getClearAlpha(),Se<1&&N.setClearColor(16777215,.5),N.clear(),nt&&te.render(G);let Fe=N.toneMapping;N.toneMapping=Jt;let ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),se===!0&&_e.setGlobalState(N.clippingPlanes,O),gs(v,G,O),g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Qe=0,ut=L.length;Qe<ut;Qe++){let lt=L[Qe],{object:et,geometry:Mt,material:ge,group:Dt}=lt;if(ge.side===cn&&et.layers.test(O.layers)){let Xe=ge.side;ge.side=It,ge.needsUpdate=!0,Yo(et,G,O,Mt,ge,Dt),ge.side=Xe,ge.needsUpdate=!0,Te=!0}}Te===!0&&(g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe))}N.setRenderTarget(de,Me,Ee),N.setClearColor(ve,Se),ze!==void 0&&(O.viewport=ze),N.toneMapping=Fe}function gs(v,L,G){let O=L.isScene===!0?L.overrideMaterial:null;for(let B=0,fe=v.length;B<fe;B++){let xe=v[B],{object:de,geometry:Me,group:Ee}=xe,Fe=xe.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),de.layers.test(G.layers)&&Yo(de,L,G,Me,Fe,Ee)}}function Yo(v,L,G,O,B,fe){v.onBeforeRender(N,L,G,O,B,fe),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(N,L,G,O,v,fe),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=It,B.needsUpdate=!0,N.renderBufferDirect(G,L,O,B,v,fe),B.side=Mn,B.needsUpdate=!0,N.renderBufferDirect(G,L,O,B,v,fe),B.side=cn):N.renderBufferDirect(G,L,O,B,v,fe),v.onAfterRender(N,L,G,O,B,fe)}function _s(v,L,G){L.isScene!==!0&&(L=at);let O=y.get(v),B=b.state.lights,fe=b.state.shadowsArray,xe=B.state.version,de=oe.getParameters(v,B.state,fe,L,G,b.state.lightProbeGridArray),Me=oe.getProgramCacheKey(de),Ee=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=U.get(v.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ee===void 0&&(v.addEventListener("dispose",ht),Ee=new Map,O.programs=Ee);let ze=Ee.get(Me);if(ze!==void 0){if(O.currentProgram===ze&&O.lightsStateVersion===xe)return Jo(v,de),ze}else de.uniforms=oe.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,de),v.onBeforeCompile(de,N),ze=oe.acquireProgram(de,Me),Ee.set(Me,ze),O.uniforms=de.uniforms;let Te=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Te.clippingPlanes=_e.uniform),Jo(v,de),O.needsLights=zc(v),O.lightsStateVersion=xe,O.needsLights&&(Te.ambientLightColor.value=B.state.ambient,Te.lightProbe.value=B.state.probe,Te.directionalLights.value=B.state.directional,Te.directionalLightShadows.value=B.state.directionalShadow,Te.spotLights.value=B.state.spot,Te.spotLightShadows.value=B.state.spotShadow,Te.rectAreaLights.value=B.state.rectArea,Te.ltc_1.value=B.state.rectAreaLTC1,Te.ltc_2.value=B.state.rectAreaLTC2,Te.pointLights.value=B.state.point,Te.pointLightShadows.value=B.state.pointShadow,Te.hemisphereLights.value=B.state.hemi,Te.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Te.spotLightMatrix.value=B.state.spotLightMatrix,Te.spotLightMap.value=B.state.spotLightMap,Te.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=b.state.lightProbeGridArray.length>0,O.currentProgram=ze,O.uniformsList=null,ze}function Zo(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Pi.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Jo(v,L){let G=y.get(v);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Fc(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;E.setFromMatrixPosition(L.matrixWorld);for(let G=0,O=v.length;G<O;G++){let B=v[G];if(B.texture!==null&&B.boundingBox.containsPoint(E))return B}return null}function Oc(v,L,G,O,B){L.isScene!==!0&&(L=at),g.resetTextureUnits();let fe=L.fog,xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,de=D===null?N.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ke.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ee=U.get(O.envMap||xe,Me),Fe=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Te=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,lt=Jt;O.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(lt=N.toneMapping);let et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=et!==void 0?et.length:0,ge=y.get(O),Dt=b.state.lights;if(se===!0&&(ye===!0||v!==z)){let st=v===z&&O.id===V;_e.setState(O,v,st)}let Xe=!1;O.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Dt.state.version||ge.outputColorSpace!==de||B.isBatchedMesh&&ge.batching===!1||!B.isBatchedMesh&&ge.batching===!0||B.isBatchedMesh&&ge.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ge.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ge.instancing===!1||!B.isInstancedMesh&&ge.instancing===!0||B.isSkinnedMesh&&ge.skinning===!1||!B.isSkinnedMesh&&ge.skinning===!0||B.isInstancedMesh&&ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ge.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ge.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ge.instancingMorph===!1&&B.morphTexture!==null||ge.envMap!==Ee||O.fog===!0&&ge.fog!==fe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==_e.numPlanes||ge.numIntersection!==_e.numIntersection)||ge.vertexAlphas!==Fe||ge.vertexTangents!==ze||ge.morphTargets!==Te||ge.morphNormals!==Qe||ge.morphColors!==ut||ge.toneMapping!==lt||ge.morphTargetsCount!==Mt||!!ge.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Xe=!0):(Xe=!0,ge.__version=O.version);let Vt=ge.currentProgram;Xe===!0&&(Vt=_s(O,L,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Vt,ge));let en=!1,bn=!1,si=!1,tt=Vt.getUniforms(),dt=ge.uniforms;if(he.useProgram(Vt.program)&&(en=!0,bn=!0,si=!0),O.id!==V&&(V=O.id,bn=!0),ge.needsLights){let st=Fc(b.state.lightProbeGridArray,B);ge.lightProbeGrid!==st&&(ge.lightProbeGrid=st,bn=!0)}if(en||z!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),tt.setValue(P,"projectionMatrix",v.projectionMatrix),tt.setValue(P,"viewMatrix",v.matrixWorldInverse);let Tn=tt.map.cameraPosition;Tn!==void 0&&Tn.setValue(P,je.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&tt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&tt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),z!==v&&(z=v,bn=!0,si=!0)}if(ge.needsLights&&(Dt.state.directionalShadowMap.length>0&&tt.setValue(P,"directionalShadowMap",Dt.state.directionalShadowMap,g),Dt.state.spotShadowMap.length>0&&tt.setValue(P,"spotShadowMap",Dt.state.spotShadowMap,g),Dt.state.pointShadowMap.length>0&&tt.setValue(P,"pointShadowMap",Dt.state.pointShadowMap,g)),B.isSkinnedMesh){tt.setOptional(P,B,"bindMatrix"),tt.setOptional(P,B,"bindMatrixInverse");let st=B.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),tt.setValue(P,"boneTexture",st.boneTexture,g))}B.isBatchedMesh&&(tt.setOptional(P,B,"batchingTexture"),tt.setValue(P,"batchingTexture",B._matricesTexture,g),tt.setOptional(P,B,"batchingIdTexture"),tt.setValue(P,"batchingIdTexture",B._indirectTexture,g),tt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&tt.setValue(P,"batchingColorTexture",B._colorsTexture,g));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&De.update(B,G,Vt),(bn||ge.receiveShadow!==B.receiveShadow)&&(ge.receiveShadow=B.receiveShadow,tt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(dt.envMapIntensity.value=L.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=hm()),bn){if(tt.setValue(P,"toneMappingExposure",N.toneMappingExposure),ge.needsLights&&Bc(dt,si),fe&&O.fog===!0&&W.refreshFogUniforms(dt,fe),W.refreshMaterialUniforms(dt,O,Re,Je,b.state.transmissionRenderTarget[v.id]),ge.needsLights&&ge.lightProbeGrid){let st=ge.lightProbeGrid;dt.probesSH.value=st.texture,dt.probesMin.value.copy(st.boundingBox.min),dt.probesMax.value.copy(st.boundingBox.max),dt.probesResolution.value.copy(st.resolution)}Pi.upload(P,Zo(ge),dt,g)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Pi.upload(P,Zo(ge),dt,g),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&tt.setValue(P,"center",B.center),tt.setValue(P,"modelViewMatrix",B.modelViewMatrix),tt.setValue(P,"normalMatrix",B.normalMatrix),tt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let st=O.uniformsGroups;for(let Tn=0,ri=st.length;Tn<ri;Tn++){let $o=st[Tn];q.update($o,Vt),q.bind($o,Vt)}}return Vt}function Bc(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function zc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,G){let O=y.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),y.get(v.texture).__webglTexture=L,y.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let G=y.get(v);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0};let Vc=P.createFramebuffer();this.setRenderTarget=function(v,L=0,G=0){D=v,H=L,X=G;let O=null,B=!1,fe=!1;if(v){let de=y.get(v);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(v.viewport),j.copy(v.scissor),ce=v.scissorTest,he.viewport(Q),he.scissor(j),he.setScissorTest(ce),V=-1;return}else if(de.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(de.__hasExternalTextures)g.rebindTextures(v,y.get(v.texture).__webglTexture,y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&y.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Ee=y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ee[L])?O=Ee[L][G]:O=Ee[L],B=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?O=y.get(v).__webglMultisampledFramebuffer:Array.isArray(Ee)?O=Ee[G]:O=Ee,Q.copy(v.viewport),j.copy(v.scissor),ce=v.scissorTest}else Q.copy(ie).multiplyScalar(Re).floor(),j.copy(Ae).multiplyScalar(Re).floor(),ce=Pe;if(G!==0&&(O=Vc),he.bindFramebuffer(P.FRAMEBUFFER,O)&&he.drawBuffers(v,O),he.viewport(Q),he.scissor(j),he.setScissorTest(ce),B){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,G)}else if(fe){let de=L;for(let Me=0;Me<v.textures.length;Me++){let Ee=y.get(v.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Ee.__webglTexture,G,de)}}else if(v!==null&&G!==0){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,G)}V=-1},this.readRenderTargetPixels=function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){he.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Ee=v.textures[de],Fe=Ee.format,ze=Ee.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ze)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B&&P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),fe)}finally{let Ee=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B){he.bindFramebuffer(P.FRAMEBUFFER,Me);let Ee=v.textures[de],Fe=Ee.format,ze=Ee.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),0);let Qe=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Qe);let ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $l(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.deleteBuffer(Te),P.deleteSync(ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,G=0){let O=Math.pow(2,-G),B=Math.floor(v.image.width*O),fe=Math.floor(v.image.height*O),xe=L!==null?L.x:0,de=L!==null?L.y:0;g.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,xe,de,B,fe),he.unbindTexture()};let kc=P.createFramebuffer(),Gc=P.createFramebuffer();this.copyTextureToTexture=function(v,L,G=null,O=null,B=0,fe=0){let xe,de,Me,Ee,Fe,ze,Te,Qe,ut,lt=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(G!==null)xe=G.max.x-G.min.x,de=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,Fe=G.min.y,ze=G.isBox3?G.min.z:0;else{let dt=Math.pow(2,-B);xe=Math.floor(lt.width*dt),de=Math.floor(lt.height*dt),v.isDataArrayTexture?Me=lt.depth:v.isData3DTexture?Me=Math.floor(lt.depth*dt):Me=1,Ee=0,Fe=0,ze=0}O!==null?(Te=O.x,Qe=O.y,ut=O.z):(Te=0,Qe=0,ut=0);let et=C.convert(L.format),Mt=C.convert(L.type),ge;L.isData3DTexture?(g.setTexture3D(L,0),ge=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ge=P.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ge=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Dt=he.getParameter(P.UNPACK_ROW_LENGTH),Xe=he.getParameter(P.UNPACK_IMAGE_HEIGHT),Vt=he.getParameter(P.UNPACK_SKIP_PIXELS),en=he.getParameter(P.UNPACK_SKIP_ROWS),bn=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Ee),he.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let si=v.isDataArrayTexture||v.isData3DTexture,tt=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let dt=y.get(v),En=y.get(L),st=y.get(dt.__renderTarget),Tn=y.get(En.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,st.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let ri=0;ri<Me;ri++)si&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(v).__webglTexture,B,ze+ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(L).__webglTexture,fe,ut+ri)),P.blitFramebuffer(Ee,Fe,xe,de,Te,Qe,xe,de,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||y.has(v)){let dt=y.get(v),En=y.get(L);he.bindFramebuffer(P.READ_FRAMEBUFFER,kc),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gc);for(let st=0;st<Me;st++)si?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.__webglTexture,B,ze+st):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,B),tt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,En.__webglTexture,fe,ut+st):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,En.__webglTexture,fe),B!==0?P.blitFramebuffer(Ee,Fe,xe,de,Te,Qe,xe,de,P.COLOR_BUFFER_BIT,P.NEAREST):tt?P.copyTexSubImage3D(ge,fe,Te,Qe,ut+st,Ee,Fe,xe,de):P.copyTexSubImage2D(ge,fe,Te,Qe,Ee,Fe,xe,de);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tt?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(ge,fe,Te,Qe,ut,xe,de,Me,et,Mt,lt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,fe,Te,Qe,ut,xe,de,Me,et,lt.data):P.texSubImage3D(ge,fe,Te,Qe,ut,xe,de,Me,et,Mt,lt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,Te,Qe,xe,de,et,Mt,lt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,Te,Qe,lt.width,lt.height,et,lt.data):P.texSubImage2D(P.TEXTURE_2D,fe,Te,Qe,xe,de,et,Mt,lt);he.pixelStorei(P.UNPACK_ROW_LENGTH,Dt),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xe),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),he.pixelStorei(P.UNPACK_SKIP_ROWS,en),he.pixelStorei(P.UNPACK_SKIP_IMAGES,bn),fe===0&&L.generateMipmaps&&P.generateMipmap(ge),he.unbindTexture()},this.initRenderTarget=function(v){y.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){H=0,X=0,D=null,he.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var rx=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});var ms=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ic=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Pc(i,e,t={}){let n=t.box||i.parentElement,s=t.track||n,r=matchMedia("(prefers-reduced-motion: reduce)"),a={t:t.still??0,dt:0,px:0,py:0,drag:0,p:0,w:1,h:1},o={frames:0,ms:0,ok:!1,running:!1,state:a};(window.__stage??(window.__stage=[])).push(o);let l,c,u,d,h=0,m=0,x=!1,S=!0,p,f=0,M=0,T=0,E=0,R=0,b=0,I=1,_=0,A=!1,N=!1,w=!1,F=!1,H=()=>innerWidth<769,X=!!navigator.connection?.saveData||(navigator.deviceMemory??8)<=2,D=t.idle??(X?2500:7e3),V=(se,ye)=>Math.min(se,Math.sqrt(ye/Math.max(1,a.w*a.h))),z=(se=900)=>{let ye=performance.now();R=Math.max(R,ye+se),b=Math.max(b,ye+se+D),Re()},Q=()=>{b=Math.max(b,performance.now()+D),Re()};function j(se){o.error=String(se&&se.message||se),Y(),i.style.opacity=0,i.style.pointerEvents="none",n.classList.add("no-webgl")}function ce(){let se=n.clientWidth,ye=n.clientHeight;!se||!ye||(a.w=se,a.h=ye,ve(V(p,H()?9e5:22e5)),u.aspect=se/ye,u.updateProjectionMatrix(),d?.resize?.(se,ye),S=!0,Re())}function ve(se){l.setPixelRatio(se),l.setSize(a.w,a.h,!1),o.px=l.domElement.width*l.domElement.height}function Se(){let se=s.getBoundingClientRect(),ye=se.height-innerHeight;a.p=ye>40?Ic(-se.top/ye):Ic((innerHeight-se.top)/(innerHeight+se.height))}function Ge(){let se=performance.now();d.update(a),l.render(c,u),o.ms=o.ms*.9+(performance.now()-se)*.1,o.frames++,o.calls=l.info.render.calls,o.tris=l.info.render.triangles,F||(F=!0,i.style.opacity=1,n.classList.add("scene-on"),z(600))}function Je(se){if(h=0,!x||w)return;let ye=_?se-_:16;if(_=se,!(se<R||S||r.matches)&&m&&se-m<30)return Re();A&&(A=!1,ve(V(p,H()?9e5:22e5)));let je=m?se-m:16;m=se;let Le=Math.min(je/1e3,.05);I=se<b?Math.min(1,I+Le*3):Math.max(0,I-Le/1.2),a.dt=r.matches?Le:Le*Math.max(I,.001);let at=r.matches?1e3:5;a.px=ms(a.px,f,at,Le),a.py=ms(a.py,M,at,Le),a.drag=ms(a.drag,T,at,Le),Se(),r.matches||(a.t+=a.dt,ye>26&&ye<200?++E>45&&p>.75&&(p=Math.max(.75,p-.25),E=0,ce()):E=Math.max(0,E-1));let nt=!r.matches&&I<=0;try{nt&&(A=!0,ve(X?V(p,9e5):V(Math.min(devicePixelRatio||1,2),H()?16e5:52e5))),Ge()}catch(At){return j(At)}S=!1,nt?Y():r.matches||Re()}function Re(){!h&&x&&!w&&N&&(h=requestAnimationFrame(Je)),o.running=!!h}function Y(){cancelAnimationFrame(h),h=0,m=0,_=0,o.running=!1}let le=()=>{S=!0,z(2500)};async function ie(){if(!(d||o.error))try{l=new fa({canvas:i,antialias:t.antialias??!0,alpha:t.alpha??!0,powerPreference:"low-power"}),l.outputColorSpace=wt,t.tone!==!1&&(l.toneMapping=ns,l.toneMappingExposure=t.exposure??1),p=Math.min(devicePixelRatio||1,t.maxDpr??1.5),c=new Wi,u=new Et(t.fov??35,1,.1,200),d=await e({renderer:l,scene:c,camera:u,canvas:i,state:a,invalidate:le,reduced:r.matches,small:H()}),o.ok=!0,o.renderer=l,o.snap=()=>(d.update(a),l.render(c,u),i.toDataURL("image/webp",.9)),o.set=(ye,We)=>{a[ye]=We,ye==="px"&&(f=We),ye==="py"&&(M=We),ye==="drag"&&(T=We)},ce(),Se(),d.update(a),l.compileAsync&&await Promise.race([l.compileAsync(c,u),new Promise(ye=>setTimeout(ye,4e3))]),N=!0,z(600)}catch(se){j(se)}}addEventListener("pointermove",se=>{if(se.pointerType==="touch"&&!Ae||(f=se.clientX/innerWidth*2-1,M=se.clientY/innerHeight*2-1,r.matches||!x||!d))return;let ye=n.getBoundingClientRect();se.clientY>ye.top&&se.clientY<ye.bottom&&Q()},{passive:!0});let Ae=0,Pe=0,we=0;if(t.drag){i.style.touchAction="pan-y",i.style.cursor="grab",i.addEventListener("pointerdown",se=>{Ae=1,Pe=se.clientX,we=T,i.setPointerCapture(se.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",se=>{Ae&&(T=we+(se.clientX-Pe)*.008,le())});for(let se of["pointerup","pointercancel"])i.addEventListener(se,()=>{Ae=0,i.style.cursor="grab"})}i.addEventListener("webglcontextlost",se=>{se.preventDefault(),w=!0,Y(),i.style.opacity=0,n.classList.remove("scene-on")}),i.addEventListener("webglcontextrestored",()=>{w=!1,F=!1,S=!0,z()}),r.addEventListener("change",()=>{m=0,le()}),addEventListener("scroll",()=>{!x||!d||(r.matches?t.scrollWhenReduced&&le():z())},{passive:!0});for(let se of["input","change","click","pointerdown","keydown"])addEventListener(se,()=>{x&&d&&!r.matches&&z(2500)},{passive:!0,capture:!0});return new ResizeObserver(()=>d&&ce()).observe(n),new IntersectionObserver(se=>{x=se[se.length-1].isIntersecting&&!document.hidden,x?(ie(),d&&(r.matches?Re():z(300))):Y()},{rootMargin:"80px"}).observe(n),document.addEventListener("visibilitychange",()=>{let se=n.getBoundingClientRect();x=!document.hidden&&se.bottom>-80&&se.top<innerHeight+80,x?d&&!r.matches?z(300):Re():Y()}),{state:a,invalidate:le,get stats(){return o},setDrag:se=>{T=se,le()}}}var Lc="data:image/webp;base64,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";var Dc="data:image/webp;base64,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";var Nc="data:image/webp;base64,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";var ga={wind:.5},mm=`precision highp float;varying vec2 v;uniform sampler2D B,G,X;uniform vec2 R,P,F;uniform float ph,sk,gu,w,z,sh;
const vec2 S=vec2(1600.,971.);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 at(vec2 p){return texture2D(B,vec2(p.x,S.y-p.y)/S).rgb;}
float run(vec2 q){return clamp((q.x-(1112.-(q.y-38.)*.2031))/450.,0.,1.15);}
// travelling folds: pinned at the pole, loose at the fly end
vec3 wave(vec2 q){float s=run(q),k=q.y/300.,A=mix(5.,15.,w)*pow(s,1.15),a=s*7.4-ph+k*.85+.5*sin(ph*.23),b=s*13.-ph*1.55-k*1.7;
 float y=A*(sin(a)+.3*s*sin(b)),x=A*.55*(cos(a+.6)-.4)*s,g=(cos(a)+.42*s*cos(b))*smoothstep(0.,.35,s);return vec3(x,y,g);}
void main(){float ar=S.x/S.y;vec2 k=R.x/R.y>ar?vec2(1.,ar*R.y/R.x):vec2(R.x/R.y/ar,1.);k/=z;
 vec2 c=clamp(F,k*.5+vec2(.008,.016),1.-k*.5-.008),u=c+vec2(v.x-.5,.5-v.y)*k,q=u*S;
 vec2 o=vec2(-P.x*9.,-P.y*4.);vec3 m=texture2D(X,vec2(u.x,1.-u.y)).rgb;m=texture2D(X,vec2(u.x,1.-u.y)+o*m.g/S*vec2(1.,-1.)).rgb;vec2 p=q+o*(m.g-.45);
 // clouds: two copies of the same sky sliding along, one fading in as the other fades out
 vec2 d=vec2(-46.,5.)*m.r;float f1=fract(sk),f2=fract(sk+.5);vec3 a=at(p-d*(f1-.5)),b=at(p-d*(f2-.5)),col=mix(a,b,abs(f1*2.-1.));
 // wind over the cut field
 float g=n(vec2(p.x*.006-gu*1.3,p.y*.02+gu*.1));vec2 j=vec2(n(p*.05+vec2(-gu*6.,0.))-.5,0.)*m.b*(1.+3.*w);col=mix(col,at(p+j*2.),m.b);col*=1.+m.b*(g-.5)*(.25+.5*w);
 // cloud shadow drifting over iron and ground
 float cs=smoothstep(.3,.75,n(vec2(p.x*.0016-sk*.9,p.y*.0012+3.)));col*=mix(1.,.78+.34*cs,1.-m.r);
 vec2 e=q+o*(-.05),r=e-wave(e).xy;r=e-wave(r).xy;r=e-wave(r).xy;vec3 wv=wave(r);
 vec2 t=vec2(r.x-1010.,r.y)/vec2(590.,330.);if(t.x>0.&&t.x<1.&&t.y<1.){vec4 fl=texture2D(G,vec2(t.x,1.-max(t.y,.004)));
  float lit=1.02+wv.z*mix(.14,.3,w);vec3 fc=fl.rgb*lit;fc+=.07*pow(max(wv.z,0.),3.)*fl.rgb;col=mix(col,min(fc*1.02,vec3(1.)),fl.a);}
 // weather: a darker, heavier left side where the headline sits
 float l=dot(col,vec3(.3,.59,.11));vec3 gr=mix(vec3(l),col,.9);gr=mix(gr,gr*gr*(3.-2.*gr),.35);
 float s=sh*(1.-smoothstep(.12,.62,v.x+.12*(v.y-.5)));gr*=mix(1.,.27,s);gr*=mix(vec3(1.),vec3(.95,.985,1.04),step(length(col-vec3(l)),.05)*.6);
 gl_FragColor=vec4(gr,1.);}`,gm=i=>new Promise((e,t)=>new Qi().load(i,n=>{n.colorSpace=Qt,n.premultiplyAlpha=!1,n.generateMipmaps=!1,n.minFilter=gt,e(n)},void 0,t));async function _m({scene:i}){let[e,t,n]=await Promise.all([Lc,Dc,Nc].map(gm)),s={B:{value:e},G:{value:t},X:{value:n},R:{value:new qe(1,1)},P:{value:new qe},F:{value:new qe(.5,.3)}};for(let[a,o]of[["ph",2.2],["sk",.18],["gu",0],["w",ga.wind],["z",1.01],["sh",1]])s[a]={value:o};let r=new Lt(new ei(2,2),new Rt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:mm}));return r.frustumCulled=!1,i.add(r),{resize(a,o){s.R.value.set(a,o);let l=innerWidth<769;s.F.value.set(l?.79:.62,l?.5:.2),s.sh.value=l?0:1},update(a){let o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=o?0:a.dt||0;s.w.value=o?ga.wind:ms(s.w.value,ga.wind,2.2,a.dt||.016);let c=s.w.value;s.ph.value+=l*(1.7+4.6*c),s.sk.value+=l*(.012+.05*c),s.gu.value+=l*(.25+.9*c),s.P.value.set(a.px,a.py)}}}var xm=Pc(document.querySelector("canvas[data-scene]"),_m,{tone:!1,antialias:!1,still:0});window.__site={set(i){Object.assign(ga,i),xm.invalidate()}};document.dispatchEvent(new Event("scene-ready"));})();
