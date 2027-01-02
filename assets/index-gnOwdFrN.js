var V_=Object.defineProperty;var G_=(r,t,e)=>t in r?V_(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Ht=(r,t,e)=>G_(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eh="170",W_=0,vf=1,X_=2,Tp=1,Y_=2,Vi=3,Tr=0,Rn=1,Yn=2,$i=0,ks=1,Si=2,xf=3,Mf=4,q_=5,Hr=100,$_=101,Z_=102,K_=103,J_=104,j_=200,Q_=201,tg=202,eg=203,su=204,ou=205,ng=206,ig=207,rg=208,sg=209,og=210,ag=211,lg=212,cg=213,ug=214,au=0,lu=1,cu=2,Js=3,uu=4,hu=5,fu=6,du=7,Ep=0,hg=1,fg=2,xr=0,bp=1,wp=2,Ap=3,bh=4,dg=5,Cp=6,Rp=7,Pp=300,js=301,Qs=302,pu=303,mu=304,Yl=306,_u=1e3,Gr=1001,gu=1002,Kn=1003,pg=1004,Ta=1005,Ai=1006,nc=1007,Wr=1008,ji=1009,Dp=1010,Lp=1011,aa=1012,wh=1013,es=1014,Ci=1015,Zi=1016,Ah=1017,Ch=1018,to=1020,Ip=35902,Up=1021,Np=1022,vi=1023,Fp=1024,Op=1025,Hs=1026,eo=1027,Rh=1028,Ph=1029,Bp=1030,Dh=1031,Lh=1033,pl=33776,ml=33777,_l=33778,gl=33779,vu=35840,xu=35841,Mu=35842,yu=35843,Su=36196,Tu=37492,Eu=37496,bu=37808,wu=37809,Au=37810,Cu=37811,Ru=37812,Pu=37813,Du=37814,Lu=37815,Iu=37816,Uu=37817,Nu=37818,Fu=37819,Ou=37820,Bu=37821,vl=36492,zu=36494,ku=36495,zp=36283,Hu=36284,Vu=36285,Gu=36286,mg=3200,_g=3201,kp=0,gg=1,fr="",ni="srgb",ho="srgb-linear",ql="linear",xe="srgb",ps=7680,yf=519,vg=512,xg=513,Mg=514,Hp=515,yg=516,Sg=517,Tg=518,Eg=519,Sf=35044,Tf="300 es",Yi=2e3,Pl=2001;class fo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ef=1234567;const Vs=Math.PI/180,no=180/Math.PI;function ls(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function an(r,t,e){return Math.max(t,Math.min(e,r))}function Ih(r,t){return(r%t+t)%t}function bg(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function wg(r,t,e){return r!==t?(e-r)/(t-r):0}function Vo(r,t,e){return(1-e)*r+e*t}function Ag(r,t,e,n){return Vo(r,t,1-Math.exp(-e*n))}function Cg(r,t=1){return t-Math.abs(Ih(r,t*2)-t)}function Rg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Pg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Dg(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Lg(r,t){return r+Math.random()*(t-r)}function Ig(r){return r*(.5-Math.random())}function Ug(r){r!==void 0&&(Ef=r);let t=Ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ng(r){return r*Vs}function Fg(r){return r*no}function Og(r){return(r&r-1)===0&&r!==0}function Bg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function zg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function kg(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),h=s((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*_,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*_,a*c);break;case"ZYZ":r.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ls(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Lo={DEG2RAD:Vs,RAD2DEG:no,generateUUID:ls,clamp:an,euclideanModulo:Ih,mapLinear:bg,inverseLerp:wg,lerp:Vo,damp:Ag,pingpong:Cg,smoothstep:Rg,smootherstep:Pg,randInt:Dg,randFloat:Lg,randFloatSpread:Ig,seededRandom:Ug,degToRad:Ng,radToDeg:Fg,isPowerOfTwo:Og,ceilPowerOfTwo:Bg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:kg,normalize:Mn,denormalize:Ls};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,i,s,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],_=n[8],g=i[0],m=i[3],p=i[6],S=i[1],y=i[4],v=i[7],R=i[2],w=i[5],b=i[8];return s[0]=o*g+a*S+l*R,s[3]=o*m+a*y+l*w,s[6]=o*p+a*v+l*b,s[1]=c*g+u*S+f*R,s[4]=c*m+u*y+f*w,s[7]=c*p+u*v+f*b,s[2]=d*g+h*S+_*R,s[5]=d*m+h*y+_*w,s[8]=d*p+h*v+_*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,_=e*f+n*d+i*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=f*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ic.makeScale(t,e)),this}rotate(t){return this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new Qt;function Vp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Dl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hg(){const r=Dl("canvas");return r.style.display="block",r}const bf={};function Io(r){r in bf||(bf[r]=!0,console.warn(r))}function Vg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Gg(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wg(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(r.r=Gs(r.r),r.g=Gs(r.g),r.b=Gs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fr?ql:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ki(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const wf=[.64,.33,.3,.6,.15,.06],Af=[.2126,.7152,.0722],Cf=[.3127,.329],Rf=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[ho]:{primaries:wf,whitePoint:Cf,transfer:ql,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:Af,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:wf,whitePoint:Cf,transfer:xe,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:Af,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}});let ms;class Xg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Dl("canvas")),ms.width=t.width,ms.height=t.height;const n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yg=0;class Gp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(rc(i[o].image)):s.push(rc(i[o]))}else s=rc(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function rc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qg=0;class Pn extends fo{constructor(t=Pn.DEFAULT_IMAGE,e=Pn.DEFAULT_MAPPING,n=Gr,i=Gr,s=Ai,o=Wr,a=vi,l=ji,c=Pn.DEFAULT_ANISOTROPY,u=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ls(),this.name="",this.source=new Gp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _u:t.x=t.x-Math.floor(t.x);break;case Gr:t.x=t.x<0?0:1;break;case gu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _u:t.y=t.y-Math.floor(t.y);break;case Gr:t.y=t.y<0?0:1;break;case gu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Pp;Pn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,i=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(h+1)/2,R=(p+1)/2,w=(u+d)/4,b=(f+g)/4,C=(_+m)/4;return y>v&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=b/n):v>R?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=w/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=b/s,i=C/s),this.set(n,i,s,e),this}let S=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-g)/S,this.z=(d-u)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $g extends fo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends $g{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wp extends Pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zg extends Pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class po{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3];const d=s[o+0],h=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=_,t[e+3]=g;return}if(f!==g||l!==d||c!==h||u!==_){let m=1-a;const p=l*d+c*h+u*_+f*g,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),w=Math.atan2(R,p*S);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const v=a*S;if(l=l*m+d*v,c=c*m+h*v,u=u*m+_*v,f=f*m+g*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],_=s[o+3];return t[e]=a*_+u*f+l*h-c*d,t[e+1]=l*_+u*d+c*f-a*h,t[e+2]=c*_+u*h+a*d-l*f,t[e+3]=u*_-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),d=l(n/2),h=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"YXZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"ZXY":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"ZYX":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"YZX":this._x=d*u*f+c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f-d*h*_;break;case"XZY":this._x=d*u*f-c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f+d*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sc=new U,Df=new po;class cs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(s,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),ba.subVectors(this.max,xo),_s.subVectors(t.a,xo),gs.subVectors(t.b,xo),vs.subVectors(t.c,xo),ir.subVectors(gs,_s),rr.subVectors(vs,gs),Cr.subVectors(_s,vs);let e=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Cr.z,Cr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Cr.z,0,-Cr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Cr.y,Cr.x,0];return!oc(e,_s,gs,vs,ba)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,_s,gs,vs,ba))?!1:(wa.crossVectors(ir,rr),e=[wa.x,wa.y,wa.z],oc(e,_s,gs,vs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Oi=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,Ea=new cs,_s=new U,gs=new U,vs=new U,ir=new U,rr=new U,Cr=new U,xo=new U,ba=new U,wa=new U,Rr=new U;function oc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Rr.fromArray(r,s);const a=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Kg=new cs,Mo=new U,ac=new U;class us{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);const e=Mo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(ac)),this.expandByPoint(Mo.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new U,lc=new U,Aa=new U,sr=new U,cc=new U,Ca=new U,uc=new U;class Uh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lc.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(lc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Aa),a=sr.dot(this.direction),l=-sr.dot(Aa),c=sr.lengthSq(),u=Math.abs(1-o*o);let f,d,h,_;if(u>0)if(f=o*l-a,d=o*a-l,_=s*u,f>=0)if(d>=-_)if(d<=_){const g=1/u;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lc).addScaledVector(Aa,d),h}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);const n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,i,s){cc.subVectors(e,t),Ca.subVectors(n,t),uc.crossVectors(cc,Ca);let o=this.direction.dot(uc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sr.subVectors(this.origin,t);const l=a*this.direction.dot(Ca.crossVectors(sr,Ca));if(l<0)return null;const c=a*this.direction.dot(cc.cross(sr));if(c<0||l+c>o)return null;const u=-a*sr.dot(uc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,i,s,o,a,l,c,u,f,d,h,_,g,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,f,d,h,_,g,m)}set(t,e,n,i,s,o,a,l,c,u,f,d,h,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/xs.setFromMatrixColumn(t,0).length(),s=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const d=o*u,h=o*f,_=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+h*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,h=l*f,_=c*u,g=c*f;e[0]=d+g*a,e[4]=_*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,h=l*f,_=c*u,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=_+h*a,e[1]=h+_*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,h=o*f,_=a*u,g=a*f;e[0]=l*u,e[4]=_*c-h,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=h*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,h=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=g-d*f,e[8]=_*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+_,e[10]=d-g*f}else if(t.order==="XZY"){const d=o*l,h=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+g,e[5]=o*u,e[9]=h*f-_,e[2]=_*f-h,e[6]=a*u,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jg,t,jg)}lookAt(t,e,n){const i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),or.crossVectors(n,kn),or.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),or.crossVectors(n,kn)),or.normalize(),Ra.crossVectors(kn,or),i[0]=or.x,i[4]=Ra.x,i[8]=kn.x,i[1]=or.y,i[5]=Ra.y,i[9]=kn.y,i[2]=or.z,i[6]=Ra.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],_=n[2],g=n[6],m=n[10],p=n[14],S=n[3],y=n[7],v=n[11],R=n[15],w=i[0],b=i[4],C=i[8],M=i[12],x=i[1],L=i[5],N=i[9],B=i[13],X=i[2],$=i[6],q=i[10],K=i[14],H=i[3],at=i[7],I=i[11],vt=i[15];return s[0]=o*w+a*x+l*X+c*H,s[4]=o*b+a*L+l*$+c*at,s[8]=o*C+a*N+l*q+c*I,s[12]=o*M+a*B+l*K+c*vt,s[1]=u*w+f*x+d*X+h*H,s[5]=u*b+f*L+d*$+h*at,s[9]=u*C+f*N+d*q+h*I,s[13]=u*M+f*B+d*K+h*vt,s[2]=_*w+g*x+m*X+p*H,s[6]=_*b+g*L+m*$+p*at,s[10]=_*C+g*N+m*q+p*I,s[14]=_*M+g*B+m*K+p*vt,s[3]=S*w+y*x+v*X+R*H,s[7]=S*b+y*L+v*$+R*at,s[11]=S*C+y*N+v*q+R*I,s[15]=S*M+y*B+v*K+R*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*h-n*l*h)+g*(+e*l*h-e*c*d+s*o*d-i*o*h+i*c*u-s*l*u)+m*(+e*c*f-e*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+p*(-i*a*u-e*l*f+e*a*d+i*o*f-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],_=t[12],g=t[13],m=t[14],p=t[15],S=f*m*c-g*d*c+g*l*h-a*m*h-f*l*p+a*d*p,y=_*d*c-u*m*c-_*l*h+o*m*h+u*l*p-o*d*p,v=u*g*c-_*f*c+_*a*h-o*g*h-u*a*p+o*f*p,R=_*f*l-u*g*l-_*a*d+o*g*d+u*a*m-o*f*m,w=e*S+n*y+i*v+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=S*b,t[1]=(g*d*s-f*m*s-g*i*h+n*m*h+f*i*p-n*d*p)*b,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*b,t[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*h-n*l*h)*b,t[4]=y*b,t[5]=(u*m*s-_*d*s+_*i*h-e*m*h-u*i*p+e*d*p)*b,t[6]=(_*l*s-o*m*s-_*i*c+e*m*c+o*i*p-e*l*p)*b,t[7]=(o*d*s-u*l*s+u*i*c-e*d*c-o*i*h+e*l*h)*b,t[8]=v*b,t[9]=(_*f*s-u*g*s-_*n*h+e*g*h+u*n*p-e*f*p)*b,t[10]=(o*g*s-_*a*s+_*n*c-e*g*c-o*n*p+e*a*p)*b,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*h-e*a*h)*b,t[12]=R*b,t[13]=(u*g*i-_*f*i+_*n*d-e*g*d-u*n*m+e*f*m)*b,t[14]=(_*a*i-o*g*i-_*n*l+e*g*l+o*n*m-e*a*m)*b,t[15]=(o*f*i-u*a*i+u*n*l-e*f*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,_=s*f,g=o*u,m=o*f,p=a*f,S=l*c,y=l*u,v=l*f,R=n.x,w=n.y,b=n.z;return i[0]=(1-(g+p))*R,i[1]=(h+v)*R,i[2]=(_-y)*R,i[3]=0,i[4]=(h-v)*w,i[5]=(1-(d+p))*w,i[6]=(m+S)*w,i[7]=0,i[8]=(_+y)*b,i[9]=(m-S)*b,i[10]=(1-(d+g))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=xs.set(i[0],i[1],i[2]).length();const o=xs.set(i[4],i[5],i[6]).length(),a=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],di.copy(this);const c=1/s,u=1/o,f=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Yi){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let h,_;if(a===Yi)h=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Pl)h=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Yi){const l=this.elements,c=1/(e-t),u=1/(n-i),f=1/(o-s),d=(e+t)*c,h=(n+i)*u;let _,g;if(a===Yi)_=(o+s)*f,g=-2*f;else if(a===Pl)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new U,di=new ve,Jg=new U(0,0,0),jg=new U(1,1,1),or=new U,Ra=new U,kn=new U,Lf=new ve,If=new po;class Ii{constructor(t=0,e=0,n=0,i=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Xp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qg=0;const Uf=new U,Ms=new po,zi=new ve,Pa=new U,yo=new U,t0=new U,e0=new po,Nf=new U(1,0,0),Ff=new U(0,1,0),Of=new U(0,0,1),Bf={type:"added"},n0={type:"removed"},ys={type:"childadded",child:null},hc={type:"childremoved",child:null};class We extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new U,e=new Ii,n=new po,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(yo,Pa,this.up):zi.lookAt(Pa,yo,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(zi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}We.DEFAULT_UP=new U(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new U,ki=new U,fc=new U,Hi=new U,Ss=new U,Ts=new U,zf=new U,dc=new U,pc=new U,mc=new U,_c=new ye,gc=new ye,vc=new ye;class oi{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pi.subVectors(t,e),i.cross(pi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pi.subVectors(i,e),ki.subVectors(n,e),fc.subVectors(t,e);const o=pi.dot(pi),a=pi.dot(ki),l=pi.dot(fc),c=ki.dot(ki),u=ki.dot(fc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-h-_,_,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return _c.setScalar(0),gc.setScalar(0),vc.setScalar(0),_c.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(_c,s.x),o.addScaledVector(gc,s.y),o.addScaledVector(vc,s.z),o}static isFrontFacing(t,e,n,i){return pi.subVectors(n,e),ki.subVectors(t,e),pi.cross(ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),pi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return oi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ss.subVectors(i,n),Ts.subVectors(s,n),dc.subVectors(t,n);const l=Ss.dot(dc),c=Ts.dot(dc);if(l<=0&&c<=0)return e.copy(n);pc.subVectors(t,i);const u=Ss.dot(pc),f=Ts.dot(pc);if(u>=0&&f<=u)return e.copy(i);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ss,o);mc.subVectors(t,s);const h=Ss.dot(mc),_=Ts.dot(mc);if(_>=0&&h<=_)return e.copy(s);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ts,a);const m=u*_-h*f;if(m<=0&&f-u>=0&&h-_>=0)return zf.subVectors(s,i),a=(f-u)/(f-u+(h-_)),e.copy(i).addScaledVector(zf,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Ss,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Da={h:0,s:0,l:0};function xc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Ih(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=xc(o,s,t+1/3),this.g=xc(o,s,t),this.b=xc(o,s,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=ni){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){const n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return ce.fromWorkingColorSpace(hn.copy(this),t),Math.round(an(hn.r*255,0,255))*65536+Math.round(an(hn.g*255,0,255))*256+Math.round(an(hn.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,i=hn.g,s=hn.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=ni){ce.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,i=hn.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ar),this.setHSL(ar.h+t,ar.s+e,ar.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ar),t.getHSL(Da);const n=Vo(ar.h,Da.h,e),i=Vo(ar.s,Da.s,e),s=Vo(ar.l,Da.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Vt;Vt.NAMES=Yp;let i0=0;class hs extends fo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ls(),this.name="",this.blending=ks,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ou,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==Tr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==su&&(n.blendSrc=this.blendSrc),this.blendDst!==ou&&(n.blendDst=this.blendDst),this.blendEquation!==Hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ws extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new U,La=new At;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),i=Mn(i,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sf&&(t.usage=this.usage),t}}class qp extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $p extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let r0=0;const ti=new ve,Mc=new We,Es=new U,Hn=new cs,So=new cs,en=new U;class ze extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?$p:qp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Hn.min,So.min),Hn.expandByPoint(en),en.addVectors(Hn.max,So.max),Hn.expandByPoint(en)):(Hn.expandByPoint(So.min),Hn.expandByPoint(So.max))}Hn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)en.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(en));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),en.add(Es)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;const c=new U,u=new U,f=new U,d=new At,h=new At,_=new At,g=new U,m=new U;function p(C,M,x){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,x),d.fromBufferAttribute(s,C),h.fromBufferAttribute(s,M),_.fromBufferAttribute(s,x),u.sub(c),f.sub(c),h.sub(d),_.sub(d);const L=1/(h.x*_.y-_.x*h.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(L),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(L),a[C].add(g),a[M].add(g),a[x].add(g),l[C].add(m),l[M].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,M=S.length;C<M;++C){const x=S[C],L=x.start,N=x.count;for(let B=L,X=L+N;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const y=new U,v=new U,R=new U,w=new U;function b(C){R.fromBufferAttribute(i,C),w.copy(R);const M=a[C];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(w,M);const L=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,M=S.length;C<M;++C){const x=S[C],L=x.start,N=x.count;for(let B=L,X=L+N;B<X;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let d=0,h=t.count;d<h;d+=3){const _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[h++]}return new Je(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kf=new ve,Pr=new Uh,Ia=new us,Hf=new U,Ua=new U,Na=new U,Fa=new U,yc=new U,Oa=new U,Vf=new U,Ba=new U;class fe extends We{constructor(t=new ze,e=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(yc.fromBufferAttribute(f,t),o?Oa.addScaledVector(yc,u):Oa.addScaledVector(yc.sub(e),u))}e.add(Oa)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),!(Ia.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Ia,Hf)===null||Pr.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(kf.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],S=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=S,R=y;v<R;v+=3){const w=a.getX(v),b=a.getX(v+1),C=a.getX(v+2);i=za(this,p,t,n,c,u,f,w,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const S=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=za(this,o,t,n,c,u,f,S,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],S=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=S,R=y;v<R;v+=3){const w=v,b=v+1,C=v+2;i=za(this,p,t,n,c,u,f,w,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const S=m,y=m+1,v=m+2;i=za(this,o,t,n,c,u,f,S,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function s0(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Tr,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:r}}function za(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ua),r.getVertexPosition(l,Na),r.getVertexPosition(c,Fa);const u=s0(r,t,e,n,Ua,Na,Fa,Vf);if(u){const f=new U;oi.getBarycoord(Vf,Ua,Na,Fa,f),i&&(u.uv=oi.getInterpolatedAttribute(i,a,l,c,f,new At)),s&&(u.uv1=oi.getInterpolatedAttribute(s,a,l,c,f,new At)),o&&(u.normal=oi.getInterpolatedAttribute(o,a,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};oi.getNormal(Ua,Na,Fa,d.normal),u.face=d,u.barycoord=f}return u}class Ee extends ze{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function _(g,m,p,S,y,v,R,w,b,C,M){const x=v/b,L=R/C,N=v/2,B=R/2,X=w/2,$=b+1,q=C+1;let K=0,H=0;const at=new U;for(let I=0;I<q;I++){const vt=I*L-B;for(let Tt=0;Tt<$;Tt++){const qt=Tt*x-N;at[g]=qt*S,at[m]=vt*y,at[p]=X,c.push(at.x,at.y,at.z),at[g]=0,at[m]=0,at[p]=w>0?1:-1,u.push(at.x,at.y,at.z),f.push(Tt/b),f.push(1-I/C),K+=1}}for(let I=0;I<C;I++)for(let vt=0;vt<b;vt++){const Tt=d+vt+$*I,qt=d+vt+$*(I+1),Q=d+(vt+1)+$*(I+1),ot=d+(vt+1)+$*I;l.push(Tt,qt,ot),l.push(qt,Q,ot),H+=6}a.addGroup(h,H,M),h+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function io(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Sn(r){const t={};for(let e=0;e<r.length;e++){const n=io(r[e]);for(const i in n)t[i]=n[i]}return t}function o0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zp(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const la={clone:io,merge:Sn};var a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kp extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new U,Gf=new At,Wf=new At;class Ln extends Kp{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Wf),e.subVectors(Wf,Gf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,ws=1;class c0 extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ln(bs,ws,t,e);i.layers=this.layers,this.add(i);const s=new Ln(bs,ws,t,e);s.layers=this.layers,this.add(s);const o=new Ln(bs,ws,t,e);o.layers=this.layers,this.add(o);const a=new Ln(bs,ws,t,e);a.layers=this.layers,this.add(a);const l=new Ln(bs,ws,t,e);l.layers=this.layers,this.add(l);const c=new Ln(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Jp extends Pn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class u0 extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jp(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ee(5,5,5),s=new De({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:$i});s.uniforms.tEquirect.value=e;const o=new fe(i,s),a=e.minFilter;return e.minFilter===Wr&&(e.minFilter=Ai),new c0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Sc=new U,h0=new U,f0=new Qt;class Fr{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Sc.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||f0.getNormalMatrix(t),i=this.coplanarPoint(Sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dr=new us,ka=new U;class Nh{constructor(t=new Fr,e=new Fr,n=new Fr,i=new Fr,s=new Fr,o=new Fr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],d=i[7],h=i[8],_=i[9],g=i[10],m=i[11],p=i[12],S=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-h,v-p).normalize(),n[1].setComponents(l+s,d+c,m+h,v+p).normalize(),n[2].setComponents(l+o,d+u,m+_,v+S).normalize(),n[3].setComponents(l-o,d-u,m-_,v-S).normalize(),n[4].setComponents(l-a,d-f,m-g,v-y).normalize(),e===Yi)n[5].setComponents(l+a,d+f,m+g,v+y).normalize();else if(e===Pl)n[5].setComponents(a,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ka.x=i.normal.x>0?t.max.x:t.min.x,ka.y=i.normal.y>0?t.max.y:t.min.y,ka.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jp(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function d0(r){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){const _=f[d],g=f[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){const g=f[h];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class dr extends ze{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,d=e/l,h=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const S=p*d-o;for(let y=0;y<c;y++){const v=y*f-s;_.push(v,-S,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const y=S+c*p,v=S+c*(p+1),R=S+1+c*(p+1),w=S+1+c*p;h.push(y,v,w),h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new Me(_,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.widthSegments,t.heightSegments)}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,O0=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sv=`uniform bool receiveShadow;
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
#endif`,ov=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,fv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`#ifdef USE_MORPHTARGETS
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
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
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
#endif`,Ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,jv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dx=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nx=`#define PHONG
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
}`,Fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xx=`uniform float rotation;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:_0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:M0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:T0,begin_vertex:E0,beginnormal_vertex:b0,bsdfs:w0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:L0,color_fragment:I0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:F0,common:O0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:H0,emissivemap_fragment:V0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:Y0,envmap_common_pars_fragment:q0,envmap_pars_fragment:$0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:ov,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:tv,gradientmap_pars_fragment:ev,lightmap_pars_fragment:nv,lights_lambert_fragment:iv,lights_lambert_pars_fragment:rv,lights_pars_begin:sv,lights_toon_fragment:av,lights_toon_pars_fragment:lv,lights_phong_fragment:cv,lights_phong_pars_fragment:uv,lights_physical_fragment:hv,lights_physical_pars_fragment:fv,lights_fragment_begin:dv,lights_fragment_maps:pv,lights_fragment_end:mv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:gv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:xv,map_fragment:Mv,map_pars_fragment:yv,map_particle_fragment:Sv,map_particle_pars_fragment:Tv,metalnessmap_fragment:Ev,metalnessmap_pars_fragment:bv,morphinstance_vertex:wv,morphcolor_vertex:Av,morphnormal_vertex:Cv,morphtarget_pars_vertex:Rv,morphtarget_vertex:Pv,normal_fragment_begin:Dv,normal_fragment_maps:Lv,normal_pars_fragment:Iv,normal_pars_vertex:Uv,normal_vertex:Nv,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:Ov,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:zv,iridescence_pars_fragment:kv,opaque_fragment:Hv,packing:Vv,premultiplied_alpha_fragment:Gv,project_vertex:Wv,dithering_fragment:Xv,dithering_pars_fragment:Yv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:$v,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Kv,shadowmap_vertex:Jv,shadowmask_pars_fragment:jv,skinbase_vertex:Qv,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:_x,cube_vert:gx,cube_frag:vx,depth_vert:xx,depth_frag:Mx,distanceRGBA_vert:yx,distanceRGBA_frag:Sx,equirect_vert:Tx,equirect_frag:Ex,linedashed_vert:bx,linedashed_frag:wx,meshbasic_vert:Ax,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Px,meshmatcap_vert:Dx,meshmatcap_frag:Lx,meshnormal_vert:Ix,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Hx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:Yx},bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Sn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Sn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Sn([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Sn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Sn([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Sn([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Sn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Sn([bt.lights,bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Ha={r:0,b:0,g:0},Lr=new Ii,qx=new ve;function $x(r,t,e,n,i,s,o){const a=new Vt(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function _(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function g(S){let y=!1;const v=_(S);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,y){const v=_(y);v&&(v.isCubeTexture||v.mapping===Yl)?(u===void 0&&(u=new fe(new Ee(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:io(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Lr.copy(y.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Lr)),u.material.toneMapped=ce.getTransfer(v.colorSpace)!==xe,(f!==v||d!==v.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,h=r.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new fe(new dr(2,2),new De({name:"BackgroundMaterial",uniforms:io(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,h=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(Ha,Zp(r)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m}}function Zx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(x,L,N,B,X){let $=!1;const q=f(B,N,L);s!==q&&(s=q,c(s.object)),$=h(x,B,N,X),$&&_(x,B,N,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(x,L,N,B),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function u(x){return r.deleteVertexArray(x)}function f(x,L,N){const B=N.wireframe===!0;let X=n[x.id];X===void 0&&(X={},n[x.id]=X);let $=X[L.id];$===void 0&&($={},X[L.id]=$);let q=$[B];return q===void 0&&(q=d(l()),$[B]=q),q}function d(x){const L=[],N=[],B=[];for(let X=0;X<e;X++)L[X]=0,N[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:x,attributes:{},index:null}}function h(x,L,N,B){const X=s.attributes,$=L.attributes;let q=0;const K=N.getAttributes();for(const H in K)if(K[H].location>=0){const I=X[H];let vt=$[H];if(vt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),I===void 0||I.attribute!==vt||vt&&I.data!==vt.data)return!0;q++}return s.attributesNum!==q||s.index!==B}function _(x,L,N,B){const X={},$=L.attributes;let q=0;const K=N.getAttributes();for(const H in K)if(K[H].location>=0){let I=$[H];I===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(I=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(I=x.instanceColor));const vt={};vt.attribute=I,I&&I.data&&(vt.data=I.data),X[H]=vt,q++}s.attributes=X,s.attributesNum=q,s.index=B}function g(){const x=s.newAttributes;for(let L=0,N=x.length;L<N;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const N=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;N[x]=1,B[x]===0&&(r.enableVertexAttribArray(x),B[x]=1),X[x]!==L&&(r.vertexAttribDivisor(x,L),X[x]=L)}function S(){const x=s.newAttributes,L=s.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==x[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function y(x,L,N,B,X,$,q){q===!0?r.vertexAttribIPointer(x,L,N,X,$):r.vertexAttribPointer(x,L,N,B,X,$)}function v(x,L,N,B){g();const X=B.attributes,$=N.getAttributes(),q=L.defaultAttributeValues;for(const K in $){const H=$[K];if(H.location>=0){let at=X[K];if(at===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const I=at.normalized,vt=at.itemSize,Tt=t.get(at);if(Tt===void 0)continue;const qt=Tt.buffer,Q=Tt.type,ot=Tt.bytesPerElement,Mt=Q===r.INT||Q===r.UNSIGNED_INT||at.gpuType===wh;if(at.isInterleavedBufferAttribute){const ct=at.data,Pt=ct.stride,Dt=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Gt=0;Gt<H.locationSize;Gt++)p(H.location+Gt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Gt=0;Gt<H.locationSize;Gt++)m(H.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,qt);for(let Gt=0;Gt<H.locationSize;Gt++)y(H.location+Gt,vt/H.locationSize,Q,I,Pt*ot,(Dt+vt/H.locationSize*Gt)*ot,Mt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)p(H.location+ct,at.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct);r.bindBuffer(r.ARRAY_BUFFER,qt);for(let ct=0;ct<H.locationSize;ct++)y(H.location+ct,vt/H.locationSize,Q,I,vt*ot,vt/H.locationSize*ct*ot,Mt)}}else if(q!==void 0){const I=q[K];if(I!==void 0)switch(I.length){case 2:r.vertexAttrib2fv(H.location,I);break;case 3:r.vertexAttrib3fv(H.location,I);break;case 4:r.vertexAttrib4fv(H.location,I);break;default:r.vertexAttrib1fv(H.location,I)}}}}S()}function R(){C();for(const x in n){const L=n[x];for(const N in L){const B=L[N];for(const X in B)u(B[X].object),delete B[X];delete L[N]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const N in L){const B=L[N];for(const X in B)u(B[X].object),delete B[X];delete L[N]}delete n[x.id]}function b(x){for(const L in n){const N=n[L];if(N[x.id]===void 0)continue;const B=N[x.id];for(const X in B)u(B[X].object),delete B[X];delete N[x.id]}}function C(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Kx(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];e.update(h,n,1)}function l(c,u,f,d){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*d[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==vi&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const C=b===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ji&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ci&&!C)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function jx(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Fr,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||_===null||_.length===0||s&&!m)s?u(null):c();else{const S=s?0:n,y=S*4;let v=p.clippingState||null;l.value=v,v=u(_,d,y,h);for(let R=0;R!==y;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=h+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=h;y!==g;++y,v+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Qx(r){let t=new WeakMap;function e(o,a){return a===pu?o.mapping=js:a===mu&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pu||a===mu)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new u0(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Fh extends Kp{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ns=4,Xf=[.125,.215,.35,.446,.526,.582],Vr=20,Tc=new Fh,Yf=new Vt;let Ec=null,bc=0,wc=0,Ac=!1;const Or=(1+Math.sqrt(5))/2,As=1/Or,qf=[new U(-Or,As,0),new U(Or,As,0),new U(-As,0,Or),new U(As,0,Or),new U(0,Or,-As),new U(0,Or,As),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class $f{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ec=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,bc,wc),this._renderer.xr.enabled=Ac,t.scissorTest=!1,Va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Zi,format:vi,colorSpace:ho,depthBuffer:!1},i=Zf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tM(s)),this._blurMaterial=eM(s,t,e)}return i}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,i){const a=new Ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yf),u.toneMapping=xr,u.autoClear=!1;const h=new Ws({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),_=new fe(new Ee,h);let g=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,g=!0):(h.color.copy(Yf),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;Va(i,S*y,p>2?y:0,y,y),u.setRenderTarget(i),g&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===js||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Va(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Tc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qf[(i-s-1)%qf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new fe(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Vr-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):Vr;m>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vr}`);const p=[];let S=0;for(let b=0;b<Vr;++b){const C=b/g,M=Math.exp(-C*C/2);p.push(M),b===0?S+=M:b<m&&(S+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const v=this._sizeLods[i],R=3*v*(i>y-Ns?i-y+Ns:0),w=4*(this._cubeSize-v);Va(e,R,w,3*v,2*v),l.setRenderTarget(e),l.render(f,Tc)}}function tM(r){const t=[],e=[],n=[];let i=r;const s=r-Ns+1+Xf.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ns?l=Xf[o-r+Ns-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,g=3,m=2,p=1,S=new Float32Array(g*_*h),y=new Float32Array(m*_*h),v=new Float32Array(p*_*h);for(let w=0;w<h;w++){const b=w%3*2/3-1,C=w>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];S.set(M,g*_*w),y.set(d,m*_*w);const x=[w,w,w,w,w,w];v.set(x,p*_*w)}const R=new ze;R.setAttribute("position",new Je(S,g)),R.setAttribute("uv",new Je(y,m)),R.setAttribute("faceIndex",new Je(v,p)),t.push(R),i>Ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zf(r,t,e){const n=new xi(r,t,e);return n.texture.mapping=Yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function eM(r,t,e){const n=new Float32Array(Vr),i=new U(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Kf(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Jf(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function nM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===pu||l===mu,u=l===js||l===Qs;if(c||u){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $f(r)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new $f(r)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function iM(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rM(r,t,e,n){const i={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete i[d.id];const h=s.get(d);h&&(t.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)t.update(d[_],r.ARRAY_BUFFER);const h=f.morphAttributes;for(const _ in h){const g=h[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],r.ARRAY_BUFFER)}}function c(f){const d=[],h=f.index,_=f.attributes.position;let g=0;if(h!==null){const S=h.array;g=h.version;for(let y=0,v=S.length;y<v;y+=3){const R=S[y+0],w=S[y+1],b=S[y+2];d.push(R,w,w,b,b,R)}}else if(_!==void 0){const S=_.array;g=_.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const R=y+0,w=y+1,b=y+2;d.push(R,w,w,b,b,R)}}else return;const m=new(Vp(d)?$p:qp)(d,1);m.version=g;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function sM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,_){_!==0&&(r.drawElementsInstanced(n,h,s,d*o,_),e.update(h,n,_))}function u(d,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];e.update(m,n,1)}function f(d,h,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=h[S]*g[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function oM(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function aM(r,t,e){const n=new WeakMap,i=new ye;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var h=x;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const b=new Float32Array(R*w*4*f),C=new Wp(b,R,w,f);C.type=Ci,C.needsUpdate=!0;const M=v*4;for(let L=0;L<f;L++){const N=p[L],B=S[L],X=y[L],$=R*w*4*L;for(let q=0;q<N.count;q++){const K=q*M;_===!0&&(i.fromBufferAttribute(N,q),b[$+K+0]=i.x,b[$+K+1]=i.y,b[$+K+2]=i.z,b[$+K+3]=0),g===!0&&(i.fromBufferAttribute(B,q),b[$+K+4]=i.x,b[$+K+5]=i.y,b[$+K+6]=i.z,b[$+K+7]=0),m===!0&&(i.fromBufferAttribute(X,q),b[$+K+8]=i.x,b[$+K+9]=i.y,b[$+K+10]=i.z,b[$+K+11]=X.itemSize===4?i.w:1)}}d={count:f,texture:C,size:new At(R,w)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function lM(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Qp extends Pn{constructor(t,e,n,i,s,o,a,l,c,u=Hs){if(u!==Hs&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Hs&&(n=es),n===void 0&&u===eo&&(n=to),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tm=new Pn,jf=new Qp(1,1),em=new Wp,nm=new Zg,im=new Jp,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function mo(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Qf[i];if(s===void 0&&(s=new Float32Array(i),Qf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Qe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function tn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function $l(r,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function cM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function uM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2fv(this.addr,t),tn(e,t)}}function hM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;r.uniform3fv(this.addr,t),tn(e,t)}}function fM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4fv(this.addr,t),tn(e,t)}}function dM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;id.set(n),r.uniformMatrix2fv(this.addr,!1,id),tn(e,n)}}function pM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;nd.set(n),r.uniformMatrix3fv(this.addr,!1,nd),tn(e,n)}}function mM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;ed.set(n),r.uniformMatrix4fv(this.addr,!1,ed),tn(e,n)}}function _M(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function gM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2iv(this.addr,t),tn(e,t)}}function vM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3iv(this.addr,t),tn(e,t)}}function xM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4iv(this.addr,t),tn(e,t)}}function MM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function yM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2uiv(this.addr,t),tn(e,t)}}function SM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3uiv(this.addr,t),tn(e,t)}}function TM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4uiv(this.addr,t),tn(e,t)}}function EM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(jf.compareFunction=Hp,s=jf):s=tm,e.setTexture2D(t||s,i)}function bM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nm,i)}function wM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||im,i)}function AM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||em,i)}function CM(r){switch(r){case 5126:return cM;case 35664:return uM;case 35665:return hM;case 35666:return fM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return _M;case 35667:case 35671:return gM;case 35668:case 35672:return vM;case 35669:case 35673:return xM;case 5125:return MM;case 36294:return yM;case 36295:return SM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return AM}}function RM(r,t){r.uniform1fv(this.addr,t)}function PM(r,t){const e=mo(t,this.size,2);r.uniform2fv(this.addr,e)}function DM(r,t){const e=mo(t,this.size,3);r.uniform3fv(this.addr,e)}function LM(r,t){const e=mo(t,this.size,4);r.uniform4fv(this.addr,e)}function IM(r,t){const e=mo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function UM(r,t){const e=mo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function NM(r,t){const e=mo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function FM(r,t){r.uniform1iv(this.addr,t)}function OM(r,t){r.uniform2iv(this.addr,t)}function BM(r,t){r.uniform3iv(this.addr,t)}function zM(r,t){r.uniform4iv(this.addr,t)}function kM(r,t){r.uniform1uiv(this.addr,t)}function HM(r,t){r.uniform2uiv(this.addr,t)}function VM(r,t){r.uniform3uiv(this.addr,t)}function GM(r,t){r.uniform4uiv(this.addr,t)}function WM(r,t,e){const n=this.cache,i=t.length,s=$l(e,i);Qe(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||tm,s[o])}function XM(r,t,e){const n=this.cache,i=t.length,s=$l(e,i);Qe(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||nm,s[o])}function YM(r,t,e){const n=this.cache,i=t.length,s=$l(e,i);Qe(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||im,s[o])}function qM(r,t,e){const n=this.cache,i=t.length,s=$l(e,i);Qe(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||em,s[o])}function $M(r){switch(r){case 5126:return RM;case 35664:return PM;case 35665:return DM;case 35666:return LM;case 35674:return IM;case 35675:return UM;case 35676:return NM;case 5124:case 35670:return FM;case 35667:case 35671:return OM;case 35668:case 35672:return BM;case 35669:case 35673:return zM;case 5125:return kM;case 36294:return HM;case 36295:return VM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return qM}}class ZM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=CM(e.type)}}class KM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$M(e.type)}}class JM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Cc=/(\w+)(\])?(\[|\.)?/g;function rd(r,t){r.seq.push(t),r.map[t.id]=t}function jM(r,t,e){const n=r.name,i=n.length;for(Cc.lastIndex=0;;){const s=Cc.exec(n),o=Cc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){rd(e,c===void 0?new ZM(a,r,t):new KM(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new JM(a),rd(e,f)),e=f}}}class xl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);jM(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function sd(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const QM=37297;let ty=0;function ey(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const od=new Qt;function ny(r){ce._getMatrix(od,ce.workingColorSpace,r);const t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(r)){case ql:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ad(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ey(r.getShaderSource(t),o)}else return i}function iy(r,t){const e=ny(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ry(r,t){let e;switch(t){case bp:e="Linear";break;case wp:e="Reinhard";break;case Ap:e="Cineon";break;case bh:e="ACESFilmic";break;case Cp:e="AgX";break;case Rp:e="Neutral";break;case dg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ga=new U;function sy(){ce.getLuminanceCoefficients(Ga);const r=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function ay(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ly(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Uo(r){return r!==""}function ld(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(r){return r.replace(cy,hy)}const uy=new Map;function hy(r,t){let e=ee[t];if(e===void 0){const n=uy.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wu(e)}const fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(r){return r.replace(fy,dy)}function dy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function py(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Y_?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function my(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case js:case Qs:t="ENVMAP_TYPE_CUBE";break;case Yl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _y(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function gy(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ep:t="ENVMAP_BLENDING_MULTIPLY";break;case hg:t="ENVMAP_BLENDING_MIX";break;case fg:t="ENVMAP_BLENDING_ADD";break}return t}function vy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function xy(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=py(e),c=my(e),u=_y(e),f=gy(e),d=vy(e),h=oy(e),_=ay(s),g=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xr?"#define TONE_MAPPING":"",e.toneMapping!==xr?ee.tonemapping_pars_fragment:"",e.toneMapping!==xr?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Wu(o),o=ld(o,e),o=cd(o,e),a=Wu(a),a=ld(a,e),a=cd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+o,v=S+p+a,R=sd(i,i.VERTEX_SHADER,y),w=sd(i,i.FRAGMENT_SHADER,v);i.attachShader(g,R),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(L){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(g).trim(),B=i.getShaderInfoLog(R).trim(),X=i.getShaderInfoLog(w).trim();let $=!0,q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,R,w);else{const K=ad(i,R,"vertex"),H=ad(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+K+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||X==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(R),i.deleteShader(w),C=new xl(i,g),M=ly(i,g)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,QM)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=w,this}let My=0;class yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sy(t),e.set(t,n)),n}}class Sy{constructor(t){this.id=My++,this.code=t,this.usedTimes=0}}function Ty(r,t,e,n,i,s,o){const a=new Xp,l=new yy,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let h=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,L,N,B){const X=N.fog,$=B.geometry,q=M.isMeshStandardMaterial?N.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),H=K&&K.mapping===Yl?K.image.height:null,at=_[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const I=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=I!==void 0?I.length:0;let Tt=0;$.morphAttributes.position!==void 0&&(Tt=1),$.morphAttributes.normal!==void 0&&(Tt=2),$.morphAttributes.color!==void 0&&(Tt=3);let qt,Q,ot,Mt;if(at){const Et=bi[at];qt=Et.vertexShader,Q=Et.fragmentShader}else qt=M.vertexShader,Q=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),Mt=l.getFragmentShaderID(M);const ct=r.getRenderTarget(),Pt=r.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,jt=!!M.map,Xt=!!M.matcap,Bt=!!K,F=!!M.aoMap,de=!!M.lightMap,Ot=!!M.bumpMap,k=!!M.normalMap,Ct=!!M.displacementMap,ne=!!M.emissiveMap,Lt=!!M.metalnessMap,A=!!M.roughnessMap,T=M.anisotropy>0,V=M.clearcoat>0,rt=M.dispersion>0,it=M.iridescence>0,D=M.sheen>0,tt=M.transmission>0,Z=T&&!!M.anisotropyMap,nt=V&&!!M.clearcoatMap,ut=V&&!!M.clearcoatNormalMap,J=V&&!!M.clearcoatRoughnessMap,j=it&&!!M.iridescenceMap,ft=it&&!!M.iridescenceThicknessMap,pt=D&&!!M.sheenColorMap,st=D&&!!M.sheenRoughnessMap,gt=!!M.specularMap,xt=!!M.specularColorMap,wt=!!M.specularIntensityMap,P=tt&&!!M.transmissionMap,lt=tt&&!!M.thicknessMap,Y=!!M.gradientMap,et=!!M.alphaMap,dt=M.alphaTest>0,_t=!!M.alphaHash,kt=!!M.extensions;let ie=xr;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ie=r.toneMapping);const ue={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:Q,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ho,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:Xt,envMap:Bt,envMapMode:Bt&&K.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:de,bumpMap:Ot,normalMap:k,displacementMap:d&&Ct,emissiveMap:ne,normalMapObjectSpace:k&&M.normalMapType===gg,normalMapTangentSpace:k&&M.normalMapType===kp,metalnessMap:Lt,roughnessMap:A,anisotropy:T,anisotropyMap:Z,clearcoat:V,clearcoatMap:nt,clearcoatNormalMap:ut,clearcoatRoughnessMap:J,dispersion:rt,iridescence:it,iridescenceMap:j,iridescenceThicknessMap:ft,sheen:D,sheenColorMap:pt,sheenRoughnessMap:st,specularMap:gt,specularColorMap:xt,specularIntensityMap:wt,transmission:tt,transmissionMap:P,thicknessMap:lt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===ks&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:dt,alphaHash:_t,combine:M.combine,mapUv:jt&&g(M.map.channel),aoMapUv:F&&g(M.aoMap.channel),lightMapUv:de&&g(M.lightMap.channel),bumpMapUv:Ot&&g(M.bumpMap.channel),normalMapUv:k&&g(M.normalMap.channel),displacementMapUv:Ct&&g(M.displacementMap.channel),emissiveMapUv:ne&&g(M.emissiveMap.channel),metalnessMapUv:Lt&&g(M.metalnessMap.channel),roughnessMapUv:A&&g(M.roughnessMap.channel),anisotropyMapUv:Z&&g(M.anisotropyMap.channel),clearcoatMapUv:nt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(M.sheenRoughnessMap.channel),specularMapUv:gt&&g(M.specularMap.channel),specularColorMapUv:xt&&g(M.specularColorMap.channel),specularIntensityMapUv:wt&&g(M.specularIntensityMap.channel),transmissionMapUv:P&&g(M.transmissionMap.channel),thicknessMapUv:lt&&g(M.thicknessMap.channel),alphaMapUv:et&&g(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(k||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(jt||et),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Pt,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Tt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:ie,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===xe,decodeVideoTextureEmissive:ne&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Yn,flipSided:M.side===Rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)x.push(L),x.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(S(x,M),y(x,M),x.push(r.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function S(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=_[M.type];let L;if(x){const N=bi[x];L=la.clone(N.uniforms)}else L=M.uniforms;return L}function R(M,x){let L;for(let N=0,B=u.length;N<B;N++){const X=u[N];if(X.cacheKey===x){L=X,++L.usedTimes;break}}return L===void 0&&(L=new xy(r,x,M,s),u.push(L)),L}function w(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function b(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:C}}function Ey(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function by(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function fd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function dd(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,h,_,g,m){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},r[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=g,p.group=m),t++,p}function a(f,d,h,_,g,m){const p=o(f,d,h,_,g,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):e.push(p)}function l(f,d,h,_,g,m){const p=o(f,d,h,_,g,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||by),n.length>1&&n.sort(d||fd),i.length>1&&i.sort(d||fd)}function u(){for(let f=t,d=r.length;f<d;f++){const h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function wy(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new dd,r.set(n,[o])):i>=s.length?(o=new dd,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ay(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function Cy(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Ry=0;function Py(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Dy(r){const t=new Ay,e=Cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,s=new ve,o=new ve;function a(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,_=0,g=0,m=0,p=0,S=0,y=0,v=0,R=0,w=0,b=0;c.sort(Py);for(let M=0,x=c.length;M<x;M++){const L=c[M],N=L.color,B=L.intensity,X=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*B,f+=N.g*B,d+=N.b*B;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],B);b++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=$,n.directionalShadowMatrix[h]=L.shadow.matrix,S++}n.directional[h]=q,h++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[g]=q;const K=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,K.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[g]=K.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=$,v++}g++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(N).multiplyScalar(B),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const K=L.shadow,H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=q,_++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(B),q.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=q,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==h||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==b)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,C.directionalLength=h,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=b,n.version=Ry++)}function l(c,u){let f=0,d=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isSpotLight){const v=n.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function pd(r){const t=new Dy(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ly(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new pd(r),t.set(i,[a])):s>=o.length?(a=new pd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Iy extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uy extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Oy(r,t,e){let n=new Nh;const i=new At,s=new At,o=new ye,a=new Iy({depthPacking:_g}),l=new Uy,c={},u=e.maxTextureSize,f={[Tr]:Rn,[Rn]:Tr,[Yn]:Yn},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Ny,fragmentShader:Fy}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new ze;_.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new fe(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tp;let p=this.type;this.render=function(w,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=r.getRenderTarget(),x=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending($i),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==Vi&&this.type===Vi,X=p===Vi&&this.type!==Vi;for(let $=0,q=w.length;$<q;$++){const K=w[$],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const at=H.getFrameExtents();if(i.multiply(at),s.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/at.x),i.x=s.x*at.x,H.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/at.y),i.y=s.y*at.y,H.mapSize.y=s.y)),H.map===null||B===!0||X===!0){const vt=this.type!==Vi?{minFilter:Kn,magFilter:Kn}:{};H.map!==null&&H.map.dispose(),H.map=new xi(i.x,i.y,vt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const I=H.getViewportCount();for(let vt=0;vt<I;vt++){const Tt=H.getViewport(vt);o.set(s.x*Tt.x,s.y*Tt.y,s.x*Tt.z,s.y*Tt.w),N.viewport(o),H.updateMatrices(K,vt),n=H.getFrustum(),v(b,C,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&S(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,x,L)};function S(w,b){const C=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(b,null,C,d,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(b,null,C,h,g,null)}function y(w,b,C,M){let x=null;const L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)x=L;else if(x=C.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=x.uuid,B=b.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let $=X[B];$===void 0&&($=x.clone(),X[B]=$,b.addEventListener("dispose",R)),x=$}if(x.visible=b.visible,x.wireframe=b.wireframe,M===Vi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:f[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=r.properties.get(x);N.light=C}return x}function v(w,b,C,M,x){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const B=t.update(w),X=w.material;if(Array.isArray(X)){const $=B.groups;for(let q=0,K=$.length;q<K;q++){const H=$[q],at=X[H.materialIndex];if(at&&at.visible){const I=y(w,at,M,x);w.onBeforeShadow(r,w,b,C,B,I,H),r.renderBufferDirect(C,null,B,I,w,H),w.onAfterShadow(r,w,b,C,B,I,H)}}}else if(X.visible){const $=y(w,X,M,x);w.onBeforeShadow(r,w,b,C,B,$,null),r.renderBufferDirect(C,null,B,$,w,null),w.onAfterShadow(r,w,b,C,B,$,null)}}const N=w.children;for(let B=0,X=N.length;B<X;B++)v(N[B],b,C,M,x)}function R(w){w.target.removeEventListener("dispose",R);for(const C in c){const M=c[C],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const By={[au]:lu,[cu]:fu,[uu]:du,[Js]:hu,[lu]:au,[fu]:cu,[du]:uu,[hu]:Js};function zy(r,t){function e(){let P=!1;const lt=new ye;let Y=null;const et=new ye(0,0,0,0);return{setMask:function(dt){Y!==dt&&!P&&(r.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){P=dt},setClear:function(dt,_t,kt,ie,ue){ue===!0&&(dt*=ie,_t*=ie,kt*=ie),lt.set(dt,_t,kt,ie),et.equals(lt)===!1&&(r.clearColor(dt,_t,kt,ie),et.copy(lt))},reset:function(){P=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let P=!1,lt=!1,Y=null,et=null,dt=null;return{setReversed:function(_t){if(lt!==_t){const kt=t.get("EXT_clip_control");lt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const ie=dt;dt=null,this.setClear(ie)}lt=_t},getReversed:function(){return lt},setTest:function(_t){_t?ct(r.DEPTH_TEST):Pt(r.DEPTH_TEST)},setMask:function(_t){Y!==_t&&!P&&(r.depthMask(_t),Y=_t)},setFunc:function(_t){if(lt&&(_t=By[_t]),et!==_t){switch(_t){case au:r.depthFunc(r.NEVER);break;case lu:r.depthFunc(r.ALWAYS);break;case cu:r.depthFunc(r.LESS);break;case Js:r.depthFunc(r.LEQUAL);break;case uu:r.depthFunc(r.EQUAL);break;case hu:r.depthFunc(r.GEQUAL);break;case fu:r.depthFunc(r.GREATER);break;case du:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=_t}},setLocked:function(_t){P=_t},setClear:function(_t){dt!==_t&&(lt&&(_t=1-_t),r.clearDepth(_t),dt=_t)},reset:function(){P=!1,Y=null,et=null,dt=null,lt=!1}}}function i(){let P=!1,lt=null,Y=null,et=null,dt=null,_t=null,kt=null,ie=null,ue=null;return{setTest:function(Et){P||(Et?ct(r.STENCIL_TEST):Pt(r.STENCIL_TEST))},setMask:function(Et){lt!==Et&&!P&&(r.stencilMask(Et),lt=Et)},setFunc:function(Et,Ut,Kt){(Y!==Et||et!==Ut||dt!==Kt)&&(r.stencilFunc(Et,Ut,Kt),Y=Et,et=Ut,dt=Kt)},setOp:function(Et,Ut,Kt){(_t!==Et||kt!==Ut||ie!==Kt)&&(r.stencilOp(Et,Ut,Kt),_t=Et,kt=Ut,ie=Kt)},setLocked:function(Et){P=Et},setClear:function(Et){ue!==Et&&(r.clearStencil(Et),ue=Et)},reset:function(){P=!1,lt=null,Y=null,et=null,dt=null,_t=null,kt=null,ie=null,ue=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],_=null,g=!1,m=null,p=null,S=null,y=null,v=null,R=null,w=null,b=new Vt(0,0,0),C=0,M=!1,x=null,L=null,N=null,B=null,X=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=K>=2);let at=null,I={};const vt=r.getParameter(r.SCISSOR_BOX),Tt=r.getParameter(r.VIEWPORT),qt=new ye().fromArray(vt),Q=new ye().fromArray(Tt);function ot(P,lt,Y,et){const dt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(P,_t),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let kt=0;kt<Y;kt++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(lt+kt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return _t}const Mt={};Mt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(Js),Ot(!1),k(vf),ct(r.CULL_FACE),F($i);function ct(P){u[P]!==!0&&(r.enable(P),u[P]=!0)}function Pt(P){u[P]!==!1&&(r.disable(P),u[P]=!1)}function Dt(P,lt){return f[P]!==lt?(r.bindFramebuffer(P,lt),f[P]=lt,P===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=lt),P===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Gt(P,lt){let Y=h,et=!1;if(P){Y=d.get(lt),Y===void 0&&(Y=[],d.set(lt,Y));const dt=P.textures;if(Y.length!==dt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,kt=dt.length;_t<kt;_t++)Y[_t]=r.COLOR_ATTACHMENT0+_t;Y.length=dt.length,et=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,et=!0);et&&r.drawBuffers(Y)}function jt(P){return _!==P?(r.useProgram(P),_=P,!0):!1}const Xt={[Hr]:r.FUNC_ADD,[$_]:r.FUNC_SUBTRACT,[Z_]:r.FUNC_REVERSE_SUBTRACT};Xt[K_]=r.MIN,Xt[J_]=r.MAX;const Bt={[j_]:r.ZERO,[Q_]:r.ONE,[tg]:r.SRC_COLOR,[su]:r.SRC_ALPHA,[og]:r.SRC_ALPHA_SATURATE,[rg]:r.DST_COLOR,[ng]:r.DST_ALPHA,[eg]:r.ONE_MINUS_SRC_COLOR,[ou]:r.ONE_MINUS_SRC_ALPHA,[sg]:r.ONE_MINUS_DST_COLOR,[ig]:r.ONE_MINUS_DST_ALPHA,[ag]:r.CONSTANT_COLOR,[lg]:r.ONE_MINUS_CONSTANT_COLOR,[cg]:r.CONSTANT_ALPHA,[ug]:r.ONE_MINUS_CONSTANT_ALPHA};function F(P,lt,Y,et,dt,_t,kt,ie,ue,Et){if(P===$i){g===!0&&(Pt(r.BLEND),g=!1);return}if(g===!1&&(ct(r.BLEND),g=!0),P!==q_){if(P!==m||Et!==M){if((p!==Hr||v!==Hr)&&(r.blendEquation(r.FUNC_ADD),p=Hr,v=Hr),Et)switch(P){case ks:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Si:r.blendFunc(r.ONE,r.ONE);break;case xf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ks:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Si:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case xf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}S=null,y=null,R=null,w=null,b.set(0,0,0),C=0,m=P,M=Et}return}dt=dt||lt,_t=_t||Y,kt=kt||et,(lt!==p||dt!==v)&&(r.blendEquationSeparate(Xt[lt],Xt[dt]),p=lt,v=dt),(Y!==S||et!==y||_t!==R||kt!==w)&&(r.blendFuncSeparate(Bt[Y],Bt[et],Bt[_t],Bt[kt]),S=Y,y=et,R=_t,w=kt),(ie.equals(b)===!1||ue!==C)&&(r.blendColor(ie.r,ie.g,ie.b,ue),b.copy(ie),C=ue),m=P,M=!1}function de(P,lt){P.side===Yn?Pt(r.CULL_FACE):ct(r.CULL_FACE);let Y=P.side===Rn;lt&&(Y=!Y),Ot(Y),P.blending===ks&&P.transparent===!1?F($i):F(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const et=P.stencilWrite;a.setTest(et),et&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(P){x!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),x=P)}function k(P){P!==W_?(ct(r.CULL_FACE),P!==L&&(P===vf?r.cullFace(r.BACK):P===X_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pt(r.CULL_FACE),L=P}function Ct(P){P!==N&&(q&&r.lineWidth(P),N=P)}function ne(P,lt,Y){P?(ct(r.POLYGON_OFFSET_FILL),(B!==lt||X!==Y)&&(r.polygonOffset(lt,Y),B=lt,X=Y)):Pt(r.POLYGON_OFFSET_FILL)}function Lt(P){P?ct(r.SCISSOR_TEST):Pt(r.SCISSOR_TEST)}function A(P){P===void 0&&(P=r.TEXTURE0+$-1),at!==P&&(r.activeTexture(P),at=P)}function T(P,lt,Y){Y===void 0&&(at===null?Y=r.TEXTURE0+$-1:Y=at);let et=I[Y];et===void 0&&(et={type:void 0,texture:void 0},I[Y]=et),(et.type!==P||et.texture!==lt)&&(at!==Y&&(r.activeTexture(Y),at=Y),r.bindTexture(P,lt||Mt[P]),et.type=P,et.texture=lt)}function V(){const P=I[at];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function rt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function D(){try{r.texSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{r.texSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ut(){try{r.texStorage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{r.texStorage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{r.texImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{r.texImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(P){qt.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),qt.copy(P))}function st(P){Q.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),Q.copy(P))}function gt(P,lt){let Y=c.get(lt);Y===void 0&&(Y=new WeakMap,c.set(lt,Y));let et=Y.get(P);et===void 0&&(et=r.getUniformBlockIndex(lt,P.name),Y.set(P,et))}function xt(P,lt){const et=c.get(lt).get(P);l.get(lt)!==et&&(r.uniformBlockBinding(lt,et,P.__bindingPointIndex),l.set(lt,et))}function wt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},at=null,I={},f={},d=new WeakMap,h=[],_=null,g=!1,m=null,p=null,S=null,y=null,v=null,R=null,w=null,b=new Vt(0,0,0),C=0,M=!1,x=null,L=null,N=null,B=null,X=null,qt.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Pt,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:jt,setBlending:F,setMaterial:de,setFlipSided:Ot,setCullFace:k,setLineWidth:Ct,setPolygonOffset:ne,setScissorTest:Lt,activeTexture:A,bindTexture:T,unbindTexture:V,compressedTexImage2D:rt,compressedTexImage3D:it,texImage2D:j,texImage3D:ft,updateUBOMapping:gt,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:J,texSubImage2D:D,texSubImage3D:tt,compressedTexSubImage2D:Z,compressedTexSubImage3D:nt,scissor:pt,viewport:st,reset:wt}}function md(r,t,e,n){const i=ky(n);switch(e){case Up:return r*t;case Fp:return r*t;case Op:return r*t*2;case Rh:return r*t/i.components*i.byteLength;case Ph:return r*t/i.components*i.byteLength;case Bp:return r*t*2/i.components*i.byteLength;case Dh:return r*t*2/i.components*i.byteLength;case Np:return r*t*3/i.components*i.byteLength;case vi:return r*t*4/i.components*i.byteLength;case Lh:return r*t*4/i.components*i.byteLength;case pl:case ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _l:case gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xu:case yu:return Math.max(r,16)*Math.max(t,8)/4;case vu:case Mu:return Math.max(r,8)*Math.max(t,8)/2;case Su:case Tu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Eu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Au:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Pu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Du:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Iu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Fu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ou:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Bu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case vl:case zu:case ku:return Math.ceil(r/4)*Math.ceil(t/4)*16;case zp:case Hu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Vu:case Gu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(r){switch(r){case ji:case Dp:return{byteLength:1,components:1};case aa:case Lp:case Zi:return{byteLength:2,components:1};case Ah:case Ch:return{byteLength:2,components:4};case es:case wh:case Ci:return{byteLength:4,components:1};case Ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Hy(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,T){return h?new OffscreenCanvas(A,T):Dl("canvas")}function g(A,T,V){let rt=1;const it=Lt(A);if((it.width>V||it.height>V)&&(rt=V/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const D=Math.floor(rt*it.width),tt=Math.floor(rt*it.height);f===void 0&&(f=_(D,tt));const Z=T?_(D,tt):f;return Z.width=D,Z.height=tt,Z.getContext("2d").drawImage(A,0,0,D,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+D+"x"+tt+")."),Z}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(A,T,V,rt,it=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let D=T;if(T===r.RED&&(V===r.FLOAT&&(D=r.R32F),V===r.HALF_FLOAT&&(D=r.R16F),V===r.UNSIGNED_BYTE&&(D=r.R8)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(D=r.R8UI),V===r.UNSIGNED_SHORT&&(D=r.R16UI),V===r.UNSIGNED_INT&&(D=r.R32UI),V===r.BYTE&&(D=r.R8I),V===r.SHORT&&(D=r.R16I),V===r.INT&&(D=r.R32I)),T===r.RG&&(V===r.FLOAT&&(D=r.RG32F),V===r.HALF_FLOAT&&(D=r.RG16F),V===r.UNSIGNED_BYTE&&(D=r.RG8)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(D=r.RG8UI),V===r.UNSIGNED_SHORT&&(D=r.RG16UI),V===r.UNSIGNED_INT&&(D=r.RG32UI),V===r.BYTE&&(D=r.RG8I),V===r.SHORT&&(D=r.RG16I),V===r.INT&&(D=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(D=r.RGB8UI),V===r.UNSIGNED_SHORT&&(D=r.RGB16UI),V===r.UNSIGNED_INT&&(D=r.RGB32UI),V===r.BYTE&&(D=r.RGB8I),V===r.SHORT&&(D=r.RGB16I),V===r.INT&&(D=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),V===r.UNSIGNED_INT&&(D=r.RGBA32UI),V===r.BYTE&&(D=r.RGBA8I),V===r.SHORT&&(D=r.RGBA16I),V===r.INT&&(D=r.RGBA32I)),T===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),T===r.RGBA){const tt=it?ql:ce.getTransfer(rt);V===r.FLOAT&&(D=r.RGBA32F),V===r.HALF_FLOAT&&(D=r.RGBA16F),V===r.UNSIGNED_BYTE&&(D=tt===xe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return(D===r.R16F||D===r.R32F||D===r.RG16F||D===r.RG32F||D===r.RGBA16F||D===r.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function v(A,T){let V;return A?T===null||T===es||T===to?V=r.DEPTH24_STENCIL8:T===Ci?V=r.DEPTH32F_STENCIL8:T===aa&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===to?V=r.DEPTH_COMPONENT24:T===Ci?V=r.DEPTH_COMPONENT32F:T===aa&&(V=r.DEPTH_COMPONENT16),V}function R(A,T){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Kn&&A.minFilter!==Ai?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function w(A){const T=A.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&u.delete(T)}function b(A){const T=A.target;T.removeEventListener("dispose",b),x(T)}function C(A){const T=n.get(A);if(T.__webglInit===void 0)return;const V=A.source,rt=d.get(V);if(rt){const it=rt[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(A),Object.keys(rt).length===0&&d.delete(V)}n.remove(A)}function M(A){const T=n.get(A);r.deleteTexture(T.__webglTexture);const V=A.source,rt=d.get(V);delete rt[T.__cacheKey],o.memory.textures--}function x(A){const T=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let it=0;it<T.__webglFramebuffer[rt].length;it++)r.deleteFramebuffer(T.__webglFramebuffer[rt][it]);else r.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)r.deleteFramebuffer(T.__webglFramebuffer[rt]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=A.textures;for(let rt=0,it=V.length;rt<it;rt++){const D=n.get(V[rt]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(V[rt])}n.remove(A)}let L=0;function N(){L=0}function B(){const A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A}function X(A){const T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function $(A,T){const V=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){const rt=A.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,A,T);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function q(A,T){const V=n.get(A);if(A.version>0&&V.__version!==A.version){Q(V,A,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function K(A,T){const V=n.get(A);if(A.version>0&&V.__version!==A.version){Q(V,A,T);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function H(A,T){const V=n.get(A);if(A.version>0&&V.__version!==A.version){ot(V,A,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}const at={[_u]:r.REPEAT,[Gr]:r.CLAMP_TO_EDGE,[gu]:r.MIRRORED_REPEAT},I={[Kn]:r.NEAREST,[pg]:r.NEAREST_MIPMAP_NEAREST,[Ta]:r.NEAREST_MIPMAP_LINEAR,[Ai]:r.LINEAR,[nc]:r.LINEAR_MIPMAP_NEAREST,[Wr]:r.LINEAR_MIPMAP_LINEAR},vt={[vg]:r.NEVER,[Eg]:r.ALWAYS,[xg]:r.LESS,[Hp]:r.LEQUAL,[Mg]:r.EQUAL,[Tg]:r.GEQUAL,[yg]:r.GREATER,[Sg]:r.NOTEQUAL};function Tt(A,T){if(T.type===Ci&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ai||T.magFilter===nc||T.magFilter===Ta||T.magFilter===Wr||T.minFilter===Ai||T.minFilter===nc||T.minFilter===Ta||T.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,at[T.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,at[T.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,at[T.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,I[T.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,I[T.minFilter]),T.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kn||T.minFilter!==Ta&&T.minFilter!==Wr||T.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(A,T){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",w));const rt=T.source;let it=d.get(rt);it===void 0&&(it={},d.set(rt,it));const D=X(T);if(D!==A.__cacheKey){it[D]===void 0&&(it[D]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[D].usedTimes++;const tt=it[A.__cacheKey];tt!==void 0&&(it[A.__cacheKey].usedTimes--,tt.usedTimes===0&&M(T)),A.__cacheKey=D,A.__webglTexture=it[D].texture}return V}function Q(A,T,V){let rt=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=r.TEXTURE_3D);const it=qt(A,T),D=T.source;e.bindTexture(rt,A.__webglTexture,r.TEXTURE0+V);const tt=n.get(D);if(D.version!==tt.__version||it===!0){e.activeTexture(r.TEXTURE0+V);const Z=ce.getPrimaries(ce.workingColorSpace),nt=T.colorSpace===fr?null:ce.getPrimaries(T.colorSpace),ut=T.colorSpace===fr||Z===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let J=g(T.image,!1,i.maxTextureSize);J=ne(T,J);const j=s.convert(T.format,T.colorSpace),ft=s.convert(T.type);let pt=y(T.internalFormat,j,ft,T.colorSpace,T.isVideoTexture);Tt(rt,T);let st;const gt=T.mipmaps,xt=T.isVideoTexture!==!0,wt=tt.__version===void 0||it===!0,P=D.dataReady,lt=R(T,J);if(T.isDepthTexture)pt=v(T.format===eo,T.type),wt&&(xt?e.texStorage2D(r.TEXTURE_2D,1,pt,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,pt,J.width,J.height,0,j,ft,null));else if(T.isDataTexture)if(gt.length>0){xt&&wt&&e.texStorage2D(r.TEXTURE_2D,lt,pt,gt[0].width,gt[0].height);for(let Y=0,et=gt.length;Y<et;Y++)st=gt[Y],xt?P&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,j,ft,st.data):e.texImage2D(r.TEXTURE_2D,Y,pt,st.width,st.height,0,j,ft,st.data);T.generateMipmaps=!1}else xt?(wt&&e.texStorage2D(r.TEXTURE_2D,lt,pt,J.width,J.height),P&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,J.width,J.height,j,ft,J.data)):e.texImage2D(r.TEXTURE_2D,0,pt,J.width,J.height,0,j,ft,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&wt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,pt,gt[0].width,gt[0].height,J.depth);for(let Y=0,et=gt.length;Y<et;Y++)if(st=gt[Y],T.format!==vi)if(j!==null)if(xt){if(P)if(T.layerUpdates.size>0){const dt=md(st.width,st.height,T.format,T.type);for(const _t of T.layerUpdates){const kt=st.data.subarray(_t*dt/st.data.BYTES_PER_ELEMENT,(_t+1)*dt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,_t,st.width,st.height,1,j,kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,J.depth,j,st.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,pt,st.width,st.height,J.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?P&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,J.depth,j,ft,st.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,pt,st.width,st.height,J.depth,0,j,ft,st.data)}else{xt&&wt&&e.texStorage2D(r.TEXTURE_2D,lt,pt,gt[0].width,gt[0].height);for(let Y=0,et=gt.length;Y<et;Y++)st=gt[Y],T.format!==vi?j!==null?xt?P&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,j,st.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,pt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?P&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,j,ft,st.data):e.texImage2D(r.TEXTURE_2D,Y,pt,st.width,st.height,0,j,ft,st.data)}else if(T.isDataArrayTexture)if(xt){if(wt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,pt,J.width,J.height,J.depth),P)if(T.layerUpdates.size>0){const Y=md(J.width,J.height,T.format,T.type);for(const et of T.layerUpdates){const dt=J.data.subarray(et*Y/J.data.BYTES_PER_ELEMENT,(et+1)*Y/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,j,ft,dt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,pt,J.width,J.height,J.depth,0,j,ft,J.data);else if(T.isData3DTexture)xt?(wt&&e.texStorage3D(r.TEXTURE_3D,lt,pt,J.width,J.height,J.depth),P&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)):e.texImage3D(r.TEXTURE_3D,0,pt,J.width,J.height,J.depth,0,j,ft,J.data);else if(T.isFramebufferTexture){if(wt)if(xt)e.texStorage2D(r.TEXTURE_2D,lt,pt,J.width,J.height);else{let Y=J.width,et=J.height;for(let dt=0;dt<lt;dt++)e.texImage2D(r.TEXTURE_2D,dt,pt,Y,et,0,j,ft,null),Y>>=1,et>>=1}}else if(gt.length>0){if(xt&&wt){const Y=Lt(gt[0]);e.texStorage2D(r.TEXTURE_2D,lt,pt,Y.width,Y.height)}for(let Y=0,et=gt.length;Y<et;Y++)st=gt[Y],xt?P&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,j,ft,st):e.texImage2D(r.TEXTURE_2D,Y,pt,j,ft,st);T.generateMipmaps=!1}else if(xt){if(wt){const Y=Lt(J);e.texStorage2D(r.TEXTURE_2D,lt,pt,Y.width,Y.height)}P&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,j,ft,J)}else e.texImage2D(r.TEXTURE_2D,0,pt,j,ft,J);m(T)&&p(rt),tt.__version=D.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ot(A,T,V){if(T.image.length!==6)return;const rt=qt(A,T),it=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+V);const D=n.get(it);if(it.version!==D.__version||rt===!0){e.activeTexture(r.TEXTURE0+V);const tt=ce.getPrimaries(ce.workingColorSpace),Z=T.colorSpace===fr?null:ce.getPrimaries(T.colorSpace),nt=T.colorSpace===fr||tt===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const ut=T.isCompressedTexture||T.image[0].isCompressedTexture,J=T.image[0]&&T.image[0].isDataTexture,j=[];for(let et=0;et<6;et++)!ut&&!J?j[et]=g(T.image[et],!0,i.maxCubemapSize):j[et]=J?T.image[et].image:T.image[et],j[et]=ne(T,j[et]);const ft=j[0],pt=s.convert(T.format,T.colorSpace),st=s.convert(T.type),gt=y(T.internalFormat,pt,st,T.colorSpace),xt=T.isVideoTexture!==!0,wt=D.__version===void 0||rt===!0,P=it.dataReady;let lt=R(T,ft);Tt(r.TEXTURE_CUBE_MAP,T);let Y;if(ut){xt&&wt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,gt,ft.width,ft.height);for(let et=0;et<6;et++){Y=j[et].mipmaps;for(let dt=0;dt<Y.length;dt++){const _t=Y[dt];T.format!==vi?pt!==null?xt?P&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,_t.width,_t.height,pt,_t.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,gt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,_t.width,_t.height,pt,st,_t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,gt,_t.width,_t.height,0,pt,st,_t.data)}}}else{if(Y=T.mipmaps,xt&&wt){Y.length>0&&lt++;const et=Lt(j[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,gt,et.width,et.height)}for(let et=0;et<6;et++)if(J){xt?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,j[et].width,j[et].height,pt,st,j[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,gt,j[et].width,j[et].height,0,pt,st,j[et].data);for(let dt=0;dt<Y.length;dt++){const kt=Y[dt].image[et].image;xt?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,kt.width,kt.height,pt,st,kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,gt,kt.width,kt.height,0,pt,st,kt.data)}}else{xt?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt,st,j[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,gt,pt,st,j[et]);for(let dt=0;dt<Y.length;dt++){const _t=Y[dt];xt?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,pt,st,_t.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,gt,pt,st,_t.image[et])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),D.__version=it.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Mt(A,T,V,rt,it,D){const tt=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),nt=y(V.internalFormat,tt,Z,V.colorSpace),ut=n.get(T),J=n.get(V);if(J.__renderTarget=T,!ut.__hasExternalTextures){const j=Math.max(1,T.width>>D),ft=Math.max(1,T.height>>D);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,D,nt,j,ft,T.depth,0,tt,Z,null):e.texImage2D(it,D,nt,j,ft,0,tt,Z,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),k(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,it,J.__webglTexture,0,Ot(T)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,it,J.__webglTexture,D),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(A,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,A),T.depthBuffer){const rt=T.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,D=v(T.stencilBuffer,it),tt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=Ot(T);k(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Z,D,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,D,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,D,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,A)}else{const rt=T.textures;for(let it=0;it<rt.length;it++){const D=rt[it],tt=s.convert(D.format,D.colorSpace),Z=s.convert(D.type),nt=y(D.internalFormat,tt,Z,D.colorSpace),ut=Ot(T);V&&k(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,nt,T.width,T.height):k(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,nt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,nt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pt(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(T.depthTexture);rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const it=rt.__webglTexture,D=Ot(T);if(T.depthTexture.format===Hs)k(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(T.depthTexture.format===eo)k(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Dt(A){const T=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){const rt=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=rt}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pt(T.__webglFramebuffer,A)}else if(V){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=r.createRenderbuffer(),ct(T.__webglDepthbuffer[rt],A,!1);else{const it=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,D)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ct(T.__webglDepthbuffer,A,!1);else{const rt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Gt(A,T,V){const rt=n.get(A);T!==void 0&&Mt(rt.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Dt(A)}function jt(A){const T=A.texture,V=n.get(A),rt=n.get(T);A.addEventListener("dispose",b);const it=A.textures,D=A.isWebGLCubeRenderTarget===!0,tt=it.length>1;if(tt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=T.version,o.memory.textures++),D){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let nt=0;nt<T.mipmaps.length;nt++)V.__webglFramebuffer[Z][nt]=r.createFramebuffer()}else V.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)V.__webglFramebuffer[Z]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(tt)for(let Z=0,nt=it.length;Z<nt;Z++){const ut=n.get(it[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&k(A)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<it.length;Z++){const nt=it[Z];V.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const ut=s.convert(nt.format,nt.colorSpace),J=s.convert(nt.type),j=y(nt.internalFormat,ut,J,nt.colorSpace,A.isXRRenderTarget===!0),ft=Ot(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,j,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),Tt(r.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Mt(V.__webglFramebuffer[Z][nt],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt);else Mt(V.__webglFramebuffer[Z],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let Z=0,nt=it.length;Z<nt;Z++){const ut=it[Z],J=n.get(ut);e.bindTexture(r.TEXTURE_2D,J.__webglTexture),Tt(r.TEXTURE_2D,ut),Mt(V.__webglFramebuffer,A,ut,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,0),m(ut)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Z=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),Tt(Z,T),T.mipmaps&&T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Mt(V.__webglFramebuffer[nt],A,T,r.COLOR_ATTACHMENT0,Z,nt);else Mt(V.__webglFramebuffer,A,T,r.COLOR_ATTACHMENT0,Z,0);m(T)&&p(Z),e.unbindTexture()}A.depthBuffer&&Dt(A)}function Xt(A){const T=A.textures;for(let V=0,rt=T.length;V<rt;V++){const it=T[V];if(m(it)){const D=S(A),tt=n.get(it).__webglTexture;e.bindTexture(D,tt),p(D),e.unbindTexture()}}}const Bt=[],F=[];function de(A){if(A.samples>0){if(k(A)===!1){const T=A.textures,V=A.width,rt=A.height;let it=r.COLOR_BUFFER_BIT;const D=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=n.get(A),Z=T.length>1;if(Z)for(let nt=0;nt<T.length;nt++)e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let nt=0;nt<T.length;nt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,tt.__webglColorRenderbuffer[nt]);const ut=n.get(T[nt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ut,0)}r.blitFramebuffer(0,0,V,rt,0,0,V,rt,it,r.NEAREST),l===!0&&(Bt.length=0,F.length=0,Bt.push(r.COLOR_ATTACHMENT0+nt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Bt.push(D),F.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let nt=0;nt<T.length;nt++){e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,tt.__webglColorRenderbuffer[nt]);const ut=n.get(T[nt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.TEXTURE_2D,ut,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const T=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ot(A){return Math.min(i.maxSamples,A.samples)}function k(A){const T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(A){const T=o.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function ne(A,T){const V=A.colorSpace,rt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ho&&V!==fr&&(ce.getTransfer(V)===xe?(rt!==vi||it!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Gt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=k}function Vy(r,t){function e(n,i=fr){let s;const o=ce.getTransfer(i);if(n===ji)return r.UNSIGNED_BYTE;if(n===Ah)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ch)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ip)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Dp)return r.BYTE;if(n===Lp)return r.SHORT;if(n===aa)return r.UNSIGNED_SHORT;if(n===wh)return r.INT;if(n===es)return r.UNSIGNED_INT;if(n===Ci)return r.FLOAT;if(n===Zi)return r.HALF_FLOAT;if(n===Up)return r.ALPHA;if(n===Np)return r.RGB;if(n===vi)return r.RGBA;if(n===Fp)return r.LUMINANCE;if(n===Op)return r.LUMINANCE_ALPHA;if(n===Hs)return r.DEPTH_COMPONENT;if(n===eo)return r.DEPTH_STENCIL;if(n===Rh)return r.RED;if(n===Ph)return r.RED_INTEGER;if(n===Bp)return r.RG;if(n===Dh)return r.RG_INTEGER;if(n===Lh)return r.RGBA_INTEGER;if(n===pl||n===ml||n===_l||n===gl)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===xu||n===Mu||n===yu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===Tu||n===Eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Su||n===Tu)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bu||n===wu||n===Au||n===Cu||n===Ru||n===Pu||n===Du||n===Lu||n===Iu||n===Uu||n===Nu||n===Fu||n===Ou||n===Bu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Au)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ru)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Du)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Iu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===zu||n===ku)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===vl)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zp||n===Hu||n===Vu||n===Gu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Gy extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xr extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wy={type:"move"};class Rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,_=.005;c.inputState.pinching&&d>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`;class qy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Pn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new De({vertexShader:Xy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $y extends fo{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const g=new qy,m=e.getContextAttributes();let p=null,S=null;const y=[],v=[],R=new At;let w=null;const b=new Ln;b.viewport=new ye;const C=new Ln;C.viewport=new ye;const M=[b,C],x=new Gy;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=y[Q];return ot===void 0&&(ot=new Rc,y[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=y[Q];return ot===void 0&&(ot=new Rc,y[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=y[Q];return ot===void 0&&(ot=new Rc,y[Q]=ot),ot.getHandSpace()};function B(Q){const ot=v.indexOf(Q.inputSource);if(ot===-1)return;const Mt=y[ot];Mt!==void 0&&(Mt.update(Q.inputSource,Q.frame,c||o),Mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",$);for(let Q=0;Q<y.length;Q++){const ot=v[Q];ot!==null&&(v[Q]=null,y[Q].disconnect(ot))}L=null,N=null,g.reset(),t.setRenderTarget(p),h=null,d=null,f=null,i=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new xi(h.framebufferWidth,h.framebufferHeight,{format:vi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Mt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?eo:Hs,Mt=m.stencil?to:es);const Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new xi(d.textureWidth,d.textureHeight,{format:vi,type:ji,depthTexture:new Qp(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Q){for(let ot=0;ot<Q.removed.length;ot++){const Mt=Q.removed[ot],ct=v.indexOf(Mt);ct>=0&&(v[ct]=null,y[ct].disconnect(Mt))}for(let ot=0;ot<Q.added.length;ot++){const Mt=Q.added[ot];let ct=v.indexOf(Mt);if(ct===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=v.length){v.push(Mt),ct=Dt;break}else if(v[Dt]===null){v[Dt]=Mt,ct=Dt;break}if(ct===-1)break}const Pt=y[ct];Pt&&Pt.connect(Mt)}}const q=new U,K=new U;function H(Q,ot,Mt){q.setFromMatrixPosition(ot.matrixWorld),K.setFromMatrixPosition(Mt.matrixWorld);const ct=q.distanceTo(K),Pt=ot.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Gt=Pt[14]/(Pt[10]-1),jt=Pt[14]/(Pt[10]+1),Xt=(Pt[9]+1)/Pt[5],Bt=(Pt[9]-1)/Pt[5],F=(Pt[8]-1)/Pt[0],de=(Dt[8]+1)/Dt[0],Ot=Gt*F,k=Gt*de,Ct=ct/(-F+de),ne=Ct*-F;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ne),Q.translateZ(Ct),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Pt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Lt=Gt+Ct,A=jt+Ct,T=Ot-ne,V=k+(ct-ne),rt=Xt*jt/A*Lt,it=Bt*jt/A*Lt;Q.projectionMatrix.makePerspective(T,V,rt,it,Lt,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function at(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ot=Q.near,Mt=Q.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),x.near=C.near=b.near=ot,x.far=C.far=b.far=Mt,(L!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,N=x.far),b.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,x.layers.mask=b.layers.mask|C.layers.mask;const ct=Q.parent,Pt=x.cameras;at(x,ct);for(let Dt=0;Dt<Pt.length;Dt++)at(Pt[Dt],ct);Pt.length===2?H(x,b,C):x.projectionMatrix.copy(b.projectionMatrix),I(Q,x,ct)};function I(Q,ot,Mt){Mt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(Mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=no*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let vt=null;function Tt(Q,ot){if(u=ot.getViewerPose(c||o),_=ot,u!==null){const Mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let ct=!1;Mt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Dt=0;Dt<Mt.length;Dt++){const Gt=Mt[Dt];let jt=null;if(h!==null)jt=h.getViewport(Gt);else{const Bt=f.getViewSubImage(d,Gt);jt=Bt.viewport,Dt===0&&(t.setRenderTargetTextures(S,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(S))}let Xt=M[Dt];Xt===void 0&&(Xt=new Ln,Xt.layers.enable(Dt),Xt.viewport=new ye,M[Dt]=Xt),Xt.matrix.fromArray(Gt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Gt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(jt.x,jt.y,jt.width,jt.height),Dt===0&&(x.matrix.copy(Xt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(Xt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Dt=f.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(t,Dt,i.renderState)}}for(let Mt=0;Mt<y.length;Mt++){const ct=v[Mt],Pt=y[Mt];ct!==null&&Pt!==void 0&&Pt.update(ct,ot,c||o)}vt&&vt(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),_=null}const qt=new jp;qt.setAnimationLoop(Tt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}}const Ir=new Ii,Zy=new ve;function Ky(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zp(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,v=S.envMapRotation;y&&(m.envMap.value=y,Ir.copy(v),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),m.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(Ir)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jy(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function c(S,y){let v=i[S.id];v===void 0&&(_(S),v=u(S),i[S.id]=v,S.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(S,R);const w=t.render.frame;s[S.id]!==w&&(d(S),s[S.id]=w)}function u(S){const y=f();S.__bindingPointIndex=y;const v=r.createBuffer(),R=S.__size,w=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=i[S.id],v=S.uniforms,R=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,b=v.length;w<b;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,x=C.length;M<x;M++){const L=C[M];if(h(L,w,M,R)===!0){const N=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let $=0;$<B.length;$++){const q=B[$],K=g(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,N+X,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,y,v,R){const w=S.value,b=y+"_"+v;if(R[b]===void 0)return typeof w=="number"||typeof w=="boolean"?R[b]=w:R[b]=w.clone(),!0;{const C=R[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return R[b]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function _(S){const y=S.uniforms;let v=0;const R=16;for(let b=0,C=y.length;b<C;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let x=0,L=M.length;x<L;x++){const N=M[x],B=Array.isArray(N.value)?N.value:[N.value];for(let X=0,$=B.length;X<$;X++){const q=B[X],K=g(q),H=v%R,at=H%K.boundary,I=H+at;v+=at,I!==0&&R-I<K.storage&&(v+=R-I),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}const w=v%R;return w>0&&(v+=R-w),S.__size=v,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const S in i)r.deleteBuffer(i[S]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class jy{constructor(t={}){const{canvas:e=Hg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=xr,this.toneMappingExposure=1;const v=this;let R=!1,w=0,b=0,C=null,M=-1,x=null;const L=new ye,N=new ye;let B=null;const X=new Vt(0);let $=0,q=e.width,K=e.height,H=1,at=null,I=null;const vt=new ye(0,0,q,K),Tt=new ye(0,0,q,K);let qt=!1;const Q=new Nh;let ot=!1,Mt=!1;const ct=new ve,Pt=new ve,Dt=new U,Gt=new ye,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Bt(){return C===null?H:1}let F=n;function de(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Eh}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){const O="webgl2";if(F=de(O,E),F===null)throw de(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,k,Ct,ne,Lt,A,T,V,rt,it,D,tt,Z,nt,ut,J,j,ft,pt,st,gt,xt,wt,P;function lt(){Ot=new iM(F),Ot.init(),xt=new Vy(F,Ot),k=new Jx(F,Ot,t,xt),Ct=new zy(F,Ot),k.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),ne=new oM(F),Lt=new Ey,A=new Hy(F,Ot,Ct,Lt,k,xt,ne),T=new Qx(v),V=new nM(v),rt=new d0(F),wt=new Zx(F,rt),it=new rM(F,rt,ne,wt),D=new lM(F,it,rt,ne),pt=new aM(F,k,A),J=new jx(Lt),tt=new Ty(v,T,V,Ot,k,wt,J),Z=new Ky(v,Lt),nt=new wy,ut=new Ly(Ot),ft=new $x(v,T,V,Ct,D,h,l),j=new Oy(v,D,k),P=new Jy(F,ne,k,Ct),st=new Kx(F,Ot,ne),gt=new sM(F,Ot,ne),ne.programs=tt.programs,v.capabilities=k,v.extensions=Ot,v.properties=Lt,v.renderLists=nt,v.shadowMap=j,v.state=Ct,v.info=ne}lt();const Y=new $y(v,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(q,K,!1))},this.getSize=function(E){return E.set(q,K)},this.setSize=function(E,O,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,K=O,e.width=Math.floor(E*H),e.height=Math.floor(O*H),G===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(q*H,K*H).floor()},this.setDrawingBufferSize=function(E,O,G){q=E,K=O,H=G,e.width=Math.floor(E*G),e.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,O,G,W){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,O,G,W),Ct.viewport(L.copy(vt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Tt)},this.setScissor=function(E,O,G,W){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,O,G,W),Ct.scissor(N.copy(Tt).multiplyScalar(H).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){Ct.setScissorTest(qt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){I=E},this.getClearColor=function(E){return E.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(E=!0,O=!0,G=!0){let W=0;if(E){let z=!1;if(C!==null){const ht=C.texture.format;z=ht===Lh||ht===Dh||ht===Ph}if(z){const ht=C.texture.type,mt=ht===ji||ht===es||ht===aa||ht===to||ht===Ah||ht===Ch,yt=ft.getClearColor(),Rt=ft.getClearAlpha(),Wt=yt.r,Zt=yt.g,Nt=yt.b;mt?(_[0]=Wt,_[1]=Zt,_[2]=Nt,_[3]=Rt,F.clearBufferuiv(F.COLOR,0,_)):(g[0]=Wt,g[1]=Zt,g[2]=Nt,g[3]=Rt,F.clearBufferiv(F.COLOR,0,g))}else W|=F.COLOR_BUFFER_BIT}O&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),nt.dispose(),ut.dispose(),Lt.dispose(),T.dispose(),V.dispose(),D.dispose(),wt.dispose(),P.dispose(),tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",St),Y.removeEventListener("sessionend",$t),Ft.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=ne.autoReset,O=j.enabled,G=j.autoUpdate,W=j.needsUpdate,z=j.type;lt(),ne.autoReset=E,j.enabled=O,j.autoUpdate=G,j.needsUpdate=W,j.type=z}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const O=E.target;O.removeEventListener("dispose",kt),ie(O)}function ie(E){ue(E),Lt.remove(E)}function ue(E){const O=Lt.get(E).programs;O!==void 0&&(O.forEach(function(G){tt.releaseProgram(G)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,W,z,ht){O===null&&(O=jt);const mt=z.isMesh&&z.matrixWorld.determinant()<0,yt=Bn(E,O,G,W,z);Ct.setMaterial(W,mt);let Rt=G.index,Wt=1;if(W.wireframe===!0){if(Rt=it.getWireframeAttribute(G),Rt===void 0)return;Wt=2}const Zt=G.drawRange,Nt=G.attributes.position;let Jt=Zt.start*Wt,he=(Zt.start+Zt.count)*Wt;ht!==null&&(Jt=Math.max(Jt,ht.start*Wt),he=Math.min(he,(ht.start+ht.count)*Wt)),Rt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,Rt.count)):Nt!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Nt.count));const me=he-Jt;if(me<0||me===1/0)return;wt.setup(z,W,yt,G,Rt);let Xe,_e=st;if(Rt!==null&&(Xe=rt.get(Rt),_e=gt,_e.setIndex(Xe)),z.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*Bt()),_e.setMode(F.LINES)):_e.setMode(F.TRIANGLES);else if(z.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),Ct.setLineWidth(zt*Bt()),z.isLineSegments?_e.setMode(F.LINES):z.isLineLoop?_e.setMode(F.LINE_LOOP):_e.setMode(F.LINE_STRIP)}else z.isPoints?_e.setMode(F.POINTS):z.isSprite&&_e.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)_e.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))_e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const zt=z._multiDrawStarts,Fi=z._multiDrawCounts,ge=z._multiDrawCount,hi=Rt?rt.get(Rt).bytesPerElement:1,ds=Lt.get(W).currentProgram.getUniforms();for(let zn=0;zn<ge;zn++)ds.setValue(F,"_gl_DrawID",zn),_e.render(zt[zn]/hi,Fi[zn])}else if(z.isInstancedMesh)_e.renderInstances(Jt,me,z.count);else if(G.isInstancedBufferGeometry){const zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fi=Math.min(G.instanceCount,zt);_e.renderInstances(Jt,me,Fi)}else _e.render(Jt,me)};function Et(E,O,G){E.transparent===!0&&E.side===Yn&&E.forceSinglePass===!1?(E.side=Rn,E.needsUpdate=!0,Se(E,O,G),E.side=Tr,E.needsUpdate=!0,Se(E,O,G),E.side=Yn):Se(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=ut.get(G),p.init(O),y.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ht=z.material;if(ht)if(Array.isArray(ht))for(let mt=0;mt<ht.length;mt++){const yt=ht[mt];Et(yt,G,z),W.add(yt)}else Et(ht,G,z),W.add(ht)}),y.pop(),p=null,W},this.compileAsync=function(E,O,G=null){const W=this.compile(E,O,G);return new Promise(z=>{function ht(){if(W.forEach(function(mt){Lt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){z(E);return}setTimeout(ht,10)}Ot.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ut=null;function Kt(E){Ut&&Ut(E)}function St(){Ft.stop()}function $t(){Ft.start()}const Ft=new jp;Ft.setAnimationLoop(Kt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(E){Ut=E,Y.setAnimationLoop(E),E===null?Ft.stop():Ft.start()},Y.addEventListener("sessionstart",St),Y.addEventListener("sessionend",$t),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,C),p=ut.get(E,y.length),p.init(O),y.push(p),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(Pt),Mt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Mt),m=nt.get(E,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&Yt(ht,O,-1/0,v.sortObjects)}Yt(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,I),Xt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Xt&&ft.addToRenderList(m,E),this.info.render.frame++,ot===!0&&J.beginShadows();const G=p.state.shadowsArray;j.render(G,E,O),ot===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ht=O.cameras;if(z.length>0)for(let mt=0,yt=ht.length;mt<yt;mt++){const Rt=ht[mt];re(W,z,E,Rt)}Xt&&ft.render(E);for(let mt=0,yt=ht.length;mt<yt;mt++){const Rt=ht[mt];He(m,E,Rt,Rt.viewport)}}else z.length>0&&re(W,z,E,O),Xt&&ft.render(E),He(m,E,O);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,O),wt.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Yt(E,O,G,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){W&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const mt=D.update(E),yt=E.material;yt.visible&&m.push(E,mt,yt,G,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const mt=D.update(E),yt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Gt.copy(mt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(yt)){const Rt=mt.groups;for(let Wt=0,Zt=Rt.length;Wt<Zt;Wt++){const Nt=Rt[Wt],Jt=yt[Nt.materialIndex];Jt&&Jt.visible&&m.push(E,mt,Jt,G,Gt.z,Nt)}}else yt.visible&&m.push(E,mt,yt,G,Gt.z,null)}}const ht=E.children;for(let mt=0,yt=ht.length;mt<yt;mt++)Yt(ht[mt],O,G,W)}function He(E,O,G,W){const z=E.opaque,ht=E.transmissive,mt=E.transparent;p.setupLightsView(G),ot===!0&&J.setGlobalState(v.clippingPlanes,G),W&&Ct.viewport(L.copy(W)),z.length>0&&we(z,O,G),ht.length>0&&we(ht,O,G),mt.length>0&&we(mt,O,G),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function re(E,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new xi(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Zi:ji,minFilter:Wr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ht=p.state.transmissionRenderTarget[W.id],mt=W.viewport||L;ht.setSize(mt.z,mt.w);const yt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(X),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&ft.render(G);const Rt=v.toneMapping;v.toneMapping=xr;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ot===!0&&J.setGlobalState(v.clippingPlanes,W),we(E,G,W),A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Nt=0,Jt=O.length;Nt<Jt;Nt++){const he=O[Nt],me=he.object,Xe=he.geometry,_e=he.material,zt=he.group;if(_e.side===Yn&&me.layers.test(W.layers)){const Fi=_e.side;_e.side=Rn,_e.needsUpdate=!0,Ze(me,G,W,Xe,_e,zt),_e.side=Fi,_e.needsUpdate=!0,Zt=!0}}Zt===!0&&(A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht))}v.setRenderTarget(yt),v.setClearColor(X,$),Wt!==void 0&&(W.viewport=Wt),v.toneMapping=Rt}function we(E,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ht=E.length;z<ht;z++){const mt=E[z],yt=mt.object,Rt=mt.geometry,Wt=W===null?mt.material:W,Zt=mt.group;yt.layers.test(G.layers)&&Ze(yt,O,G,Rt,Wt,Zt)}}function Ze(E,O,G,W,z,ht){E.onBeforeRender(v,O,G,W,z,ht),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,O,G,W,E,ht),z.transparent===!0&&z.side===Yn&&z.forceSinglePass===!1?(z.side=Rn,z.needsUpdate=!0,v.renderBufferDirect(G,O,W,z,E,ht),z.side=Tr,z.needsUpdate=!0,v.renderBufferDirect(G,O,W,z,E,ht),z.side=Yn):v.renderBufferDirect(G,O,W,z,E,ht),E.onAfterRender(v,O,G,W,z,ht)}function Se(E,O,G){O.isScene!==!0&&(O=jt);const W=Lt.get(E),z=p.state.lights,ht=p.state.shadowsArray,mt=z.state.version,yt=tt.getParameters(E,z.state,ht,O,G),Rt=tt.getProgramCacheKey(yt);let Wt=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?V:T).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",kt),Wt=new Map,W.programs=Wt);let Zt=Wt.get(Rt);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===mt)return pe(E,yt),Zt}else yt.uniforms=tt.getUniforms(E),E.onBeforeCompile(yt,v),Zt=tt.acquireProgram(yt,Rt),Wt.set(Rt,Zt),W.uniforms=yt.uniforms;const Nt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=J.uniform),pe(E,yt),W.needsLights=vn(E),W.lightsStateVersion=mt,W.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function Te(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=xl.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function pe(E,O){const G=Lt.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Bn(E,O,G,W,z){O.isScene!==!0&&(O=jt),A.resetTextureUnits();const ht=O.fog,mt=W.isMeshStandardMaterial?O.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ho,Rt=(W.isMeshStandardMaterial?V:T).get(W.envMap||mt),Wt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!G.morphAttributes.position,Jt=!!G.morphAttributes.normal,he=!!G.morphAttributes.color;let me=xr;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=v.toneMapping);const Xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=Xe!==void 0?Xe.length:0,zt=Lt.get(W),Fi=p.state.lights;if(ot===!0&&(Mt===!0||E!==x)){const Qn=E===x&&W.id===M;J.setState(W,E,Qn)}let ge=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Fi.state.version||zt.outputColorSpace!==yt||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==Rt||W.fog===!0&&zt.fog!==ht||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==J.numPlanes||zt.numIntersection!==J.numIntersection)||zt.vertexAlphas!==Wt||zt.vertexTangents!==Zt||zt.morphTargets!==Nt||zt.morphNormals!==Jt||zt.morphColors!==he||zt.toneMapping!==me||zt.morphTargetsCount!==_e)&&(ge=!0):(ge=!0,zt.__version=W.version);let hi=zt.currentProgram;ge===!0&&(hi=Se(W,O,z));let ds=!1,zn=!1,go=!1;const Re=hi.getUniforms(),Mi=zt.uniforms;if(Ct.useProgram(hi.program)&&(ds=!0,zn=!0,go=!0),W.id!==M&&(M=W.id,zn=!0),ds||x!==E){Ct.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Gg(ct),Wg(ct),Re.setValue(F,"projectionMatrix",ct)):Re.setValue(F,"projectionMatrix",E.projectionMatrix),Re.setValue(F,"viewMatrix",E.matrixWorldInverse);const er=Re.map.cameraPosition;er!==void 0&&er.setValue(F,Dt.setFromMatrixPosition(E.matrixWorld)),k.logarithmicDepthBuffer&&Re.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Re.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,zn=!0,go=!0)}if(z.isSkinnedMesh){Re.setOptional(F,z,"bindMatrix"),Re.setOptional(F,z,"bindMatrixInverse");const Qn=z.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),Re.setValue(F,"boneTexture",Qn.boneTexture,A))}z.isBatchedMesh&&(Re.setOptional(F,z,"batchingTexture"),Re.setValue(F,"batchingTexture",z._matricesTexture,A),Re.setOptional(F,z,"batchingIdTexture"),Re.setValue(F,"batchingIdTexture",z._indirectTexture,A),Re.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Re.setValue(F,"batchingColorTexture",z._colorsTexture,A));const vo=G.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0)&&pt.update(z,G,hi),(zn||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,Re.setValue(F,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Mi.envMap.value=Rt,Mi.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Mi.envMapIntensity.value=O.environmentIntensity),zn&&(Re.setValue(F,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&Ce(Mi,go),ht&&W.fog===!0&&Z.refreshFogUniforms(Mi,ht),Z.refreshMaterialUniforms(Mi,W,H,K,p.state.transmissionRenderTarget[E.id]),xl.upload(F,Te(zt),Mi,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xl.upload(F,Te(zt),Mi,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Re.setValue(F,"center",z.center),Re.setValue(F,"modelViewMatrix",z.modelViewMatrix),Re.setValue(F,"normalMatrix",z.normalMatrix),Re.setValue(F,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Qn=W.uniformsGroups;for(let er=0,nr=Qn.length;er<nr;er++){const gf=Qn[er];P.update(gf,hi),P.bind(gf,hi)}}return hi}function Ce(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function vn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,G){Lt.get(E.texture).__webglTexture=O,Lt.get(E.depthTexture).__webglTexture=G;const W=Lt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const G=Lt.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,G=0){C=E,w=O,b=G;let W=!0,z=null,ht=!1,mt=!1;if(E){const Rt=Lt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Rt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Rt.__hasExternalTextures)A.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Nt=E.depthTexture;if(Rt.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(mt=!0);const Zt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?z=Zt[O][G]:z=Zt[O],ht=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?z=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?z=Zt[G]:z=Zt,L.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else L.copy(vt).multiplyScalar(H).floor(),N.copy(Tt).multiplyScalar(H).floor(),B=qt;if(Ct.bindFramebuffer(F.FRAMEBUFFER,z)&&W&&Ct.drawBuffers(E,z),Ct.viewport(L),Ct.scissor(N),Ct.setScissorTest(B),ht){const Rt=Lt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,G)}else if(mt){const Rt=Lt.get(E.texture),Wt=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Wt)}M=-1},this.readRenderTargetPixels=function(E,O,G,W,z,ht,mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);try{const Rt=E.texture,Wt=Rt.format,Zt=Rt.type;if(!k.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&G>=0&&G<=E.height-z&&F.readPixels(O,G,W,z,xt.convert(Wt),xt.convert(Zt),ht)}finally{const Rt=C!==null?Lt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,O,G,W,z,ht,mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const Rt=E.texture,Wt=Rt.format,Zt=Rt.type;if(!k.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-W&&G>=0&&G<=E.height-z){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);const Nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(O,G,W,z,xt.convert(Wt),xt.convert(Zt),0);const Jt=C!==null?Lt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Jt);const he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vg(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.deleteBuffer(Nt),F.deleteSync(he),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,G=0){E.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),z=Math.floor(E.image.width*W),ht=Math.floor(E.image.height*W),mt=O!==null?O.x:0,yt=O!==null?O.y:0;A.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,mt,yt,z,ht),Ct.unbindTexture()},this.copyTextureToTexture=function(E,O,G=null,W=null,z=0){E.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],O=arguments[2],z=arguments[3]||0,G=null);let ht,mt,yt,Rt,Wt,Zt,Nt,Jt,he;const me=E.isCompressedTexture?E.mipmaps[z]:E.image;G!==null?(ht=G.max.x-G.min.x,mt=G.max.y-G.min.y,yt=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Wt=G.min.y,Zt=G.isBox3?G.min.z:0):(ht=me.width,mt=me.height,yt=me.depth||1,Rt=0,Wt=0,Zt=0),W!==null?(Nt=W.x,Jt=W.y,he=W.z):(Nt=0,Jt=0,he=0);const Xe=xt.convert(O.format),_e=xt.convert(O.type);let zt;O.isData3DTexture?(A.setTexture3D(O,0),zt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),zt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),zt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Fi=F.getParameter(F.UNPACK_ROW_LENGTH),ge=F.getParameter(F.UNPACK_IMAGE_HEIGHT),hi=F.getParameter(F.UNPACK_SKIP_PIXELS),ds=F.getParameter(F.UNPACK_SKIP_ROWS),zn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const go=E.isDataArrayTexture||E.isData3DTexture,Re=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Mi=Lt.get(E),vo=Lt.get(O),Qn=Lt.get(Mi.__renderTarget),er=Lt.get(vo.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let nr=0;nr<yt;nr++)go&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,z,Zt+nr),E.isDepthTexture?(Re&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,z,he+nr),F.blitFramebuffer(Rt,Wt,ht,mt,Nt,Jt,ht,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Re?F.copyTexSubImage3D(zt,z,Nt,Jt,he+nr,Rt,Wt,ht,mt):F.copyTexSubImage2D(zt,z,Nt,Jt,he+nr,Rt,Wt,ht,mt);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Re?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,z,Nt,Jt,he,ht,mt,yt,Xe,_e,me.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,z,Nt,Jt,he,ht,mt,yt,Xe,me.data):F.texSubImage3D(zt,z,Nt,Jt,he,ht,mt,yt,Xe,_e,me):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,z,Nt,Jt,ht,mt,Xe,_e,me.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,z,Nt,Jt,me.width,me.height,Xe,me.data):F.texSubImage2D(F.TEXTURE_2D,z,Nt,Jt,ht,mt,Xe,_e,me);F.pixelStorei(F.UNPACK_ROW_LENGTH,Fi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),F.pixelStorei(F.UNPACK_SKIP_PIXELS,hi),F.pixelStorei(F.UNPACK_SKIP_ROWS,ds),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zn),z===0&&O.generateMipmaps&&F.generateMipmap(zt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,O,G=null,W=null,z=0){return E.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,G,W,z)},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){w=0,b=0,C=null,Ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Bh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Bh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qy extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tS extends Pn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Kn,u=Kn,f,d){super(null,o,a,l,c,u,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _d extends Je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new ve,gd=new ve,Wa=[],vd=new cs,eS=new ve,To=new fe,Eo=new us;class nS extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _d(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,eS)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),vd.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(vd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Eo.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Cs),gd.multiplyMatrices(n,Cs),To.matrixWorld=gd,To.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){const l=Wa[o];l.instanceId=s,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _d(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tS(new Float32Array(i*this.count),i,this.count,Rh,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xu extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ll=new U,Il=new U,xd=new ve,bo=new Uh,Xa=new us,Pc=new U,Md=new U;class iS extends We{constructor(t=new ze,e=new Xu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ll.fromBufferAttribute(e,i-1),Il.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ll.distanceTo(Il);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=s,t.ray.intersectsSphere(Xa)===!1)return;xd.copy(i).invert(),bo.copy(t.ray).applyMatrix4(xd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=h,m=_-1;g<m;g+=c){const p=u.getX(g),S=u.getX(g+1),y=Ya(this,t,bo,l,p,S);y&&e.push(y)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(h),p=Ya(this,t,bo,l,g,m);p&&e.push(p)}}else{const h=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=h,m=_-1;g<m;g+=c){const p=Ya(this,t,bo,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=Ya(this,t,bo,l,_-1,h);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ya(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Ll.fromBufferAttribute(o,i),Il.fromBufferAttribute(o,s),e.distanceSqToSegment(Ll,Il,Pc,Md)>n)return;Pc.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Pc);if(!(l<t.near||l>t.far))return{distance:l,point:Md.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const yd=new U,Sd=new U;class Td extends iS{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)yd.fromBufferAttribute(e,i),Sd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yd.distanceTo(Sd);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yu extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ed=new ve,qu=new Uh,qa=new us,$a=new U;class wo extends We{constructor(t=new ze,e=new Yu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=s,t.ray.intersectsSphere(qa)===!1)return;Ed.copy(i).invert(),qu.copy(t.ray).applyMatrix4(Ed);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let _=d,g=h;_<g;_++){const m=c.getX(_);$a.fromBufferAttribute(f,m),bd($a,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let _=d,g=h;_<g;_++)$a.fromBufferAttribute(f,_),bd($a,_,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bd(r,t,e,n,i,s,o){const a=qu.distanceSqToPoint(r);if(a<e){const l=new U;qu.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new At:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],s=[],o=[],a=new U,l=new ve;for(let h=0;h<=t;h++){const _=h/t;i[h]=this.getTangentAt(_,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(an(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,_))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(an(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],h*_)),o[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zh extends Ni{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rS extends zh{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Za=new U,Dc=new kh,Lc=new kh,Ic=new kh;class sS extends Ni{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Za.subVectors(i[0],i[1]).add(i[0]),c=Za);const f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Za.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Za),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Dc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,_,g,m),Lc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,_,g,m),Ic.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Lc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Ic.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Dc.calc(l),Lc.calc(l),Ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wd(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function oS(r,t){const e=1-r;return e*e*t}function aS(r,t){return 2*(1-r)*r*t}function lS(r,t){return r*r*t}function Go(r,t,e,n){return oS(r,t)+aS(r,e)+lS(r,n)}function cS(r,t){const e=1-r;return e*e*e*t}function uS(r,t){const e=1-r;return 3*e*e*r*t}function hS(r,t){return 3*(1-r)*r*r*t}function fS(r,t){return r*r*r*t}function Wo(r,t,e,n,i){return cS(r,t)+uS(r,e)+hS(r,n)+fS(r,i)}class rm extends Ni{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,i.x,s.x,o.x,a.x),Wo(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dS extends Ni{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,i.x,s.x,o.x,a.x),Wo(t,i.y,s.y,o.y,a.y),Wo(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sm extends Ni{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pS extends Ni{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends Ni{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Go(t,i.x,s.x,o.x),Go(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mS extends Ni{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Go(t,i.x,s.x,o.x),Go(t,i.y,s.y,o.y),Go(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class am extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(wd(a,l.x,c.x,u.x,f.x),wd(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var Ad=Object.freeze({__proto__:null,ArcCurve:rS,CatmullRomCurve3:sS,CubicBezierCurve:rm,CubicBezierCurve3:dS,EllipseCurve:zh,LineCurve:sm,LineCurve3:pS,QuadraticBezierCurve:om,QuadraticBezierCurve3:mS,SplineCurve:am});class _S extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ad[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ad[i.type]().fromJSON(i))}return this}}class Cd extends _S{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sm(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new om(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new rm(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new am(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new zh(t,e,n,i,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hr extends ze{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],f=[],d=[],h=[];let _=0;const g=[],m=n/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function S(){const v=new U,R=new U;let w=0;const b=(e-t)/n;for(let C=0;C<=s;C++){const M=[],x=C/s,L=x*(e-t)+t;for(let N=0;N<=i;N++){const B=N/i,X=B*l+a,$=Math.sin(X),q=Math.cos(X);R.x=L*$,R.y=-x*n+m,R.z=L*q,f.push(R.x,R.y,R.z),v.set($,b,q).normalize(),d.push(v.x,v.y,v.z),h.push(B,1-x),M.push(_++)}g.push(M)}for(let C=0;C<i;C++)for(let M=0;M<s;M++){const x=g[M][C],L=g[M+1][C],N=g[M+1][C+1],B=g[M][C+1];(t>0||M!==0)&&(u.push(x,L,B),w+=3),(e>0||M!==s-1)&&(u.push(L,N,B),w+=3)}c.addGroup(p,w,0),p+=w}function y(v){const R=_,w=new At,b=new U;let C=0;const M=v===!0?t:e,x=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*x,0),d.push(0,x,0),h.push(.5,.5),_++;const L=_;for(let N=0;N<=i;N++){const X=N/i*l+a,$=Math.cos(X),q=Math.sin(X);b.x=M*q,b.y=m*x,b.z=M*$,f.push(b.x,b.y,b.z),d.push(0,x,0),w.x=$*.5+.5,w.y=q*.5*x+.5,h.push(w.x,w.y),_++}for(let N=0;N<i;N++){const B=R+N,X=L+N;v===!0?u.push(X,X+1,B):u.push(X+1,X,B),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ka=new U,Ja=new U,Uc=new U,ja=new oi;class Rd extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(Vs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},h=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:m,c:p}=ja;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ja.getNormal(Uc),f[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){const y=(S+1)%3,v=f[S],R=f[y],w=ja[u[S]],b=ja[u[y]],C=`${v}_${R}`,M=`${R}_${v}`;M in d&&d[M]?(Uc.dot(d[M].normal)<=s&&(h.push(w.x,w.y,w.z),h.push(b.x,b.y,b.z)),d[M]=null):C in d||(d[C]={index0:c[S],index1:c[y],normal:Uc.clone()})}}for(const _ in d)if(d[_]){const{index0:g,index1:m}=d[_];Ka.fromBufferAttribute(a,g),Ja.fromBufferAttribute(a,m),h.push(Ka.x,Ka.y,Ka.z),h.push(Ja.x,Ja.y,Ja.z)}this.setAttribute("position",new Me(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class lm extends Cd{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Cd().fromJSON(i))}return this}}const gS={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=cm(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,h;if(n&&(s=SS(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let _=e;_<i;_+=e)f=r[_],d=r[_+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return ca(s,o,e,a,l,h,0),o}};function cm(r,t,e,n,i){let s,o;if(i===IS(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Pd(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Pd(s,r[s],r[s+1],o);return o&&Zl(o,o.next)&&(ha(o),o=o.next),o}function ns(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Zl(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(r,t,e,n,i,s,o){if(!r)return;!o&&s&&AS(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?xS(r,n,i,s):vS(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ha(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=MS(ns(r),t,e),ca(r,t,e,n,i,s,2)):o===2&&yS(r,t,e,n,i,s):ca(ns(r),t,e,n,i,s,1);break}}}function vS(r){const t=r.prev,e=r,n=r.next;if(Fe(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==t;){if(_.x>=u&&_.x<=d&&_.y>=f&&_.y<=h&&Fs(i,a,s,l,o,c,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xS(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Fe(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,d=o.y,h=a<l?a<c?a:c:l<c?l:c,_=u<f?u<d?u:d:f<d?f:d,g=a>l?a>c?a:c:l>c?l:c,m=u>f?u>d?u:d:f>d?f:d,p=$u(h,_,t,e,n),S=$u(g,m,t,e,n);let y=r.prevZ,v=r.nextZ;for(;y&&y.z>=p&&v&&v.z<=S;){if(y.x>=h&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&Fs(a,u,l,f,c,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=h&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Fs(a,u,l,f,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&Fs(a,u,l,f,c,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=h&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Fs(a,u,l,f,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function MS(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Zl(i,s)&&um(i,n,n.next,s)&&ua(i,s)&&ua(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ha(n),ha(n.next),n=r=s),n=n.next}while(n!==r);return ns(n)}function yS(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PS(o,a)){let l=hm(o,a);o=ns(o,o.next),l=ns(l,l.next),ca(o,t,e,n,i,s,0),ca(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function SS(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=cm(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(RS(c));for(i.sort(TS),s=0;s<i.length;s++)e=ES(i[s],e);return e}function TS(r,t){return r.x-t.x}function ES(r,t){const e=bS(r,t);if(!e)return t;const n=hm(e,r);return ns(n,n.next),ns(e,e.next)}function bS(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,f;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Fs(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),ua(e,r)&&(f<u||f===u&&(e.x>i.x||e.x===i.x&&wS(i,e)))&&(i=e,u=f)),e=e.next;while(e!==a);return i}function wS(r,t){return Fe(r.prev,r,t.prev)<0&&Fe(t.next,r,r.next)<0}function AS(r,t,e,n){let i=r;do i.z===0&&(i.z=$u(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,CS(i)}function CS(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function $u(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function RS(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Fs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function PS(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!DS(r,t)&&(ua(r,t)&&ua(t,r)&&LS(r,t)&&(Fe(r.prev,r,t.prev)||Fe(r,t.prev,t))||Zl(r,t)&&Fe(r.prev,r,r.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Zl(r,t){return r.x===t.x&&r.y===t.y}function um(r,t,e,n){const i=tl(Fe(r,t,e)),s=tl(Fe(r,t,n)),o=tl(Fe(e,n,r)),a=tl(Fe(e,n,t));return!!(i!==s&&o!==a||i===0&&Qa(r,e,t)||s===0&&Qa(r,n,t)||o===0&&Qa(e,r,n)||a===0&&Qa(e,t,n))}function Qa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function tl(r){return r>0?1:r<0?-1:0}function DS(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ua(r,t){return Fe(r.prev,r,r.next)<0?Fe(r,t,r.next)>=0&&Fe(r,r.prev,t)>=0:Fe(r,t,r.prev)<0||Fe(r,r.next,t)<0}function LS(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function hm(r,t){const e=new Zu(r.i,r.x,r.y),n=new Zu(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Pd(r,t,e,n){const i=new Zu(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ha(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zu(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IS(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Xo{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Xo.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Dd(t),Ld(n,t);let o=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ld(n,e[l]);const a=gS.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Dd(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ld(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Hh extends ze{constructor(t=new lm([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(i,3)),this.setAttribute("normal",new Me(s,3)),this.setAttribute("uv",new Me(o,2));function c(u){const f=i.length/3,d=u.extractPoints(e);let h=d.shape;const _=d.holes;Xo.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=_.length;m<p;m++){const S=_[m];Xo.isClockWise(S)===!0&&(_[m]=S.reverse())}const g=Xo.triangulateShape(h,_);for(let m=0,p=_.length;m<p;m++){const S=_[m];h=h.concat(S)}for(let m=0,p=h.length;m<p;m++){const S=h[m];i.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=g.length;m<p;m++){const S=g[m],y=S[0]+f,v=S[1]+f,R=S[2]+f;n.push(y,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return US(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Hh(n,t.curveSegments)}}function US(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Yo extends ze{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new U,d=new U,h=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const w=R/e;f.x=-t*Math.cos(i+w*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(i+w*s)*Math.sin(o+y*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(w+v,1-y),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=u[p][S+1],v=u[p][S],R=u[p+1][S],w=u[p+1][S+1];(p!==0||o>0)&&h.push(y,v,w),(p!==n-1||l<Math.PI)&&h.push(v,R,w)}this.setIndex(h),this.setAttribute("position",new Me(_,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vh extends ze{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new U,f=new U,d=new U;for(let h=0;h<=n;h++)for(let _=0;_<=i;_++){const g=_/i*s,m=h/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let _=1;_<=i;_++){const g=(i+1)*h+_-1,m=(i+1)*(h-1)+_-1,p=(i+1)*(h-1)+_,S=(i+1)*h+_;o.push(g,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class NS extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class yi extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kl extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class FS extends Kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Nc=new ve,Id=new U,Ud=new U;class Gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class OS extends Gh{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=no*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class BS extends Kl{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new OS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nd=new ve,Ao=new U,Fc=new U;class zS extends Gh{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ao.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ao),Fc.copy(n.position),Fc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fc),n.updateMatrixWorld(),i.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Nd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nd)}}class kS extends Kl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class HS extends Gh{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class VS extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new HS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fd(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);function Gi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function dm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Jn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ro={duration:.5,overwrite:!1,delay:0},Wh,_n,Ie,ai=1e8,Ae=1/ai,Ku=Math.PI*2,GS=Ku/4,WS=0,pm=Math.sqrt,XS=Math.cos,YS=Math.sin,on=function(t){return typeof t=="string"},ke=function(t){return typeof t=="function"},Qi=function(t){return typeof t=="number"},Xh=function(t){return typeof t>"u"},Ui=function(t){return typeof t=="object"},In=function(t){return t!==!1},Yh=function(){return typeof window<"u"},el=function(t){return ke(t)||on(t)},mm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},gn=Array.isArray,Ju=/(?:-?\.?\d|\.)+/gi,_m=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Os=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Oc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gm=/[+-]=-?[.\d]+/,vm=/[^,'"\[\]\s]+/gi,qS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ne,Ti,ju,qh,jn={},Ul={},xm,Mm=function(t){return(Ul=is(t,jn))&&On},$h=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},fa=function(t,e){return!e&&console.warn(t)},ym=function(t,e){return t&&(jn[t]=e)&&Ul&&(Ul[t]=e)||jn},da=function(){return 0},$S={suppressEvents:!0,isStart:!0,kill:!1},Ml={suppressEvents:!0,kill:!1},ZS={suppressEvents:!0},Zh={},Mr=[],Qu={},Sm,Wn={},Bc={},Od=30,yl=[],Kh="",Jh=function(t){var e=t[0],n,i;if(Ui(e)||ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=yl.length;i--&&!yl[i].targetTest(e););n=yl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Ym(t[i],n)))||t.splice(i,1);return t},$r=function(t){return t._gsap||Jh(li(t))[0]._gsap},Tm=function(t,e,n){return(n=t[e])&&ke(n)?t[e]():Xh(n)&&t.getAttribute&&t.getAttribute(e)||n},Un=function(t,e){return(t=t.split(",")).forEach(e)||t},Ve=function(t){return Math.round(t*1e5)/1e5||0},sn=function(t){return Math.round(t*1e7)/1e7||0},Xs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},KS=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Nl=function(){var t=Mr.length,e=Mr.slice(0),n,i;for(Qu={},Mr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Em=function(t,e,n,i){Mr.length&&!_n&&Nl(),t.render(e,n,_n&&e<0&&(t._initted||t._startAt)),Mr.length&&!_n&&Nl()},bm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(vm).length<2?e:on(t)?t.trim():t},wm=function(t){return t},ui=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},JS=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},is=function(t,e){for(var n in e)t[n]=e[n];return t},Bd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ui(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Fl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},qo=function(t){var e=t.parent||Ne,n=t.keyframes?JS(gn(t.keyframes)):ui;if(In(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},jS=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Am=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Jl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Er=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Zr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},QS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},th=function(t,e,n,i){return t._startAt&&(_n?t._startAt.revert(Ml):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},tT=function r(t){return!t||t._ts&&r(t.parent)},zd=function(t){return t._repeat?so(t._tTime,t=t.duration()+t._rDelay)*t:0},so=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Ol=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},jl=function(t){return t._end=sn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ae)||0))},Ql=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=sn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),jl(t),n._dirty||Zr(n,t)),t},Cm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ol(t.rawTime(),e),(!e._dur||Sa(0,e.totalDuration(),n)-e._tTime>Ae)&&e.render(n,!0)),Zr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ae}},wi=function(t,e,n,i){return e.parent&&Er(e),e._start=sn((Qi(n)?n:n||t!==Ne?ei(t,n,e):t._time)+e._delay),e._end=sn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Am(t,e,"_first","_last",t._sort?"_start":0),eh(e)||(t._recent=e),i||Cm(t,e),t._ts<0&&Ql(t,t._tTime),t},Rm=function(t,e){return(jn.ScrollTrigger||$h("scrollTrigger",e))&&jn.ScrollTrigger.create(e,t)},Pm=function(t,e,n,i,s){if(Qh(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!_n&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Sm!==qn.frame)return Mr.push(t),t._lazy=[s,i],1},eT=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},eh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},nT=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&eT(t)&&!(!t._initted&&eh(t))||(t._ts<0||t._dp._ts<0)&&!eh(t))?0:1,a=t._rDelay,l=0,c,u,f;if(a&&t._repeat&&(l=Sa(0,t._tDur,e),u=so(l,a),t._yoyo&&u&1&&(o=1-o),u!==so(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||_n||i||t._zTime===Ae||!e&&t._zTime){if(!t._initted&&Pm(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Ae:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&th(t,e,n,!0),t._onUpdate&&!n&&Zn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Zn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Er(t,1),!n&&!_n&&(Zn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},iT=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},oo=function(t,e,n,i){var s=t._repeat,o=sn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:sn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Ql(t,t._tTime=t._tDur*a),t.parent&&jl(t),n||Zr(t.parent,t),t},kd=function(t){return t instanceof wn?Zr(t):oo(t,t._dur)},rT={_start:0,endTime:da,totalDuration:da},ei=function r(t,e,n){var i=t.labels,s=t._recent||rT,o=t.duration()>=ai?s.endTime(!1):t._dur,a,l,c;return on(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(gn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},$o=function(t,e,n){var i=Qi(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=In(l.vars.inherit)&&l.parent;o.immediateRender=In(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new $e(e[0],o,e[s+1])},Ar=function(t,e){return t||t===0?e(t):e},Sa=function(t,e,n){return n<t?t:n>e?e:n},mn=function(t,e){return!on(t)||!(e=qS.exec(t))?"":e[1]},sT=function(t,e,n){return Ar(n,function(i){return Sa(t,e,i)})},nh=[].slice,Dm=function(t,e){return t&&Ui(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ui(t[0]))&&!t.nodeType&&t!==Ti},oT=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return on(i)&&!e||Dm(i,1)?(s=n).push.apply(s,li(i)):n.push(i)})||n},li=function(t,e,n){return Ie&&!e&&Ie.selector?Ie.selector(t):on(t)&&!n&&(ju||!ao())?nh.call((e||qh).querySelectorAll(t),0):gn(t)?oT(t,n):Dm(t)?nh.call(t,0):t?[t]:[]},ih=function(t){return t=li(t)[0]||fa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return li(e,n.querySelectorAll?n:n===t?fa("Invalid scope")||qh.createElement("div"):t)}},Lm=function(t){return t.sort(function(){return .5-Math.random()})},Im=function(t){if(ke(t))return t;var e=Ui(t)?t:{each:t},n=Kr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,f=i;return on(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(d,h,_){var g=(_||e).length,m=o[g],p,S,y,v,R,w,b,C,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,ai])[1],!M){for(b=-ai;b<(b=_[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*u-.5:i%M,S=M===ai?0:l?g*f/M-.5:i/M|0,b=0,C=ai,w=0;w<g;w++)y=w%M-p,v=S-(w/M|0),m[w]=R=c?Math.abs(c==="y"?v:y):pm(y*y+v*v),R>b&&(b=R),R<C&&(C=R);i==="random"&&Lm(m),m.max=b-C,m.min=C,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=mn(e.amount||e.each)||0,n=n&&g<0?Gm(n):n}return g=(m[d]-m.min)/m.max||0,sn(m.b+(n?n(g):g)*m.v)+m.u}},rh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=sn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Qi(n)?0:mn(n))}},Um=function(t,e){var n=gn(t),i,s;return!n&&Ui(t)&&(i=n=t.radius||ai,t.values?(t=li(t.values),(s=!Qi(t[0]))&&(i*=i)):t=rh(t.increment)),Ar(e,n?ke(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ai,u=0,f=t.length,d,h;f--;)s?(d=t[f].x-a,h=t[f].y-l,d=d*d+h*h):d=Math.abs(t[f]-a),d<c&&(c=d,u=f);return u=!i||c<=i?t[u]:o,s||u===o||Qi(o)?u:u+mn(o)}:rh(t))},Nm=function(t,e,n,i){return Ar(gn(t)?!e:n===!0?!!(n=0):!i,function(){return gn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},aT=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},lT=function(t,e){return function(n){return t(parseFloat(n))+(e||mn(n))}},cT=function(t,e,n){return Om(t,e,0,1,n)},Fm=function(t,e,n){return Ar(n,function(i){return t[~~e(i)]})},uT=function r(t,e,n){var i=e-t;return gn(t)?Fm(t,r(0,t.length),e):Ar(n,function(s){return(i+(s-t)%i)%i+t})},hT=function r(t,e,n){var i=e-t,s=i*2;return gn(t)?Fm(t,r(0,t.length-1),e):Ar(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},pa=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?vm:Ju),n+=t.substr(e,i-e)+Nm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Om=function(t,e,n,i,s){var o=e-t,a=i-n;return Ar(s,function(l){return n+((l-t)/o*a||0)})},fT=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=on(t),a={},l,c,u,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(gn(t)&&!gn(e)){for(u=[],f=t.length,d=f-2,c=1;c<f;c++)u.push(r(t[c-1],t[c]));f--,s=function(_){_*=f;var g=Math.min(d,~~_);return u[g](_-g)},n=e}else i||(t=is(gn(t)?[]:{},t));if(!u){for(l in e)jh.call(a,t,l,"get",e[l]);s=function(_){return nf(_,a)||(o?t.p:t)}}}return Ar(n,s)},Hd=function(t,e,n){var i=t.labels,s=ai,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Zn=function(t,e,n){var i=t.vars,s=i[e],o=Ie,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Mr.length&&Nl(),a&&(Ie=a),u=l?s.apply(c,l):s.call(c),Ie=o,u},No=function(t){return Er(t),t.scrollTrigger&&t.scrollTrigger.kill(!!_n),t.progress()<1&&Zn(t,"onInterrupt"),t},Bs,Bm=[],zm=function(t){if(t)if(t=!t.name&&t.default||t,Yh()||t.headless){var e=t.name,n=ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:da,render:nf,add:jh,kill:CT,modifier:AT,rawVars:0},o={targetTest:0,get:0,getSetter:ef,aliases:{},register:0};if(ao(),t!==i){if(Wn[e])return;ui(i,ui(Fl(t,s),o)),is(i.prototype,is(s,Fl(t,o))),Wn[i.prop=e]=i,t.targetTest&&(yl.push(i),Zh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ym(e,i),t.register&&t.register(On,i,Nn)}else Bm.push(t)},be=255,Fo={aqua:[0,be,be],lime:[0,be,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,be],navy:[0,0,128],white:[be,be,be],olive:[128,128,0],yellow:[be,be,0],orange:[be,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[be,0,0],pink:[be,192,203],cyan:[0,be,be],transparent:[be,be,be,0]},zc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*be+.5|0},km=function(t,e,n){var i=t?Qi(t)?[t>>16,t>>8&be,t&be]:0:Fo.black,s,o,a,l,c,u,f,d,h,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Fo[t])i=Fo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&be,i&be,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&be,t&be]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(Ju),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=zc(l+1/3,s,o),i[1]=zc(l,s,o),i[2]=zc(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(_m),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ju)||Fo.transparent;i=i.map(Number)}return e&&!_&&(s=i[0]/be,o=i[1]/be,a=i[2]/be,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Hm=function(t){var e=[],n=[],i=-1;return t.split(yr).forEach(function(s){var o=s.match(Os)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Vd=function(t,e,n){var i="",s=(t+i).match(yr),o=e?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return t;if(s=s.map(function(d){return(d=km(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Hm(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(yr,"1").split(Os),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(yr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},yr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Fo)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),dT=/hsl[a]?\(/,Vm=function(t){var e=t.join(" "),n;if(yr.lastIndex=0,yr.test(e))return n=dT.test(e),t[1]=Vd(t[1],n),t[0]=Vd(t[0],n,Hm(t[1])),!0},ma,qn=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,_=function g(m){var p=r()-i,S=m===!0,y,v,R,w;if((p>t||p<0)&&(n+=p-e),i+=p,R=i-n,y=R-o,(y>0||S)&&(w=++f.frame,d=R-f.time*1e3,f.time=R=R/1e3,o+=y+(y>=s?4:s-y),v=1),S||(l=c(g)),v)for(h=0;h<a.length;h++)a[h](R,d,w,m)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){xm&&(!ju&&Yh()&&(Ti=ju=window,qh=Ti.document||{},jn.gsap=On,(Ti.gsapVersions||(Ti.gsapVersions=[])).push(On.version),Mm(Ul||Ti.GreenSockGlobals||!Ti.gsap&&Ti||{}),Bm.forEach(zm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},ma=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ma=0,c=da},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,p,S){var y=p?function(v,R,w,b){m(v,R,w,b),f.remove(y)}:m;return f.remove(m),a[S?"unshift":"push"](y),ao(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&h>=p&&h--},_listeners:a},f}(),ao=function(){return!ma&&qn.wake()},le={},pT=/^[\d.\-M][\d.\-,\s]/,mT=/["']/g,_T=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(mT,"").trim():+c,i=l.substr(a+1).trim();return e},gT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},vT=function(t){var e=(t+"").split("("),n=le[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[_T(e[1])]:gT(t).split(",").map(bm)):le._CE&&pT.test(t)?le._CE("",t):n},Gm=function(t){return function(e){return 1-t(1-e)}},Wm=function r(t,e){for(var n=t._first,i;n;)n instanceof wn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Kr=function(t,e){return t&&(ke(t)?t:le[t]||vT(t))||e},fs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Un(t,function(a){le[a]=jn[a]=s,le[o=a.toLowerCase()]=n;for(var l in s)le[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=le[a+"."+l]=s[l]}),s},Xm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},kc=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Ku*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*YS((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Xm(a);return s=Ku/s,l.config=function(c,u){return r(t,c,u)},l},Hc=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Xm(n);return i.config=function(s){return r(t,s)},i};Un("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;fs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});le.Linear.easeNone=le.none=le.Linear.easeIn;fs("Elastic",kc("in"),kc("out"),kc());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};fs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);fs("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});fs("Circ",function(r){return-(pm(1-r*r)-1)});fs("Sine",function(r){return r===1?1:-XS(r*GS)+1});fs("Back",Hc("in"),Hc("out"),Hc());le.SteppedEase=le.steps=jn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ae;return function(a){return((i*Sa(0,o,a)|0)+s)*n}}};ro.ease=le["quad.out"];Un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Kh+=r+","+r+"Params,"});var Ym=function(t,e){this.id=WS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Tm,this.set=e?e.getSetter:ef},_a=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,oo(this,+e.duration,1,1),this.data=e.data,Ie&&(this._ctx=Ie,Ie.data.push(this)),ma||qn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,oo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ao(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Ql(this,n),!s._dp||s.parent||Cm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&wi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ae||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Em(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+zd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+zd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?so(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ae?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ol(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ae?0:this._rts,this.totalTime(Sa(-Math.abs(this._delay),this._tDur,s),i!==!1),jl(this),QS(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ao(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ae&&(this._tTime-=Ae)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&wi(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(In(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ol(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=ZS);var i=_n;return _n=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),_n=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,kd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,kd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ei(this,n),In(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,In(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ae:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ae,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ae)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=ke(n)?n:wm,a=function(){var c=i.then;i.then=null,ke(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){No(this)},r}();ui(_a.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ae,_prom:0,_ps:!1,_rts:1});var wn=function(r){dm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=In(n.sortChildren),Ne&&wi(n.parent||Ne,Gi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Rm(Gi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return $o(0,arguments,this),this},e.from=function(i,s,o){return $o(1,arguments,this),this},e.fromTo=function(i,s,o,a){return $o(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,qo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new $e(i,s,ei(this,o),1),this},e.call=function(i,s,o){return wi(this,$e.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new $e(i,o,ei(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,qo(o).immediateRender=In(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,qo(a).immediateRender=In(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:sn(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,h,_,g,m,p,S,y,v,R,w,b;if(this!==Ne&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,v=this._start,y=this._ts,p=!y,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=sn(u%m),u===l?(g=this._repeat,d=c):(g=~~(u/m),g&&g===u/m&&(d=c,g--),d>c&&(d=c)),R=so(this._tTime,m),!a&&this._tTime&&R!==g&&this._tTime-R*m-this._dur<=0&&(R=g),w&&g&1&&(d=c-d,b=1),g!==R&&!this._lock){var C=w&&R&1,M=C===(w&&g&1);if(g<R&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(b?0:sn(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Zn(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;Wm(this,b)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=iT(this,sn(a),sn(d)),S&&(u-=d-(d=S._start))),this._tTime=u,this._time=d,this._act=!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!g&&(Zn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(h=this._first;h;){if(_=h._next,(h._act||d>=h._start)&&h._ts&&S!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!p){S=0,_&&(u+=this._zTime=-Ae);break}}h=_}else{h=this._last;for(var x=i<0?i:d;h;){if(_=h._prev,(h._act||x<=h._end)&&h._ts&&S!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(x-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(x-h._start)*h._ts,s,o||_n&&(h._initted||h._startAt)),d!==this._time||!this._ts&&!p){S=0,_&&(u+=this._zTime=x?-Ae:Ae);break}}h=_}}if(S&&!s&&(this.pause(),S.render(d>=a?0:-Ae)._zTime=d>=a?1:-1,this._ts))return this._start=v,jl(this),this.render(i,s,o);this._onUpdate&&!s&&Zn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Er(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Zn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Qi(s)||(s=ei(this,s,i)),!(i instanceof _a)){if(gn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(on(i))return this.addLabel(i,s);if(ke(i))i=$e.delayedCall(0,i);else return this}return this!==i?wi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ai);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof $e?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return on(i)?this.removeLabel(i):ke(i)?this.killTweensOf(i):(Jl(this,i),i===this._recent&&(this._recent=this._last),Zr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=sn(qn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=ei(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=$e.delayedCall(0,s||da,o);return a.data="isPause",this._hasPause=1,wi(this,a,ei(this,i))},e.removePause=function(i){var s=this._first;for(i=ei(this,i);s;)s._start===i&&s.data==="isPause"&&Er(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)pr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=li(i),l=this._first,c=Qi(s),u;l;)l instanceof $e?KS(l._targets,a)&&(c?(!pr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=ei(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,_=$e.to(o,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ae,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&oo(_,m,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,f||[])}},s));return d?_.render(0):_},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ui({startAt:{time:ei(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Hd(this,ei(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Hd(this,ei(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ae)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Zr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Zr(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=ai,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,wi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;oo(o,o===Ne&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ne._ts&&(Em(Ne,Ol(i,Ne)),Sm=qn.frame),qn.frame>=Od){Od+=Jn.autoSleep||120;var s=Ne._first;if((!s||!s._ts)&&Jn.autoSleep&&qn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||qn.sleep()}}},t}(_a);ui(wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var xT=function(t,e,n,i,s,o,a){var l=new Nn(this._pt,t,e,0,1,jm,null,s),c=0,u=0,f,d,h,_,g,m,p,S;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=pa(i)),o&&(S=[n,i],o(S,t,e),n=S[0],i=S[1]),d=n.match(Oc)||[];f=Oc.exec(i);)_=f[0],g=i.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?Xs(m,_)-m:parseFloat(_)-m,m:h&&h<4?Math.round:0},c=Oc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(gm.test(i)||p)&&(l.e=0),this._pt=l,l},jh=function(t,e,n,i,s,o,a,l,c,u){ke(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:ke(f)?c?t[e.indexOf("set")||!ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,h=ke(f)?c?ET:Km:tf,_;if(on(i)&&(~i.indexOf("random(")&&(i=pa(i)),i.charAt(1)==="="&&(_=Xs(d,i)+(mn(d)||0),(_||_===0)&&(i=_))),!u||d!==i||sh)return!isNaN(d*i)&&i!==""?(_=new Nn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?wT:Jm,0,h),c&&(_.fp=c),a&&_.modifier(a,this,t),this._pt=_):(!f&&!(e in t)&&$h(e,i),xT.call(this,t,e,d,i,h,l||Jn.stringFilter,c))},MT=function(t,e,n,i,s){if(ke(t)&&(t=Zo(t,s,e,n,i)),!Ui(t)||t.style&&t.nodeType||gn(t)||mm(t))return on(t)?Zo(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Zo(t[a],s,e,n,i);return o},qm=function(t,e,n,i,s,o){var a,l,c,u;if(Wn[t]&&(a=new Wn[t]).init(s,a.rawVars?e[t]:MT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Nn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Bs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},pr,sh,Qh=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,d=i.keyframes,h=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,S=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!Wh,v=t.timeline,R,w,b,C,M,x,L,N,B,X,$,q,K;if(v&&(!d||!s)&&(s="none"),t._ease=Kr(s,ro.ease),t._yEase=f?Gm(Kr(f===!0?s:f,ro.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!v&&!!i.runBackwards,!v||d&&!i.stagger){if(N=m[0]?$r(m[0]).harness:0,q=N&&i[N.prop],R=Fl(i,Zh),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!h?g.render(-1,!0):g.revert(u&&_?Ml:$S),g._lazy=0),o){if(Er(t._startAt=$e.set(m,ui({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&In(l),startAt:null,delay:0,onUpdate:c&&function(){return Zn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(_n||!a&&!h)&&t._startAt.revert(Ml),a&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&_&&!g){if(e&&(a=!1),b=ui({overwrite:!1,data:"isFromStart",lazy:a&&!g&&In(l),immediateRender:a,stagger:0,parent:p},R),q&&(b[N.prop]=q),Er(t._startAt=$e.set(m,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(_n?t._startAt.revert(Ml):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ae,Ae);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&In(l)||l&&!_,w=0;w<m.length;w++){if(M=m[w],L=M._gsap||Jh(m)[w]._gsap,t._ptLookup[w]=X={},Qu[L.id]&&Mr.length&&Nl(),$=S===m?w:S.indexOf(M),N&&(B=new N).init(M,q||R,t,$,S)!==!1&&(t._pt=C=new Nn(t._pt,M,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(H){X[H]=C}),B.priority&&(x=1)),!N||q)for(b in R)Wn[b]&&(B=qm(b,R,t,$,M,S))?B.priority&&(x=1):X[b]=C=jh.call(t,M,b,"get",R[b],$,S,0,i.stringFilter);t._op&&t._op[w]&&t.kill(M,t._op[w]),y&&t._pt&&(pr=t,Ne.killTweensOf(M,X,t.globalTime(e)),K=!t.parent,pr=0),t._pt&&l&&(Qu[L.id]=1)}x&&Qm(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,d&&e<=0&&v.render(ai,!0,!0)},yT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,d,h;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,h=t._targets.length;h--;){if(u=d[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return sh=1,t.vars[e]="+=0",Qh(t,a),sh=0,l?fa(e+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Ve(n)+mn(f.e)),f.b&&(f.b=u.s+mn(f.b))},ST=function(t,e){var n=t[0]?$r(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=is({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},TT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(gn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Zo=function(t,e,n,i,s){return ke(t)?t.call(e,n,i,s):on(t)&&~t.indexOf("random(")?pa(t):t},$m=Kh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Zm={};Un($m+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Zm[r]=1});var $e=function(r){dm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:qo(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,S=i.parent||Ne,y=(gn(n)||mm(n)?Qi(n[0]):"length"in i)?[n]:li(n),v,R,w,b,C,M,x,L;if(a._targets=y.length?Jh(y):fa("GSAP target "+n+" not found. https://gsap.com",!Jn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,_||d||el(c)||el(u)){if(i=a.vars,v=a.timeline=new wn({data:"nested",defaults:g||{},targets:S&&S.data==="nested"?S.vars.targets:y}),v.kill(),v.parent=v._dp=Gi(a),v._start=0,d||el(c)||el(u)){if(b=y.length,x=d&&Im(d),Ui(d))for(C in d)~$m.indexOf(C)&&(L||(L={}),L[C]=d[C]);for(R=0;R<b;R++)w=Fl(i,Zm),w.stagger=0,p&&(w.yoyoEase=p),L&&is(w,L),M=y[R],w.duration=+Zo(c,Gi(a),R,M,y),w.delay=(+Zo(u,Gi(a),R,M,y)||0)-a._delay,!d&&b===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),v.to(M,w,x?x(R,M,y):0),v._ease=le.none;v.duration()?c=u=0:a.timeline=0}else if(_){qo(ui(v.vars.defaults,{ease:"none"})),v._ease=Kr(_.ease||i.ease||"none");var N=0,B,X,$;if(gn(_))_.forEach(function(q){return v.to(y,q,">")}),v.duration();else{w={};for(C in _)C==="ease"||C==="easeEach"||TT(C,_[C],w,_.easeEach);for(C in w)for(B=w[C].sort(function(q,K){return q.t-K.t}),N=0,R=0;R<B.length;R++)X=B[R],$={ease:X.e,duration:(X.t-(R?B[R-1].t:0))/100*c},$[C]=X.v,v.to(y,$,N),N+=$.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return h===!0&&!Wh&&(pr=Gi(a),Ne.killTweensOf(y),pr=0),wi(S,Gi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!_&&a._start===sn(S._time)&&In(f)&&tT(Gi(a))&&S.data!=="nested")&&(a._tTime=-Ae,a.render(Math.max(0,-u)||0)),m&&Rm(Gi(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-Ae&&!u?l:i<Ae?0:i,d,h,_,g,m,p,S,y,v;if(!c)nT(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=f,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=sn(f%g),f===l?(_=this._repeat,d=c):(_=~~(f/g),_&&_===sn(f/g)&&(d=c,_--),d>c&&(d=c)),p=this._yoyo&&_&1,p&&(v=this._yEase,d=c-d),m=so(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=f,this;_!==m&&(y&&this._yEase&&Wm(y,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(sn(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(Pm(this,u?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=S=(v||this._ease)(d/c),this._from&&(this.ratio=S=1-S),d&&!a&&!s&&!_&&(Zn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(S,h.d),h=h._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&th(this,i,s,o),Zn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&Zn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&th(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Er(this,1),!s&&!(u&&!a)&&(f||a||p)&&(Zn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){ma||qn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Qh(this,c),u=this._ease(c/this._dur),yT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Ql(this,0),this.parent||Am(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?No(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,pr&&pr.vars.overwrite!==!0)._first||No(this),this.parent&&o!==this.timeline.totalDuration()&&oo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?li(i):a,c=this._ptLookup,u=this._pt,f,d,h,_,g,m,p;if((!s||s==="all")&&jS(a,l))return s==="all"&&(this._pt=0),No(this);for(f=this._op=this._op||[],s!=="all"&&(on(s)&&(g={},Un(s,function(S){return g[S]=1}),s=g),s=ST(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(f[p]=s,_=d,h={}):(h=f[p]=f[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Jl(this,m,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&No(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return $o(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return $o(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ne.killTweensOf(i,s,o)},t}(_a);ui($e.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Un("staggerTo,staggerFrom,staggerFromTo",function(r){$e[r]=function(){var t=new wn,e=nh.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var tf=function(t,e,n){return t[e]=n},Km=function(t,e,n){return t[e](n)},ET=function(t,e,n,i){return t[e](i.fp,n)},bT=function(t,e,n){return t.setAttribute(e,n)},ef=function(t,e){return ke(t[e])?Km:Xh(t[e])&&t.setAttribute?bT:tf},Jm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},wT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},jm=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},nf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},AT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},CT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Jl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},RT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Qm=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Nn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Jm,this.d=l||this,this.set=c||tf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=RT,this.m=n,this.mt=s,this.tween=i},r}();Un(Kh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Zh[r]=1});jn.TweenMax=jn.TweenLite=$e;jn.TimelineLite=jn.TimelineMax=wn;Ne=new wn({sortChildren:!1,defaults:ro,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Jn.stringFilter=Vm;var Jr=[],Sl={},PT=[],Gd=0,DT=0,Vc=function(t){return(Sl[t]||PT).map(function(e){return e()})},oh=function(){var t=Date.now(),e=[];t-Gd>2&&(Vc("matchMediaInit"),Jr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Ti.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Vc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Gd=t,Vc("matchMedia"))},t_=function(){function r(e,n){this.selector=n&&ih(n),this.data=[],this._r=[],this.isReverted=!1,this.id=DT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){ke(n)&&(s=i,i=n,n=ke);var o=this,a=function(){var c=Ie,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=ih(s)),Ie=o,f=i.apply(o,arguments),ke(f)&&o._r.push(f),Ie=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ie;Ie=null,n(this),Ie=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof $e&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof $e)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Jr.length;o--;)Jr[o].id===this.id&&Jr.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),LT=function(){function r(e){this.contexts=[],this.scope=e,Ie&&Ie.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Ui(n)||(n={matches:n});var o=new t_(0,s||this.scope),a=o.conditions={},l,c,u;Ie&&!o.selector&&(o.selector=Ie.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Ti.matchMedia(n[c]),l&&(Jr.indexOf(o)<0&&Jr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(oh):l.addEventListener("change",oh)));return u&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Bl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return zm(i)})},timeline:function(t){return new wn(t)},getTweensOf:function(t,e){return Ne.getTweensOf(t,e)},getProperty:function(t,e,n,i){on(t)&&(t=li(t)[0]);var s=$r(t||{}).get,o=n?wm:bm;return n==="native"&&(n=""),t&&(e?o((Wn[e]&&Wn[e].get||s)(t,e,n,i)):function(a,l,c){return o((Wn[a]&&Wn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=li(t),t.length>1){var i=t.map(function(u){return On.quickSetter(u,e,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}t=t[0]||{};var o=Wn[e],a=$r(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var f=new o;Bs._pt=0,f.init(t,n?u+n:u,Bs,0,[t]),f.render(1,f),Bs._pt&&nf(1,Bs)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=On.to(t,is((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ne.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Kr(t.ease,ro.ease)),Bd(ro,t||{})},config:function(t){return Bd(Jn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Wn[a]&&!jn[a]&&fa(e+" effect requires "+a+" plugin.")}),Bc[e]=function(a,l,c){return n(li(a),ui(l||{},s),c)},o&&(wn.prototype[e]=function(a,l,c){return this.add(Bc[e](a,Ui(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){le[t]=Kr(e)},parseEase:function(t,e){return arguments.length?Kr(t,e):le},getById:function(t){return Ne.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new wn(t),i,s;for(n.smoothChildTiming=In(t.smoothChildTiming),Ne.remove(n),n._dp=0,n._time=n._tTime=Ne._time,i=Ne._first;i;)s=i._next,(e||!(!i._dur&&i instanceof $e&&i.vars.onComplete===i._targets[0]))&&wi(n,i,i._start-i._delay),i=s;return wi(Ne,n,0),n},context:function(t,e){return t?new t_(t,e):Ie},matchMedia:function(t){return new LT(t)},matchMediaRefresh:function(){return Jr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||oh()},addEventListener:function(t,e){var n=Sl[t]||(Sl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Sl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:uT,wrapYoyo:hT,distribute:Im,random:Nm,snap:Um,normalize:cT,getUnit:mn,clamp:sT,splitColor:km,toArray:li,selector:ih,mapRange:Om,pipe:aT,unitize:lT,interpolate:fT,shuffle:Lm},install:Mm,effects:Bc,ticker:qn,updateRoot:wn.updateRoot,plugins:Wn,globalTimeline:Ne,core:{PropTween:Nn,globals:ym,Tween:$e,Timeline:wn,Animation:_a,getCache:$r,_removeLinkedListItem:Jl,reverting:function(){return _n},context:function(t){return t&&Ie&&(Ie.data.push(t),t._ctx=Ie),Ie},suppressOverwrites:function(t){return Wh=t}}};Un("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Bl[r]=$e[r]});qn.add(wn.updateRoot);Bs=Bl.to({},{duration:0});var IT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},UT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=IT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Gc=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(on(s)&&(l={},Un(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}UT(a,s)}}}},On=Bl.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)_n?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Gc("roundProps",rh),Gc("modifiers"),Gc("snap",Um))||Bl;$e.version=wn.version=On.version="3.12.5";xm=1;Yh()&&ao();le.Power0;le.Power1;le.Power2;le.Power3;le.Power4;le.Linear;le.Quad;le.Cubic;le.Quart;le.Quint;le.Strong;le.Elastic;le.Back;le.SteppedEase;le.Bounce;le.Sine;le.Expo;le.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Wd,mr,Ys,rf,Yr,Xd,sf,NT=function(){return typeof window<"u"},tr={},Br=180/Math.PI,qs=Math.PI/180,Rs=Math.atan2,Yd=1e8,of=/([A-Z])/g,FT=/(left|right|width|margin|padding|x)/i,OT=/[\s,\(]\S/,Ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ah=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},BT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},zT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},kT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},e_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},n_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},HT=function(t,e,n){return t.style[e]=n},VT=function(t,e,n){return t.style.setProperty(e,n)},GT=function(t,e,n){return t._gsap[e]=n},WT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},XT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},YT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Oe="transform",Fn=Oe+"Origin",qT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in tr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ri[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Wi(i,a)}):this.tfm[t]=o.x?o[t]:Wi(i,t),t===Fn&&(this.tfm.zOrigin=o.zOrigin);else return Ri.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Oe)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Fn,e,"")),t=Oe}(s||e)&&this.props.push(t,e,s[t])},i_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},$T=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(of,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=sf(),(!s||!s.isStart)&&!n[Oe]&&(i_(n),i.zOrigin&&n[Fn]&&(n[Fn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},r_=function(t,e){var n={target:t,props:[],revert:$T,save:qT};return t._gsap||On.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},s_,lh=function(t,e){var n=mr.createElementNS?mr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):mr.createElement(t);return n&&n.style?n:mr.createElement(t)},Di=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(of,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,lo(e)||e,1)||""},qd="O,Moz,ms,Ms,Webkit".split(","),lo=function(t,e,n){var i=e||Yr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(qd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?qd[o]:"")+t},ch=function(){NT()&&window.document&&(Wd=window,mr=Wd.document,Ys=mr.documentElement,Yr=lh("div")||{style:{}},lh("div"),Oe=lo(Oe),Fn=Oe+"Origin",Yr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",s_=!!lo("perspective"),sf=On.core.reverting,rf=1)},Wc=function r(t){var e=lh("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(Ys.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),Ys.removeChild(e),this.style.cssText=s,o},$d=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},o_=function(t){var e;try{e=t.getBBox()}catch{e=Wc.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Wc||(e=Wc.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+$d(t,["x","cx","x1"])||0,y:+$d(t,["y","cy","y1"])||0,width:0,height:0}:e},a_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&o_(t))},rs=function(t,e){if(e){var n=t.style,i;e in tr&&e!==Fn&&(e=Oe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(of,"-$1").toLowerCase())):n.removeAttribute(e)}},_r=function(t,e,n,i,s,o){var a=new Nn(t._pt,e,n,0,1,o?n_:e_);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Zd={deg:1,rad:1,turn:1},ZT={grid:1,flex:1},br=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Yr.style,l=FT.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",h=i==="%",_,g,m,p;if(i===o||!s||Zd[i]||Zd[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),p=t.getCTM&&a_(t),(h||o==="%")&&(tr[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[u],Ve(h?s/_*f:s/100*_);if(a[l?"width":"height"]=f+(d?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===mr||!g.appendChild)&&(g=mr.body),m=g._gsap,m&&h&&m.width&&l&&m.time===qn.time&&!m.uncache)return Ve(s/m.width*f);if(h&&(e==="height"||e==="width")){var S=t.style[e];t.style[e]=f+i,_=t[u],S?t.style[e]=S:rs(t,e)}else(h||o==="%")&&!ZT[Di(g,"display")]&&(a.position=Di(t,"position")),g===t&&(a.position="static"),g.appendChild(Yr),_=Yr[u],g.removeChild(Yr),a.position="absolute";return l&&h&&(m=$r(g),m.time=qn.time,m.width=g[u]),Ve(d?_*s/f:_&&s?f/_*s:0)},Wi=function(t,e,n,i){var s;return rf||ch(),e in Ri&&e!=="transform"&&(e=Ri[e],~e.indexOf(",")&&(e=e.split(",")[0])),tr[e]&&e!=="transform"?(s=va(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:kl(Di(t,Fn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=zl[e]&&zl[e](t,e,n)||Di(t,e)||Tm(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?br(t,e,s,n)+n:s},KT=function(t,e,n,i){if(!n||n==="none"){var s=lo(e,t,1),o=s&&Di(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Di(t,"borderTopColor"))}var a=new Nn(this._pt,t.style,e,0,1,jm),l=0,c=0,u,f,d,h,_,g,m,p,S,y,v,R;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Di(t,e)||i,g?t.style[e]=g:rs(t,e)),u=[n,i],Vm(u),n=u[0],i=u[1],d=n.match(Os)||[],R=i.match(Os)||[],R.length){for(;f=Os.exec(i);)m=f[0],S=i.substring(l,f.index),_?_=(_+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(h=parseFloat(g)||0,v=g.substr((h+"").length),m.charAt(1)==="="&&(m=Xs(h,m)+v),p=parseFloat(m),y=m.substr((p+"").length),l=Os.lastIndex-y.length,y||(y=y||Jn.units[e]||v,l===i.length&&(i+=y,a.e+=y)),v!==y&&(h=br(t,e,g,y)||0),a._pt={_next:a._pt,p:S||c===1?S:",",s:h,c:p-h,m:_&&_<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?n_:e_;return gm.test(i)&&(a.e=0),this._pt=a,a},Kd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},JT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Kd[n]||n,e[1]=Kd[i]||i,e.join(" ")},jT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],tr[a]&&(l=1,a=a==="transformOrigin"?Fn:Oe),rs(n,a);l&&(rs(n,Oe),o&&(o.svg&&n.removeAttribute("transform"),va(n,1),o.uncache=1,i_(i)))}},zl={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Nn(t._pt,e,n,0,0,jT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},ga=[1,0,0,1,0,0],l_={},c_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Jd=function(t){var e=Di(t,Oe);return c_(e)?ga:e.substr(7).match(_m).map(Ve)},af=function(t,e){var n=t._gsap||$r(t),i=t.style,s=Jd(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ga:s):(s===ga&&!t.offsetParent&&t!==Ys&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,Ys.appendChild(t)),s=Jd(t),l?i.display=l:rs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ys.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},uh=function(t,e,n,i,s,o){var a=t._gsap,l=s||af(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],_=l[1],g=l[2],m=l[3],p=l[4],S=l[5],y=e.split(" "),v=parseFloat(y[0])||0,R=parseFloat(y[1])||0,w,b,C,M;n?l!==ga&&(b=h*m-_*g)&&(C=v*(m/b)+R*(-g/b)+(g*S-m*p)/b,M=v*(-_/b)+R*(h/b)-(h*S-_*p)/b,v=C,R=M):(w=o_(t),v=w.x+(~y[0].indexOf("%")?v/100*w.width:v),R=w.y+(~(y[1]||y[0]).indexOf("%")?R/100*w.height:R)),i||i!==!1&&a.smooth?(p=v-c,S=R-u,a.xOffset=f+(p*h+S*g)-p,a.yOffset=d+(p*_+S*m)-S):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=R,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Fn]="0px 0px",o&&(_r(o,a,"xOrigin",c,v),_r(o,a,"yOrigin",u,R),_r(o,a,"xOffset",f,a.xOffset),_r(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+R)},va=function(t,e){var n=t._gsap||new Ym(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Di(t,Fn)||"0",u,f,d,h,_,g,m,p,S,y,v,R,w,b,C,M,x,L,N,B,X,$,q,K,H,at,I,vt,Tt,qt,Q,ot;return u=f=d=g=m=p=S=y=v=0,h=_=1,n.svg=!!(t.getCTM&&a_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Oe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Oe]!=="none"?l[Oe]:"")),i.scale=i.rotate=i.translate="none"),b=af(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",K=""):K=!e&&t.getAttribute("data-svg-origin"),uh(t,K||c,!!K||n.originIsAbsolute,n.smooth!==!1,b)),R=n.xOrigin||0,w=n.yOrigin||0,b!==ga&&(L=b[0],N=b[1],B=b[2],X=b[3],u=$=b[4],f=q=b[5],b.length===6?(h=Math.sqrt(L*L+N*N),_=Math.sqrt(X*X+B*B),g=L||N?Rs(N,L)*Br:0,S=B||X?Rs(B,X)*Br+g:0,S&&(_*=Math.abs(Math.cos(S*qs))),n.svg&&(u-=R-(R*L+w*B),f-=w-(R*N+w*X))):(ot=b[6],qt=b[7],I=b[8],vt=b[9],Tt=b[10],Q=b[11],u=b[12],f=b[13],d=b[14],C=Rs(ot,Tt),m=C*Br,C&&(M=Math.cos(-C),x=Math.sin(-C),K=$*M+I*x,H=q*M+vt*x,at=ot*M+Tt*x,I=$*-x+I*M,vt=q*-x+vt*M,Tt=ot*-x+Tt*M,Q=qt*-x+Q*M,$=K,q=H,ot=at),C=Rs(-B,Tt),p=C*Br,C&&(M=Math.cos(-C),x=Math.sin(-C),K=L*M-I*x,H=N*M-vt*x,at=B*M-Tt*x,Q=X*x+Q*M,L=K,N=H,B=at),C=Rs(N,L),g=C*Br,C&&(M=Math.cos(C),x=Math.sin(C),K=L*M+N*x,H=$*M+q*x,N=N*M-L*x,q=q*M-$*x,L=K,$=H),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),h=Ve(Math.sqrt(L*L+N*N+B*B)),_=Ve(Math.sqrt(q*q+ot*ot)),C=Rs($,q),S=Math.abs(C)>2e-4?C*Br:0,v=Q?1/(Q<0?-Q:Q):0),n.svg&&(K=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!c_(Di(t,Oe)),K&&t.setAttribute("transform",K))),Math.abs(S)>90&&Math.abs(S)<270&&(s?(h*=-1,S+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,S+=S<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ve(h),n.scaleY=Ve(_),n.rotation=Ve(g)+a,n.rotationX=Ve(m)+a,n.rotationY=Ve(p)+a,n.skewX=S+a,n.skewY=y+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Fn]=kl(c)),n.xOffset=n.yOffset=0,n.force3D=Jn.force3D,n.renderTransform=n.svg?tE:s_?u_:QT,n.uncache=0,n},kl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Xc=function(t,e,n){var i=mn(e);return Ve(parseFloat(e)+parseFloat(br(t,"x",n+"px",i)))+i},QT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,u_(t,e)},Ur="0deg",Co="0px",Nr=") ",u_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,S=n.target,y=n.zOrigin,v="",R=p==="auto"&&t&&t!==1||p===!0;if(y&&(f!==Ur||u!==Ur)){var w=parseFloat(u)*qs,b=Math.sin(w),C=Math.cos(w),M;w=parseFloat(f)*qs,M=Math.cos(w),o=Xc(S,o,b*M*-y),a=Xc(S,a,-Math.sin(w)*-y),l=Xc(S,l,C*M*-y+y)}m!==Co&&(v+="perspective("+m+Nr),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(R||o!==Co||a!==Co||l!==Co)&&(v+=l!==Co||R?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Nr),c!==Ur&&(v+="rotate("+c+Nr),u!==Ur&&(v+="rotateY("+u+Nr),f!==Ur&&(v+="rotateX("+f+Nr),(d!==Ur||h!==Ur)&&(v+="skew("+d+", "+h+Nr),(_!==1||g!==1)&&(v+="scale("+_+", "+g+Nr),S.style[Oe]=v||"translate(0, 0)"},tE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,S=n.forceCSS,y=parseFloat(o),v=parseFloat(a),R,w,b,C,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=qs,c*=qs,R=Math.cos(l)*f,w=Math.sin(l)*f,b=Math.sin(l-c)*-d,C=Math.cos(l-c)*d,c&&(u*=qs,M=Math.tan(c-u),M=Math.sqrt(1+M*M),b*=M,C*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),R*=M,w*=M)),R=Ve(R),w=Ve(w),b=Ve(b),C=Ve(C)):(R=f,C=d,w=b=0),(y&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(y=br(h,"x",o,"px"),v=br(h,"y",a,"px")),(_||g||m||p)&&(y=Ve(y+_-(_*R+g*b)+m),v=Ve(v+g-(_*w+g*C)+p)),(i||s)&&(M=h.getBBox(),y=Ve(y+i/100*M.width),v=Ve(v+s/100*M.height)),M="matrix("+R+","+w+","+b+","+C+","+y+","+v+")",h.setAttribute("transform",M),S&&(h.style[Oe]=M)},eE=function(t,e,n,i,s){var o=360,a=on(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Br:1),c=l-i,u=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Yd)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Yd)%o-~~(c/o)*o)),t._pt=d=new Nn(t._pt,e,n,i,c,BT),d.e=u,d.u="deg",t._props.push(n),d},jd=function(t,e){for(var n in e)t[n]=e[n];return t},nE=function(t,e,n){var i=jd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Oe]=e,a=va(n,1),rs(n,Oe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Oe],o[Oe]=e,a=va(n,1),o[Oe]=c);for(l in tr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=mn(c),_=mn(u),f=h!==_?br(n,l,c,_):parseFloat(c),d=parseFloat(u),t._pt=new Nn(t._pt,a,l,f,d-f,ah),t._pt.u=_||0,t._props.push(l));jd(a,i)};Un("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});zl[t>1?"border"+r:r]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(_){return Wi(a,_,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(_,g){return h[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,h,f)}});var h_={name:"css",register:ch,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,f,d,h,_,g,m,p,S,y,v,R,w,b,C;rf||ch(),this.styles=this.styles||r_(t),C=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(Wn[g]&&qm(g,e,n,i,t,s)))){if(h=typeof u,_=zl[g],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=pa(u)),_)_(this,t,g,u,n)&&(b=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",yr.lastIndex=0,yr.test(c)||(m=mn(c),p=mn(u)),p?m!==p&&(c=br(t,g,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),C.push(g,0,a[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],on(c)&&~c.indexOf("random(")&&(c=pa(c)),mn(c+"")||c==="auto"||(c+=Jn.units[g]||mn(Wi(t,g))||""),(c+"").charAt(1)==="="&&(c=Wi(t,g))):c=Wi(t,g),d=parseFloat(c),S=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),f=parseFloat(u),g in Ri&&(g==="autoAlpha"&&(d===1&&Wi(t,"visibility")==="hidden"&&f&&(d=0),C.push("visibility",0,a.visibility),_r(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=Ri[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in tr,y){if(this.styles.save(g),v||(R=t._gsap,R.renderTransform&&!e.parseTransform||va(t,e.parseTransform),w=e.smoothOrigin!==!1&&R.smooth,v=this._pt=new Nn(this._pt,a,Oe,0,1,R.renderTransform,R,0,-1),v.dep=1),g==="scale")this._pt=new Nn(this._pt,R,"scaleY",R.scaleY,(S?Xs(R.scaleY,S+f):f)-R.scaleY||0,ah),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){C.push(Fn,0,a[Fn]),u=JT(u),R.svg?uh(t,u,0,w,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==R.zOrigin&&_r(this,R,"zOrigin",R.zOrigin,p),_r(this,a,g,kl(c),kl(u)));continue}else if(g==="svgOrigin"){uh(t,u,1,w,0,this);continue}else if(g in l_){eE(this,R,g,d,S?Xs(d,S+u):u);continue}else if(g==="smoothOrigin"){_r(this,R,"smooth",R.smooth,u);continue}else if(g==="force3D"){R[g]=u;continue}else if(g==="transform"){nE(this,u,t);continue}}else g in a||(g=lo(g)||g);if(y||(f||f===0)&&(d||d===0)&&!OT.test(u)&&g in a)m=(c+"").substr((d+"").length),f||(f=0),p=mn(u)||(g in Jn.units?Jn.units[g]:m),m!==p&&(d=br(t,g,c,p)),this._pt=new Nn(this._pt,y?R:a,g,d,(S?Xs(d,S+f):f)-d,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?kT:ah),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=zT);else if(g in a)KT.call(this,t,g,c,S?S+u:u);else if(g in t)this.add(t,g,c||t[g],S?S+u:u,i,s);else if(g!=="parseTransform"){$h(g,u);continue}y||(g in a?C.push(g,0,a[g]):C.push(g,1,c||t[g])),o.push(g)}}b&&Qm(this)},render:function(t,e){if(e.tween._time||!sf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Wi,aliases:Ri,getSetter:function(t,e,n){var i=Ri[e];return i&&i.indexOf(",")<0&&(e=i),e in tr&&e!==Fn&&(t._gsap.x||Wi(t,"x"))?n&&Xd===n?e==="scale"?WT:GT:(Xd=n||{})&&(e==="scale"?XT:YT):t.style&&!Xh(t.style[e])?HT:~e.indexOf("-")?VT:ef(t,e)},core:{_removeProperty:rs,_getMatrix:af}};On.utils.checkPrefix=lo;On.core.getStyleSaver=r_;(function(r,t,e,n){var i=Un(r+","+t+","+e,function(s){tr[s]=1});Un(t,function(s){Jn.units[s]="deg",l_[s]=1}),Ri[i[13]]=r+","+t,Un(n,function(s){var o=s.split(":");Ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Jn.units[r]="px"});On.registerPlugin(h_);var Le=On.registerPlugin(h_)||On;Le.core.Tween;function iE(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function rE(r,t,e){return t&&iE(r.prototype,t),r}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var cn,Tl,$n,gr,vr,$s,f_,zr,Ko,d_,qi,mi,p_,m_=function(){return cn||typeof window<"u"&&(cn=window.gsap)&&cn.registerPlugin&&cn},__=1,zs=[],oe=[],Li=[],Jo=Date.now,hh=function(t,e){return e},sE=function(){var t=Ko.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,oe),i.push.apply(i,Li),oe=n,Li=i,hh=function(o,a){return e[o](a)}},Sr=function(t,e){return~Li.indexOf(t)&&Li[Li.indexOf(t)+1][e]},jo=function(t){return!!~d_.indexOf(t)},yn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},xn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},nl="scrollLeft",il="scrollTop",fh=function(){return qi&&qi.isPressed||oe.cache++},Hl=function(t,e){var n=function i(s){if(s||s===0){__&&($n.history.scrollRestoration="manual");var o=qi&&qi.isPressed;s=i.v=Math.round(s)||(qi&&qi.iOS?1:0),t(s),i.cacheID=oe.cache,o&&hh("ss",s)}else(e||oe.cache!==i.cacheID||hh("ref"))&&(i.cacheID=oe.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},An={s:nl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Hl(function(r){return arguments.length?$n.scrollTo(r,je.sc()):$n.pageXOffset||gr[nl]||vr[nl]||$s[nl]||0})},je={s:il,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:An,sc:Hl(function(r){return arguments.length?$n.scrollTo(An.sc(),r):$n.pageYOffset||gr[il]||vr[il]||$s[il]||0})},Dn=function(t,e){return(e&&e._ctx&&e._ctx.selector||cn.utils.toArray)(t)[0]||(typeof t=="string"&&cn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},wr=function(t,e){var n=e.s,i=e.sc;jo(t)&&(t=gr.scrollingElement||vr);var s=oe.indexOf(t),o=i===je.sc?1:2;!~s&&(s=oe.push(t)-1),oe[s+o]||yn(t,"scroll",fh);var a=oe[s+o],l=a||(oe[s+o]=Hl(Sr(t,n),!0)||(jo(t)?i:Hl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=cn.getProperty(t,"scrollBehavior")==="smooth"),l},dh=function(t,e,n){var i=t,s=t,o=Jo(),a=o,l=e||50,c=Math.max(500,l*3),u=function(_,g){var m=Jo();g||m-o>l?(s=i,i=_,a=o,o=m):n?i+=_:i=s+(_-s)/(m-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(_){var g=a,m=s,p=Jo();return(_||_===0)&&_!==i&&u(_),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-g)*1e3};return{update:u,reset:f,getVelocity:d}},Ro=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Qd=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},g_=function(){Ko=cn.core.globals().ScrollTrigger,Ko&&Ko.core&&sE()},v_=function(t){return cn=t||m_(),!Tl&&cn&&typeof document<"u"&&document.body&&($n=window,gr=document,vr=gr.documentElement,$s=gr.body,d_=[$n,gr,vr,$s],cn.utils.clamp,p_=cn.core.context||function(){},zr="onpointerenter"in $s?"pointer":"mouse",f_=Ge.isTouch=$n.matchMedia&&$n.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in $n||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,mi=Ge.eventTypes=("ontouchstart"in vr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in vr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return __=0},500),g_(),Tl=1),Tl};An.op=je;oe.cache=0;var Ge=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Tl||v_(cn)||console.warn("Please gsap.registerPlugin(Observer)"),Ko||g_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,_=n.wheelSpeed,g=n.event,m=n.onDragStart,p=n.onDragEnd,S=n.onDrag,y=n.onPress,v=n.onRelease,R=n.onRight,w=n.onLeft,b=n.onUp,C=n.onDown,M=n.onChangeX,x=n.onChangeY,L=n.onChange,N=n.onToggleX,B=n.onToggleY,X=n.onHover,$=n.onHoverEnd,q=n.onMove,K=n.ignoreCheck,H=n.isNormalizer,at=n.onGestureStart,I=n.onGestureEnd,vt=n.onWheel,Tt=n.onEnable,qt=n.onDisable,Q=n.onClick,ot=n.scrollSpeed,Mt=n.capture,ct=n.allowClicks,Pt=n.lockAxis,Dt=n.onLockAxis;this.target=a=Dn(a)||vr,this.vars=n,h&&(h=cn.utils.toArray(h)),i=i||1e-9,s=s||0,_=_||1,ot=ot||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat($n.getComputedStyle($s).lineHeight)||22);var Gt,jt,Xt,Bt,F,de,Ot,k=this,Ct=0,ne=0,Lt=n.passive||!u,A=wr(a,An),T=wr(a,je),V=A(),rt=T(),it=~o.indexOf("touch")&&!~o.indexOf("pointer")&&mi[0]==="pointerdown",D=jo(a),tt=a.ownerDocument||gr,Z=[0,0,0],nt=[0,0,0],ut=0,J=function(){return ut=Jo()},j=function(Ut,Kt){return(k.event=Ut)&&h&&~h.indexOf(Ut.target)||Kt&&it&&Ut.pointerType!=="touch"||K&&K(Ut,Kt)},ft=function(){k._vx.reset(),k._vy.reset(),jt.pause(),f&&f(k)},pt=function(){var Ut=k.deltaX=Qd(Z),Kt=k.deltaY=Qd(nt),St=Math.abs(Ut)>=i,$t=Math.abs(Kt)>=i;L&&(St||$t)&&L(k,Ut,Kt,Z,nt),St&&(R&&k.deltaX>0&&R(k),w&&k.deltaX<0&&w(k),M&&M(k),N&&k.deltaX<0!=Ct<0&&N(k),Ct=k.deltaX,Z[0]=Z[1]=Z[2]=0),$t&&(C&&k.deltaY>0&&C(k),b&&k.deltaY<0&&b(k),x&&x(k),B&&k.deltaY<0!=ne<0&&B(k),ne=k.deltaY,nt[0]=nt[1]=nt[2]=0),(Bt||Xt)&&(q&&q(k),Xt&&(S(k),Xt=!1),Bt=!1),de&&!(de=!1)&&Dt&&Dt(k),F&&(vt(k),F=!1),Gt=0},st=function(Ut,Kt,St){Z[St]+=Ut,nt[St]+=Kt,k._vx.update(Ut),k._vy.update(Kt),c?Gt||(Gt=requestAnimationFrame(pt)):pt()},gt=function(Ut,Kt){Pt&&!Ot&&(k.axis=Ot=Math.abs(Ut)>Math.abs(Kt)?"x":"y",de=!0),Ot!=="y"&&(Z[2]+=Ut,k._vx.update(Ut,!0)),Ot!=="x"&&(nt[2]+=Kt,k._vy.update(Kt,!0)),c?Gt||(Gt=requestAnimationFrame(pt)):pt()},xt=function(Ut){if(!j(Ut,1)){Ut=Ro(Ut,u);var Kt=Ut.clientX,St=Ut.clientY,$t=Kt-k.x,Ft=St-k.y,Yt=k.isDragging;k.x=Kt,k.y=St,(Yt||Math.abs(k.startX-Kt)>=s||Math.abs(k.startY-St)>=s)&&(S&&(Xt=!0),Yt||(k.isDragging=!0),gt($t,Ft),Yt||m&&m(k))}},wt=k.onPress=function(Et){j(Et,1)||Et&&Et.button||(k.axis=Ot=null,jt.pause(),k.isPressed=!0,Et=Ro(Et),Ct=ne=0,k.startX=k.x=Et.clientX,k.startY=k.y=Et.clientY,k._vx.reset(),k._vy.reset(),yn(H?a:tt,mi[1],xt,Lt,!0),k.deltaX=k.deltaY=0,y&&y(k))},P=k.onRelease=function(Et){if(!j(Et,1)){xn(H?a:tt,mi[1],xt,!0);var Ut=!isNaN(k.y-k.startY),Kt=k.isDragging,St=Kt&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),$t=Ro(Et);!St&&Ut&&(k._vx.reset(),k._vy.reset(),u&&ct&&cn.delayedCall(.08,function(){if(Jo()-ut>300&&!Et.defaultPrevented){if(Et.target.click)Et.target.click();else if(tt.createEvent){var Ft=tt.createEvent("MouseEvents");Ft.initMouseEvent("click",!0,!0,$n,1,$t.screenX,$t.screenY,$t.clientX,$t.clientY,!1,!1,!1,!1,0,null),Et.target.dispatchEvent(Ft)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,f&&Kt&&!H&&jt.restart(!0),p&&Kt&&p(k),v&&v(k,St)}},lt=function(Ut){return Ut.touches&&Ut.touches.length>1&&(k.isGesturing=!0)&&at(Ut,k.isDragging)},Y=function(){return(k.isGesturing=!1)||I(k)},et=function(Ut){if(!j(Ut)){var Kt=A(),St=T();st((Kt-V)*ot,(St-rt)*ot,1),V=Kt,rt=St,f&&jt.restart(!0)}},dt=function(Ut){if(!j(Ut)){Ut=Ro(Ut,u),vt&&(F=!0);var Kt=(Ut.deltaMode===1?l:Ut.deltaMode===2?$n.innerHeight:1)*_;st(Ut.deltaX*Kt,Ut.deltaY*Kt,0),f&&!H&&jt.restart(!0)}},_t=function(Ut){if(!j(Ut)){var Kt=Ut.clientX,St=Ut.clientY,$t=Kt-k.x,Ft=St-k.y;k.x=Kt,k.y=St,Bt=!0,f&&jt.restart(!0),($t||Ft)&&gt($t,Ft)}},kt=function(Ut){k.event=Ut,X(k)},ie=function(Ut){k.event=Ut,$(k)},ue=function(Ut){return j(Ut)||Ro(Ut,u)&&Q(k)};jt=k._dc=cn.delayedCall(d||.25,ft).pause(),k.deltaX=k.deltaY=0,k._vx=dh(0,50,!0),k._vy=dh(0,50,!0),k.scrollX=A,k.scrollY=T,k.isDragging=k.isGesturing=k.isPressed=!1,p_(this),k.enable=function(Et){return k.isEnabled||(yn(D?tt:a,"scroll",fh),o.indexOf("scroll")>=0&&yn(D?tt:a,"scroll",et,Lt,Mt),o.indexOf("wheel")>=0&&yn(a,"wheel",dt,Lt,Mt),(o.indexOf("touch")>=0&&f_||o.indexOf("pointer")>=0)&&(yn(a,mi[0],wt,Lt,Mt),yn(tt,mi[2],P),yn(tt,mi[3],P),ct&&yn(a,"click",J,!0,!0),Q&&yn(a,"click",ue),at&&yn(tt,"gesturestart",lt),I&&yn(tt,"gestureend",Y),X&&yn(a,zr+"enter",kt),$&&yn(a,zr+"leave",ie),q&&yn(a,zr+"move",_t)),k.isEnabled=!0,Et&&Et.type&&wt(Et),Tt&&Tt(k)),k},k.disable=function(){k.isEnabled&&(zs.filter(function(Et){return Et!==k&&jo(Et.target)}).length||xn(D?tt:a,"scroll",fh),k.isPressed&&(k._vx.reset(),k._vy.reset(),xn(H?a:tt,mi[1],xt,!0)),xn(D?tt:a,"scroll",et,Mt),xn(a,"wheel",dt,Mt),xn(a,mi[0],wt,Mt),xn(tt,mi[2],P),xn(tt,mi[3],P),xn(a,"click",J,!0),xn(a,"click",ue),xn(tt,"gesturestart",lt),xn(tt,"gestureend",Y),xn(a,zr+"enter",kt),xn(a,zr+"leave",ie),xn(a,zr+"move",_t),k.isEnabled=k.isPressed=k.isDragging=!1,qt&&qt(k))},k.kill=k.revert=function(){k.disable();var Et=zs.indexOf(k);Et>=0&&zs.splice(Et,1),qi===k&&(qi=0)},zs.push(k),H&&jo(a)&&(qi=k),k.enable(g)},rE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Ge.version="3.12.5";Ge.create=function(r){return new Ge(r)};Ge.register=v_;Ge.getAll=function(){return zs.slice()};Ge.getById=function(r){return zs.filter(function(t){return t.vars.id===r})[0]};m_()&&cn.registerPlugin(Ge);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var It,Is,ae,Ue,_i,Pe,x_,Vl,xa,Qo,Oo,rl,fn,tc,ph,En,tp,ep,Us,M_,Yc,y_,Tn,mh,S_,T_,ur,_h,lf,Zs,cf,Gl,gh,qc,sl=1,dn=Date.now,$c=dn(),ci=0,Bo=0,np=function(t,e,n){var i=Gn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},ip=function(t,e){return e&&(!Gn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},oE=function r(){return Bo&&requestAnimationFrame(r)},rp=function(){return tc=1},sp=function(){return tc=0},Ei=function(t){return t},zo=function(t){return Math.round(t*1e5)/1e5||0},E_=function(){return typeof window<"u"},b_=function(){return It||E_()&&(It=window.gsap)&&It.registerPlugin&&It},ss=function(t){return!!~x_.indexOf(t)},w_=function(t){return(t==="Height"?cf:ae["inner"+t])||_i["client"+t]||Pe["client"+t]},A_=function(t){return Sr(t,"getBoundingClientRect")||(ss(t)?function(){return Cl.width=ae.innerWidth,Cl.height=cf,Cl}:function(){return Xi(t)})},aE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Sr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?w_(s):t["client"+s])||0}},lE=function(t,e){return!e||~Li.indexOf(t)?A_(t):function(){return Cl}},Pi=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Sr(t,n))?o()-A_(t)()[s]:ss(t)?(_i[n]||Pe[n])-w_(i):t[n]-t["offset"+i])},ol=function(t,e){for(var n=0;n<Us.length;n+=3)(!e||~e.indexOf(Us[n+1]))&&t(Us[n],Us[n+1],Us[n+2])},Gn=function(t){return typeof t=="string"},Cn=function(t){return typeof t=="function"},ko=function(t){return typeof t=="number"},kr=function(t){return typeof t=="object"},Po=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Zc=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Ps=Math.abs,C_="left",R_="top",uf="right",hf="bottom",jr="width",Qr="height",ta="Right",ea="Left",na="Top",ia="Bottom",qe="padding",ii="margin",co="Width",ff="Height",Ke="px",ri=function(t){return ae.getComputedStyle(t)},cE=function(t){var e=ri(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},op=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Xi=function(t,e){var n=e&&ri(t)[ph]!=="matrix(1, 0, 0, 1, 0, 0)"&&It.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Wl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},P_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},uE=function(t){return function(e){return It.utils.snap(P_(t),e)}},df=function(t){var e=It.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},hE=function(t){return function(e,n){return df(P_(t))(e,n.direction)}},al=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},rn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},nn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},ll=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},ap={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},cl={toggleActions:"play",anticipatePin:0},Xl={top:0,left:0,center:.5,bottom:1,right:1},El=function(t,e){if(Gn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Xl?Xl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},ul=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,_=Ue.createElement("div"),g=ss(n)||Sr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=g?Pe:n,S=t.indexOf("start")!==-1,y=S?c:u,v="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(v+=(i===je?uf:hf)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=S,_.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),_.style.cssText=v,_.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(_,p.children[0]):p.appendChild(_),_._offset=_["offset"+i.op.d2],bl(_,0,i,S),_},bl=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+co]=1,s["border"+a+co]=0,s[n.p]=e+"px",It.set(t,s)},se=[],vh={},Ma,lp=function(){return dn()-ci>34&&(Ma||(Ma=requestAnimationFrame(Ji)))},Ds=function(){(!Tn||!Tn.isPressed||Tn.startX>Pe.clientWidth)&&(oe.cache++,Tn?Ma||(Ma=requestAnimationFrame(Ji)):Ji(),ci||as("scrollStart"),ci=dn())},Kc=function(){T_=ae.innerWidth,S_=ae.innerHeight},Ho=function(){oe.cache++,!fn&&!y_&&!Ue.fullscreenElement&&!Ue.webkitFullscreenElement&&(!mh||T_!==ae.innerWidth||Math.abs(ae.innerHeight-S_)>ae.innerHeight*.25)&&Vl.restart(!0)},os={},fE=[],D_=function r(){return nn(te,"scrollEnd",r)||qr(!0)},as=function(t){return os[t]&&os[t].map(function(e){return e()})||fE},Vn=[],L_=function(t){for(var e=0;e<Vn.length;e+=5)(!t||Vn[e+4]&&Vn[e+4].query===t)&&(Vn[e].style.cssText=Vn[e+1],Vn[e].getBBox&&Vn[e].setAttribute("transform",Vn[e+2]||""),Vn[e+3].uncache=1)},pf=function(t,e){var n;for(En=0;En<se.length;En++)n=se[En],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Gl=!0,e&&L_(e),e||as("revert")},I_=function(t,e){oe.cache++,(e||!bn)&&oe.forEach(function(n){return Cn(n)&&n.cacheID++&&(n.rec=0)}),Gn(t)&&(ae.history.scrollRestoration=lf=t)},bn,ts=0,cp,dE=function(){if(cp!==ts){var t=cp=ts;requestAnimationFrame(function(){return t===ts&&qr(!0)})}},U_=function(){Pe.appendChild(Zs),cf=!Tn&&Zs.offsetHeight||ae.innerHeight,Pe.removeChild(Zs)},up=function(t){return xa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},qr=function(t,e){if(ci&&!t&&!Gl){rn(te,"scrollEnd",D_);return}U_(),bn=te.isRefreshing=!0,oe.forEach(function(i){return Cn(i)&&++i.cacheID&&(i.rec=i())});var n=as("refreshInit");M_&&te.sort(),e||pf(),oe.forEach(function(i){Cn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),se.slice(0).forEach(function(i){return i.refresh()}),Gl=!1,se.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),gh=1,up(!0),se.forEach(function(i){var s=Pi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),up(!1),gh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),oe.forEach(function(i){Cn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),I_(lf,1),Vl.pause(),ts++,bn=2,Ji(2),se.forEach(function(i){return Cn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),bn=te.isRefreshing=!1,as("refresh")},xh=0,wl=1,ra,Ji=function(t){if(t===2||!bn&&!Gl){te.isUpdating=!0,ra&&ra.update(0);var e=se.length,n=dn(),i=n-$c>=50,s=e&&se[0].scroll();if(wl=xh>s?-1:1,bn||(xh=s),i&&(ci&&!tc&&n-ci>200&&(ci=0,as("scrollEnd")),Oo=$c,$c=n),wl<0){for(En=e;En-- >0;)se[En]&&se[En].update(0,i);wl=1}else for(En=0;En<e;En++)se[En]&&se[En].update(0,i);te.isUpdating=!1}Ma=0},Mh=[C_,R_,hf,uf,ii+ia,ii+ta,ii+na,ii+ea,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Al=Mh.concat([jr,Qr,"boxSizing","max"+co,"max"+ff,"position",ii,qe,qe+na,qe+ta,qe+ia,qe+ea]),pE=function(t,e,n){Ks(n);var i=t._gsap;if(i.spacerIsNative)Ks(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Jc=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Mh.length,o=e.style,a=t.style,l;s--;)l=Mh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[hf]=a[uf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[jr]=Wl(t,An)+Ke,o[Qr]=Wl(t,je)+Ke,o[qe]=a[ii]=a[R_]=a[C_]="0",Ks(i),a[jr]=a["max"+co]=n[jr],a[Qr]=a["max"+ff]=n[Qr],a[qe]=n[qe],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},mE=/([A-Z])/g,Ks=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||It.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(mE,"-$1").toLowerCase())}},hl=function(t){for(var e=Al.length,n=t.style,i=[],s=0;s<e;s++)i.push(Al[s],n[Al[s]]);return i.t=t,i},_E=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Cl={left:0,top:0},hp=function(t,e,n,i,s,o,a,l,c,u,f,d,h,_){Cn(t)&&(t=t(l)),Gn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?El("0"+t.substr(3),n):0));var g=h?h.time():0,m,p,S;if(h&&h.seek(0),isNaN(t)||(t=+t),ko(t))h&&(t=It.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,t)),a&&bl(a,n,i,!0);else{Cn(e)&&(e=e(l));var y=(t||"0").split(" "),v,R,w,b;S=Dn(e,l)||Pe,v=Xi(S)||{},(!v||!v.left&&!v.top)&&ri(S).display==="none"&&(b=S.style.display,S.style.display="block",v=Xi(S),b?S.style.display=b:S.style.removeProperty("display")),R=El(y[0],v[i.d]),w=El(y[1]||"0",n),t=v[i.p]-c[i.p]-u+R+s-w,a&&bl(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(_&&(l[_]=t||-.001,t<0&&(t=0)),o){var C=t+n,M=o._isStart;m="scroll"+i.d2,bl(o,C,i,M&&C>20||!M&&(f?Math.max(Pe[m],_i[m]):o.parentNode[m])<=C+1),f&&(c=Xi(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Ke))}return h&&S&&(m=Xi(S),h.seek(d),p=Xi(S),h._caScrollDist=m[i.p]-p[i.p],t=t/h._caScrollDist*d),h&&h.seek(g),h?t:Math.round(t)},gE=/(webkit|moz|length|cssText|inset)/i,fp=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Pe){t._stOrig=s.cssText,a=ri(t);for(o in a)!+o&&!gE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;It.core.getCache(t).uncache=1,e.appendChild(t)}},N_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},fl=function(t,e,n){var i={};i[e.p]="+="+n,It.set(t,i)},dp=function(t,e){var n=wr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,_={};c=c||n();var g=N_(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return g(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){oe.cache++,o.tween&&Ji()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=It.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},rn(t,"wheel",n.wheelHandler),te.isTouch&&rn(t,"touchmove",n.wheelHandler),s},te=function(){function r(e,n){Is||r.register(It)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),_h(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Bo){this.update=this.refresh=this.kill=Ei;return}n=op(Gn(n)||ko(n)||n.nodeType?{trigger:n}:n,cl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,_=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,S=s.onSnapComplete,y=s.once,v=s.snap,R=s.pinReparent,w=s.pinSpacer,b=s.containerAnimation,C=s.fastScrollEnd,M=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?An:je,L=!f&&f!==0,N=Dn(n.scroller||ae),B=It.core.getCache(N),X=ss(N),$=("pinType"in n?n.pinType:Sr(N,"pinType")||X&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],K=L&&n.toggleActions.split(" "),H="markers"in n?n.markers:cl.markers,at=X?0:parseFloat(ri(N)["border"+x.p2+co])||0,I=this,vt=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Tt=aE(N,X,x),qt=lE(N,X),Q=0,ot=0,Mt=0,ct=wr(N,x),Pt,Dt,Gt,jt,Xt,Bt,F,de,Ot,k,Ct,ne,Lt,A,T,V,rt,it,D,tt,Z,nt,ut,J,j,ft,pt,st,gt,xt,wt,P,lt,Y,et,dt,_t,kt,ie;if(I._startClamp=I._endClamp=!1,I._dir=x,m*=45,I.scroller=N,I.scroll=b?b.time.bind(b):ct,jt=ct(),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(M_=1,n.refreshPriority===-9999&&(ra=I)),B.tweenScroll=B.tweenScroll||{top:dp(N,je),left:dp(N,An)},I.tweenTo=Pt=B.tweenScroll[x.p],I.scrubDuration=function(St){lt=ko(St)&&St,lt?P?P.duration(St):P=It.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:lt,paused:!0,onComplete:function(){return p&&p(I)}}):(P&&P.progress(1).kill(),P=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(f),xt=0,l||(l=i.vars.id)),v&&((!kr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Pe.style&&It.set(X?[Pe,_i]:N,{scrollBehavior:"auto"}),oe.forEach(function(St){return Cn(St)&&St.target===(X?Ue.scrollingElement||_i:N)&&(St.smooth=!1)}),Gt=Cn(v.snapTo)?v.snapTo:v.snapTo==="labels"?uE(i):v.snapTo==="labelsDirectional"?hE(i):v.directional!==!1?function(St,$t){return df(v.snapTo)(St,dn()-ot<500?0:$t.direction)}:It.utils.snap(v.snapTo),Y=v.duration||{min:.1,max:2},Y=kr(Y)?Qo(Y.min,Y.max):Qo(Y,Y),et=It.delayedCall(v.delay||lt/2||.1,function(){var St=ct(),$t=dn()-ot<500,Ft=Pt.tween;if(($t||Math.abs(I.getVelocity())<10)&&!Ft&&!tc&&Q!==St){var Yt=(St-Bt)/A,He=i&&!L?i.totalProgress():Yt,re=$t?0:(He-wt)/(dn()-Oo)*1e3||0,we=It.utils.clamp(-Yt,1-Yt,Ps(re/2)*re/.185),Ze=Yt+(v.inertia===!1?0:we),Se,Te,pe=v,Bn=pe.onStart,Ce=pe.onInterrupt,vn=pe.onComplete;if(Se=Gt(Ze,I),ko(Se)||(Se=Ze),Te=Math.round(Bt+Se*A),St<=F&&St>=Bt&&Te!==St){if(Ft&&!Ft._initted&&Ft.data<=Ps(Te-St))return;v.inertia===!1&&(we=Se-Yt),Pt(Te,{duration:Y(Ps(Math.max(Ps(Ze-He),Ps(Se-He))*.185/re/.05||0)),ease:v.ease||"power3",data:Ps(Te-St),onInterrupt:function(){return et.restart(!0)&&Ce&&Ce(I)},onComplete:function(){I.update(),Q=ct(),i&&(P?P.resetTo("totalProgress",Se,i._tTime/i._tDur):i.progress(Se)),xt=wt=i&&!L?i.totalProgress():I.progress,S&&S(I),vn&&vn(I)}},St,we*A,Te-St-we*A),Bn&&Bn(I,Pt.tween)}}else I.isActive&&Q!==St&&et.restart(!0)}).pause()),l&&(vh[l]=I),d=I.trigger=Dn(d||h!==!0&&h),ie=d&&d._gsap&&d._gsap.stRevert,ie&&(ie=ie(I)),h=h===!0?d:Dn(h),Gn(a)&&(a={targets:d,className:a}),h&&(_===!1||_===ii||(_=!_&&h.parentNode&&h.parentNode.style&&ri(h.parentNode).display==="flex"?!1:qe),I.pin=h,Dt=It.core.getCache(h),Dt.spacer?T=Dt.pinState:(w&&(w=Dn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Dt.spacerIsNative=!!w,w&&(Dt.spacerState=hl(w))),Dt.spacer=it=w||Ue.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),Dt.pinState=T=hl(h)),n.force3D!==!1&&It.set(h,{force3D:!0}),I.spacer=it=Dt.spacer,gt=ri(h),J=gt[_+x.os2],tt=It.getProperty(h),Z=It.quickSetter(h,x.a,Ke),Jc(h,it,gt),rt=hl(h)),H){ne=kr(H)?op(H,ap):ap,k=ul("scroller-start",l,N,x,ne,0),Ct=ul("scroller-end",l,N,x,ne,0,k),D=k["offset"+x.op.d2];var ue=Dn(Sr(N,"content")||N);de=this.markerStart=ul("start",l,ue,x,ne,D,0,b),Ot=this.markerEnd=ul("end",l,ue,x,ne,D,0,b),b&&(kt=It.quickSetter([de,Ot],x.a,Ke)),!$&&!(Li.length&&Sr(N,"fixedMarkers")===!0)&&(cE(X?Pe:N),It.set([k,Ct],{force3D:!0}),ft=It.quickSetter(k,x.a,Ke),st=It.quickSetter(Ct,x.a,Ke))}if(b){var Et=b.vars.onUpdate,Ut=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){I.update(0,0,1),Et&&Et.apply(b,Ut||[])})}if(I.previous=function(){return se[se.indexOf(I)-1]},I.next=function(){return se[se.indexOf(I)+1]},I.revert=function(St,$t){if(!$t)return I.kill(!0);var Ft=St!==!1||!I.enabled,Yt=fn;Ft!==I.isReverted&&(Ft&&(dt=Math.max(ct(),I.scroll.rec||0),Mt=I.progress,_t=i&&i.progress()),de&&[de,Ot,k,Ct].forEach(function(He){return He.style.display=Ft?"none":"block"}),Ft&&(fn=I,I.update(Ft)),h&&(!R||!I.isActive)&&(Ft?pE(h,it,T):Jc(h,it,ri(h),j)),Ft||I.update(Ft),fn=Yt,I.isReverted=Ft)},I.refresh=function(St,$t,Ft,Yt){if(!((fn||!I.enabled)&&!$t)){if(h&&St&&ci){rn(r,"scrollEnd",D_);return}!bn&&vt&&vt(I),fn=I,Pt.tween&&!Ft&&(Pt.tween.kill(),Pt.tween=0),P&&P.pause(),g&&i&&i.revert({kill:!1}).invalidate(),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var He=Tt(),re=qt(),we=b?b.duration():Pi(N,x),Ze=A<=.01,Se=0,Te=Yt||0,pe=kr(Ft)?Ft.end:n.end,Bn=n.endTrigger||d,Ce=kr(Ft)?Ft.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),vn=I.pinnedContainer=n.pinnedContainer&&Dn(n.pinnedContainer,I),E=d&&Math.max(0,se.indexOf(I))||0,O=E,G,W,z,ht,mt,yt,Rt,Wt,Zt,Nt,Jt,he,me;for(H&&kr(Ft)&&(he=It.getProperty(k,x.p),me=It.getProperty(Ct,x.p));O--;)yt=se[O],yt.end||yt.refresh(0,1)||(fn=I),Rt=yt.pin,Rt&&(Rt===d||Rt===h||Rt===vn)&&!yt.isReverted&&(Nt||(Nt=[]),Nt.unshift(yt),yt.revert(!0,!0)),yt!==se[O]&&(E--,O--);for(Cn(Ce)&&(Ce=Ce(I)),Ce=np(Ce,"start",I),Bt=hp(Ce,d,He,x,ct(),de,k,I,re,at,$,we,b,I._startClamp&&"_startClamp")||(h?-.001:0),Cn(pe)&&(pe=pe(I)),Gn(pe)&&!pe.indexOf("+=")&&(~pe.indexOf(" ")?pe=(Gn(Ce)?Ce.split(" ")[0]:"")+pe:(Se=El(pe.substr(2),He),pe=Gn(Ce)?Ce:(b?It.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,Bt):Bt)+Se,Bn=d)),pe=np(pe,"end",I),F=Math.max(Bt,hp(pe||(Bn?"100% 0":we),Bn,He,x,ct()+Se,Ot,Ct,I,re,at,$,we,b,I._endClamp&&"_endClamp"))||-.001,Se=0,O=E;O--;)yt=se[O],Rt=yt.pin,Rt&&yt.start-yt._pinPush<=Bt&&!b&&yt.end>0&&(G=yt.end-(I._startClamp?Math.max(0,yt.start):yt.start),(Rt===d&&yt.start-yt._pinPush<Bt||Rt===vn)&&isNaN(Ce)&&(Se+=G*(1-yt.progress)),Rt===h&&(Te+=G));if(Bt+=Se,F+=Se,I._startClamp&&(I._startClamp+=Se),I._endClamp&&!bn&&(I._endClamp=F||-.001,F=Math.min(F,Pi(N,x))),A=F-Bt||(Bt-=.01)&&.001,Ze&&(Mt=It.utils.clamp(0,1,It.utils.normalize(Bt,F,dt))),I._pinPush=Te,de&&Se&&(G={},G[x.a]="+="+Se,vn&&(G[x.p]="-="+ct()),It.set([de,Ot],G)),h&&!(gh&&I.end>=Pi(N,x)))G=ri(h),ht=x===je,z=ct(),nt=parseFloat(tt(x.a))+Te,!we&&F>1&&(Jt=(X?Ue.scrollingElement||_i:N).style,Jt={style:Jt,value:Jt["overflow"+x.a.toUpperCase()]},X&&ri(Pe)["overflow"+x.a.toUpperCase()]!=="scroll"&&(Jt.style["overflow"+x.a.toUpperCase()]="scroll")),Jc(h,it,G),rt=hl(h),W=Xi(h,!0),Wt=$&&wr(N,ht?An:je)(),_?(j=[_+x.os2,A+Te+Ke],j.t=it,O=_===qe?Wl(h,x)+A+Te:0,O&&(j.push(x.d,O+Ke),it.style.flexBasis!=="auto"&&(it.style.flexBasis=O+Ke)),Ks(j),vn&&se.forEach(function(Xe){Xe.pin===vn&&Xe.vars.pinSpacing!==!1&&(Xe._subPinOffset=!0)}),$&&ct(dt)):(O=Wl(h,x),O&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=O+Ke)),$&&(mt={top:W.top+(ht?z-Bt:Wt)+Ke,left:W.left+(ht?Wt:z-Bt)+Ke,boxSizing:"border-box",position:"fixed"},mt[jr]=mt["max"+co]=Math.ceil(W.width)+Ke,mt[Qr]=mt["max"+ff]=Math.ceil(W.height)+Ke,mt[ii]=mt[ii+na]=mt[ii+ta]=mt[ii+ia]=mt[ii+ea]="0",mt[qe]=G[qe],mt[qe+na]=G[qe+na],mt[qe+ta]=G[qe+ta],mt[qe+ia]=G[qe+ia],mt[qe+ea]=G[qe+ea],V=_E(T,mt,R),bn&&ct(0)),i?(Zt=i._initted,Yc(1),i.render(i.duration(),!0,!0),ut=tt(x.a)-nt+A+Te,pt=Math.abs(A-ut)>1,$&&pt&&V.splice(V.length-2,2),i.render(0,!0,!0),Zt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Yc(0)):ut=A,Jt&&(Jt.value?Jt.style["overflow"+x.a.toUpperCase()]=Jt.value:Jt.style.removeProperty("overflow-"+x.a));else if(d&&ct()&&!b)for(W=d.parentNode;W&&W!==Pe;)W._pinOffset&&(Bt-=W._pinOffset,F-=W._pinOffset),W=W.parentNode;Nt&&Nt.forEach(function(Xe){return Xe.revert(!1,!0)}),I.start=Bt,I.end=F,jt=Xt=bn?dt:ct(),!b&&!bn&&(jt<dt&&ct(dt),I.scroll.rec=0),I.revert(!1,!0),ot=dn(),et&&(Q=-1,et.restart(!0)),fn=0,i&&L&&(i._initted||_t)&&i.progress()!==_t&&i.progress(_t||0,!0).render(i.time(),!0,!0),(Ze||Mt!==I.progress||b||g)&&(i&&!L&&i.totalProgress(b&&Bt<-.001&&!Mt?It.utils.normalize(Bt,F,0):Mt,!0),I.progress=Ze||(jt-Bt)/A===Mt?0:Mt),h&&_&&(it._pinOffset=Math.round(I.progress*ut)),P&&P.invalidate(),isNaN(he)||(he-=It.getProperty(k,x.p),me-=It.getProperty(Ct,x.p),fl(k,x,he),fl(de,x,he-(Yt||0)),fl(Ct,x,me),fl(Ot,x,me-(Yt||0))),Ze&&!bn&&I.update(),u&&!bn&&!Lt&&(Lt=!0,u(I),Lt=!1)}},I.getVelocity=function(){return(ct()-Xt)/(dn()-Oo)*1e3||0},I.endAnimation=function(){Po(I.callbackAnimation),i&&(P?P.progress(1):i.paused()?L||Po(i,I.direction<0,1):Po(i,i.reversed()))},I.labelToScroll=function(St){return i&&i.labels&&(Bt||I.refresh()||Bt)+i.labels[St]/i.duration()*A||0},I.getTrailing=function(St){var $t=se.indexOf(I),Ft=I.direction>0?se.slice(0,$t).reverse():se.slice($t+1);return(Gn(St)?Ft.filter(function(Yt){return Yt.vars.preventOverlaps===St}):Ft).filter(function(Yt){return I.direction>0?Yt.end<=Bt:Yt.start>=F})},I.update=function(St,$t,Ft){if(!(b&&!Ft&&!St)){var Yt=bn===!0?dt:I.scroll(),He=St?0:(Yt-Bt)/A,re=He<0?0:He>1?1:He||0,we=I.progress,Ze,Se,Te,pe,Bn,Ce,vn,E;if($t&&(Xt=jt,jt=b?ct():Yt,v&&(wt=xt,xt=i&&!L?i.totalProgress():re)),m&&h&&!fn&&!sl&&ci&&(!re&&Bt<Yt+(Yt-Xt)/(dn()-Oo)*m?re=1e-4:re===1&&F>Yt+(Yt-Xt)/(dn()-Oo)*m&&(re=.9999)),re!==we&&I.enabled){if(Ze=I.isActive=!!re&&re<1,Se=!!we&&we<1,Ce=Ze!==Se,Bn=Ce||!!re!=!!we,I.direction=re>we?1:-1,I.progress=re,Bn&&!fn&&(Te=re&&!we?0:re===1?1:we===1?2:3,L&&(pe=!Ce&&K[Te+1]!=="none"&&K[Te+1]||K[Te],E=i&&(pe==="complete"||pe==="reset"||pe in i))),M&&(Ce||E)&&(E||f||!i)&&(Cn(M)?M(I):I.getTrailing(M).forEach(function(z){return z.endAnimation()})),L||(P&&!fn&&!sl?(P._dp._time-P._start!==P._time&&P.render(P._dp._time-P._start),P.resetTo?P.resetTo("totalProgress",re,i._tTime/i._tDur):(P.vars.totalProgress=re,P.invalidate().restart())):i&&i.totalProgress(re,!!(fn&&(ot||St)))),h){if(St&&_&&(it.style[_+x.os2]=J),!$)Z(zo(nt+ut*re));else if(Bn){if(vn=!St&&re>we&&F+1>Yt&&Yt+1>=Pi(N,x),R)if(!St&&(Ze||vn)){var O=Xi(h,!0),G=Yt-Bt;fp(h,Pe,O.top+(x===je?G:0)+Ke,O.left+(x===je?0:G)+Ke)}else fp(h,it);Ks(Ze||vn?V:rt),pt&&re<1&&Ze||Z(nt+(re===1&&!vn?ut:0))}}v&&!Pt.tween&&!fn&&!sl&&et.restart(!0),a&&(Ce||y&&re&&(re<1||!qc))&&xa(a.targets).forEach(function(z){return z.classList[Ze||y?"add":"remove"](a.className)}),o&&!L&&!St&&o(I),Bn&&!fn?(L&&(E&&(pe==="complete"?i.pause().totalProgress(1):pe==="reset"?i.restart(!0).pause():pe==="restart"?i.restart(!0):i[pe]()),o&&o(I)),(Ce||!qc)&&(c&&Ce&&Zc(I,c),q[Te]&&Zc(I,q[Te]),y&&(re===1?I.kill(!1,1):q[Te]=0),Ce||(Te=re===1?1:3,q[Te]&&Zc(I,q[Te]))),C&&!Ze&&Math.abs(I.getVelocity())>(ko(C)?C:2500)&&(Po(I.callbackAnimation),P?P.progress(1):Po(i,pe==="reverse"?1:!re,1))):L&&o&&!fn&&o(I)}if(st){var W=b?Yt/b.duration()*(b._caScrollDist||0):Yt;ft(W+(k._isFlipped?1:0)),st(W)}kt&&kt(-Yt/b.duration()*(b._caScrollDist||0))}},I.enable=function(St,$t){I.enabled||(I.enabled=!0,rn(N,"resize",Ho),X||rn(N,"scroll",Ds),vt&&rn(r,"refreshInit",vt),St!==!1&&(I.progress=Mt=0,jt=Xt=Q=ct()),$t!==!1&&I.refresh())},I.getTween=function(St){return St&&Pt?Pt.tween:P},I.setPositions=function(St,$t,Ft,Yt){if(b){var He=b.scrollTrigger,re=b.duration(),we=He.end-He.start;St=He.start+we*St/re,$t=He.start+we*$t/re}I.refresh(!1,!1,{start:ip(St,Ft&&!!I._startClamp),end:ip($t,Ft&&!!I._endClamp)},Yt),I.update()},I.adjustPinSpacing=function(St){if(j&&St){var $t=j.indexOf(x.d)+1;j[$t]=parseFloat(j[$t])+St+Ke,j[1]=parseFloat(j[1])+St+Ke,Ks(j)}},I.disable=function(St,$t){if(I.enabled&&(St!==!1&&I.revert(!0,!0),I.enabled=I.isActive=!1,$t||P&&P.pause(),dt=0,Dt&&(Dt.uncache=1),vt&&nn(r,"refreshInit",vt),et&&(et.pause(),Pt.tween&&Pt.tween.kill()&&(Pt.tween=0)),!X)){for(var Ft=se.length;Ft--;)if(se[Ft].scroller===N&&se[Ft]!==I)return;nn(N,"resize",Ho),X||nn(N,"scroll",Ds)}},I.kill=function(St,$t){I.disable(St,$t),P&&!$t&&P.kill(),l&&delete vh[l];var Ft=se.indexOf(I);Ft>=0&&se.splice(Ft,1),Ft===En&&wl>0&&En--,Ft=0,se.forEach(function(Yt){return Yt.scroller===I.scroller&&(Ft=1)}),Ft||bn||(I.scroll.rec=0),i&&(i.scrollTrigger=null,St&&i.revert({kill:!1}),$t||i.kill()),de&&[de,Ot,k,Ct].forEach(function(Yt){return Yt.parentNode&&Yt.parentNode.removeChild(Yt)}),ra===I&&(ra=0),h&&(Dt&&(Dt.uncache=1),Ft=0,se.forEach(function(Yt){return Yt.pin===h&&Ft++}),Ft||(Dt.spacer=0)),n.onKill&&n.onKill(I)},se.push(I),I.enable(!1,!1),ie&&ie(I),i&&i.add&&!A){var Kt=I.update;I.update=function(){I.update=Kt,Bt||F||I.refresh()},It.delayedCall(.01,I.update),A=.01,Bt=F=0}else I.refresh();h&&dE()},r.register=function(n){return Is||(It=n||b_(),E_()&&window.document&&r.enable(),Is=Bo),Is},r.defaults=function(n){if(n)for(var i in n)cl[i]=n[i];return cl},r.disable=function(n,i){Bo=0,se.forEach(function(o){return o[i?"kill":"disable"](n)}),nn(ae,"wheel",Ds),nn(Ue,"scroll",Ds),clearInterval(rl),nn(Ue,"touchcancel",Ei),nn(Pe,"touchstart",Ei),al(nn,Ue,"pointerdown,touchstart,mousedown",rp),al(nn,Ue,"pointerup,touchend,mouseup",sp),Vl.kill(),ol(nn);for(var s=0;s<oe.length;s+=3)ll(nn,oe[s],oe[s+1]),ll(nn,oe[s],oe[s+2])},r.enable=function(){if(ae=window,Ue=document,_i=Ue.documentElement,Pe=Ue.body,It&&(xa=It.utils.toArray,Qo=It.utils.clamp,_h=It.core.context||Ei,Yc=It.core.suppressOverwrites||Ei,lf=ae.history.scrollRestoration||"auto",xh=ae.pageYOffset,It.core.globals("ScrollTrigger",r),Pe)){Bo=1,Zs=document.createElement("div"),Zs.style.height="100vh",Zs.style.position="absolute",U_(),oE(),Ge.register(It),r.isTouch=Ge.isTouch,ur=Ge.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),mh=Ge.isTouch===1,rn(ae,"wheel",Ds),x_=[ae,Ue,_i,Pe],It.matchMedia?(r.matchMedia=function(l){var c=It.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},It.addEventListener("matchMediaInit",function(){return pf()}),It.addEventListener("matchMediaRevert",function(){return L_()}),It.addEventListener("matchMedia",function(){qr(0,1),as("matchMedia")}),It.matchMedia("(orientation: portrait)",function(){return Kc(),Kc})):console.warn("Requires GSAP 3.11.0 or later"),Kc(),rn(Ue,"scroll",Ds);var n=Pe.style,i=n.borderTopStyle,s=It.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Xi(Pe),je.m=Math.round(o.top+je.sc())||0,An.m=Math.round(o.left+An.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),rl=setInterval(lp,250),It.delayedCall(.5,function(){return sl=0}),rn(Ue,"touchcancel",Ei),rn(Pe,"touchstart",Ei),al(rn,Ue,"pointerdown,touchstart,mousedown",rp),al(rn,Ue,"pointerup,touchend,mouseup",sp),ph=It.utils.checkPrefix("transform"),Al.push(ph),Is=dn(),Vl=It.delayedCall(.2,qr).pause(),Us=[Ue,"visibilitychange",function(){var l=ae.innerWidth,c=ae.innerHeight;Ue.hidden?(tp=l,ep=c):(tp!==l||ep!==c)&&Ho()},Ue,"DOMContentLoaded",qr,ae,"load",qr,ae,"resize",Ho],ol(rn),se.forEach(function(l){return l.enable(0,1)}),a=0;a<oe.length;a+=3)ll(nn,oe[a],oe[a+1]),ll(nn,oe[a],oe[a+2])}},r.config=function(n){"limitCallbacks"in n&&(qc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(rl)||(rl=i)&&setInterval(lp,i),"ignoreMobileResize"in n&&(mh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ol(nn)||ol(rn,n.autoRefreshEvents||"none"),y_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Dn(n),o=oe.indexOf(s),a=ss(s);~o&&oe.splice(o,a?6:2),i&&(a?Li.unshift(ae,i,Pe,i,_i,i):Li.unshift(s,i))},r.clearMatchMedia=function(n){se.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Gn(n)?Dn(n):n).getBoundingClientRect(),a=o[s?jr:Qr]*i||0;return s?o.right-a>0&&o.left+a<ae.innerWidth:o.bottom-a>0&&o.top+a<ae.innerHeight},r.positionInViewport=function(n,i,s){Gn(n)&&(n=Dn(n));var o=n.getBoundingClientRect(),a=o[s?jr:Qr],l=i==null?a/2:i in Xl?Xl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ae.innerWidth:(o.top+l)/ae.innerHeight},r.killAll=function(n){if(se.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=os.killAll||[];os={},i.forEach(function(s){return s()})}},r}();te.version="3.12.5";te.saveStyles=function(r){return r?xa(r).forEach(function(t){if(t&&t.style){var e=Vn.indexOf(t);e>=0&&Vn.splice(e,5),Vn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),It.core.getCache(t),_h())}}):Vn};te.revert=function(r,t){return pf(!r,t)};te.create=function(r,t){return new te(r,t)};te.refresh=function(r){return r?Ho():(Is||te.register())&&qr(!0)};te.update=function(r){return++oe.cache&&Ji(r===!0?2:0)};te.clearScrollMemory=I_;te.maxScroll=function(r,t){return Pi(r,t?An:je)};te.getScrollFunc=function(r,t){return wr(Dn(r),t?An:je)};te.getById=function(r){return vh[r]};te.getAll=function(){return se.filter(function(r){return r.vars.id!=="ScrollSmoother"})};te.isScrolling=function(){return!!ci};te.snapDirectional=df;te.addEventListener=function(r,t){var e=os[r]||(os[r]=[]);~e.indexOf(t)||e.push(t)};te.removeEventListener=function(r,t){var e=os[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};te.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var f=[],d=[],h=It.delayedCall(i,function(){u(f,d),f=[],d=[]}).pause();return function(_){f.length||h.restart(!0),f.push(_.trigger),d.push(_),s<=f.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Cn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Cn(s)&&(s=s(),rn(te,"refresh",function(){return s=t.batchMax()})),xa(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(te.create(c))}),e};var pp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},jc=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ge.isTouch?" pinch-zoom":""):"none",t===_i&&r(Pe,e)},dl={auto:1,scroll:1},vE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||It.core.getCache(s),a=dn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Pe&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(dl[(l=ri(s)).overflowY]||dl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ss(s)&&(dl[(l=ri(s)).overflowY]||dl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},F_=function(t,e,n,i){return Ge.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&vE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&rn(Ue,Ge.eventTypes[0],_p,!1,!0)},onDisable:function(){return nn(Ue,Ge.eventTypes[0],_p,!0)}})},xE=/(input|label|select|textarea)/i,mp,_p=function(t){var e=xE.test(t.target.tagName);(e||mp)&&(t._gsapAllow=!0,mp=e)},ME=function(t){kr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Dn(t.target)||_i,u=It.core.globals().ScrollSmoother,f=u&&u.get(),d=ur&&(t.content&&Dn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),h=wr(c,je),_=wr(c,An),g=1,m=(Ge.isTouch&&ae.visualViewport?ae.visualViewport.scale*ae.visualViewport.width:ae.outerWidth)/ae.innerWidth,p=0,S=Cn(i)?function(){return i(a)}:function(){return i||2.8},y,v,R=F_(c,t.type,!0,s),w=function(){return v=!1},b=Ei,C=Ei,M=function(){l=Pi(c,je),C=Qo(ur?1:0,l),n&&(b=Qo(0,Pi(c,An))),y=ts},x=function(){d._gsap.y=zo(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(v){requestAnimationFrame(w);var H=zo(a.deltaY/2),at=C(h.v-H);if(d&&at!==h.v+h.offset){h.offset=at-h.v;var I=zo((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",d._gsap.y=I+"px",h.cacheID=oe.cache,Ji()}return!0}h.offset&&x(),v=!0},N,B,X,$,q=function(){M(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return d&&It.set(d,{y:"+=0"}),t.ignoreCheck=function(K){return ur&&K.type==="touchmove"&&L()||g>1.05&&K.type!=="touchstart"||a.isGesturing||K.touches&&K.touches.length>1},t.onPress=function(){v=!1;var K=g;g=zo((ae.visualViewport&&ae.visualViewport.scale||1)/m),N.pause(),K!==g&&jc(c,g>1.01?!0:n?!1:"x"),B=_(),X=h(),M(),y=ts},t.onRelease=t.onGestureStart=function(K,H){if(h.offset&&x(),!H)$.restart(!0);else{oe.cache++;var at=S(),I,vt;n&&(I=_(),vt=I+at*.05*-K.velocityX/.227,at*=pp(_,I,vt,Pi(c,An)),N.vars.scrollX=b(vt)),I=h(),vt=I+at*.05*-K.velocityY/.227,at*=pp(h,I,vt,Pi(c,je)),N.vars.scrollY=C(vt),N.invalidate().duration(at).play(.01),(ur&&N.vars.scrollY>=l||I>=l-1)&&It.to({},{onUpdate:q,duration:at})}o&&o(K)},t.onWheel=function(){N._ts&&N.pause(),dn()-p>1e3&&(y=0,p=dn())},t.onChange=function(K,H,at,I,vt){if(ts!==y&&M(),H&&n&&_(b(I[2]===H?B+(K.startX-K.x):_()+H-I[1])),at){h.offset&&x();var Tt=vt[2]===at,qt=Tt?X+K.startY-K.y:h()+at-vt[1],Q=C(qt);Tt&&qt!==Q&&(X+=Q-qt),h(Q)}(at||H)&&Ji()},t.onEnable=function(){jc(c,n?!1:"x"),te.addEventListener("refresh",q),rn(ae,"resize",q),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=_.smooth=!1),R.enable()},t.onDisable=function(){jc(c,!0),nn(ae,"resize",q),te.removeEventListener("refresh",q),R.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ge(t),a.iOS=ur,ur&&!h()&&h(1),ur&&It.ticker.add(Ei),$=a._dc,N=It.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:N_(h,h(),function(){return N.pause()})},onUpdate:Ji,onComplete:$.vars.onComplete}),a};te.sort=function(r){return se.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};te.observe=function(r){return new Ge(r)};te.normalizeScroll=function(r){if(typeof r>"u")return Tn;if(r===!0&&Tn)return Tn.enable();if(r===!1){Tn&&Tn.kill(),Tn=r;return}var t=r instanceof Ge?r:ME(r);return Tn&&Tn.target===t.target&&Tn.kill(),ss(t.target)&&(Tn=t),t};te.core={_getVelocityProp:dh,_inputObserver:F_,_scrollers:oe,_proxies:Li,bridge:{ss:function(){ci||as("scrollStart"),ci=dn()},ref:function(){return fn}}};b_()&&It.registerPlugin(te);var yE="1.1.18";function O_(r,t,e){return Math.max(r,Math.min(t,e))}function SE(r,t,e){return(1-e)*r+e*t}function TE(r,t,e,n){return SE(r,t,1-Math.exp(-e*n))}function EE(r,t){return(r%t+t)%t}var bE=class{constructor(){Ht(this,"isRunning",!1);Ht(this,"value",0);Ht(this,"from",0);Ht(this,"to",0);Ht(this,"currentTime",0);Ht(this,"lerp");Ht(this,"duration");Ht(this,"easing");Ht(this,"onUpdate")}advance(r){var e;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=O_(0,this.currentTime/this.duration,1);t=n>=1;const i=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=TE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(e=this.onUpdate)==null||e.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function wE(r,t){let e;return function(...n){let i=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(i,n)},t)}}var AE=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){Ht(this,"width",0);Ht(this,"height",0);Ht(this,"scrollHeight",0);Ht(this,"scrollWidth",0);Ht(this,"debouncedResize");Ht(this,"wrapperResizeObserver");Ht(this,"contentResizeObserver");Ht(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ht(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ht(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=wE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,t;(r=this.wrapperResizeObserver)==null||r.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},B_=class{constructor(){Ht(this,"events",{})}emit(r,...t){var n;let e=this.events[r]||[];for(let i=0,s=e.length;i<s;i++)(n=e[i])==null||n.call(e,...t)}on(r,t){var e;return(e=this.events[r])!=null&&e.push(t)||(this.events[r]=[t]),()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>t!==i)}}off(r,t){var e;this.events[r]=(e=this.events[r])==null?void 0:e.filter(n=>t!==n)}destroy(){this.events={}}},gp=100/6,cr={passive:!1},CE=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){Ht(this,"touchStart",{x:0,y:0});Ht(this,"lastDelta",{x:0,y:0});Ht(this,"window",{width:0,height:0});Ht(this,"emitter",new B_);Ht(this,"onTouchStart",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ht(this,"onTouchMove",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Ht(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ht(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:n}=r;const i=n===1?gp:n===2?this.window.width:1,s=n===1?gp:n===2?this.window.height:1;t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});Ht(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,cr),this.element.addEventListener("touchstart",this.onTouchStart,cr),this.element.addEventListener("touchmove",this.onTouchMove,cr),this.element.addEventListener("touchend",this.onTouchEnd,cr)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,cr),this.element.removeEventListener("touchstart",this.onTouchStart,cr),this.element.removeEventListener("touchmove",this.onTouchMove,cr),this.element.removeEventListener("touchend",this.onTouchEnd,cr)}},RE=class{constructor({wrapper:r=window,content:t=document.documentElement,eventsTarget:e=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=R=>Math.min(1,1.001-Math.pow(2,-10*R)),lerp:c=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d="vertical",touchMultiplier:h=1,wheelMultiplier:_=1,autoResize:g=!0,prevent:m,virtualScroll:p,overscroll:S=!0,autoRaf:y=!1,__experimental__naiveDimensions:v=!1}={}){Ht(this,"_isScrolling",!1);Ht(this,"_isStopped",!1);Ht(this,"_isLocked",!1);Ht(this,"_preventNextNativeScrollEvent",!1);Ht(this,"_resetVelocityTimeout",null);Ht(this,"__rafID",null);Ht(this,"isTouching");Ht(this,"time",0);Ht(this,"userData",{});Ht(this,"lastVelocity",0);Ht(this,"velocity",0);Ht(this,"direction",0);Ht(this,"options");Ht(this,"targetScroll");Ht(this,"animatedScroll");Ht(this,"animate",new bE);Ht(this,"emitter",new B_);Ht(this,"dimensions");Ht(this,"virtualScroll");Ht(this,"onPointerDown",r=>{r.button===1&&this.reset()});Ht(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;const{deltaX:t,deltaY:e,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=t===0&&e===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));const u=this.options.prevent;if(c.find(m=>{var p,S,y;return m instanceof HTMLElement&&(typeof u=="function"&&(u==null?void 0:u(m))||((p=m.hasAttribute)==null?void 0:p.call(m,"data-lenis-prevent"))||i&&((S=m.hasAttribute)==null?void 0:S.call(m,"data-lenis-prevent-touch"))||s&&((y=m.hasAttribute)==null?void 0:y.call(m,"data-lenis-prevent-wheel")))}))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();const h=i&&this.options.syncTouch,g=i&&n.type==="touchend"&&Math.abs(d)>5;g&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...h?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ht(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Ht(this,"raf",r=>{const t=r-(this.time||r);this.time=r,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=yE,(!r||r===document.documentElement||r===document.body)&&(r=window),this.options={wrapper:r,content:t,eventsTarget:e,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:h,wheelMultiplier:_,autoResize:g,prevent:m,virtualScroll:p,overscroll:S,autoRaf:y,__experimental__naiveDimensions:v},this.dimensions=new AE(r,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new CE(e,{touchMultiplier:h,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,t){return this.emitter.on(r,t)}off(r,t){return this.emitter.off(r,t)}setScroll(r){this.isHorizontal?this.rootElement.scrollLeft=r:this.rootElement.scrollTop=r}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:t=0,immediate:e=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:f}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&(r!=null&&r.nodeType)&&(d=r),d){if(this.options.wrapper!==window){const _=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?_.left:_.top}const h=d.getBoundingClientRect();r=(this.isHorizontal?h.left:h.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=t,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=O_(0,r,this.limit),r===this.targetScroll){a==null||a(this),l==null||l(this);return}if(this.userData=f??{},e){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l==null||l(this),this.userData={};return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a==null||a(this)},onUpdate:(d,h)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),u&&(this.targetScroll=d),h||this.emit(),h&&(this.reset(),this.emit(),l==null||l(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?EE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};const z_=[{id:"downtown",name:"Downtown Commercial",kind:"Commercial",sizes:"6 & 8 Marla",from:12e7,tag:"Lake-facing and main boulevard",line:"Commercial plots facing the lake and dancing fountains, or on the main boulevard. Booking with only 25%.",x:0,z:-18,towers:!0,h:[10,26]},{id:"prestige",name:"Prestige Block",kind:"Residential",sizes:"5 & 10 Marla",from:7e6,tag:"Possession on 50% · plot number allotted",line:"A two-year plan: 25% booking, then eight quarterly installments. Your plot number is allotted on booking.",x:-34,z:-6,h:[2,4]},{id:"tulip-overseas",name:"Tulip Overseas",kind:"Residential",sizes:"5 Marla",from:8e6,tag:"On ground · Key 25",line:"On-ground plots with possession on 25%, which we call Key 25. Our own office is on this block’s commercial street.",x:-22,z:24,h:[2,3.5]},{id:"tulip-extension",name:"Tulip Extension",kind:"Residential",sizes:"Residential plots",from:8e6,tag:"Ready for possession plots",line:"Main access to markets, commercial hubs, the mosque, the zoo and more.",x:4,z:36,h:[2,3]},{id:"broadway",name:"Broadway Residential",kind:"Residential",sizes:"10 Marla",from:15e6,tag:"RUDA approved · Key 25",line:"Possession on a 25% down payment, then six quarterly installments. RUDA approved.",x:30,z:20,h:[2.5,4]},{id:"silver",name:"Silver Block",kind:"Residential",sizes:"5 Marla & 1 Kanal",from:55e5,start:35e5,tag:"Possession within a year on select plots",line:"On-ground options and a 2-year installment plan, with some plots ready for possession within one year, and a limited-time possession waiver.",x:38,z:-12,h:[1.8,3]},{id:"pearl",name:"Pearl Block",kind:"Residential",sizes:"5 Marla & 1 Kanal",from:425e4,start:25e5,tag:"The most affordable entry",line:"Flexible payment plans near parks, commercial areas and mosques. Our lowest price.",x:14,z:-42,h:[1.6,2.6]}],yh=[{id:"p5",label:"Prestige 5 Marla",total:7e6,book:175e4,n:8,inst:656250,poss:"On 50% paid",possAt:4,note:"2-year plan · plot number allotted"},{id:"p10",label:"Prestige 10 Marla",total:14e6,book:35e5,n:8,inst:1312500,poss:"On 50% paid",possAt:4,note:"2-year plan · plot number allotted"},{id:"to5",label:"Tulip Overseas 5 Marla",total:85e5,book:25e5,n:6,inst:1e6,poss:"Key 25: at booking",possAt:0,note:"On-ground plot · price confirmed at booking"},{id:"bw10",label:"Broadway 10 Marla",total:15e6,book:375e4,n:6,inst:1875e3,poss:"Key 25: at booking",possAt:0,note:"RUDA approved"},{id:"bv5",label:"The Boulevard 5 Marla",total:75e6,book:1875e4,n:4,inst:14062500,poss:"Ready plots",possAt:-1,note:"Commercial · at the new entrance · developer plan"},{id:"bv8",label:"The Boulevard 8 Marla",total:16e7,book:4e7,n:4,inst:3e7,poss:"Ready plots",possAt:-1,note:"Commercial · at the new entrance · developer plan"}];function Rl(r){return r>=1e7?"Rs "+ +(r/1e7).toFixed(2)+" Crore":r>=1e5?"Rs "+ +(r/1e5).toFixed(2)+" Lakh":"Rs "+r.toLocaleString("en-PK")}const RATES=[
{n:"Sapphire",x:77.2,z:43.4,a:"1.00–1.20 Cr",b:"1.50–1.80 Cr",at:"Beside the main gate"},
{n:"Jasmine",x:64.3,z:39.5,a:"1.30–1.50 Cr",b:"2.00 Cr+",at:"Gate side"},
{n:"Jade",x:60.7,z:47.8,a:"1.30–1.60 Cr",b:"2.00 Cr+",at:"Gate side"},
{n:"Jade Extension",x:47,z:39,a:"75 Lakh",v:{a:75e5},src:"dev",tm:"Ready for possession plots. Limited inventory.",at:"West of Jade"},
{n:"Topaz",x:66,z:19,a:"1.30–1.50 Cr",b:"1.80–2.10 Cr",at:"After the first roundabout"},
{n:"Topaz Extension",a:"70–95 Lakh",b:"1.40–1.60 Cr",at:"Pin to be confirmed"},
{n:"Executive",x:54.7,z:-12.4,a:"60–80 Lakh",b:"90 Lakh–1.20 Cr",at:"North of the commercial boulevard"},
{n:"Rose",x:45,z:19.5,a:"1.50–1.80 Cr",b:"2.20 Cr+",at:"By The Walk and the zoo"},
{n:"Tulip",x:23.6,z:23,a:"1.10–1.30 Cr",b:"1.50–1.70 Cr",at:"South of the commercial boulevard"},
{n:"Tulip Extension",x:20.3,z:-9,a:"70 Lakh",v:{a:7e6,k:325e5},src:"dev",tm:"Ready for possession plots. Limited inventory.",at:"North of the commercial boulevard"},
{n:"Tulip Overseas",x:-9,z:3,a:"80 Lakh",src:"mars",at:"Beside Broadway"},
{n:"Imperial",x:7,z:-28.6,a:"65 Lakh",v:{a:65e5},src:"dev",tm:"On cash. Limited inventory.",at:"Upper Broadway"},
{n:"Crystal",x:-33,z:15,a:"95 Lakh",v:{a:95e5,b:18e6},src:"dev",tm:"On cash.",at:"West end"},
{n:"Crystal Extension",a:"45–65 Lakh",b:"1.10–1.30 Cr",at:"Pin to be confirmed"},
{n:"Platinum",x:-39,z:-23,a:"67–70 Lakh",b:"1.03–1.10 Cr",at:"North-west grid"},
{n:"Diamond",x:-19.3,z:-42,a:"40–60 Lakh",b:"90 Lakh–1.00 Cr",at:"North-west grid"},
{n:"Overseas",x:4,z:-72,a:"50–65 Lakh",b:"1.20–1.35 Cr",at:"North, by the theme park"},
{n:"Orchard",x:-73.5,z:-8,a:"35–45 Lakh",at:"Far west"},
{n:"Silver",x:-52,z:66,a:"90 Lakh",v:{a:9e6,b:18e6},src:"dev",tm:"On cash.",at:"Second Multan Road entrance"},
{n:"The Boulevard",x:.2,z:93,c:"5 Marla 7.50 Cr"},
{n:"The Boulevard, 8 Marla",c:"8 Marla 16.00 Cr"},
{n:"Broadway Commercial",x:1.4,z:-9,c:"8 Marla 6.00 Cr"},
{n:"The Walk",x:59.5,z:9.6,c:"5 Marla 3.00 Cr"}];
const ROUTE=[[82.1, 52.3], [81.9, 51.5], [81.5, 50.7], [80.7, 49.3], [79.7, 47.9], [77.4, 45.1], [73.7, 41], [70.9, 37.8], [66.8, 33.1], [66.3, 32.6], [65.6, 31.7], [65.1, 31.25], [64.4, 31.35], [63.7, 31.1], [63.3, 30.6], [63.2, 29.9], [62.9, 28.6], [62.7, 27.5], [62.6, 25.5], [62.5, 21.4], [62.4, 11.7], [62.2, 11.3], [61.8, 10.9], [61.4, 10.45], [60.5, 10.35], [38, 10.35], [37.5, 10.6], [37.1, 11.0], [36.2, 11.3], [35.3, 11.0], [34.9, 10.6], [34.4, 10.35], [11.2, 10.38], [10.8, 10.62], [10.8, 10.95]];
let edgeL,roadCars;function inTH(x,z){const u=(x-13.23)/.01524,w=(z+77.43)/.01524,c=Math.cos(28*Math.PI/180),s=Math.sin(28*Math.PI/180),a=u*c+w*s,b=u*s-w*c;return a>-95&&a<1345&&b>-62&&b<1876}
const THQ=(a,b)=>{const k=.01524,c=Math.cos(28*Math.PI/180),s=Math.sin(28*Math.PI/180);return[13.23+(a*c+b*s)*k,-77.43+(a*s-b*c)*k]},THC=(ca,cb,ch,ta,tb,th)=>{const a=THQ(ca,cb),b=THQ(ta,tb);return{c:[a[0],ch,a[1]],t:[b[0],th,b[1]]}};
const THS=[
{id:"th1",th:1,fly:1,cams:[{c:[6.4,1.5,8.7],t:[10.2,.5,11.2]},{c:[3.5,2.4,10.6],t:[8.2,.45,9.8]},{c:[2.9,3.6,14.5],t:[5.6,.5,3.5]},{c:[2.7,4.6,6],t:[2.5,.6,-20]},{c:[2.3,5.0,-28],t:[3.2,.5,-56]},{c:[1.6,5.6,-50],t:[11,.5,-76]},THC(-330,-700,10.5,560,560,0)],kicker:"New launch",title:"Townhouse Residences",text:"2-bedroom apartments beside Overseas Block. 212 building plots around two parks of 11.91 kanal each, on a 153 ft wide boulevard.",tab:[["Down payment","1st and 2nd floor","from 31.25 Lac"],["Payment plan","25% down, then 1.5 years","6 quarterly"]]},
{id:"th2",th:1,cams:[THC(520,-215,.80,520,46,.44),THC(330,-200,.85,470,46,.44),THC(175,-70,1.15,430,50,.42),THC(170,115,1.5,430,58,.34)],kicker:"Prices by floor",title:"Choose your floor",text:"2 bedrooms, 1,010 sq ft net (1,283 gross), with a lift. Four homes on each floor.",tab:[["3rd floor","32.50 Lac down, then 6 × 16.25 Lac","1.30 Cr"],["2nd floor","31.25 Lac down, then 6 × 15.625 Lac","1.25 Cr"],["1st floor","31.25 Lac down, then 6 × 15.625 Lac","1.25 Cr"],["Ground floor","33.75 Lac down, then 6 × 16.875 Lac","1.35 Cr"]]}];
const ya=[
{id:"gate",x:80.55,z:48.5,a:.5,R:6.2,H:1.9,kicker:"Multan Road",title:"The main gate",text:"Turn off Multan Road (N-5), about 3 km from Thokar Niaz Baig, and pass under the curved stone gate. The first blocks start right behind it.",rates:["Sapphire"]},
{id:"gateblocks",x:63,z:42.5,a:.75,R:19,H:12,kicker:"Behind the gate",title:"Jasmine and Jade",text:"The established blocks nearest Multan Road. Jade Extension sits just to the west.",rates:["Jasmine","Jade","Jade Extension"]},
{id:"round1",x:64.46,z:29.6,a:.55,R:6.4,H:3.5,kicker:"First roundabout",title:"The ring garden",text:"Planted rings on the roundabout, with the society's main office beside it. Straight ahead is Topaz.",rates:["Topaz"]},
{id:"topaz",x:61,z:9.5,a:.7,R:17,H:10,kicker:"Second roundabout",title:"Topaz and The Walk",text:"The road turns west here onto the main commercial boulevard. Executive Block lies to the north.",rates:["Topaz","Executive","The Walk"]},
{id:"mosque",x:36.4,z:8.6,a:.12,R:8.6,H:5,kicker:"Third roundabout",title:"Mosque, zoo and pond",text:"Jamia Masjid Al Rahman on one side, the society zoo on the other. Rose and Tulip blocks are to the south.",rates:["Rose","Tulip"]},
{id:"mars",x:10.8,z:11.2,a:3.62,R:3.1,H:.95,kicker:"Our office",title:"Mars is on your left",text:"13 Commercial, Tulip Overseas Block. On the main commercial boulevard, about 500 m past the mosque roundabout and just before Broadway."},
...THS,{id:"north",x:5,z:-52,a:.5,R:46,H:30,kicker:"Newer phases",title:"North, toward the Ravi",text:"Broadway runs on past Imperial to Overseas Block and its theme park, near the river.",rates:["Imperial","Overseas"]},{id:"junction",x:2.1,z:8,a:.9,R:25,H:16,kicker:"The heart of the society",title:"Where Broadway begins",text:"The commercial boulevard meets Broadway here, with the Tulip blocks laid out on both sides.",rates:["Tulip Overseas","Tulip Extension","Broadway Commercial"]},
{id:"gate2",x:3.4,z:110.5,a:.30,R:11.5,H:3.6,kicker:"Second entrance",title:"The new way in",text:"A second entrance from Multan Road, about 2 km further along than the main gate. The developer lists a 400 ft front and a 200 ft wide boulevard with 10 lanes. Aerial footage from October 2026 shows the road being surfaced."},
{id:"boulevard",x:2.6,z:94,a:.5,R:13.5,H:7.2,kicker:"New commercial area",title:"The Boulevard",text:"Commercial plots line both sides of the new road. The arcaded buildings shown here are an impression of what is planned, not what stands today. The road continues to Tulip Overseas, with Crystal and Silver to the west.",rates:["The Boulevard","The Boulevard, 8 Marla"]},
{id:"west",x:-30,z:-10,a:.45,R:44,H:32,kicker:"Western side",title:"Crystal, Platinum, Diamond",text:"Larger grids on the western side. Orchard is further west, and Silver is by the second Multan Road entrance.",rates:["Crystal","Platinum","Diamond"]}];const k_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _o{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PE=new Fh(-1,1,1,-1,0,1);class DE extends ze{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}}const LE=new DE;class mf{constructor(t){this._mesh=new fe(LE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,PE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class IE extends _o{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=la.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new mf(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vp extends _o{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class UE extends _o{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class NE{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IE(k_),this.copyPass.material.blending=$i,this.clock=new fm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vp!==void 0&&(o instanceof vp?n=!0:o instanceof UE&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class FE extends _o{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const OE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			if ( any( isnan( texel ) ) || any( isinf( texel ) ) ) texel = vec4( 0. ); texel = clamp( texel, 0., 64. ); float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class uo extends _o{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(s,o,{type:Zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new xi(s,o,{type:Zi});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new xi(s,o,{type:Zi});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=OE;this.highPassUniforms=la.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new At(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=k_;this.copyUniforms=la.clone(u.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new Ws,this.fsQuad=new mf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=uo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=uo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}uo.BlurDirectionX=new At(1,0);uo.BlurDirectionY=new At(0,1);const BE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zE extends _o{constructor(){super();const t=BE;this.uniforms=la.clone(t.uniforms),this.material=new NS({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new mf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ap?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Qc=new Vt("#c9ad5c"),tu=new Vt("#08080a"),xp=.0032;function Do(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const Mp="float fd = length(vW - cameraPosition); vec3 outC = mix(c, uFog, 1. - exp(-uFogD*uFogD*fd*fd));",eu="varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }";function kE(r,t){const e=innerWidth<760,n=new jy({canvas:r,antialias:!e,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,e?1.5:1.75)),n.setSize(innerWidth,innerHeight,!1),n.toneMapping=bh,n.toneMappingExposure=1.18;const i=new Qy;i.background=tu.clone(),i.fog=new Bh(tu,xp);const s=new Ln(e?50:38,innerWidth/innerHeight,.08,1600);s.position.set(170,140,220);const o={uTime:{value:0},uRise:{value:0},uFog:{value:tu},uFogD:{value:xp}};i.add(new fe(new Yo(900,32,16),new De({side:Rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; void main(){ float h=vP.y; vec3 c=mix(mix(vec3(0.010,0.010,0.013),vec3(0.030,0.030,0.042),smoothstep(0.0,0.05,h)), vec3(0.006,0.008,0.016), smoothstep(0.04,0.42,h));
      float sun = pow(max(dot(normalize(vec3(vP.x,0.,vP.z)), normalize(vec3(-0.6,0.,-1.))),0.),6.)*smoothstep(0.25,-0.02,h); c += vec3(0.32,0.2,0.10)*sun*0.10*smoothstep(0.,.04,h); gl_FragColor=vec4(c,1.); }`})));{const D=Do(7),tt=1400,Z=new Float32Array(tt*3),nt=new Float32Array(tt);for(let J=0;J<tt;J++){const j=D()*6.283,ft=Math.acos(1-D()*.85);Z.set([Math.sin(ft)*Math.cos(j)*800,Math.cos(ft)*800,Math.sin(ft)*Math.sin(j)*800],J*3),nt[J]=D()}const ut=new ze;ut.setAttribute("position",new Je(Z,3)),ut.setAttribute("aS",new Je(nt,1)),i.add(new wo(ut,new De({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:"attribute float aS; uniform float uTime; varying float vA; void main(){ vA=(0.35+0.65*sin(uTime*(0.6+aS*2.)+aS*40.))*aS; gl_PointSize=1.+aS*1.8; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.95,.85), vA*smoothstep(.5,0.,d)); }"})))}const a=new fe(new dr(3e3,3e3),new De({uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform vec3 uFog; uniform float uFogD; uniform float uTime; varying vec3 vW;
      float line(float v,float w){ float f=abs(fract(v-.5)-.5)/fwidth(v); return 1.-min(f/w,1.); }
      void main(){ vec2 p=vW.xz; float d=length(p);
        vec3 c=vec3(0.028,0.028,0.032);
        float major=max(line(p.x/25.,1.),line(p.y/25.,1.))*0.07;
        c += vec3(0.79,0.68,0.36)*major*smoothstep(260.,60.,d);
        float pulse=smoothstep(1.5,0.,abs(d-mod(uTime*22.,300.)))*0.03*smoothstep(260.,40.,d);
        c += vec3(0.79,0.68,0.36)*pulse;
        ${Mp} gl_FragColor=vec4(outC,1.); }`}));a.rotation.x=-Math.PI/2,i.add(a);function l(D,tt,Z){const nt=[],ut=[],J=[];for(const ft of D){const pt=ft.p,st=ft.w/2,gt=tt(ft);if(pt.length<2)continue;const xt=nt.length/3;for(let wt=0;wt<pt.length;wt++){const P=pt[Math.max(0,wt-1)],lt=pt[Math.min(pt.length-1,wt+1)];let Y=lt[0]-P[0],et=lt[1]-P[1];const dt=Math.hypot(Y,et)||1;Y/=dt,et/=dt;let _t=1;if(wt>0&&wt<pt.length-1){const ue=pt[wt][0]-pt[wt-1][0],Et=pt[wt][1]-pt[wt-1][1],Ut=Math.hypot(ue,Et)||1,Kt=ue/Ut*Y+Et/Ut*et;_t=Math.min(1/Math.max(Kt,.5),2)}const kt=-et*st*_t,ie=Y*st*_t;if(nt.push(pt[wt][0]+kt,Z,pt[wt][1]+ie,pt[wt][0]-kt,Z,pt[wt][1]-ie),ut.push(gt.r,gt.g,gt.b,gt.r,gt.g,gt.b),wt>0){const ue=xt+(wt-1)*2;J.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}}}const j=new ze;return j.setAttribute("position",new Me(nt,3)),j.setAttribute("color",new Me(ut,3)),j.setIndex(J),j}const c=(D,tt,Z)=>{const nt=new lm(D.map(([J,j])=>new At(J,-j))),ut=new fe(new Hh(nt),new Ws({color:tt}));ut.rotation.x=-Math.PI/2,ut.position.y=Z,i.add(ut)};i.add(new fe(l(t.water.filter(D=>D.t==="line").map(D=>({p:D.p,w:.9})),()=>new Vt("#10262b"),.015),new Ws({vertexColors:!0,side:Yn}))),t.water.filter(D=>D.t==="poly").forEach(D=>c(D.p,"#0b1a28",.01)),t.parks.forEach(D=>c(D,"#0f2416",.012));t.b=t.b.filter(([x,z])=>Math.hypot(x-34.35,z-6.75)>1.15&&!(Math.abs(x-38.6)<1.6&&Math.abs(z-6.1)<2)&&Math.hypot(x-38.25,z-12.45)>.9&&Math.hypot(x-80.4,z-49.2)>2.2&&!(x>9.4&&x<12.1&&z>10.6&&z<12.3));const BAX=[[4.35,117],[3.9,112],[3.4,106],[3.05,100],[2.9,94],[2.95,89],[2.55,84.5],[1.75,80],[1.3,76.6],[1.3,73.9]],offL=(P,o)=>P.map((q,n)=>{const a=P[Math.max(0,n-1)],c=P[Math.min(P.length-1,n+1)],x=c[0]-a[0],z=c[1]-a[1],g=Math.hypot(x,z);return[+(q[0]-z/g*o).toFixed(3),+(q[1]+x/g*o).toFixed(3)]}),BX2=[[1.45,70.1],[1.8,66],[2,62],[2,58.4]],RG=Array.from({length:33},(_,k)=>[+(1.3+Math.cos(k/16*Math.PI)*1.9).toFixed(3),+(72+Math.sin(k/16*Math.PI)*1.9).toFixed(3)]);
t.rb.push({c:[1.3,72],r:1.9,k:"boul"});t.roads=t.roads.concat([offL(BAX,.82),offL(BAX,-.82),offL(BX2,.34),offL(BX2,-.34),RG].map((p,n)=>({k:n<2?"boul":n<4?"tertiary":"boulr",i:1,n:null,p})),[{k:"tertiary",i:1,n:null,p:[[-.6,71.9],[-4,71.5],[-7.6,71.3]]}]);
t.b=t.b.filter(([x,z])=>{if(inTH(x,z))return!1;if(z<59||z>118)return!0;for(const[P,m]of[[BAX,4.1],[BX2,1.5]])for(let n=1;n<P.length;n++){const a=P[n-1],b=P[n],vx=b[0]-a[0],vz=b[1]-a[1],f=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz)));if(Math.hypot(x-a[0]-vx*f,z-a[1]-vz*f)<m)return!1}return Math.hypot(x-1.3,z-72)>3.4&&!(Math.abs(z-71.5)<.9&&x<2&&x>-8)});
const u={boul:1.1,boulr:1,trunk:1.3,primary:1,secondary:.8,tertiary:.6,unclassified:.45,residential:.3,living_street:.3,service:.22},f=new Set(["boul","boulr","trunk","primary","secondary","tertiary"]),d=t.roads.map(D=>({...D,w:u[D.k]||.25,major:f.has(D.k)})),h=new Vt(.9,.7,.34),_=new Vt(.42,.33,.17),g=new Vt(.3,.25,.15),m=new Vt(.13,.12,.1),p=new Ws({vertexColors:!0,side:Yn});
{/* dry asphalt roads */
const LN={boul:5,boulr:2,trunk:4,primary:4,secondary:3,tertiary:3,unclassified:2},deg=new Map,key=q=>q[0]+","+q[1];
d.filter(D=>D.major).forEach(D=>D.p.forEach((q,n)=>deg.set(key(q),(deg.get(key(q))||0)+(n&&n<D.p.length-1?2:1))));
const strip=(list,pad,y)=>{const P=[],A=[],Q=[],TT=[],I=[];for(const D of list){if(D.p.length<2)continue;const p=[],js=[];let L=0;
D.p.forEach((q,n)=>{if(n){const a=D.p[n-1],len=Math.hypot(q[0]-a[0],q[1]-a[1]),m=D.major?Math.max(1,Math.ceil(len/.5)):1;for(let k=1;k<m;k++)p.push([a[0]+(q[0]-a[0])*k/m,a[1]+(q[1]-a[1])*k/m,L+len*k/m]);L+=len}p.push([q[0],q[1],L]);if(D.major&&deg.get(key(q))>2)js.push(L)});
const hw=D.w/2,b=P.length/3;p.forEach((q,n)=>{const a=p[Math.max(0,n-1)],c=p[Math.min(p.length-1,n+1)];let x=c[0]-a[0],z=c[1]-a[1];const g=Math.hypot(x,z)||1;x/=g;z/=g;let mi=1;if(n&&n<p.length-1){const ux=q[0]-a[0],uz=q[1]-a[1],ul=Math.hypot(ux,uz)||1;mi=Math.min(1/Math.max((ux*x+uz*z)/ul,.5),2)}
const r=(hw+pad)*mi,near=t.rb.some(o=>Math.hypot(q[0]-o.c[0],q[1]-o.c[1])<o.r+.25);let jd=9;js.forEach(v=>{jd=Math.min(jd,Math.abs(v-q[2]))});
P.push(q[0]-z*r,y,q[1]+x*r,q[0]+z*r,y,q[1]-x*r);A.push(hw+pad,q[2],hw,LN[D.k]||1,-hw-pad,q[2],hw,LN[D.k]||1);const lit=D.k==="trunk"?.9:D.i?(D.major||D.k==="unclassified"?1:.4):D.major?.45:.12;if(near)jd=-1;Q.push(jd,lit,jd,lit);TT.push(x,z,x,z);
if(n){const k=b+(n-1)*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}})}
const G=new ze;G.setAttribute("position",new Me(P,3));G.setAttribute("aR",new Me(A,4));G.setAttribute("aQ",new Me(Q,2));G.setAttribute("aT",new Me(TT,2));G.setIndex(I);return G};
const vs="attribute vec4 aR; attribute vec2 aQ; attribute vec2 aT; varying vec2 vT; varying vec4 vR; varying vec2 vQ; varying vec3 vW; void main(){ vR=aR; vQ=aQ; vT=aT; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }";
const head=`uniform vec3 uFog; uniform float uFogD; uniform float uTime; varying vec4 vR; varying vec2 vQ; varying vec3 vW; varying vec2 vT;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
/* detail octave that fades out before it can shimmer */
float oct(vec2 p,float fr){ float w=max(length(dFdx(p)),length(dFdy(p)))*fr; return mix(ns(p*fr+17.),.5,smoothstep(.35,1.,w)); }
float band(float x,float w){ float a=fwidth(x)*.75+1e-5; return smoothstep(w+a,w-a,abs(x))*min(1.,w/a*1.2); }
vec3 SP;
vec3 lamps(vec3 nr){ float u=vR.x, a=(fract(vR.y/1.6)-.5)*1.6, far=smoothstep(.2,.9,fwidth(vR.y));
  vec3 V=normalize(cameraPosition-vW), T=vec3(vT.x,0.,vT.y), N=vec3(-vT.y,0.,vT.x); float dif=0., sp=0.;
  for(int k=-2;k<3;k++) for(int j=0;j<2;j++){ vec3 L=T*(float(k)*1.6-a)+N*((float(j)*2.-1.)*(vR.z-.05)-u)+vec3(0.,.41,0.); float d2=dot(L,L); vec3 l=L/sqrt(d2);
    dif+=l.y*l.y/d2; sp+=pow(max(dot(normalize(l+V),nr),0.),70.)*l.y/(d2+.12); }
  dif=mix(dif*.27,.55,far); float F=.10+.9*pow(clamp(1.-V.y,0.,1.),4.); SP=vec3(1.,.87,.68)*sp*F*.42*(1.-far)*vQ.y;
  float dc=length(vW-cameraPosition);
  return (vec3(.60,.65,.78)*.62+vec3(1.,.87,.70)*dif*1.35*vQ.y)*(1.+smoothstep(50.,190.,dc)*(1.6+3.4*step(.3,vQ.y)))*mix(vec3(1.),vec3(1.,.8,.46),smoothstep(60.,170.,dc)); }`;
const mat=f=>new De({uniforms:o,transparent:!0,depthWrite:!1,side:Yn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:vs,fragmentShader:head+f});
const kerb=mat(`void main(){ float n=oct(vW.xz,9.)*.5+oct(vW.xz,34.)*.5; vec3 alb=mix(vec3(.12,.112,.098),vec3(.17,.16,.142),n);
  float e=abs(vR.x)-vR.z; vec3 kc=vec3(.23,.222,.205); if(vR.z>.49&&vR.z<.56) kc=mix(vec3(.42,.30,.04),vec3(.02),step(.5,fract(vR.y/.10))); alb=mix(kc,alb,smoothstep(.018,.034,e));
  vec3 c=alb*lamps(vec3(0.,1.,0.))*.75; ${Mp} gl_FragColor=vec4(outC,1.); }`);
const tar=mat(`void main(){ vec2 p=vW.xz; float hw=vR.z, lanes=vR.w, big=step(1.5,lanes), lw=2.*hw/lanes;
  /* aggregate, then the slow blotches of an old surface */
  float grit=oct(p,60.)*.5+oct(p,24.)*.5, blot=oct(p,1.1)*.6+oct(p,3.7)*.4;
  float v=.027*(.86+.28*blot)*(.72+.56*grit);
  vec3 alb=vec3(.97,.99,1.02)*v;
  /* wheel paths worn paler, oil drip dark down the lane centre */
  float lx=(fract((vR.x+hw)/lw)-.5); float wear=exp(-pow(abs((abs(lx)-.24)/.085),2.)), oil=exp(-pow(abs(lx/.07),2.));
  float brk=.55+.45*oct(vec2(vR.x*3.,vR.y*.6),1.7);
  alb*=1.+big*(wear*.10-oil*.13)*brk;
  /* square-cut repair patches */
  vec2 g=vec2((vR.x+hw)/lw,vR.y/1.9), id=floor(g), f=fract(g); float r=h2(id+floor(hw*90.));
  vec2 q=abs(f-vec2(.5,.35+.3*r))-vec2(.40,.10+.16*fract(r*7.)); float pt=smoothstep(.02,-.02,max(q.x,q.y))*step(.86,r)*big; alb*=1.-.34*pt;
  /* hairline cracks */
  float cr=abs(oct(p+vec2(oct(p,5.)*.35),2.6)-.5); alb*=1.-.35*smoothstep(.012,.0,cr)*(1.-smoothstep(.01,.05,fwidth(p.x)+fwidth(p.y)));
  /* dust blown against the kerb */
  float e=hw-abs(vR.x); float dust=smoothstep(.16*min(1.,hw*3.),0.,e+(oct(p,6.)-.5)*.09); alb=mix(alb,vec3(.095,.086,.072)*(.7+.6*grit),dust*.32);
  /* worn thermoplastic paint, stopped short of junctions */
  float keep=smoothstep(hw+.36,hw+.42,vQ.x)*big, chip=.45+.55*smoothstep(.25,.6,oct(p,15.)*.6+oct(p,45.)*.4);
  float k=(vR.x+hw)/lw, near=floor(k+.5), dash=smoothstep(.0,.04,fract(vR.y/.6))*smoothstep(.40,.36,fract(vR.y/.6)); dash=mix(dash,.38,smoothstep(.2,.6,fwidth(vR.y)));
  float ln=band((k-near)*lw,.011)*step(.5,near)*step(near,lanes-.5)*dash, ed=band(e-.045,.010);
  alb=mix(alb,vec3(.46,.455,.43),max(ln,ed*.85)*keep*chip*.85);
  /* painted zebra crossings on the approaches */
  float zx=band(vQ.x-hw-.27,.075)*step(.0,vQ.x)*big*step(.3,vQ.y), zs=smoothstep(.46,.52,abs(fract(vR.x/.085)-.5)*2.); alb=mix(alb,vec3(.55,.50,.34),zx*zs*chip*.8);
  vec3 nr=normalize(vec3((oct(p,31.)-.5)*.30+(oct(p,3.)-.5)*.05,1.,(oct(p+9.,31.)-.5)*.30+(oct(p+5.,3.)-.5)*.05));
  vec3 c=alb*lamps(nr); c+=SP*(.55+.9*wear*big)*(.6+.8*grit); ${Mp} gl_FragColor=vec4(outC,1.); }`);
const plot=mat(`void main(){ float e=abs(vR.x)-vR.z; float k=vR.y/.38, id=floor(k)+step(0.,vR.x)*57.; vec2 p=vW.xz; float g=oct(p,8.)*.5+oct(p,30.)*.5, r=h2(vec2(id,floor(vR.z*77.)+floor(vT.x*31.)));
  vec3 alb=mix(vec3(.105,.092,.074),vec3(.075,.088,.058),step(.62,r))*(.7+.6*g); float w=.0065; float ln=max(band((fract(k+.5)-.5)*.38,w),max(band(e-.60,w),band(e-.085,w)));
  alb=mix(alb,vec3(.36,.31,.21),ln*.75*step(.08,e)); alb=mix(alb,vec3(.10,.105,.085),step(e,.08));
  vec3 c=alb*(vec3(.6,.66,.8)*.62+vec3(1.,.82,.58)*.5*exp(-e*4.)); float dc=length(vW-cameraPosition); c=mix(c,vec3(.028,.028,.032),smoothstep(55.,120.,dc)); ${Mp} gl_FragColor=vec4(outC,1.); }`);
const ground=mat(`void main(){ vec2 p=vW.xz; float e=abs(vR.x)-1.5; float g=oct(p,7.)*.5+oct(p,28.)*.5, b=oct(p,.9); vec3 sand=mix(vec3(.115,.090,.058),vec3(.16,.128,.086),b)*(.7+.6*g); vec2 q=vec2(vR.y/.09,vR.x/.045); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float fw=fwidth(q.x)+fwidth(q.y); vec3 br=mix(vec3(.135,.092,.072),vec3(.175,.125,.098),h2(floor(q)))*(1.-.35*max(smoothstep(.42,.5,f.x),smoothstep(.40,.5,f.y))*(1.-smoothstep(.4,1.,fw))); float bay=band((fract(vR.y/.13)-.5)*.13,.006)*step(.18,e)*step(e,.46); br=mix(br,vec3(.5),bay*.6); vec3 alb=mix(br,sand,smoothstep(.93,.97,e)); float a=1.-smoothstep(2.0,2.7,e); vec3 c=alb*(vec3(.6,.66,.8)*.62+vec3(1.,.82,.58)*1.1*exp(-abs(e)*1.1)); ${Mp} gl_FragColor=vec4(outC,a); }`);{const M=new fe(strip([{p:BAX.slice(0,-1),w:3,k:"g",i:1}],2.8,.014),ground);M.renderOrder=-13;i.add(M)}
const mi=d.filter(D=>!D.major),ma=d.filter(D=>D.major);
[[mi.filter(D=>D.i&&D.k==="residential"),.605,.016,plot],[mi.filter(D=>D.i),.035,.02,kerb],[ma,.075,.022,kerb],[mi,0,.024,tar],[ma,0,.03,tar]].forEach(([L,pad,y,m],n)=>{const M=new fe(strip(L,pad,y),m);M.renderOrder=n-9;i.add(M)})}
const S=(()=>{const D=d.filter(st=>st.major&&st.p.length>1).map(st=>{const gt=[0];for(let xt=1;xt<st.p.length;xt++)gt.push(gt[xt-1]+Math.hypot(st.p[xt][0]-st.p[xt-1][0],st.p[xt][1]-st.p[xt-1][1]));return{p:st.p,cum:gt,L:gt[gt.length-1],w:st.w}}).filter(st=>st.L>3);if(!D.length)return()=>{};const tt=D.reduce((st,gt)=>st+gt.L,0),Z=e?260:600,nt=Do(5),ut=[];for(let st=0;st<Z;st++){let gt=nt()*tt,xt=0;for(;xt<D.length-1&&gt>D[xt].L;)gt-=D[xt].L,xt++;ut.push({k:xt,s:Math.min(gt,D[xt].L),v:(.9+nt()*1.4)*(nt()<.5?1:-1)})}const J=new Float32Array(Z*3),j=new Float32Array(Z*3),ft=new ze;ft.setAttribute("position",new Je(J,3)),ft.setAttribute("color",new Je(j,3)),ut.forEach((st,gt)=>j.set(st.v<0?[1.4,.25,.15]:[1.6,1.4,1.1],gt*3));const pt=new wo(ft,new Yu({size:.07,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Si})),carM=new De({uniforms:o,vertexShader:"varying vec3 vP; varying vec3 vN; varying float vI; void main(){ vP=position; vN=normalize(mat3(instanceMatrix)*normal); vI=float(gl_InstanceID); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; varying vec3 vN; varying float vI; void main(){ float h=fract(sin(vI*12.9)*437.5); vec3 b=h<.45?vec3(.55):h<.7?vec3(.05):h<.85?vec3(.24,.25,.27):vec3(.30,.04,.03); vec3 c=b*(.16+.3*max(vN.y,0.));
 if(vP.y>.0366) c=mix(vec3(.02,.025,.03),b*.42,step(.9,vN.y)); float z=abs(vP.z); if(vP.y<.036&&vP.y>.014&&z>.022){ if(vP.x>.1099) c=vec3(2.2,2.,1.6); if(vP.x<-.1099) c=vec3(1.1,.05,.03);} gl_FragColor=vec4(c,1.); }`}),box=new ze,bv=[],bn=[],bi=[];[[.11,.004,.036,.045,0],[.055,.036,.066,.038,-.012]].forEach(([hx,y0,y1,hz,ox])=>{const g=new Ee(hx*2,y1-y0,hz*2).translate(ox,(y0+y1)/2,0),n0=bv.length/3;bv.push(...g.attributes.position.array);bn.push(...g.attributes.normal.array);bi.push(...Array.from(g.index.array,q=>q+n0))});box.setAttribute("position",new Me(bv,3));box.setAttribute("normal",new Me(bn,3));box.setIndex(bi);const cars=new nS(box,carM,Z),cM=new ve,cQ=new po,cU=new U(0,1,0),cP=new U,cS=new U(1,1,1);cars.frustumCulled=!1;roadCars=cars;i.add(cars);return pt.frustumCulled=!1,i.add(pt),st=>{ut.forEach((gt,xt)=>{const wt=D[gt.k];gt.s+=gt.v*st*.55,gt.s>wt.L&&(gt.s-=wt.L),gt.s<0&&(gt.s+=wt.L);let P=1;for(;P<wt.cum.length-1&&wt.cum[P]<gt.s;)P++;const lt=wt.p[P-1],Y=wt.p[P],et=wt.cum[P]-wt.cum[P-1]||1,dt=(gt.s-wt.cum[P-1])/et,_t=(Y[0]-lt[0])/et,kt=(Y[1]-lt[1])/et,ie=wt.w*.22*(gt.v>0?1:-1);J[xt*3]=lt[0]+(Y[0]-lt[0])*dt-kt*ie,J[xt*3+1]=.055,J[xt*3+2]=lt[1]+(Y[1]-lt[1])*dt+_t*ie;const sg=gt.v>0?1:-1;cQ.setFromAxisAngle(cU,Math.atan2(-kt*sg,_t*sg));cP.set(J[xt*3],.032,J[xt*3+2]);cM.compose(cP,cQ,cS);cars.setMatrixAt(xt,cM);J[xt*3]+=_t*sg*.14;J[xt*3+2]+=kt*sg*.14}),cars.instanceMatrix.needsUpdate=!0,ft.attributes.position.needsUpdate=!0}})();{const D=t.boundary,tt=[],Z=[],nt=[];let ut=0;for(let j=0;j<D.length;j++)if(j&&(ut+=Math.hypot(D[j][0]-D[j-1][0],D[j][1]-D[j-1][1])),tt.push(D[j][0],0,D[j][1],D[j][0],.12,D[j][1]),Z.push(ut,0,ut,1),j){const ft=(j-1)*2;nt.push(ft,ft+2,ft+1,ft+1,ft+2,ft+3)}const J=new ze;J.setAttribute("position",new Me(tt,3)),J.setAttribute("uv",new Me(Z,2)),J.setIndex(nt),i.add(edgeL=new fe(J,new De({transparent:!0,side:Yn,depthWrite:!1,blending:Si,uniforms:o,vertexShader:eu,fragmentShader:"uniform float uTime; varying vec2 vU; void main(){ float a=(1.-vU.y)*0.55 + smoothstep(0.9,1.,vU.y)*0.9; a *= 0.75+0.25*sin(vU.x*0.25-uTime*2.); gl_FragColor=vec4(vec3(0.95,0.76,0.38), a*0.22); }"})))}const y=`
    uniform float uRise; attribute vec4 aP; attribute vec2 aT; varying float vTy; varying vec3 vW; varying vec3 vN; varying float vId; varying vec3 vL; varying vec3 vS; varying vec3 vLN;
    float hsh(float n){ return fract(sin(n)*43758.5453); }
    void main(){
      vId = floor(fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*4375.85)*4000.);
      vec4 wp0 = modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      float delay = clamp(length(wp0.xz)/170.,0.,1.)*0.55 + hsh(vId)*0.15;
      float k = clamp((uRise-delay)/0.35,0.,1.); k = 1.-pow(1.-k,3.);
      vec3 p = position; p.y *= max(k,0.001);
      vec4 w = modelMatrix*instanceMatrix*vec4(p,1.);
      vW = w.xyz; vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vL=vec3((position.x-aP.x)*vS.x,position.y*vS.y,(position.z-aP.y)*vS.z); vS*=vec3(aP.z,aT.x,aP.w); vTy=aT.y; vLN=normal;
      vN = normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
      gl_Position = projectionMatrix*viewMatrix*w;
    }`,v=`
    uniform vec3 uFog; uniform float uFogD; uniform float uTime; uniform float uLit; uniform float uBase;
    varying vec3 vW; varying vec3 vN; varying float vId;
    float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    varying vec3 vL; varying vec3 vS; varying vec3 vLN; varying float vTy;
    void main(){
      float bid=floor(vId+.5); vec3 n=normalize(vN); float r0=hsh(vec2(bid,1.7)), r1=hsh(vec2(bid,9.1)), r2=hsh(vec2(bid,4.4));
      vec3 wall=mix(vec3(.50,.47,.42),vec3(.62,.58,.50),r0); wall=mix(wall,vec3(.44,.31,.24),step(.86,r1)); wall=mix(wall,vec3(.33,.33,.35),step(.9,r2));
      vec3 amb=mix(vec3(.105,.115,.145),vec3(.15,.165,.21),n.y*.5+.5), moon=vec3(.16,.18,.23)*max(dot(n,normalize(vec3(-.5,.8,-.4))),0.);
      vec3 street=vec3(.40,.29,.17)*exp(-vL.y*5.5)*(1.-abs(n.y)); vec3 li=(amb+moon+street)*uBase; vec3 c;
      if(abs(vLN.y)<.5){
        bool sx=abs(vLN.x)>.5; float W=sx?vS.z:vS.x, u=(sx?vL.z:vL.x)/W+.5; float cols=max(1.,floor(W/.17+.5));
        vec2 cell=vec2(u*cols,vL.y/.16), f=fract(cell), id=floor(cell); float top=vS.y-vL.y;
        float aa=clamp(1.5-max(fwidth(cell.x),fwidth(cell.y))*2.2,0.,1.);
        float win=step(.2,f.x)*step(f.x,.8)*step(.28,f.y)*step(f.y,.8)*step(.04,top), fr=step(.16,f.x)*step(f.x,.84)*step(.23,f.y)*step(f.y,.85)*step(.04,top)-win;
        float slab=step(.92,f.y)+step(f.y,.03); float door=step(id.y,.5)*step(abs(u-.5)*W,.05)*step(f.y,.72);
        wall*=mix(1.,.78,step(.55,r1)*step(1.,mod(id.x+floor(r2*3.),3.))*.6);
        c=wall*li*(1.+(slab*.25-fr*.45)*aa); c*=mix(.62,1.,smoothstep(0.,.07,vL.y));
        float q=hsh(id+bid*7.13), lit=step(uLit,q); vec3 warm=mix(vec3(1.,.66,.33),vec3(1.,.86,.62),hsh(id+3.1));
        vec3 gl=mix(vec3(.030,.040,.058),warm*(.42+.25*f.y),lit); c=mix(mix(c,c*.8+warm*.05*(1.-uLit),1.-aa),mix(c,gl,win),aa); c=mix(c,vec3(.10,.055,.03),door*aa);
      } else {
        vec2 e2=vS.xz*.5-abs(vL.xz); float e=min(e2.x,e2.y), aw=fwidth(vL.x)+fwidth(vL.z);
        vec3 roof=mix(vec3(.27,.245,.215),vec3(.42,.375,.31),r2); roof=mix(roof,vec3(.36,.20,.15),step(.88,r0)); c=roof*li*vec3(1.05,.97,.82);
        c*=1.-.45*smoothstep(.055,.022,e)*smoothstep(.014,.022,e); c=mix(c,wall*li*vec3(1.2,1.1,.95),smoothstep(.022,.014,e));
        vec2 pc=vL.xz-vec2((r0-.5)*.12,(r1-.5)*.12), ph=vS.xz*vec2(.24,.2); float pan=step(.52,r1)*step(abs(pc.x),ph.x)*step(abs(pc.y),ph.y)*step(.24,min(vS.x,vS.z));
        vec2 g=abs(fract(pc/vec2(.055,.085))-.5); float gl=smoothstep(.5,.44,max(g.x,g.y)); c=mix(c,mix(vec3(.05,.055,.065),vec3(.012,.022,.05),mix(gl,.8,smoothstep(.01,.05,aw))),pan);
        float tank=smoothstep(.03,.026,length(vL.xz-(vS.xz*.5-.08)*vec2(r2>.5?1.:-1.,1.))); c=mix(c,vec3(.10,.12,.17),tank);
      }
      
float ty=floor(vTy+.5);
      if(ty>.5&&abs(vLN.y)<.5){
        bool sx3=abs(vLN.x)>.5; float W3=sx3?vS.z:vS.x, a3=(sx3?vL.z:vL.x), y3=vL.y, fa=clamp(1.6-(fwidth(a3)+fwidth(y3))*26.,0.,1.); float ht=vS.y-y3;
        if(ty<1.5) c=wall*li*mix(.62,1.,smoothstep(0.,.07,y3));
        else if(ty<2.5) c=vec3(.70,.67,.60)*li;
        else if(ty<3.5){ float sl=abs(fract(a3/.016)-.5); vec3 wd=mix(vec3(.30,.165,.085),vec3(.40,.24,.13),hsh(vec2(floor(a3/.016),bid)))*(1.-.5*smoothstep(.34,.48,sl)*fa); c=wd*li*1.25;
          float g=step(abs(a3),W3*.24)*step(.03,ht)*(1.-step(abs(y3-.165),.012)); float on=step(.35,r1); vec3 gc=mix(vec3(.03,.04,.06),vec3(1.,.72,.42)*(.55+.25*sin(y3*40.)),on); if(y3<.115&&!sx3) gc=vec3(.16,.08,.04); c=mix(c,gc,g*(sx3?0.:1.)); }
        else if(ty<4.5){ float s=abs(fract(y3/.012)-.5); c=vec3(.055,.055,.062)*li*(1.+.8*smoothstep(.3,.45,s)*fa)+vec3(.05,.036,.02)*exp(-y3*20.); }
        else if(ty<5.5){ vec2 q=vec2(a3/.05,y3/.022); q.x+=.5*mod(floor(q.y),2.); vec2 f5=abs(fract(q)-.5); c=mix(vec3(.38,.33,.27),vec3(.50,.45,.37),hsh(floor(q)+bid))*li*(1.-.4*max(smoothstep(.42,.5,f5.x),smoothstep(.38,.5,f5.y))*fa); }
        else { /* arcaded commercial plaza: stone front, shops at the base */
          li*=vec3(1.25,1.02,.76); vec3 st=vec3(.68,.55,.40); float bay=.21, nb=max(1.,floor(W3/bay+.5)), bu=(a3/W3+.5)*nb, bx=fract(bu)-.5, bi=floor(bu); float bw=W3/nb; vec3 gl2=vec3(.035,.045,.06);
          c=st*li*(1.+.16*smoothstep(.40,.47,abs(bx)));
          if(y3<.34){ float r9=.36*bw, ax=bx*bw, top=.20+sqrt(max(0.,r9*r9-ax*ax)); float in1=step(abs(ax),r9)*step(y3,top); float mull=step(.44,abs(fract(ax/.05)-.5))+step(abs(y3-.13),.004); vec3 shop=mix(vec3(1.,.78,.50),vec3(.85,.92,1.),step(.7,hsh(vec2(bi,bid))))*(.62+.3*hsh(vec2(floor(ax/.05),bi))); c=mix(c,shop*(1.-.7*min(1.,mull)),in1); c+=st*.22*exp(-abs(y3-.02)*18.)*(1.-in1); float sg=step(abs(y3-.315),.012); c=mix(c,vec3(.05,.045,.04),sg); }
          else { float yy=(y3-.34)/.155, fy=fract(yy), fl=floor(yy), nf=floor((vS.y-.40)/.155); float hw9=.27; float arch=step(nf-1.5,fl); float th=mix(.80,.62+sqrt(max(0.,hw9*hw9-bx*bx)),arch); float in2=step(abs(bx),hw9)*step(.10,fy)*step(fy,th)*step(fl,nf-.5); float on=step(.52,hsh(vec2(bi*3.1+fl*7.7,bid))); vec3 gg=mix(gl2,vec3(1.,.70,.40)*(.42+.2*fy),on); gg*=1.-.6*step(abs(bx),.012); float rail=step(fy,.34)*step(.10,fy); gg=mix(gg,vec3(.02),rail*(step(.32,fy)+step(.36,abs(fract(bx*26.)-.5)))*.85); c=mix(c,gg,in2*fa+in2*(1.-fa)*.7); c=mix(c,st*li*1.25,step(fy,.05)*.8); }
          c=mix(c,st*li*1.4,step(ht,.03)); }
      } else if(ty>1.5) c=(ty>5.5?vec3(.36,.30,.23):vec3(.50,.46,.39))*li*vec3(1.08,.97,.82);
      ${Mp} gl_FragColor = vec4(outC,1.);
    }`,R=new Ee(1,1,1).translate(0,.5,0);{const k=24;R.setAttribute("aP",new Me(Array.from({length:k*4},(_,n)=>n%4<2?0:1),4));R.setAttribute("aT",new Me(Array.from({length:k*2},(_,n)=>n%2?0:1),2))}function w(D,tt,Z,nt){if(!D.length)return;const ut=Do(nt),J=new De({uniforms:{...o,uLit:{value:tt},uBase:{value:Z}},vertexShader:y,fragmentShader:v}),j=new nS(R,J,D.length),ft=new ve,pt=new po,st=new U(0,1,0);D.forEach(([gt,xt,wt,P,lt,Y],et)=>{const dt=Y>0?Y:.28+ut()*.3+(wt*P>6?.3:0);pt.setFromAxisAngle(st,-lt),ft.compose(new U(gt,0,xt),pt,new U(Math.max(wt,.2),dt,Math.max(P,.2))),j.setMatrixAt(et,ft)}),j.frustumCulled=!1,i.add(j)}w(t.b.filter(D=>!D[6]),.78,.8,22);const b=new De({uniforms:o,transparent:!0,depthWrite:!1,blending:Si,vertexShader:`attribute vec4 aD; attribute float aR; uniform float uTime; varying float vA;
      void main(){
        float t = fract(uTime*0.5*aD.w + aD.z);
        float hgt = aR*1.4*(0.8+0.2*sin(uTime*0.9+aD.x*2.));
        vec3 dir = vec3(cos(aD.x),0.,sin(aD.x));
        vec3 p = position + dir*(aD.y*aR*0.25 + t*aR*0.45);
        p.y = 0.15 + 4.*hgt*t*(1.-t);
        vA = (1.-t)*smoothstep(0.,0.08,t);
        vec4 mv = modelViewMatrix*vec4(p,1.);
        gl_PointSize = 1.6*(40./-mv.z) + 1.;
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.9,.7)*1.5, vA*smoothstep(.5,0.,d)*.7); }"}),C=new yi({color:Qc,metalness:.9,roughness:.3,emissive:Qc,emissiveIntensity:.5}),M=new yi({color:"#13261a",roughness:1}),x=new yi({color:"#0d2a36",emissive:"#1d6f86",emissiveIntensity:.5,roughness:.1});let offPin,crownG,crownM,grassT;const lod=[],tex=(sz,fn,rx,ry)=>{const cv=document.createElement("canvas");cv.width=cv.height=sz;fn(cv.getContext("2d"),sz);const q=new Pn(cv);q.wrapS=q.wrapT=1e3;q.repeat.set(rx,ry);q.colorSpace="srgb";q.anisotropy=8;q.generateMipmaps=!0;q.minFilter=1008;q.needsUpdate=!0;return q};{/* ---- street life: lamps, trees, gate, gardens, landmarks. Plan positions read off satellite view; elevations are impressions ---- */
const stone=new yi({color:"#b8aa90",roughness:.85,emissive:"#6b4f28",emissiveIntensity:.5}),dark=new yi({color:"#17171a",roughness:.6}),grass=new yi({color:"#1d3a1c",roughness:1,emissive:"#142a10",emissiveIntensity:.8}),hedge=new yi({color:"#37652d",roughness:1,emissive:"#152c10",emissiveIntensity:.8}),bloomA=new yi({color:"#a8443f",roughness:1,emissive:"#40120f",emissiveIntensity:.6}),white=new yi({color:"#ddd6c6",roughness:.8,emissive:"#6b5636",emissiveIntensity:.45}),warm=new Ws({color:new Vt(1.25,.98,.62)}),pondM=new yi({color:"#0c2b30",roughness:.15,metalness:.3,emissive:"#0a2226",emissiveIntensity:.6});
const put=(g,m,x,y,z,ry=0,par=i)=>{const q=new fe(g,m);q.position.set(x,y,z);q.rotation.y=ry;par.add(q);par===i&&stat.push(q);return q};const stat=[];
const segs=new Map,cellOf=(a,b)=>Math.floor(a/3)+"|"+Math.floor(b/3);
d.forEach(D=>{for(let n=1;n<D.p.length;n++){const a=D.p[n-1],b=D.p[n],L=Math.hypot(b[0]-a[0],b[1]-a[1]),seen=new Set;for(let k=0;k<=Math.ceil(L);k++){const f=Math.min(1,k/Math.max(1,Math.ceil(L))),key=cellOf(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);if(!seen.has(key)){seen.add(key);segs.has(key)||segs.set(key,[]);segs.get(key).push([a,b,D.w/2])}}}});
const clear=(x,z,m)=>{for(let gx=-1;gx<2;gx++)for(let gz=-1;gz<2;gz++){const l=segs.get(cellOf(x+gx*3,z+gz*3));if(l)for(const[a,b,h]of l){const vx=b[0]-a[0],vz=b[1]-a[1],L2=vx*vx+vz*vz||1,f=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/L2));if(Math.hypot(x-a[0]-vx*f,z-a[1]-vz*f)<h+m)return!1}}return t.rb.every(r=>Math.hypot(x-r.c[0],z-r.c[1])>r.r+.35)&&Math.hypot(x-80.4,z-48.4)>1.5&&Math.hypot(x-81.1,z-52.2)>1&&!(x>9.5&&x<12.1&&z>10.55&&z<12.2)};
const along=(D,step,off,cb)=>{let run=0;for(let n=1;n<D.p.length;n++){const a=D.p[n-1],b=D.p[n],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;for(let q=Math.ceil((run-step/2)/step)*step+step/2-run;q<L;q+=step)for(const sd of[1,-1])cb(a[0]+tx*q-tz*off*sd,a[1]+tz*q+tx*off*sd,tz*sd,-tx*sd);run+=L}};
const inst=(g,m,L)=>{if(!L.length)return;const q=new nS(g,m,L.length),M4=new ve,Q4=new po,up=new U(0,1,0);L.forEach(([x,y,z,sx,sy,sz,r],n)=>{Q4.setFromAxisAngle(up,r||0);M4.compose(new U(x,y,z),Q4,new U(sx,sy,sz));q.setMatrixAt(n,M4)});q.frustumCulled=!1;i.add(q)};
const instC=(g,m,L,range,cell=12)=>{const M4=new Map;L.forEach(D=>{const k=Math.floor(D[0]/cell)+"|"+Math.floor(D[2]/cell);M4.has(k)||M4.set(k,[]);M4.get(k).push(D)});M4.forEach(l=>{let cx=0,cz=0,r=0;l.forEach(D=>{cx+=D[0]/l.length;cz+=D[2]/l.length});l.forEach(D=>r=Math.max(r,Math.hypot(D[0]-cx,D[2]-cz)));const n0=i.children.length;inst(g,m,l);const q=i.children[n0];q.frustumCulled=!0;q.computeBoundingSphere();q.visible=!1;lod.push({cx,cz,r:r+1,far:null,near:[q],range})})};const rnd=Do(77),poles=[],arms=[],heads=[],glow=[],trees=[],palms=[],hedges=[],bushes=[],posts=[],rails=[],ptrees=[],flowers=[[],[],[]];
grassT=(a,b,raw)=>{const m=tex(256,(g,s)=>{g.fillStyle="#33502a";g.fillRect(0,0,s,s);for(let k=0;k<7e3;k++){const q=rnd();g.fillStyle=`rgba(${38+q*60|0},${70+q*66|0},${26+q*34|0},.5)`;g.fillRect(rnd()*s,rnd()*s,1.4,3.4)}},a,b);return new yi({map:m,roughness:1,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:raw?.05:.16})};
crownM=new yi({vertexColors:!0,roughness:1,emissive:"#0f2009",emissiveIntensity:.7});
const crown=(L,a,b)=>{const P=[],N=[],C3=[],I=[];L.forEach(([x,y2,z,r])=>{const g=new Yo(r,a,b),p=g.attributes.position,k0=P.length/3;for(let k=0;k<p.count;k++){const vx=p.getX(k),vy=p.getY(k),vz=p.getZ(k),j=1+.16*Math.sin(vx*160+vy*90+x*50)*Math.cos(vz*140+vy*70);P.push(vx*j+x,vy*j*.88+y2,vz*j+z);const l=Math.hypot(vx,vy,vz)||1;N.push(vx/l,vy/l,vz/l);const s2=.42+.58*Math.max(0,Math.min(1,(vy*j+y2-.1)/.2)),h=.9+.2*Math.sin(vx*300+vz*210);C3.push(.115*s2*h,.215*s2*h,.075*s2*h)}g.index.array.forEach(q=>I.push(q+k0))});const g=new ze;g.setAttribute("position",new Me(P,3));g.setAttribute("normal",new Me(N,3));g.setAttribute("color",new Me(C3,3));g.setIndex(I);return g};
const crownS=crown([[-.02,.19,.01,.082],[.045,.225,-.02,.07]],6,5);crownG=crown([[-.05,.19,.02,.075],[.05,.185,.035,.07],[.01,.2,-.055,.072],[0,.25,0,.078],[-.02,.17,.06,.055]],9,7);
d.filter(D=>D.k==="trunk"||D.i&&(D.major||D.k==="unclassified")).forEach(D=>along(D,1.6,D.w/2+.05,(x,z,ix,iz)=>{if(!clear(x,z,.02)||Math.hypot(x,z)>190)return;const r=Math.atan2(-iz,ix);poles.push([x,0,z,1,1,1,0]);arms.push([x+ix*.045,.42,z+iz*.045,1,1,1,r]);heads.push([x+ix*.09,.413,z+iz*.09,1,1,1,r]);glow.push(x+ix*.09,.405,z+iz*.09)}));
instC(new hr(.0035,.006,.42,5).translate(0,.21,0),dark,poles,e?20:34);instC(new Ee(.1,.005,.006),dark,arms,e?15:26);instC(new Ee(.035,.006,.016),warm,heads,e?20:34);
{const g=new ze;g.setAttribute("position",new Me(glow,3));i.add(new wo(g,new Yu({color:"#ffd9a6",size:.075,transparent:!0,opacity:.75,depthWrite:!1,blending:Si})))}
const tree=(x,z,s=1)=>trees.push([x,0,z,s*(.8+rnd()*.5),s*(.8+rnd()*.6),s*(.8+rnd()*.5),rnd()*6]);
d.filter(D=>D.i&&D.major).forEach(D=>along(D,.8,D.w/2+.13,(x,z)=>{if(clear(x,z,.05)&&rnd()>.12)(Math.hypot(x-66,z-34)<30&&rnd()>.45?palms:trees).push([x,0,z,.9+rnd()*.3,.9+rnd()*.4,.9+rnd()*.3,rnd()*6])}));
d.filter(D=>D.i&&!D.major).forEach(D=>along(D,1.5,D.w/2+.09,(x,z)=>{if(rnd()>.62&&clear(x,z,.03))tree(x,z,.62)}));
t.water.filter(D=>D.t==="line").forEach(D=>{if(trees.length<9e3)along(D,.5,.68,(x,z)=>{if(Math.hypot(x-60,z-60)<75&&rnd()>.2&&clear(x,z,.1))tree(x,z,1.15)})});
/* villa-shaped houses: massing in parts, near ones detailed, far ones a plain block */
const villaGeo=(parts,mx)=>{const P=[],N=[],A=[],T=[],I=[];parts.forEach(([x0,x1,y0,y1,z0,z1,ty])=>{if(mx)[x0,x1]=[-x1,-x0];const g=new Ee(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),b=P.length/3,k=g.attributes.position.count;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let q=0;q<k;q++){A.push((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0);T.push(y1,ty)}g.index.array.forEach((q,n)=>{(n<18||n>=24)&&I.push(q+b)})});const g=new ze;g.setAttribute("position",new Me(P,3));g.setAttribute("normal",new Me(N,3));g.setAttribute("aP",new Me(A,4));g.setAttribute("aT",new Me(T,2));g.setIndex(I);return g};
const wallsV=[[-.5,-.47,0,.30,.22,.63,1],[.47,.5,0,.30,.22,.63,1],[.02,.5,0,.30,.60,.63,1],[-.47,.0,0,.28,.605,.625,4],[-.02,.04,0,.34,.59,.64,5]];
const VA=[[-.5,.5,0,.875,-.5,.20,0],[.10,.5,0,.875,.20,.33,0],[-.5,-.06,.43,.875,.20,.47,0],[-.06,.12,0,.95,.20,.38,3],[-.49,-.42,0,.43,.40,.46,5],[-.52,-.04,.405,.445,.20,.50,2],[.10,.52,.405,.435,.33,.42,2],[-.52,-.04,.825,.86,.18,.50,2],[.08,.52,.825,.86,.18,.37,2],[-.52,.52,.825,.86,-.52,.18,2],[-.20,.18,.875,1.06,-.42,-.08,1],...wallsV];
const VC=[[-.5,.5,0,.875,-.5,.16,0],[-.5,-.10,0,.40,.16,.24,0],[-.52,.52,.40,.44,.16,.44,2],[-.52,.52,.80,.845,-.52,.44,2],[-.52,-.47,.0,.90,.16,.44,5],[.47,.52,.0,.90,.16,.44,5],[.14,.34,0,.93,.16,.26,3],[-.10,.10,.875,1.06,-.40,-.06,1],...wallsV];
const VG=[villaGeo(VA),villaGeo(VA,!0),villaGeo(VC),villaGeo(VC,!0)],VM=new De({uniforms:{...o,uLit:{value:.60},uBase:{value:1.2}},vertexShader:y,fragmentShader:v}),VQ=new po,VU=new U(0,1,0);
const buildVillas=L=>{L=L.filter(D=>!inTH(D[0],D[1]));const C2=new Map;L.forEach(D=>{const k=Math.floor(D[0]/18)+"|"+Math.floor(D[1]/18);C2.has(k)||C2.set(k,[]);C2.get(k).push(D)});C2.forEach(M4=>{let cx=0,cz=0;M4.forEach(D=>{cx+=D[0]/M4.length;cz+=D[1]/M4.length});const mk=(g,li,f)=>{const q=new nS(g,VM,li.length),mm=new ve;li.forEach((D,n)=>{VQ.setFromAxisAngle(VU,-D[4]);const s=Math.sin(-D[4]),c2=Math.cos(-D[4]),b=f?D[3]*.09:0;mm.compose(new U(D[0]-s*b,0,D[1]-c2*b),VQ,new U(D[2],D[5]*(f?.88:1),D[3]*(f?.74:1)));q.setMatrixAt(n,mm)});q.frustumCulled=!0;q.computeBoundingSphere();i.add(q);return q};
const far=mk(R,M4,!0),near=VG.map((g,k)=>M4.filter((D,n)=>(n*7+Math.floor(Math.abs(D[0]*13)))%4===k)).map((l,k)=>l.length?mk(VG[k],l,!1):null).filter(Boolean);near.forEach(q=>q.visible=!1);let rr=0;M4.forEach(D=>rr=Math.max(rr,Math.hypot(D[0]-cx,D[1]-cz)));lod.push({cx,cz,r:rr+1,far,near})})};
const face4=(x,z,w0,d0,rt)=>{let bd=1e9,bx=0,bz=1;for(let gx=-1;gx<2;gx++)for(let gz=-1;gz<2;gz++)for(const[a,b2]of segs.get(cellOf(x+gx*3,z+gz*3))||[]){const vx=b2[0]-a[0],vz=b2[1]-a[1],L2=vx*vx+vz*vz||1,f=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/L2)),px=a[0]+vx*f-x,pz=a[1]+vz*f-z,l=Math.hypot(px,pz);if(l<bd){bd=l;bx=px/l;bz=pz/l}}let best=-2,out=[rt,w0,d0];for(let k=0;k<4;k++){const r=rt+k*Math.PI/2,dt=Math.sin(-r)*bx+Math.cos(-r)*bz;if(dt>best){best=dt;out=[r,k%2?d0:w0,k%2?w0:d0]}}return out};
const small=D=>D[6]&&Math.max(D[2],D[3])<1.05&&Math.min(D[2],D[3])>.22,VL=t.b.filter(small).map(D=>{const[r,w0,d0]=face4(D[0],D[1],D[2],D[3],D[4]),dd=d0/1.16;return[D[0]-Math.sin(-r)*dd*.065,D[1]-Math.cos(-r)*dd*.065,w0,dd,r,.39+((D[0]*17+D[1]*31)%1>.8?.17:0)]});
w(t.b.filter(D=>D[6]&&!small(D)),.62,1.2,21);
{const H=[],G=new Map,hr2=Do(91),kk=(x,z)=>Math.floor(x/1.2)+"|"+Math.floor(z/1.2),add=(x,z,r)=>{const q=kk(x,z);G.has(q)||G.set(q,[]);G.get(q).push([x,z,r])},free=(x,z,r)=>{const a=Math.floor(x/1.2),b=Math.floor(z/1.2);for(let m=-1;m<2;m++)for(let n=-1;n<2;n++)for(const[u,v,h]of G.get(a+m+"|"+(b+n))||[])if(Math.hypot(x-u,z-v)<h+r)return!1;return!0};
t.b.forEach(D=>add(D[0],D[1],Math.min(D[2],D[3])*.5));const dens=(x,z)=>z<-55?.10:z<-24&&x>-8?.16:x<-55?.10:x<-14?.34:x<4?.42:x<34?(z>10?.66:.52):.70;
if(!e||1)d.filter(D=>D.i&&D.k==="residential").forEach(D=>{const off=D.w/2+.085+.05+.235;along(D,.38,off,(x,z,ix,iz)=>{const p=hr2(),h=hr2(),q=hr2();if(p>dens(x,z)*(e?.6:1)||!free(x,z,.19)||!clear(x,z,.2))return;if(Math.hypot(x-34.6,z-7.3)<2.1||x>37&&x<40.3&&z>3.8&&z<9.4||Math.hypot(x-38.25,z-12.45)<1||Math.hypot(x-40.74,z-7.87)<1.3||Math.abs(x-59.1)<3&&Math.abs(z-22.1)<.7||Math.abs(x-5.4)<1.7&&Math.abs(z-6.3)<1.8||Math.abs(x-4)<1.5&&Math.abs(z-13)<1.7||Math.abs(x-77.6)<1&&Math.abs(z-44.6)<1)return;add(x,z,.19);H.push([x,z,.345,.43+q*.05,-Math.atan2(ix,iz),.39+(h>.90?.17:0),1])})});buildVillas(VL.concat(H))}
/* parks and gardens */
const lawn=(x,z,w,h,n,ry=0)=>{const q=put(new dr(w,h),grassT(w*2.4,h*2.4),x,.034,z);q.rotation.set(-Math.PI/2,0,ry);for(let k=0;k<n;k++){const a=(rnd()-.5)*w*.9,b=(rnd()-.5)*h*.9;(Math.abs(a)>w*.3||Math.abs(b)>h*.3)&&tree(x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry),.8)}};
lawn(59.1,22.1,5.6,.9,34);lawn(5.4,6.3,3,3.2,34);lawn(4,13,2.5,2.9,28);lawn(77.6,44.6,1.7,1.5,16,.75);
const ring=(x,z,r,tb,m,y=.05)=>{const q=put(new Vh(r,tb,6,40),m,x,y,z);q.rotation.x=Math.PI/2;return q};
const bush=(x,z,s,m=hedge)=>put(new Yo(s,8,6),m,x,.04+s*.4,z);
t.rb.forEach(({c:[x,z],r},n)=>{const R=r*.72;put(new hr(R+.035,R+.045,.05,56),white,x,.045,z);put(new hr(R,R,.055,56),grass,x,.047,z);ring(x,z,R*.93,.022,hedge,.08);
if(n===4){ring(x,z,R*.62,.03,hedge,.085);ring(x,z,R*.34,.03,hedge,.085);for(let k=0;k<16;k++){const a=k/16*6.283;bush(x+Math.cos(a)*R*.78,z+Math.sin(a)*R*.78,.055);k%2&&bush(x+Math.cos(a)*R*.48,z+Math.sin(a)*R*.48,.045,bloomA)}}
else if(n===2){for(let k=0;k<10;k++){const a=k/10*6.283,b=(k+1)/10*6.283,ra=k%2?R*.3:R*.72,rb=k%2?R*.72:R*.3,x1=Math.cos(a)*ra,z1=Math.sin(a)*ra,x2=Math.cos(b)*rb,z2=Math.sin(b)*rb;put(new Ee(Math.hypot(x2-x1,z2-z1),.06,.045),hedge,x+(x1+x2)/2,.1,z+(z1+z2)/2,-Math.atan2(z2-z1,x2-x1))}}
else{ring(x,z,R*.5,.03,hedge,.085);for(let k=0;k<10;k++){const a=k/10*6.283;bush(x+Math.cos(a)*R*.72,z+Math.sin(a)*R*.72,.05,k%3?hedge:bloomA)}}
put(new hr(R*.16,R*.2,.09,8),stone,x,.11,z);put(new hr(R*.09,R*.12,.09,8),stone,x,.2,z);put(new hr(.012,.045,.5,4),white,x,.48,z);put(new Yo(.03,10,8),warm,x,.75,z)});
/* main gate: a bowed arch over both carriageways, about 60 m up the boulevard from Multan Road */
{const A=[79.73,49.28],B=[80.08,47.93],E=[81.31,47.66],at=f=>[(1-f)*(1-f)*A[0]+2*f*(1-f)*B[0]+f*f*E[0],(1-f)*(1-f)*A[1]+2*f*(1-f)*B[1]+f*f*E[1]],N2=26;
for(let k=0;k<N2;k++){const p=at(k/N2),q=at((k+1)/N2),L=Math.hypot(q[0]-p[0],q[1]-p[1])+.012,r=-Math.atan2(q[1]-p[1],q[0]-p[0]),x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;put(new Ee(L,.15,.25),stone,x,.475,z,r);put(new Ee(L,.02,.29),white,x,.56,z,r);put(new Ee(L,.008,.2),warm,x,.396,z,r)}
for(const[f,w]of[[.03,.34],[.5,.16],[.97,.34]]){const p=at(f),q=at(Math.min(1,f+.02)),r=-Math.atan2(q[1]-p[1],q[0]-p[0]);put(new Ee(w,.62,.34),stone,p[0],.31,p[1],r);put(new Ee(w+.05,.03,.39),white,p[0],.635,p[1],r);put(new Ee(w+.05,.04,.39),dark,p[0],.03,p[1],r)}
const sign=(w,h,bg,px)=>{const cv=document.createElement("canvas");cv.width=1024;cv.height=Math.round(1024*h/w);const g=cv.getContext("2d");g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);g.fillStyle="#f6e7c4";g.textAlign="center";g.textBaseline="middle";g.font=`600 ${px}px Georgia,serif`;g.fillText("PARK VIEW CITY",512,cv.height/2+4,940);const tx=new Pn(cv);tx.colorSpace="srgb";tx.anisotropy=8;tx.needsUpdate=!0;return new Ws({map:tx})};
const m=at(.5),fr=Math.atan2(.72,.69);const s1=put(new dr(.95,.115),sign(.95,.115,"#1a1712",88),m[0]+.2*Math.sin(fr),.478,m[1]+.2*Math.cos(fr),fr);
for(const p of poles)0;
const wx=80.8,wz=51.75;put(new Ee(.95,.24,.07),stone,wx,.12,wz,.55);put(new Ee(1,.02,.1),white,wx,.25,wz,.55);put(new dr(.72,.12),sign(.72,.12,"#0d0d0f",112),wx+.04*Math.sin(.55),.135,wz+.04*Math.cos(.55),.55);
lawn(80,50.7,1,1.9,0,.5);lawn(80.8,46.9,.9,.9,0,.75);
for(const[x,z,r]of[[80.58,46.78,.26],[80.2,50.35,.2]]){ring(x,z,r,.022,hedge);ring(x,z,r*.6,.022,bloomA);bush(x,z,.05)}
for(let k=0;k<7;k++)palms.push([80.05+rnd()*.7,0,50.95+rnd()*.35,.8,.8,.8,k]);
put(new Ee(.2,.14,.14),white,81.55,.07,47.45,.7);put(new Ee(.24,.012,.18),dark,81.55,.146,47.45,.7)}
/* Jamia Masjid Al Rahman, the zoo and the pond at the third roundabout */
{const g=new Xr;g.position.set(34.35,0,6.75);g.rotation.y=.26;i.add(g);put(new Ee(1.75,.05,1.95),stone,0,.03,0,0,g);put(new Ee(1.25,.4,1.35),white,0,.25,0,0,g);put(new hr(.4,.42,.14,24),white,0,.5,0,0,g);const dome=put(new Yo(.4,28,18),white,0,.56,0,0,g);dome.scale.y=1.05;put(new hr(.006,.012,.2,6),warm,0,1.05,0,0,g);for(const a of[-1,1])for(const b of[-1,1]){put(new Yo(.15,16,12),white,a*.45,.46,b*.48,0,g);put(new hr(.035,.05,1.25,10),white,a*.76,.66,b*.86,0,g);put(new Yo(.055,10,8),white,a*.76,1.31,b*.86,0,g);put(new hr(.06,.06,.025,10),warm,a*.76,1.08,b*.86,0,g)}for(let k=-3;k<4;k++)for(const b of[-1,1])put(new Ee(.07,.2,.01),warm,k*.16,.22,b*.68,0,g)}
/* the park beside the house: society zoo garden */
{const x=38.6,z=6.05,W=2.45,H=3.15,terra=new yi({color:"#8b4a34",roughness:1,emissive:"#2a130b",emissiveIntensity:.5}),wood=new yi({color:"#5d4028",roughness:1,emissive:"#1d130a",emissiveIntensity:.5}),pave=new yi({map:tex(128,(g,s)=>{g.fillStyle="#a08f77";g.fillRect(0,0,s,s);for(let a=0;a<4;a++)for(let b=0;b<8;b++){const v=130+rnd()*45|0;g.fillStyle=`rgb(${v},${v*.88|0},${v*.72|0})`;g.fillRect(a*32+(b%2)*16+1,b*16+1,30,14)}},3,3),roughness:1,emissive:"#2a2118",emissiveIntensity:.5}),iron=new yi({color:"#24262a",roughness:.6,metalness:.4});
const lw=put(new dr(W,H),grassT(6,8),x,.034,z);lw.rotation.x=-Math.PI/2;
const flat=(g,m,a,b,yy=.038)=>{const q=put(g,m,x+a,yy,z+b);q.rotation.x=-Math.PI/2;return q};
flat(new dr(.2,H*.94),pave,-.25,0);flat(new dr(W*.9,.2),pave,0,.35,.0385);flat(new hr(.42,.42,.004,36).rotateX(Math.PI/2),pave,-.25,.35,.039);
/* gazebo */
for(let k=0;k<8;k++){const a=k/8*6.283;put(new hr(.012,.014,.26,6),white,x-.25+Math.cos(a)*.24,.17,z+.35+Math.sin(a)*.24)}put(new hr(.3,.32,.035,8),stone,x-.25,.052,z+.35);put(new hr(.02,.34,.15,8),terra,x-.25,.375,z+.35);put(new hr(.27,.28,.02,8),white,x-.25,.3,z+.35);put(new Yo(.022,8,6),warm,x-.25,.27,z+.35);
/* animal houses along the north and east sides, pitched tile roofs and open pens */
const pen=(a,b,ry)=>{const g=new Xr;g.position.set(x+a,0,z+b);g.rotation.y=ry;i.add(g);put(new Ee(.46,.17,.2),white,0,.085,-.06,0,g);const r1=put(new Ee(.52,.018,.17),terra,0,.215,-.005,0,g);r1.rotation.x=.5;const r2=put(new Ee(.52,.018,.17),terra,0,.215,-.115,0,g);r2.rotation.x=-.5;put(new Ee(.12,.11,.01),dark,-.1,.06,.045,0,g);put(new Ee(.12,.07,.01),warm,.11,.1,.045,0,g);for(let k=0;k<7;k++)posts.push(...[[-.23+k*.077,.32]].map(([u,v])=>[x+a+Math.cos(ry)*u+Math.sin(ry)*v,.0,z+b-Math.sin(ry)*u+Math.cos(ry)*v,1,1,1,0]));for(const h of[.05,.1])put(new Ee(.47,.007,.007),wood,0,h,.32,0,g);for(const s of[-.232,.232])for(const h of[.05,.1])put(new Ee(.007,.007,.28),wood,s,h,.18,0,g)};
for(let k=0;k<4;k++)pen(-.9+k*.52,-1.36,0);for(let k=0;k<3;k++)pen(1.02,-.72+k*.55,-Math.PI/2);
/* pond, benches, beds, lamps, railing */
const pd=flat(new hr(.3,.3,.004,30).rotateX(Math.PI/2),pondM,.45,.95,.04);pd.scale.set(1.15,.72,1);const pr=ring(x+.45,z+.95,.31,.016,stone,.042);pr.scale.set(1.15,.72,1);
for(const[a,b,r]of[[-.25,1.0,1.57],[-.02,-.35,0],[-.75,.55,0],[.35,.55,0]]){const g=new Xr;g.position.set(x+a+.16,0,z+b);g.rotation.y=r;i.add(g);put(new Ee(.15,.008,.045),wood,0,.05,0,0,g);put(new Ee(.15,.04,.007),wood,0,.08,-.022,0,g);for(const s of[-.06,.06])put(new Ee(.008,.05,.04),iron,s,.025,0,0,g)}
for(const[a,b]of[[-.55,1.2],[-.55,-.4],[.1,-.6],[.75,.62],[-.95,.1]])put(new hr(.005,.007,.3,6),iron,x+a,.15,z+b),put(new Yo(.022,10,8),warm,x+a,.31,z+b);
for(let k=0;k<46;k++){const s=k%2?1:-1,b=-1.4+(k>>1)*.125;if(Math.abs(b-.35)>.16)flowers[k%3].push([x-.25+s*.135,.045,z+b,.028,.03,.028,k])}
for(let k=0;k<26;k++){const a=k/26*6.283;Math.abs(Math.sin(a))>.3&&Math.abs(Math.cos(a))>.3&&flowers[k%3].push([x-.25+Math.cos(a)*.46,.05,z+.35+Math.sin(a)*.46,.034,.036,.034,k])}
for(const[a,b,w4,d4]of[[-W/2,0,.02,H],[W/2,0,.02,H],[0,-H/2,W,.02],[-.78,H/2,.85,.02],[.62,H/2,1.2,.02]]){put(new Ee(w4+.02,.05,d4+.02),stone,x+a,.03,z+b);put(new Ee(w4,.006,d4),iron,x+a,.14,z+b);const L=Math.max(w4,d4),n=Math.round(L/.05);for(let k=0;k<=n;k++)rails.push([x+a+(w4>d4?-L/2+k*L/n:0),.05,z+b+(w4>d4?0:-L/2+k*L/n),1,1,1,0])}
for(const s of[-.35,-.0])put(new Ee(.06,.22,.06),stone,x+s-.0,.11,z+H/2),put(new Yo(.025,8,6),warm,x+s,.24,z+H/2);
for(const[a,b,s]of[[-.95,1.25,1.25],[-1,-.65,1.4],[-.75,-.2,1],[.95,1.35,1.2],[.25,1.35,1],[.35,-.25,1.3],[.62,.15,.95],[-1.02,.75,1.1],[.1,-.95,1.05],[1.05,.9,1]])ptrees.push([x+a,0,z+b,s,s*1.1,s,a*9])}
/* second entrance and The Boulevard: line, width and roundabout from satellite and the October 2026 aerial; plazas and sign walls are impressions */
let SHOP;{const beige=new yi({color:"#bfa27c",roughness:.9,emissive:"#5a4022",emissiveIntensity:.45});
const cen=[];let run=0,nx2=1.2;for(let n=1;n<BAX.length;n++){const a=BAX[n-1],b=BAX[n],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;while(nx2<run+L){const q=nx2-run;cen.push([a[0]+tx*q,a[1]+tz*q,tx,tz,nx2]);nx2+=.35}run+=L}
const PZ=[];let last=5.6;cen.forEach(([x,z,tx,tz,s])=>{if(s<last||z<78.5)return;last=s+2.45;for(const sd of[1,-1]){const nxx=-tz*sd,nz=tx*sd,o2=2.95;PZ.push([x+nxx*o2,z+nz*o2,2.12,.95,-Math.atan2(-nxx,-nz),1.0+(Math.floor(s*3)%3)*.155])}});
const pg=villaGeo([[-.5,.5,0,.955,-.5,.40,6],[-.5,-.33,0,1,-.5,.5,6],[.33,.5,0,1,-.5,.5,6],[-.09,.09,0,.97,-.5,.46,6],[-.52,.52,.90,.925,-.52,.44,2],[-.33,.33,.262,.28,.40,.56,2]]),PM=new De({uniforms:{...o,uLit:{value:.5},uBase:{value:1.25}},vertexShader:y,fragmentShader:v}),pm=(SHOP=[pg,PM],new nS(pg,PM,PZ.length)),mm=new ve;PZ.forEach((D,n)=>{VQ.setFromAxisAngle(VU,-D[4]);mm.compose(new U(D[0],0,D[1]),VQ,new U(D[2],D[5],D[3]));pm.setMatrixAt(n,mm)});pm.frustumCulled=!1;i.add(pm);
/* planted median and kerbside palms */
let k2=0;cen.forEach(([x,z,tx,tz])=>{if(z<74.6||z>115)return;k2++;if(k2%3===0)palms.push([x,0,z,1.05,1.0+rnd()*.25,1.05,rnd()*6]);else hedges.push([x,.05,z,.1,.07,.3,Math.atan2(tx,tz)]);if(k2%4===1)for(const sd of[1,-1])palms.push([x-tz*sd*1.72,0,z+tx*sd*1.72,.95,.95+rnd()*.25,.95,rnd()*6])});
/* entrance sign walls, splayed to Multan Road */
const face=(w3,h,a,b)=>{const cv=document.createElement("canvas");cv.width=1024;cv.height=Math.round(1024*h/w3);const g=cv.getContext("2d"),H=cv.height;g.fillStyle="#15120e";g.fillRect(0,0,1024,H);g.fillStyle="#f3dfb0";g.textAlign="center";g.textBaseline="middle";g.font=`600 ${H*.44}px Georgia,serif`;g.fillText(a,512,H*.38,960);g.letterSpacing="14px";g.font=`500 ${H*.2}px Georgia,serif`;g.fillText(b,512,H*.77,900);const tx=new Pn(cv);tx.colorSpace="srgb";tx.anisotropy=8;tx.needsUpdate=!0;return new Ws({map:tx})},fm2=face(1.5,.26,"PARK VIEW CITY","SECOND ENTRANCE");
for(const[x,z,r]of[[1.55,115.2,.30],[6.65,112.6,-.02]]){const g=new Xr;g.position.set(x,0,z);g.rotation.y=r;i.add(g);put(new Ee(1.75,.36,.12),beige,0,.18,0,0,g);put(new Ee(1.85,.03,.18),white,0,.375,0,0,g);put(new Ee(1.9,.06,.3),dark,0,.03,.04,0,g);put(new dr(1.5,.26),fm2,0,.2,.066,0,g);for(const s of[-.95,.95]){put(new Ee(.2,.62,.2),beige,s,.31,0,0,g);put(new Ee(.25,.03,.25),white,s,.635,0,0,g);put(new Ee(.09,.09,.09),warm,s,.69,0,0,g)}for(let k=0;k<9;k++)bushes.push([x+Math.cos(-r)*(k*.2-.8)+Math.sin(r)*.28,.045,z+Math.sin(-r)*(k*.2-.8)+Math.cos(r)*.28,.055,.06,.055,k])}}
/* Townhouse Residences: 212 building plots, parks, roads and shops placed from the client's master plan; the building from the client's elevation and floor plan */
const TS={"plots":[[186.3,257.8,1],[186.3,340.3,1],[186.3,422.8,1],[186.3,505.3,1],[186.3,587.8,1],[186.3,670.3,1],[186.3,752.8,1],[186.3,835.3,1],[285.9,257.8,1],[285.9,340.3,1],[285.9,422.8,1],[285.9,505.3,1],[285.9,587.8,1],[285.9,670.3,1],[285.9,752.8,1],[285.9,835.3,1],[385.4,257.8,1],[385.4,340.3,1],[385.4,422.8,1],[385.4,505.3,1],[385.4,587.8,1],[385.4,670.3,1],[385.4,752.8,1],[385.4,835.3,1],[485.0,257.8,1],[485.0,340.3,1],[485.0,422.8,1],[485.0,505.3,1],[485.0,587.8,1],[485.0,670.3,1],[485.0,752.8,1],[485.0,835.3,1],[954.5,257.8,1],[954.5,340.3,1],[954.5,422.8,1],[954.5,505.3,1],[954.5,587.8,1],[954.5,670.3,1],[954.5,752.8,1],[954.5,835.3,1],[1054.0,257.8,1],[1054.0,340.3,1],[1054.0,422.8,1],[1054.0,505.3,1],[1054.0,587.8,1],[1054.0,670.3,1],[1054.0,752.8,1],[1054.0,835.3,1],[1153.6,257.8,1],[1153.6,340.3,1],[1153.6,422.8,1],[1153.6,505.3,1],[1153.6,587.8,1],[1153.6,670.3,1],[1153.6,752.8,1],[1153.6,835.3,1],[1253.2,60.4,1],[1253.2,146.3,1],[1253.2,232.2,1],[1253.2,318.1,1],[1253.2,404.0,1],[1253.2,490.0,1],[1253.2,575.9,1],[1253.2,661.8,1],[1253.2,747.7,1],[1253.2,833.6,1],[399.5,47.2,0],[482.0,47.2,0],[564.5,47.2,0],[647.0,47.2,0],[729.5,47.2,0],[812.1,47.2,0],[894.6,47.2,0],[977.1,47.2,0],[1059.6,47.2,0],[1142.1,47.2,0],[399.5,146.8,0],[482.0,146.8,0],[564.5,146.8,0],[647.0,146.8,0],[729.5,146.8,0],[812.1,146.8,0],[894.6,146.8,0],[977.1,146.8,0],[1059.6,146.8,0],[1142.1,146.8,0],[596.0,246.2,0],[678.5,246.2,0],[761.1,246.2,0],[843.6,246.2,0],[596.0,345.8,0],[678.5,345.8,0],[761.1,345.8,0],[843.6,345.8,0],[596.0,647.9,0],[678.5,647.9,0],[761.1,647.9,0],[843.6,647.9,0],[596.0,747.4,0],[678.5,747.4,0],[761.1,747.4,0],[843.6,747.4,0],[596.0,846.9,0],[678.5,846.9,0],[761.1,846.9,0],[843.6,846.9,0],[186.3,977.9,1],[186.3,1060.4,1],[186.3,1142.9,1],[186.3,1225.4,1],[186.3,1308.0,1],[186.3,1390.5,1],[186.3,1473.0,1],[186.3,1555.5,1],[285.9,977.9,1],[285.9,1060.4,1],[285.9,1142.9,1],[285.9,1225.4,1],[285.9,1308.0,1],[285.9,1390.5,1],[285.9,1473.0,1],[285.9,1555.5,1],[385.4,977.9,1],[385.4,1060.4,1],[385.4,1142.9,1],[385.4,1225.4,1],[385.4,1308.0,1],[385.4,1390.5,1],[385.4,1473.0,1],[385.4,1555.5,1],[485.0,977.9,1],[485.0,1060.4,1],[485.0,1142.9,1],[485.0,1225.4,1],[485.0,1308.0,1],[485.0,1390.5,1],[485.0,1473.0,1],[485.0,1555.5,1],[954.5,977.9,1],[954.5,1060.4,1],[954.5,1142.9,1],[954.5,1225.4,1],[954.5,1308.0,1],[954.5,1390.5,1],[954.5,1473.0,1],[954.5,1555.5,1],[1054.0,977.9,1],[1054.0,1060.4,1],[1054.0,1142.9,1],[1054.0,1225.4,1],[1054.0,1308.0,1],[1054.0,1390.5,1],[1054.0,1473.0,1],[1054.0,1555.5,1],[1153.6,977.9,1],[1153.6,1060.4,1],[1153.6,1142.9,1],[1153.6,1225.4,1],[1153.6,1308.0,1],[1153.6,1390.5,1],[1153.6,1473.0,1],[1153.6,1555.5,1],[1253.2,979.6,1],[1253.2,1065.5,1],[1253.2,1151.4,1],[1253.2,1237.3,1],[1253.2,1323.2,1],[1253.2,1409.2,1],[1253.2,1495.1,1],[1253.2,1581.0,1],[1253.2,1666.9,1],[1253.2,1752.8,1],[399.5,1766.0,0],[482.0,1766.0,0],[564.5,1766.0,0],[647.0,1766.0,0],[729.5,1766.0,0],[812.1,1766.0,0],[894.6,1766.0,0],[977.1,1766.0,0],[1059.6,1766.0,0],[1142.1,1766.0,0],[399.5,1666.5,0],[482.0,1666.5,0],[564.5,1666.5,0],[647.0,1666.5,0],[729.5,1666.5,0],[812.1,1666.5,0],[894.6,1666.5,0],[977.1,1666.5,0],[1059.6,1666.5,0],[1142.1,1666.5,0],[596.0,1567.0,0],[678.5,1567.0,0],[761.1,1567.0,0],[843.6,1567.0,0],[596.0,1467.4,0],[678.5,1467.4,0],[761.1,1467.4,0],[843.6,1467.4,0],[596.0,1165.3,0],[678.5,1165.3,0],[761.1,1165.3,0],[843.6,1165.3,0],[596.0,1065.8,0],[678.5,1065.8,0],[761.1,1065.8,0],[843.6,1065.8,0],[596.0,966.4,0],[678.5,966.4,0],[761.1,966.4,0],[843.6,966.4,0]],"rows":[[156.6,216.1,216.5,876.6],[256.2,315.6,216.5,876.6],[355.7,415.1,216.5,876.6],[455.2,514.7,216.5,876.6],[924.8,984.3,216.5,876.6],[1024.3,1083.8,216.5,876.6],[1123.9,1183.3,216.5,876.6],[1223.4,1282.9,17.4,876.6],[358.2,1183.4,17.4,76.9],[358.2,1183.4,117.0,176.5],[554.7,884.9,216.5,275.9],[554.7,884.9,316.1,375.5],[554.7,884.9,618.1,677.6],[554.7,884.9,717.6,777.1],[554.7,884.9,817.2,876.6],[156.6,216.1,936.6,1596.8],[256.2,315.6,936.6,1596.8],[355.7,415.1,936.6,1596.8],[455.2,514.7,936.6,1596.8],[924.8,984.3,936.6,1596.8],[1024.3,1083.8,936.6,1596.8],[1123.9,1183.3,936.6,1596.8],[1223.4,1282.9,936.6,1795.8],[358.2,1183.4,1736.3,1795.8],[358.2,1183.4,1636.7,1696.2],[554.7,884.9,1537.3,1596.8],[554.7,884.9,1437.7,1497.1],[554.7,884.9,1135.6,1195.1],[554.7,884.9,1036.1,1095.6],[554.7,884.9,936.6,996.1]],"parks":[[554.7,884.9,415.5,578.1],[554.7,884.9,1235.2,1397.7],[76.6,318.1,1636.1,1795.1],[76.6,318.1,17.4,176.5]],"com":[[76.6,116.7,216.5,876.6],[76.6,116.7,936.6,1596.8]],"arc":[[53.2,76.6,216.5,876.6],[53.2,76.6,936.6,1596.8]],"med":[[-3.9,4.0,97.6,1777.5],[119.4,1295.8,-16.6,-8.6],[65.0,1289.0,902.6,910.7],[97.5,1266.2,1821.8,1829.8]],"site":[-76.6,1322.9,-42.6,1855.8],"mask":[-110,-150,1470,2050]},TK=.01524,TC=Math.cos(28*Math.PI/180),TN=Math.sin(28*Math.PI/180),THP=(a,b)=>[13.23+(a*TC+b*TN)*TK,-77.43+(a*TN-b*TC)*TK],TR=28*Math.PI/180;
[poles,arms,heads,glow,trees,palms].forEach(L=>{const k=L.filter(q=>!inTH(q[0],q[2]));L.length=0;k.forEach(q=>L.push(q))});
{const at=(a,b)=>THP(a,b),[mx,my,mw,mh]=TS.mask,thB=new Ws({color:"#1c1a18"}),lampP=[],lampH=[],pots=[],tops=[],hed=[],dash=[],shops=[];
/* planting and lamps */
const leaf=[],T=(a,b,s,big)=>{const[x,z]=at(a,b);s*=.92;leaf.push([x,0,z,s,s*1.1,s,a+b])},lamp=(a,b)=>{const[x,z]=at(a,b);lampP.push([x,.115,z,1,1,1,0]);lampH.push([x,.235,z,1,1,1,0])};
TS.parks.forEach(([a0,a1,b0,b1],k)=>{const n=Math.round((a1-a0)/34),m=Math.round((b1-b0)/34);for(let q=0;q<=n;q++)for(const b of[b0+9,b1-9])Math.abs(q-n/2)>.6&&T(a0+9+(a1-a0-18)*q/n,b,.8+rnd()*.35,k===3);for(let q=1;q<m;q++)for(const a of[a0+9,a1-9])Math.abs(q-m/2)>.6&&T(a,b0+(b1-b0)*q/m,.8+rnd()*.35,k===3);
const cx=(a0+a1)/2,cz=(b0+b1)/2;for(let q=0;q<10;q++){const v=q/10*6.283;lamp(cx+Math.cos(v)*(a1-a0)*.40,cz+Math.sin(v)*(b1-b0)*.39)}for(let q=0;q<12;q++){const v=q/12*6.283+.2,[x,z]=at(cx+Math.cos(v)*24,cz+Math.sin(v)*24);flowers[q%3].push([x,.045,z,.05,.04,.05,q])}
{const[x,z]=at(cx,cz);if(k<2){put(new hr(.2,.21,.05,28),stone,x,.045,z);put(new hr(.175,.175,.01,28),pondM,x,.072,z);put(new hr(.05,.06,.12,14),stone,x,.12,z);put(new hr(.09,.03,.03,18),stone,x,.19,z)}else for(let q=0;q<5;q++)T(cx+(q-2)*34,cz+(q%2?30:-30),.9+rnd()*.2,1)}});
for(let b=120;b<1770;b+=46){const[x,z]=at(0,b);palms.push([x,0,z,.95,.9+rnd()*.2,.95,b])}for(let b=110;b<1780;b+=92)for(const a of[-68,40])lamp(a,b);
const mids=[...TS.com.map(c2=>(c2[2]+c2[3])/2)];
TS.rows.forEach(([a0,a1,b0,b1])=>{const v=b1-b0>a1-a0;for(const e of[0,1]){const a=v?(a0+a1)/2:(e?a1+7:a0-7),b=v?(e?b1+7:b0-7):(b0+b1)/2;T(a+(v?16:0),b+(v?0:16),.75+rnd()*.2);T(a-(v?16:0),b-(v?0:16),.75+rnd()*.2);lamp(a,b)}});
TS.plots.forEach(([a,b,v],n)=>{const P=(u,w)=>v?at(a+w,b+u):at(a+u,b+w),r=-TR+(v?Math.PI/2:0);for(const s of[1,-1]){for(const u of[-28.5,28.5]){const[x,z]=P(u,s*31.6);hed.push([x,.022,z,.36,.044,.035,r])}for(const u of[-16.5,16.5]){const[x,z]=P(u,s*34.4);pots.push([x,.028,z,1,1,1,0]);tops.push([x,.085,z,.036,.042,.036,n])}if(n%2){const[x,z]=P(41,s*36);lampP.push([x,.115,z,1,1,1,0]);lampH.push([x,.235,z,1,1,1,0])}}});
for(let q=0;q<20;q++)if(Math.abs(q*62-60-340)>150)T(-20+q*68,-66-(q%3)*9,1+rnd()*.35,1);
/* boundary hedge */
{const[a0,a1,b0,b1]=TS.site;for(const[p,q]of[[[a1,b0],[a1,b1]],[[a0+150,b1],[a1,b1]]]){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(L/40);for(let k=0;k<n;k++)T(p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n,1+rnd()*.5)}}
instC(new hr(.0045,.006,.23,6),thB,lampP,e?14:24);instC(new Yo(.02,8,6),warm,lampH,e?24:46);instC(new hr(.03,.02,.056,8),new yi({color:"#77706a",roughness:1,emissive:"#2a221a",emissiveIntensity:.6}),pots,e?8:13);instC(new Yo(1,8,6),hedge,tops,e?8:13);instC(new Ee(1,1,1),hedge,hed,e?10:18);
{const lt=tex(256,(g,S)=>{g.clearRect(0,0,S,S);for(let k=0;k<330;k++){const v=rnd()*6.283,d=Math.sqrt(rnd())*S*.42,x=S/2+Math.cos(v)*d,y=S/2+Math.sin(v)*d,q=rnd();g.save();g.translate(x,y);g.rotate(rnd()*6.283);g.fillStyle=`rgb(${60+q*70|0},${92+q*84|0},${34+q*36|0})`;g.beginPath();g.ellipse(0,0,4.5+rnd()*4,2.2+rnd()*1.8,0,0,6.283);g.fill();g.restore()}},1,1);
const P=[],U2=[],C=[],I=[];for(let k=0;k<54;k++){const v=k*2.39996,h=1-2*(k+.5)/54,rr=Math.sqrt(1-h*h)*(.85+rnd()*.25),cx=Math.cos(v)*rr*.115,cy=.245+h*.095+(rnd()-.5)*.02,cz=Math.sin(v)*rr*.115,sz=.036+rnd()*.018,a=rnd()*6.283,b=(rnd()-.5)*1.3,ux=Math.cos(a),uz=Math.sin(a),vx=-uz*Math.sin(b),vz=ux*Math.sin(b),vy=Math.cos(b),n=P.length/3,sh=(.34+.62*Math.max(0,(h+1)/2))*(.85+rnd()*.3);for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(cx+(ux*p+vx*q)*sz,cy+vy*q*sz,cz+(uz*p+vz*q)*sz);U2.push((p+1)/2,(q+1)/2);C.push(sh*1.04,sh,sh*.86)}I.push(n,n+1,n+2,n,n+2,n+3)}
const g=new ze;g.setAttribute("position",new Me(P,3));g.setAttribute("uv",new Me(U2,2));g.setAttribute("color",new Me(C,3));g.setIndex(I);instC(g,new Ws({map:lt,vertexColors:!0,alphaTest:.45,side:Yn,color:new Vt(.50,.52,.42)}),leaf,e?22:44);instC(new hr(.006,.011,.19,6).translate(0,.095,0),new yi({color:"#3a2c20",roughness:1,emissive:"#1d140c",emissiveIntensity:.8}),leaf,e?12:24)}
/* lane dashes */
for(const[a,step]of[[-38,30],[36,30]])for(let b=100;b<1780;b+=step){const[x,z]=at(a,b);dash.push([x,.034,z,.014,1,.15,-TR+Math.PI])}for(const b of[-12.6,906.6,1825.8])for(let a=110;a<1290;a+=30){const[x,z]=at(a,b);dash.push([x,.034,z,.15,1,.01,-TR])}instC(new Ee(1,.002,1),new Ws({color:"#8f8b82"}),dash,e?18:34);
/* shops on the boulevard: an impression */
TS.com.forEach(([a0,a1,b0,b1])=>{const n=Math.round((b1-b0)/28);for(let q=0;q<n;q++)shops.push([...at((a0+a1)/2,b0+(q+.5)*(b1-b0)/n),.62+(q*7%3)*.0])});{const q=new nS(SHOP[0],SHOP[1],shops.length),m=new ve;shops.forEach((D,n)=>{VQ.setFromAxisAngle(VU,-TR-Math.PI/2);m.compose(new U(D[0],0,D[1]),VQ,new U(.42,D[2],.62));q.setMatrixAt(n,m)});q.computeBoundingSphere();i.add(q)}
/* ground */
const im=s=>new Promise((y2,n2)=>{const q=new Image;q.onload=()=>y2(q);q.onerror=n2;q.src="./assets/"+s});
const load=async()=>{const[mk,tx,bin]=await Promise.all([im("th-mask.png"),im("th.jpg"),fetch("./assets/th.json").then(r=>r.json()).then(r=>Uint8Array.from(atob(r.b),c=>c.charCodeAt(0)).buffer)]);
const mT=new Pn(mk);mT.needsUpdate=!0;const gp=[],gu=[],gi2=[];[[0,0],[1,0],[1,1],[0,1]].forEach(([u,w])=>{const[x,z]=at(mx+u*mw,my+w*mh);gp.push(x,.03,z);gu.push(u,w)});gi2.push(0,1,2,0,2,3);const gg=new ze;gg.setAttribute("position",new Me(gp,3));gg.setAttribute("uv",new Me(gu,2));gg.setIndex(gi2);
const GM=new De({uniforms:{...o,uM:{value:mT},uS:{value:new At(mw,mh)}},transparent:!0,side:Yn,vertexShader:"varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D uM; uniform vec2 uS; uniform vec3 uFog; uniform float uFogD; varying vec2 vU; varying vec3 vW;
float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
void main(){ vec4 m=texture2D(uM,vU); vec2 p=vU*uS; float D=length(vW-cameraPosition), nr=1.-smoothstep(3.,9.,D);
 vec2 q=p/vec2(1.6,.8); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float joint=max(smoothstep(.44,.5,f.x),smoothstep(.40,.5,f.y));
 vec3 pav=mix(vec3(.120,.104,.090),vec3(.165,.143,.122),mix(.5,hh(floor(q)),nr))*(1.-.45*joint*nr);
 vec3 asp=vec3(.040,.040,.043)*(.82+.36*ns(p*.5)*.6+.25*ns(p*3.)*nr);
 float gn=ns(p*.12)*.5+ns(p*.9)*.3+ns(p*4.)*.2; vec3 gra=mix(vec3(.030,.062,.018),vec3(.072,.130,.036),gn);
 vec3 c=mix(pav,asp,smoothstep(.42,.58,m.r)); c=mix(c,gra,smoothstep(.45,.55,m.g));
 float k=max(smoothstep(.25,.45,m.r)*(1.-smoothstep(.55,.75,m.r)),smoothstep(.25,.45,m.g)*(1.-smoothstep(.55,.75,m.g))); c=mix(c,vec3(.27,.25,.225),k*.75*(1.-smoothstep(14.,40.,D)));
 float g=m.b; vec3 V=normalize(cameraPosition-vW); float wet=pow(clamp(1.-V.y,0.,1.),3.);
 c=c*(vec3(.62,.70,.86)*.8+vec3(1.,.72,.40)*4.2*g*g)+vec3(1.,.62,.28)*g*g*wet*.16*(1.-m.g)*(.6+.8*ns(vec2(p.x*.9,p.y*.12)));
 vec2 e=min(vU,1.-vU)*uS; float a=smoothstep(0.,34.,min(e.x,e.y)); float fd=D; c=mix(c,uFog,1.-exp(-uFogD*uFogD*fd*fd)); gl_FragColor=vec4(c,a); }`});const gm=new fe(gg,GM);gm.renderOrder=-1;gm.frustumCulled=!1;i.add(gm);
/* buildings */
const bT=new Pn(tx);bT.colorSpace="srgb";bT.anisotropy=8;bT.generateMipmaps=!0;bT.minFilter=1008;bT.needsUpdate=!0;const BMt=new Ws({map:bT,vertexColors:!0,color:new Vt(.74,.72,.70)});let of=0;
const part=()=>{const h=new Uint32Array(bin.slice(of,of+8)),n=h[0],m=h[1];of+=8;const ps=new Int16Array(bin.slice(of,of+n*8));of+=n*8;const uu=new Uint16Array(bin.slice(of,of+n*4));of+=n*4;const cc=new Uint8Array(bin.slice(of,of+n*4));of+=n*4;const ix=new Uint16Array(bin.slice(of,of+m*2));of+=m*2;const S=82.6*TK/941/16,P=new Float32Array(n*3),U2=new Float32Array(n*2),C=new Float32Array(n*3);for(let k=0;k<n;k++){P[k*3]=ps[k*4]*S;P[k*3+1]=ps[k*4+1]*S;P[k*3+2]=ps[k*4+2]*S;U2[k*2]=uu[k*2]/65535;U2[k*2+1]=uu[k*2+1]/65535;for(let j=0;j<3;j++)C[k*3+j]=cc[k*4+j]/204}const g=new ze;g.setAttribute("position",new Me(P,3));g.setAttribute("uv",new Me(U2,2));g.setAttribute("color",new Me(C,3));g.setIndex(Array.from(ix));return g},nearG=part(),farG=part(),cell=new Map;
TS.plots.forEach((D,n)=>{const k=(D[2]?Math.round(D[0])+"v"+Math.floor(D[1]/250):Math.round(D[1])+"h"+Math.floor(D[0]/250));cell.has(k)||cell.set(k,[]);cell.get(k).push([...at(D[0],D[1]),D[2],n])});
cell.forEach(L=>{let cx=0,cz=0,r=0;L.forEach(D=>{cx+=D[0]/L.length;cz+=D[1]/L.length});L.forEach(D=>r=Math.max(r,Math.hypot(D[0]-cx,D[1]-cz)));const mkI=g=>{const q=new nS(g,BMt,L.length),m=new ve;L.forEach((D,n)=>{VQ.setFromAxisAngle(VU,-TR+(D[2]?Math.PI/2:0));m.compose(new U(D[0],.02,D[1]),VQ,new U(1,1,1));q.setMatrixAt(n,m)});q.computeBoundingSphere();i.add(q);return q},far=mkI(farG),nr=mkI(nearG);nr.visible=!1;lod.push({cx,cz,r:r+.7,far,near:[nr],range:e?2.2:4})});
/* parked cars */
const pc=[],pr=Do(5);TS.plots.forEach(([a,b,v],n)=>{for(const s of[1,-1])for(const u of[-33,-23,24,34])if(pr()<.42){const[x,z]=v?at(a+s*39,b+u):at(a+u,b+s*39);pc.push([x,.03,z,3.7,3.7,3.7,-TR+(v?0:Math.PI/2)+(s>0?0:Math.PI)])}});const cb=part();if(roadCars){const g=new ze,a=cb.attributes;g.setAttribute('position',new Me(Array.from(a.position.array,q=>q*3.55),3));g.setAttribute('color',a.color);g.setIndex(cb.index);roadCars.geometry=g;const m=parkM.clone();m.uniforms=o;m.vertexShader=parkM.vertexShader.replace(/vI=fract\([^;]*;/,'vI=fract(float(gl_InstanceID)*.37);');roadCars.material=m}instC(cb,parkM,pc,e?9:20);const st=[];i.traverse(q=>{const g=q.geometry;st.push([q,q.visible,q.frustumCulled,q.count,g,g&&g.drawRange.start,g&&g.drawRange.count]);});st.forEach(([q,,,c2,g])=>{q.visible=!0;q.frustumCulled=!1;if(g)g.setDrawRange(0,3);if(q.isInstancedMesh&&c2)q.count=1});const vp=new xi(8,8);n.setRenderTarget(vp);n.render(i,s);n.setRenderTarget(null);vp.dispose();st.forEach(([q,v,f,c2,g,d0,d1])=>{q.visible=v;q.frustumCulled=f;if(q.isInstancedMesh)q.count=c2;if(g)g.setDrawRange(d0,d1)});window.__warm=1};
const parkM=new De({uniforms:o,vertexShader:"attribute vec3 color; varying vec3 vC; varying float vI; void main(){ vC=color; vI=fract(instanceMatrix[3].x*7.31+instanceMatrix[3].z*3.7); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vC; varying float vI; void main(){ vec3 b=vI<.42?vec3(.50,.49,.47):vI<.68?vec3(.045,.045,.05):vI<.88?vec3(.21,.215,.23):vec3(.23,.035,.03); vec3 c=vC.r>1.05?b*vC.g*vec3(1.05,.95,.84):vC; gl_FragColor=vec4(c,1.); }"});
setTimeout(()=>load().catch(q=>console.warn("townhouses",q)),0)}
{const q=put(new hr(.62,.62,.012,40),pondM,38.25,.036,12.45);q.scale.z=.55;const k=ring(38.25,12.45,.63,.02,hedge,.05);k.scale.y=.55}
/* Mars office at its Google pin (31.45678, 74.19085): three-storey shopfront row, south side of the boulevard, brick forecourt */
const OX=10.8,OZ=11.35,_u=0;offPin=new Xr;
{const brick=new yi({color:"#5a3a30",roughness:1,emissive:"#1a0d09",emissiveIntensity:.6}),glass=new yi({color:"#1a2530",roughness:.2,metalness:.4,emissive:"#2a2318",emissiveIntensity:.7}),shopL=new Ws({color:new Vt(1.15,.86,.5)}),gold=new yi({color:"#d8b65e",metalness:.5,roughness:.35,emissive:"#a87d2a",emissiveIntensity:.75}),coal=new yi({color:"#1c1b1e",roughness:.6,emissive:"#0c0b0c",emissiveIntensity:.8}),cols=["#b9ab93","#8d8a86",null,"#c9c0ae","#a59179"];
put(new Ee(2.15,.012,.4),brick,OX,.03,10.86);
for(let k=0;k<5;k++){const x=OX+(k-2)*.42,me=k===2,h=me?.56:.5+(k%2)*.03,m=me?coal:new yi({color:cols[k],roughness:.9,emissive:cols[k],emissiveIntensity:.12});put(new Ee(.41,h,.58),m,x,h/2,OZ);const f=OZ-.292;
put(new Ee(.33,.115,.012),shopL,x,.075,f);for(const s of[-.055,.055])put(new Ee(.008,.115,.016),coal,x+s,.075,f);put(new Ee(.41,.02,.09),me?gold:stone,x,.15,f-.03);
for(let q=0;q<2;q++)for(const s of[-.095,.095])put(new Ee(.15,.095,.012),me&&q===0?shopL:glass,x+s,.29+q*.14+(me?.02:0),f);
if(!me)put(new Ee(.36,.045,.014),k%2?dark:new yi({color:k?"#23364f":"#3a2430",roughness:.8,emissive:"#0d0d12",emissiveIntensity:1}),x,.195,f)}
for(const s of[-.212,.212])put(new Ee(.014,.58,.03),gold,OX+s,.29,OZ-.3);put(new Ee(.44,.016,.62),gold,OX,.57,OZ);
const face=(w,h,big)=>{const cv=document.createElement("canvas");cv.width=1024;cv.height=Math.round(1024*h/w);const g=cv.getContext("2d"),H=cv.height;g.fillStyle="#0b0a0b";g.fillRect(0,0,1024,H);g.textAlign="center";g.textBaseline="middle";g.fillStyle="#f0d183";g.font=`600 ${H*(big?.5:.62)}px Georgia,serif`;g.letterSpacing="24px";g.fillText("MARS",524,H*(big?.36:.52),960);if(big){g.letterSpacing="4px";g.font=`600 ${H*.17}px Georgia,serif`;g.fillText("ASSOCIATES & BUILDERS",514,H*.77,960)}const tx=new Pn(cv);tx.colorSpace="srgb";tx.anisotropy=8;tx.needsUpdate=!0;return new Ws({map:tx})};
put(new dr(.4,.1),face(.4,.1,!0),OX,.215,OZ-.31,Math.PI);
{const b=face(.62,.2,!0);put(new Ee(.64,.22,.02),coal,OX,.7,OZ-.12);put(new dr(.62,.2),b,OX,.7,OZ-.132,Math.PI);put(new dr(.62,.2),b,OX,.7,OZ-.108,0);for(const s of[-.22,.22])put(new Ee(.015,.12,.015),gold,OX+s,.62,OZ-.12)}
const pinM=new Ws({color:new Vt(.86,.55,.12)});const cone=new fe(new hr(.105,0,.2,20),pinM);cone.position.y=.1;offPin.add(cone);const ball=new fe(new Yo(.135,20,14),pinM);ball.position.y=.27;offPin.add(ball);const dot=new fe(new Yo(.06,14,10),new Ws({color:"#0b0a0b"}));dot.position.set(0,.285,-.1);offPin.add(dot);const dot2=dot.clone();dot2.position.z=.1;offPin.add(dot2);offPin.position.set(OX,.95,OZ-.1);i.add(offPin);
/* the drive in: left-hand lane from the gate to the door */
const RT0=ROUTE,V=[],W=[],I=[];let L=0;RT0.forEach((p,n)=>{const a=RT0[Math.max(0,n-1)],c=RT0[Math.min(RT0.length-1,n+1)];let x=c[0]-a[0],z=c[1]-a[1];const g=Math.hypot(x,z)||1;x/=g;z/=g;if(n)L+=Math.hypot(p[0]-a[0],p[1]-a[1]);V.push(p[0]-z*.055,.05,p[1]+x*.055,p[0]+z*.055,.05,p[1]-x*.055);W.push(L,1,L,-1);if(n){const b=(n-1)*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}});const g=new ze;g.setAttribute("position",new Me(V,3));g.setAttribute("uv",new Me(W,2));g.setIndex(I);
const rm=new fe(g,new De({uniforms:o,transparent:!0,depthWrite:!1,side:Yn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vU; varying vec3 vW; void main(){ float d=length(vW-cameraPosition), k=fract((vU.x+abs(vU.y)*.10-uTime*.55)/.42), a=smoothstep(0.,.08,k)*smoothstep(.55,.47,k); a=mix(a,.6,smoothstep(16.,40.,d)); a*=smoothstep(1.,.82,abs(vU.y)); gl_FragColor=vec4(vec3(1.,.76,.30)*.95,a*mix(.72,1.,smoothstep(30.,90.,d))); }"}));rm.renderOrder=-2;rm.frustumCulled=!1;i.add(rm)}

instC(new hr(.01,.016,.13,5).translate(0,.065,0),dark,trees,e?18:30);instC(crownS,crownM,trees,e?34:58);inst(new hr(.01,.018,.15,6).translate(0,.075,0),dark,ptrees);inst(crownG,crownM,ptrees);inst(new Ee(1,1,1),hedge,hedges);inst(new Yo(1,7,5),hedge,bushes);inst(new hr(.004,.004,.12,4).translate(0,.06,0),stone,posts);inst(new hr(.0022,.0022,.095,3).translate(0,.045,0),dark,rails);flowers.forEach((l,k)=>inst(new Yo(1,6,5),new yi({color:["#c4475a","#dfae3c","#c9b6dd"][k],roughness:1,emissive:["#3a0f18","#3d2c0a","#2f2740"][k],emissiveIntensity:.7}),l));
{const V=[],I=[];for(let k=0;k<9;k++){const a=k/9*6.283,c=Math.cos(a),q=Math.sin(a),b=V.length/3;V.push(-q*.012,.4,c*.012,q*.012,.4,-c*.012,c*.1-q*.022,.435,q*.1+c*.022,c*.1+q*.022,.435,q*.1-c*.022,c*.19,.36,q*.19);I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}const g=new ze;g.setAttribute("position",new Me(V,3));g.setIndex(I);g.computeVertexNormals();instC(g,new yi({color:"#3f6a35",roughness:1,side:Yn,emissive:"#16290f",emissiveIntensity:.8}),palms,e?30:52);instC(new hr(.009,.016,.4,6).translate(0,.2,0),stone,palms,e?26:42)}
i.children.filter(q=>q.isGroup).forEach(q=>stat.push(q));stat.forEach(q=>{let r=.8;if(q.geometry){q.geometry.computeBoundingSphere();r=q.geometry.boundingSphere.radius*Math.max(q.scale.x,q.scale.z)}if(q===offPin)return;lod.push({cx:q.position.x,cz:q.position.z,r,far:null,near:[q],range:(r>.55?95:r>.2?46:22)*(e?.7:1)})})}const L={};function N(D,tt,Z,nt=14){const ut=new De({transparent:!0,depthWrite:!1,blending:Si,side:Yn,uniforms:{uA:{value:0}},vertexShader:eu,fragmentShader:"uniform float uA; varying vec2 vU; void main(){ float a=pow(max(1.-vU.y,0.),1.6); gl_FragColor=vec4(vec3(1.,.8,.42), a*uA*0.035); }"}),J=new fe(new hr(.06,.18,nt,12,1,!0).translate(0,nt/2,0),ut);J.position.set(tt,0,Z),i.add(J);const j=new De({transparent:!0,depthWrite:!1,blending:Si,uniforms:{uA:{value:0},uTime:o.uTime},vertexShader:eu,fragmentShader:"uniform float uA; uniform float uTime; varying vec2 vU; void main(){ float d=length(vU-.5)*2.; float r=fract(uTime*0.6); float a=smoothstep(0.06,0.,abs(d-r))*(1.-r) + smoothstep(0.25,0.,d)*0.12; gl_FragColor=vec4(vec3(1.,.8,.42), a*uA*.13); }"}),ft=new fe(new dr(8,8),j);ft.rotation.x=-Math.PI/2,ft.position.set(tt,.1,Z),i.add(ft),L[D]={mats:[ut,j],v:0}}(t.markers||[]).forEach(D=>N(D.id,D.x,D.z,D.h));{const D=e?300:700,tt=Do(11),Z=new Float32Array(D*3);for(let J=0;J<D;J++)Z.set([(tt()-.5)*260,tt()*30,(tt()-.5)*260],J*3);const nt=new ze;nt.setAttribute("position",new Je(Z,3));const ut=new wo(nt,new De({uniforms:o,transparent:!0,depthWrite:!1,blending:Si,vertexShader:"uniform float uTime; varying float vA; void main(){ vec3 p=position; p.y=mod(p.y+uTime*0.4,30.); p.x+=sin(uTime*.2+position.z)*1.5; vA=smoothstep(0.,4.,p.y)*smoothstep(30.,22.,p.y); vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=1.6*(70./-mv.z); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.84,.5, vA*smoothstep(.5,0.,d)*.4); }"}));ut.frustumCulled=!1,i.add(ut)}const B=.078,X=new U(t.house[0],0,t.house[1]),$=new Xr;$.position.copy(X),$.scale.setScalar(B),$.rotation.y=t.houseRot||0,i.add($),i.add(new FS("#c9c2b4","#4a4238",1.5));const q=new VS(13161215,1.1);q.position.set(-40,60,-30),i.add(q);const K=new kS(16761466,0,40*B,1.6);K.position.set(X.x+6*B,7*B,X.z+8*B),i.add(K);const H=new BS(16769712,270*Math.pow(B,1.6),80*B,.55,.5,1.6);H.position.set(X.x-10*B,22*B,X.z+14*B),H.target=$,i.add(H);const at=[],mtl=(q)=>new yi(q),noise=(g,s,n,a)=>{for(let k=0;k<n;k++){const v=Math.random()*255|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(Math.random()*s,Math.random()*s,2,2)}};
const conc=mtl({map:tex(256,(g,s)=>{g.fillStyle="#8c8982";g.fillRect(0,0,s,s);noise(g,s,5e3,.09);g.strokeStyle="rgba(50,48,44,.35)";for(let k=0;k<4;k++){g.beginPath();g.moveTo(0,k*64+.5);g.lineTo(s,k*64+.5);g.stroke()}},.4,.4),roughness:.95}),
brick=mtl({map:tex(256,(g,s)=>{g.fillStyle="#9b9284";g.fillRect(0,0,s,s);for(let b=0;b<16;b++)for(let a=-1;a<8;a++){const q=Math.random();g.fillStyle=`rgb(${138+q*44|0},${64+q*26|0},${42+q*20|0})`;g.fillRect(a*32+(b%2)*16+1.5,b*16+1.5,29,13)}noise(g,s,2500,.08)},.7,.7),roughness:1}),
plast=mtl({map:tex(256,(g,s)=>{g.fillStyle="#e4ddcf";g.fillRect(0,0,s,s);noise(g,s,4e3,.035)},.5,.5),roughness:.9}),white2=mtl({color:"#f1ede4",roughness:.7}),
grey=mtl({color:"#55565a",roughness:.75}),blk=mtl({color:"#17181b",roughness:.45,metalness:.5}),
woodM=mtl({map:tex(256,(g,s)=>{for(let a=0;a<16;a++){const q=Math.random();g.fillStyle=`rgb(${112+q*36|0},${66+q*24|0},${36+q*16|0})`;g.fillRect(a*16,0,16,s);g.fillStyle="rgba(20,10,4,.75)";g.fillRect(a*16,0,2,s);g.strokeStyle="rgba(50,25,10,.25)";for(let k=0;k<5;k++){g.beginPath();g.moveTo(a*16+4+k*2,0);g.bezierCurveTo(a*16+Math.random()*14,80,a*16+Math.random()*14,170,a*16+4+k*2,s);g.stroke()}}},.8,.4),roughness:.6}),
stoneM=mtl({map:tex(256,(g,s)=>{g.fillStyle="#5f574c";g.fillRect(0,0,s,s);for(let b=0;b<13;b++){let a=-Math.random()*40;while(a<s){const w5=26+Math.random()*52,q=Math.random();g.fillStyle=`rgb(${128+q*52|0},${114+q*48|0},${94+q*42|0})`;g.fillRect(a+1,b*20+1,w5-2,18);a+=w5}}noise(g,s,3e3,.07)},.6,.6),roughness:.95}),
paver=mtl({map:tex(256,(g,s)=>{g.fillStyle="#4a4640";g.fillRect(0,0,s,s);for(let a=0;a<4;a++)for(let b=0;b<8;b++){const q=Math.random()*30;g.fillStyle=`rgb(${142+q|0},${134+q|0},${122+q|0})`;g.fillRect(a*64+(b%2)*32+1.5,b*32+1.5,61,29);a===3&&g.fillRect(-32+1.5,b*32+1.5,b%2?61:0,29)}noise(g,s,2e3,.06)},.35,.35),roughness:.95}),
soil=mtl({map:tex(128,(g,s)=>{g.fillStyle="#6b5238";g.fillRect(0,0,s,s);noise(g,s,3e3,.12)},.3,.3),roughness:1}),sandM=mtl({color:"#c2a06a",roughness:1}),rust=mtl({color:"#7a4a2c",roughness:.8,metalness:.4}),bam=mtl({color:"#a98a4e",roughness:.9}),
lawnM=grassT(.45,.45,!0),leaf=new yi({vertexColors:!0,color:"#9fb09a",roughness:1}),
winT=tex(256,(g,s)=>{const r=g.createLinearGradient(0,0,0,s);r.addColorStop(0,"#ffd9a0");r.addColorStop(1,"#c98d4e");g.fillStyle=r;g.fillRect(0,0,s,s);g.fillStyle="#fff1d0";g.beginPath();g.arc(128,54,17,0,7);g.fill();g.fillStyle="#7a4f2c";g.fillRect(70,176,116,30);g.fillRect(78,206,8,50);g.fillRect(170,206,8,50);for(const x0 of[0,204])for(let k=0;k<7;k++){g.fillStyle=k%2?"#d8c3a0":"#bfa680";g.fillRect(x0+k*7.4,0,7.5,s)}},1,1),
glassOff=new Vt("#26333f"),gl=mtl({map:winT,color:glassOff.clone(),roughness:.08,metalness:.35,emissive:"#ffffff",emissiveMap:winT,emissiveIntensity:0}),clear2=mtl({color:"#9fc3cf",roughness:.05,metalness:.2,transparent:!0,opacity:.28}),glow=new Ws({color:new Vt(1.2,.86,.5)});
const uvb=(w6,h,d6)=>{const g=new Ee(w6,h,d6),a=g.attributes.uv,S=[[d6,h],[d6,h],[w6,d6],[w6,d6],[w6,h],[w6,h]];for(let k=0;k<24;k++){const[p,q]=S[k>>2];a.setXY(k,a.getX(k)*p,a.getY(k)*q)}return g.translate(0,h/2,0)};
const add=(g,m,x,y2,z,f,to,mode="y",out=null,ry=0)=>{const q=new fe(g,m);q.position.set(x,y2,z);q.rotation.y=ry;$.add(q);at.push({m:q,from:f,to,mode,out});return q};
const box=(m,x0,x1,y0,y1,z0,z1,f,to,mode,out)=>add(uvb(x1-x0,y1-y0,z1-z0),m,(x0+x1)/2,y0,(z0+z1)/2,f,to,mode,out);
/* a wall with real openings: pieces beside, under and over each one */
const wall3=(ax,p,t7,a0,a1,y0,y1,ops,m,f,to)=>{const pc=(u0,u1,v0,v1,k)=>{if(u1-u0<.02||v1-v0<.02)return;const f2=f+(v0-y0)/(y1-y0)*(to-f)*.5;ax==="x"?box(m,u0,u1,v0,v1,p-t7/2,p+t7/2,f2,to):box(m,p-t7/2,p+t7/2,v0,v1,u0,u1,f2,to)};let c=a0;ops.forEach(([o0,o1,b0,b1])=>{pc(c,o0,y0,y1);pc(o0,o1,y0,b0);pc(o0,o1,b1,y1);c=o1});pc(c,a1,y0,y1)};
const win=(ax,p,[a0,a1,b0,b1],n6,f,to)=>{const w6=a1-a0,h=b1-b0,ca=(a0+a1)/2,g=new Ee(ax==="x"?w6:.04,h,ax==="x"?.04:w6).translate(0,h/2,0);ax==="x"?add(g,gl,ca,b0,p,f,to):add(g,gl,p,b0,ca,f,to);const fr=(u0,u1,v0,v1)=>ax==="x"?box(blk,u0,u1,v0,v1,p-.06,p+.07,f,to):box(blk,p-.07,p+.07,v0,v1,u0,u1,f,to);fr(a0,a1,b0,b0+.06);fr(a0,a1,b1-.06,b1);for(let k=0;k<=n6;k++){const u=a0+(w6-.06)*k/n6;fr(u,u+.06,b0,b1)}};
/* ground */
const ct=new fe(new dr(11.4,14.4),soil);ct.rotation.x=-Math.PI/2;ct.position.y=.3;$.add(ct);{const a=ct.geometry.attributes.uv;for(let k=0;k<4;k++)a.setXY(k,a.getX(k)*11,a.getY(k)*14)}
const Pt=new Td(new Rd(new dr(11,14)),new Xu({color:Qc,transparent:!0,opacity:0}));Pt.rotation.x=-Math.PI/2;Pt.position.y=.36;$.add(Pt);
[[-5.5,-7],[5.5,-7],[5.5,7],[-5.5,7]].forEach(([x,z],k)=>add(new hr(.06,.06,.8,6).translate(0,.4,0),bam,x,.3,z,.01+k*.012,.06+k*.012,"y",[.60,.66]));
/* site works: trenches, earth, sand, bricks, mixer */
for(const z of[-5.4,-1.5,2.2])box(mtl({color:"#3a2b1c",roughness:1}),-4.4,4.4,.302,.33,z-.4,z+.4,.05,.10,"xz",[.20,.24]);
for(const x of[-4,-.9,1.5,4])for(const z of[-5.4,-1.5,2.2])box(conc,x-.38,x+.38,.31,.47,z-.38,z+.38,.10,.17);
add(new hr(0,1.1,.75,9).translate(0,.375,0),soil,-4.6,.3,5.6,.05,.12,"s",[.60,.66]);add(new hr(0,.95,.6,10).translate(0,.3,0),sandM,3.9,.3,5.7,.10,.17,"s",[.60,.66]);
for(let k=0;k<3;k++)box(brick,1.0+k*.12,2.5-k*.12,.3+k*.22,.52+k*.22,5.2,5.95,.12+k*.02,.2+k*.02,"y",[.58,.64]);
{const g=add(new hr(.34,.26,.62,12).translate(0,.31,0),mtl({color:"#b5762a",roughness:.6}),-.9,.62,6,.14,.19,"s",[.60,.65]);g.rotation.z=.6;box(blk,-1.3,-.6,.3,.72,5.85,6.15,.14,.19,"y",[.60,.65])}
const PL=.55,S1=2.85,F2=3.08,RF=5.35,RT=5.6;
box(conc,-4.25,4.25,.3,PL,-5.65,2.45,.17,.25);box(conc,-4.3,-.45,.3,.42,2.45,5,.19,.25);
/* frame: columns with starter bars, slabs */
const CX=[-4,-.9,1.5,4],CZ=[-5.4,-1.5,2.2];let n8=0;for(const x of CX)for(const z of CZ){const f=.25+n8++*.003;box(conc,x-.15,x+.15,PL,S1,z-.15,z+.15,f,f+.045);box(conc,x-.14,x+.14,F2,RF,z-.14,z+.14,f+.10,f+.145);for(const a of[-.08,.08])for(const b of[-.08,.08]){add(new hr(.014,.014,.55,4).translate(0,.275,0),rust,x+a,S1,z+b,f+.01,f+.05,"y",[f+.10,f+.12]);add(new hr(.014,.014,.4,4).translate(0,.2,0),rust,x+a,RF,z+b,f+.11,f+.15,"y",[.47,.50])}}
for(const x of[-4.05,-.75])box(conc,x-.15,x+.15,.42,S1,4.55,4.85,.27,.32);
box(conc,-4.35,4.35,S1,F2,-5.75,2.5,.325,.365,"xz");box(conc,-4.45,-.45,S1,F2,2.5,5.05,.335,.37,"xz");box(conc,1.3,4.45,S1,F2,2.5,3.5,.335,.37,"xz");
box(conc,-4.4,4.4,RF,RT,-5.75,2.6,.425,.46,"xz");box(conc,-4.45,-.45,RF,RT,2.6,5.1,.43,.465,"xz");
/* shuttering props and bamboo scaffold, struck before finishing */
for(let a=-3.4;a<4;a+=1.35)for(let b=-4.6;b<2;b+=1.5)add(new hr(.035,.035,2.3,5).translate(0,1.15,0),bam,a,PL,b,.315,.335,"y",[.40,.43]);
{const L=[];for(let k=0;k<8;k++)L.push([-4.6+k*1.32,5.35]);L.forEach(([x,z])=>add(new hr(.04,.045,6.2,5).translate(0,3.1,0),bam,x,.3,z,.37,.42,"y",[.63,.68]));for(const h of[1.5,2.9,4.3,5.8])box(bam,-4.8,4.9,h,h+.06,5.32,5.38,.39,.44,"xz",[.63,.68]);for(const h of[2.95,4.35])box(woodM,-4.7,4.8,h,h+.05,5.0,5.32,.40,.45,"xz",[.63,.68])}
/* openings */
const G1=[-3.7,-1.2,PL,2.55],GD=[-.2,1.05,PL,2.6],GW=[1.75,3.75,.95,2.5],U1=[-3.85,-1.0,3.45,5.0],U2=[1.75,3.75,F2,5.0],SW=[[-4.6,-3.4,1.1,2.4],[-.9,.6,1.1,2.4]],SU=[[-4.4,-3.2,3.7,4.9],[-1,.8,3.5,4.9]],BW=[[-3.2,-1.8,1.2,2.4],[1.6,3.2,1.2,2.4]],BU=[[-3.2,-1.6,3.6,4.9],[1.4,3.2,3.6,4.9]];
const shell=(m,t7,e7,f,to)=>{const g=to-f;wall3("x",2.3+e7,t7,-4.2-e7,4.2+e7,PL,S1,[G1,GD,GW],m,f,f+g*.5);wall3("x",-5.55-e7,t7,-4.2-e7,4.2+e7,PL,S1,BW,m,f,f+g*.5);wall3("z",-4.15-e7,t7,-5.5,2.3,PL,S1,SW,m,f+g*.1,f+g*.55);wall3("z",4.15+e7,t7,-5.5,2.3,PL,S1,SW,m,f+g*.1,f+g*.55);
wall3("x",2.3+e7,t7,-.5,4.2+e7,F2,RF,[U2],m,f+g*.45,f+g*.9);wall3("x",4.85+e7,t7,-4.3-e7,-.55+e7,F2,RF,[U1],m,f+g*.45,f+g*.95);wall3("z",-4.2-e7,t7,-5.5,4.85,F2,RF,SU,m,f+g*.5,to);wall3("z",-.6+e7,t7,2.3,4.85,F2,RF,[],m,f+g*.5,to);wall3("z",4.15+e7,t7,-5.5,2.3,F2,RF,SU,m,f+g*.5,to);wall3("x",-5.55-e7,t7,-4.2-e7,4.2+e7,F2,RF,BU,m,f+g*.5,to)};
shell(brick,.2,0,.39,.50);box(brick,-.4,1.5,RT,7.2,-3.1,-.2,.46,.51);shell(plast,.26,.02,.52,.62);box(plast,-.44,1.54,RT,7.24,-3.14,-.16,.56,.63);
/* finishing: parapets, frames, cladding */
for(const[a,b,c,q]of[[-4.45,4.45,-5.8,-5.6],[-4.45,-4.25,-5.6,5.1],[4.25,4.45,-5.6,2.6],[-.65,4.45,2.42,2.6]])box(white2,a,b,RT,RT+.42,c,q,.57,.64);
box(white2,-4.62,-.38,RF-.02,RT+.46,4.98,5.2,.60,.66);box(white2,-4.62,-.38,S1-.06,F2+.12,4.98,5.2,.59,.65);box(white2,-4.62,-4.38,S1-.06,RT+.46,4.2,5.2,.60,.66);box(white2,-.60,-.38,S1-.06,RT+.46,4.2,5.2,.60,.66);
box(stoneM,3.95,4.5,PL-.2,RT+.42,2.4,3.6,.61,.68);box(stoneM,-4.35,-3.75,.42,S1,4.4,5,.61,.67);box(stoneM,-1.0,-.45,.42,S1,4.4,5,.61,.67);
box(woodM,-.5,-.22,PL,6.35,2.4,3.0,.62,.69);box(woodM,1.07,1.35,PL,6.35,2.4,3.0,.62,.69);box(woodM,-.5,1.35,6.05,6.35,2.4,3.0,.64,.70);box(woodM,1.62,1.75,F2,5.3,2.44,2.5,.64,.7);box(woodM,-4.3,-.5,S1-.09,S1-.03,2.5,4.95,.63,.69,"xz");
box(grey,1.3,3.95,S1-.04,F2+.03,2.5,3.56,.61,.66,"xz");
/* glazing */
win("x",2.36,G1,3,.66,.72);win("x",2.36,GW,2,.665,.725);win("x",4.92,U1,3,.67,.73);win("x",2.36,U2,3,.675,.735);win("x",2.62,[-.22,1.07,2.75,6.05],2,.68,.745);[[-4.2],[4.2]].forEach(([p])=>{SW.forEach(q=>win("z",p,q,1,.68,.73));SU.forEach(q=>win("z",p,q,1,.685,.735))});BW.concat(BU).forEach(q=>win("x",-5.6,q,1,.68,.73));
box(woodM,-.15,.98,PL,2.55,2.5,2.62,.70,.75);box(glow,.78,.82,1.2,1.9,2.62,2.65,.74,.76);
/* balcony and terrace glass, pergola, tank, solar */
box(clear2,1.4,3.95,F2+.03,F2+.72,3.48,3.52,.72,.77);box(blk,1.4,3.95,F2+.72,F2+.77,3.46,3.54,.72,.77);
for(let k=0;k<8;k++)box(woodM,2.0,4.2,7.0,7.12,-4.6+k*.55,-4.5+k*.55,.70+k*.004,.75+k*.004);for(const x of[2.1,4.1])for(const z of[-4.5,-.7])box(blk,x-.05,x+.05,RT,7.0,z-.05,z+.05,.69,.73);
add(new hr(.42,.42,.85,18).translate(0,.425,0),mtl({color:"#2f5f8a",roughness:.6}),.9,7.24,-2.5,.70,.75);
const sol=mtl({map:tex(128,(g,s)=>{g.fillStyle="#0c1a38";g.fillRect(0,0,s,s);g.strokeStyle="#5d79a8";for(let k=0;k<=4;k++){g.strokeRect(k*32,0,.6,s);g.strokeRect(0,k*32,s,.6)}},1,1),roughness:.25,metalness:.5});for(let k=0;k<3;k++){const q=add(new Ee(1,.05,1.7),sol,-3.4+k*1.08,6.15,-3.9,.74+k*.01,.78+k*.01,"s");q.rotation.x=.32}
/* boundary, gate, drive, garden */
for(const[a,b,c,q]of[[-5.5,-5.32,-7,7],[5.32,5.5,-7,7],[-5.5,5.5,-7,-6.82],[.1,5.5,6.82,7]])box(plast,a,b,.3,1.75,c,q,.66,.73);box(white2,.1,5.55,1.75,1.85,6.76,7.06,.72,.75);box(stoneM,1.5,3.6,.3,1.75,6.99,7.05,.72,.76);
for(const x of[-5.1,-.05]){box(stoneM,x-.25,x+.25,.3,2.05,6.7,7.15,.69,.75);box(glow,x-.13,x+.13,2.05,2.25,6.8,7.05,.88,.90)}
for(let k=0;k<9;k++)box(blk,-4.85,-.3,.42+k*.165,.53+k*.165,6.88,6.95,.75+k*.003,.79+k*.003,"xz");box(blk,-4.85,-4.75,.36,1.85,6.86,6.97,.75,.79);box(blk,-2.62,-2.52,.36,1.85,6.86,6.97,.75,.79);box(blk,-.4,-.3,.36,1.85,6.86,6.97,.75,.79);
box(paver,-5.3,-.2,.305,.4,2.5,6.8,.74,.80,"xz");box(paver,-.2,1.4,.305,.4,2.9,4.2,.75,.81,"xz");box(paver,-5.3,-4.3,.305,.38,-6.8,2.5,.75,.81,"xz");box(white2,-.3,1.3,.4,.5,2.5,3.3,.72,.77,"xz");
box(lawnM,-.18,5.3,.305,.39,4.2,6.8,.78,.86,"xz");box(lawnM,1.42,5.3,.305,.39,2.5,4.2,.78,.86,"xz");box(paver,-5.6,5.6,.300,.33,7.05,7.7,.74,.80,"xz");
const tr=(x,z,s,f)=>{add(new hr(.05,.08,1.3*s,6).translate(0,.65*s,0),bam,x,.36,z,f,f+.05);add(crownG,leaf,x,.36,z,f+.02,f+.08,"s").userData.k=s*8.2};tr(4.75,5.7,.82,.80);tr(4.7,-6.2,1,.80);tr(-4.8,-6.1,.9,.81);
for(let k=0;k<11;k++)add(new Yo(.24,9,7),leaf,.45+k*.47,.5,6.5,.82+k*.004,.87+k*.004,"s");for(let k=0;k<6;k++)add(new Yo(.13,8,6),mtl({color:["#d8505f","#f0c04a","#e9e4ef"][k%3],roughness:1}),1.7+k*.36,.48,2.85,.85+k*.004,.89+k*.004,"s");
for(const[x,z]of[[1.0,4.6],[3.2,4.5],[5,4.6]]){add(new hr(.03,.03,.4,6).translate(0,.2,0),blk,x,.38,z,.84,.87);add(new Yo(.07,8,6),glow,x,.8,z,.86,.89,"s")}
/* a car in the porch */
{const cm=mtl({color:"#c9ccd0",roughness:.25,metalness:.6}),cz=3.55,f=.90,e8=.96;box(cm,-3.25,-1.75,.58,1.02,cz-1.45,cz+1.55,f,e8,"s");box(blk,-3.12,-1.88,1.02,1.42,cz-.95,cz+.75,f,e8,"s");box(cm,-3.08,-1.92,1.42,1.46,cz-.8,cz+.5,f,e8,"s");for(const x of[-3.22,-1.78])for(const z of[-.92,1.0]){const q=add(new hr(.24,.24,.16,14),blk,x,.63,cz+z,f,e8,"s");q.rotation.z=Math.PI/2}for(const x of[-3.0,-2.0])box(glow,x-.13,x+.13,.78,.88,cz+1.55,cz+1.58,.94,.96,"s")}
/* gold drawing lines: only the massing, so the build stays readable */
const Gt=new Xu({color:"#e8cf86",transparent:!0,opacity:0});[[-4.25,4.25,PL,S1,-5.65,2.45],[-4.35,4.35,F2,RF,-5.75,2.5],[-4.45,-.45,S1,RT,2.5,5.05],[-.5,1.35,PL,6.35,2.4,3],[-.44,1.54,RT,7.24,-3.14,-.16],[-5.5,5.5,.3,1.75,-7,7]].forEach(([a,b,c,q,m,n7])=>{const l=new Td(new Rd(new Ee(b-a,q-c,n7-m)),Gt);l.position.set((a+b)/2,(c+q)/2,(m+n7)/2);$.add(l)});
let jt=-1;const Xt=D=>1-Math.pow(1-D,3),litA=new Vt("#ffffff");
function Bt(D){Pt.material.opacity=Math.min(1,D/.05)*(D>.7?Math.max(0,1-(D-.7)/.08):1);Gt.opacity=Math.min(.6,D/.08)*(D>.5?Math.max(0,1-(D-.5)/.16):1);
at.forEach(({m,from,to,mode,out})=>{let J=Xt(Lo.clamp((D-from)/(to-from),0,1));if(out)J*=1-Lo.smoothstep(D,out[0],out[1]);const j=Math.max(J,1e-4),k=m.userData.k||1;mode==="y"?m.scale.set(1,j,1):mode==="s"?m.scale.setScalar(j*k):m.scale.set(j,1,j);m.visible=J>.001});
const l=Lo.smoothstep(D,.80,.97);gl.emissiveIntensity=l*.85;gl.color.copy(glassOff).lerp(litA,l*.35);K.intensity=l*70*Math.pow(B,1.6)}Bt(0);
const F=new NE(n);F.addPass(new FE(i,s));const de=new uo(new At(innerWidth/2,innerHeight/2),.34,.45,.92);F.addPass(de),F.addPass(new zE);const Ot={p:s.position.clone(),t:new U,shift:0};let k=0;const Ct=new U,ne=new At,Lt=new At;addEventListener("pointermove",D=>ne.set(D.clientX/innerWidth-.5,D.clientY/innerHeight-.5));let A=null;function T(){n.setSize(innerWidth,innerHeight,!1),F.setSize(innerWidth,innerHeight),de.resolution.set(innerWidth/2,innerHeight/2),s.aspect=innerWidth/innerHeight,s.fov=innerWidth<760?50:38,s.updateProjectionMatrix()}addEventListener("resize",T);const tagBox=document.createElement("div");tagBox.id="tags";tagBox.setAttribute("aria-hidden","true");document.body.appendChild(tagBox);
const tagL=[{n:"Mars office",x:10.8,z:11.25,c:"13 Commercial, Tulip Overseas",off:1},{n:"Second entrance",x:4.1,z:114.5,c:"From Multan Road"},{n:"Main gate",x:80.6,z:48.4,c:"From Multan Road"},...[["3rd floor","1.30 Cr",.636],["2nd floor","1.25 Cr",.447],["1st floor","1.25 Cr",.262],["Ground floor","1.35 Cr",.084]].map(([n,c,y])=>{const[x,z]=THQ(523.7,10);return{n,c,x,z,y:y+.02,th:1}}),{n:"Townhouse Residences",c:"2 bed from 1.25 Cr",x:THQ(560,740)[0],z:THQ(560,740)[1],y:1.5,tn:1},...RATES].filter(r=>r.x!=null).map(r=>{const el=document.createElement("div");el.className=r.off?"rtag otag":r.th?"rtag ttag":"rtag";el.innerHTML=`<b>${r.n}</b><span>${r.a?"5 Marla "+r.a:r.c}</span><i></i>`;tagBox.appendChild(el);return{r,el,v:new U(r.x,r.y||(r.off?1.5:1.1),r.z),w:0,h:0,on:!1}}),tv=new U,tourEl=document.querySelector("#map");let tagF=0;
function stepTags(){edgeL.visible=!/^th/.test(A||"");if(tagF%6===0){const cp=s.position;for(const c of lod){const nr=c.range||(e?14:26),n=Math.hypot(c.cx-cp.x,c.cz-cp.z,cp.y)-c.r<nr;if(n!==c.on){c.on=n;c.far&&(c.far.visible=!n);c.near.forEach(q=>q.visible=n)}}$.visible=cp.distanceTo(X)<30}const hero=scrollY<innerHeight*.7&&innerWidth>999,live=hero||A!==null&&tourEl.getBoundingClientRect().bottom>innerHeight*.5,pk=Math.max(.42,s.position.distanceTo(offPin.position)/11);offPin.scale.setScalar(pk);offPin.position.y=.88+Math.sin(o.uTime.value*2.2)*.03*pk;offPin.rotation.y=o.uTime.value*.8;tagL[0].v.y=offPin.position.y+.45*pk;tagBox.classList.toggle("on",live);tagBox.classList.toggle("hero-t",hero);if(!live){tagF++;return}const full=tagF++%6===0,cr=full&&document.querySelector(hero?'.hero h1 .ln:last-child .li':`[data-stop="${A}"] .card`)?.getBoundingClientRect();
const L=[];for(const g of tagL){tv.copy(g.v).project(s);g.sx=(tv.x*.5+.5)*innerWidth;g.sy=(-tv.y*.5+.5)*innerHeight;g.ds=g.r.off?0:g.v.distanceTo(s.position);g.vis=tv.z<1&&(g.r.th?A==="th2"&&(s.position.x-g.v.x)*-.4695+(s.position.z-g.v.z)*.8829>1.6:!/^th/.test(A||"")||g.r.tn&&A==="th1"&&s.position.z<-20)&&(!hero||g.r.off)&&g.ds<(A==="north"||A==="west"?140:52);if(full&&!g.w){g.w=g.el.offsetWidth;g.h=g.el.offsetHeight}g.el.style.transform=`translate(${g.sx.toFixed(1)}px,${g.sy.toFixed(1)}px) ${hero?'translate(20px,-88%)':'translate(-50%,-100%)'}`;hero&&!g.r.off&&g.el.classList.remove('on');L.push(g)}
if(!full)return;L.sort((a,b)=>a.ds-b.ds);const used=[];if(cr)used.push([cr.left,cr.top,cr.right,cr.bottom]);let n=0;for(const g of L){const b=hero?[g.sx+12,g.sy-g.h,g.sx+g.w+28,g.sy+8]:[g.sx-g.w/2-8,g.sy-g.h-(g.r.th?0:8),g.sx+g.w/2+8,g.sy+(g.r.th?0:4)],ok=g.vis&&n<(innerWidth<760?4:9)&&b[0]>0&&b[2]<innerWidth&&b[1]>84&&b[3]<innerHeight-10&&used.every(q=>b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3]);if(ok){used.push(b);n++}g.el.classList.toggle("on",!!ok)}}
let qT=0,qN=0,qS=0,qR=n.getPixelRatio();const V=new fm,rt=new U;function it(){requestAnimationFrame(it);const D=Math.min(V.getDelta(),.05);o.uTime.value=V.elapsedTime,S(D),Lt.lerp(ne,1-Math.pow(.001,D));const tt=1-Math.pow(.02,D);s.position.lerp(Ot.p,tt),Ct.lerp(Ot.t,tt);const Z=Math.min(s.position.distanceTo(Ct)*.03,3);rt.subVectors(Ct,s.position).cross(s.up).normalize(),s.position.addScaledVector(rt,Lt.x*Z),s.position.y-=Lt.y*Z*.6,s.lookAt(Ct),s.position.addScaledVector(rt,-Lt.x*Z),s.position.y+=Lt.y*Z*.6,k+=(Ot.shift-k)*tt;const nt=innerWidth<1e3;Math.abs(k)>.002?s.setViewOffset(innerWidth,innerHeight,nt?0:-k*innerWidth,nt?Math.abs(k)*innerHeight:0,innerWidth,innerHeight):s.clearViewOffset();for(const[ut,J]of Object.entries(L))J.v+=((ut===A?1:0)-J.v)*(1-Math.pow(.05,D)),J.mats.forEach(j=>{j.uniforms.uA.value=J.v});stepTags();qT+=D;if(++qN===50){if(qT/50>.03&&qR>.8&&qS++>0){qR=Math.max(.8,qR*.8);n.setPixelRatio(qR);F.setPixelRatio&&F.setPixelRatio(qR);T()}qN=0;qT=0}F.render()}return{HOUSE_POS:X,HS:B,start(){V.start(),it()},setRise(D){o.uRise.value=D},setActive(D){A=D},setBuild(D){Math.abs(D-jt)>5e-4&&(jt=D,Bt(D))},setCam(D,tt,Z=0){Ot.p.copy(D),Ot.t.copy(tt),Ot.shift=innerWidth<1e3?Z?.2:0:Z},snap(){s.position.copy(Ot.p),Ct.copy(Ot.t),k=Ot.shift}}}Le.registerPlugin(te);const Be=(r,t=document)=>t.querySelector(r),ln=(r,t=document)=>[...t.querySelectorAll(r)],sa=matchMedia("(prefers-reduced-motion: reduce)").matches,Xn=r=>String(r).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);Be("#stopList").innerHTML=ya.map((r,t)=>`
  <article class="stop" data-stop="${r.id}">
    <div class="card">
      <div class="card-top"><span class="idx">${String(t+1).padStart(2,"0")} / ${String(ya.length).padStart(2,"0")}</span><span class="kind">${Xn(r.kicker)}</span></div>
      <h3>${Xn(r.title)}</h3>
      ${r.text?`<p>${Xn(r.text)}</p>`:""}
      ${r.tab?`<ul class="srates">${r.tab.map(q=>`<li><b>${Xn(q[0])}</b><span>${Xn(q[1])}</span><em>${Xn(q[2])}</em></li>`).join("")}</ul><div class="thcta"><a class="btn btn-gold" href="tel:+923037144462"><span>Call for Townhouses<b>0303 7144462</b></span></a><a class="more" href="https://wa.me/923037144462" data-lead="townhouse">WhatsApp <i>→</i></a></div><p class="thn">Artist's impression. Price and availability are confirmed at booking.</p>`:""}
      ${r.rates?`<ul class="srates">${r.rates.map(n=>{const q=RATES.find(v=>v.n===n);return`<li><b>${Xn(q.n)}</b><span>${q.a?"5 Marla, "+(q.src==="dev"?"developer price":q.src==="mars"?"Mars price":"market range"):q.c.split(" ").slice(0,2).join(" ")+", developer price"}</span><em>${Xn(q.a||q.c.split(" ").slice(2).join(" "))}</em></li>`}).join("")}</ul>`:""}
      ${r.id==="mars"?'<p class="acts"><a class="more" href="https://www.google.com/maps/dir/?api=1&destination=31.4567843,74.1908515" target="_blank" rel="noopener">Get directions <i>→</i></a><a class="more" href="https://wa.me/923037144462" target="_blank" rel="noopener">WhatsApp <i>→</i></a></p>':""}
    </div>
  </article>`).join("");Be("#blockGrid").innerHTML=z_.map(r=>`
  <article class="bcard tilt reveal">
    <div class="card-top"><span class="kind">${Xn(r.kind)}</span><span class="pin">Mars offer</span></div>
    <h3>${Xn(r.name)}</h3>
    <p class="tag">${Xn(r.tag)}</p>
    <p>${Xn(r.line)}</p>
    <dl><div><dt>${r.id==="prestige"?"From":"Price"}</dt><dd>${Rl(r.from)}</dd></div>${r.start?`<div><dt>Plots start from</dt><dd>${Rl(r.start)}</dd></div>`:""}<div><dt>Sizes</dt><dd>${Xn(r.sizes)}</dd></div></dl>
    <a href="#visit" class="more" data-pick="${Xn(r.name)}">Ask about ${Xn(r.name.split(" ")[0])} <i>→</i></a>
  </article>`).join("");Be("#fBlock").insertAdjacentHTML("beforeend","<option>Townhouse Residences</option>"+z_.map(r=>`<option>${Xn(r.name)}</option>`).join(""));ln("[data-pick]").forEach(r=>r.addEventListener("click",()=>{Be("#fBlock").value=r.dataset.pick}));ln(".split").forEach(r=>{r.innerHTML=r.innerHTML.split(/<br\s*\/?>/i).map(t=>`<span class="ln"><span class="li">${t}</span></span>`).join("")});ln(".split-words").forEach(r=>{r.innerHTML=r.textContent.trim().split(/\s+/).map(t=>`<span class="w">${Xn(t)}</span>`).join(" ")});let pn=null;async function HE(r){const t=await fetch("./pvc.json"),e=+t.headers.get("content-length")||78e4,n=t.body.getReader(),i=[];let s=0;for(;;){const{done:o,value:a}=await n.read();if(o)break;i.push(a),s+=a.length,r(Math.min(s/e,1))}return JSON.parse(await new Blob(i).text())}const oa=sa?null:new RE({duration:1.15,smoothWheel:!0});oa&&(oa.on("scroll",te.update),Le.ticker.add(r=>oa.raf(r*1e3)),Le.ticker.lagSmoothing(0));ln('a[href^="#"]').forEach(r=>r.addEventListener("click",t=>{const e=r.getAttribute("href"),n=e==="#top"?document.body:Be(e);n&&(t.preventDefault(),YE(),oa?oa.scrollTo(n,{offset:e==="#top"?0:-10,duration:1.8}):n.scrollIntoView())}));const si=(r,t,e)=>new U(r,t,e),VE=ya.map((r,t)=>r.cams?{sh:t%2?-.2:.2,th:1,k:r.cams.map(q=>({p:si(...q.c),t:si(...q.t),sh:t%2?-.2:.2}))}:({p:si(r.x+Math.sin(r.a)*r.R,r.H,r.z+Math.cos(r.a)*r.R),t:si(r.x,.6,r.z),sh:t%2?-.2:.2})),nu={hero:{p:si(150,130,190),t:si(5,0,-8),sh:.18},manifesto:{p:si(120,30,110),t:si(30,2,5),sh:0},plans:{p:si(-150,190,160),t:si(0,0,0),sh:0}};let gi=[];function _f(){const r=(e,n=.5)=>e.getBoundingClientRect().top+scrollY+e.offsetHeight*n-innerHeight/2;gi=[{y:0,cam:nu.hero},{y:r(Be(".manifesto")),cam:nu.manifesto}],ln(".stop").forEach((e,n)=>{const v=VE[n];v.k?(()=>{const f=ya[n].fly,y0=f?gi.at(-1).y:r(e,.22),y1=f?r(e):r(e,.84),K=f?[gi.at(-1).cam,...v.k]:v.k,w=[0];K.forEach((c,q)=>{q&&w.push(w[q-1]+Math.pow(c.p.distanceTo(K[q-1].p),.55)+1.9*c.t.clone().sub(c.p).angleTo(K[q-1].t.clone().sub(K[q-1].p)))});v.k.forEach((c,q)=>{const j=f?q+1:q;gi.push({y:y0+(y1-y0)*w[j]/w.at(-1),cam:c,block:ya[n].id,th:1,orb:f||q>0})})})():gi.push({y:r(e),cam:v,block:ya[n].id})});const t=Be("#build");gi.push({y:t.getBoundingClientRect().top+scrollY,cam:"build",build:0}),gi.push({y:t.getBoundingClientRect().top+scrollY+t.offsetHeight-innerHeight,cam:"build",build:1}),gi.push({y:r(Be("#plans"),0),cam:nu.plans})}const iu=r=>{const t=pn.HOUSE_POS,e=pn.HS,n=-.85+r*1.25,i=(29-r*2.5)*e*(innerWidth<1e3?1.42:1);return{p:si(t.x+Math.sin(n)*i,(12.5-r*5.2)*e*(innerWidth<1e3?1.35:1),t.z+Math.cos(n)*i),t:si(t.x,2.7*e,t.z),sh:.21}},GE=r=>r*r*r*(r*(r*6-15)+10),ru=si(0,0,0),yp=si(0,0,0);function WE(r){if(!gi.length)return;let t=0;for(;t<gi.length-1&&r>gi[t+1].y;)t++;const e=gi[t],n=gi[Math.min(t+1,gi.length-1)],i=e===n?0:Lo.clamp((r-e.y)/(n.y-e.y),0,1),s=e.cam==="build"?iu(e.build):e.cam;if(e.cam==="build"&&n.cam==="build"){const a=iu(i);pn.setCam(a.p,a.t,a.sh),pn.setBuild(i)}else if(n.orb){const h=(P0,P1,P2,P3,k,out)=>{const u=k*k,q=u*k,f=j=>.5*((2*P1[j])+(P2[j]-P0[j])*k+(2*P0[j]-5*P1[j]+4*P2[j]-P3[j])*u+(3*P1[j]-P0[j]-3*P2[j]+P3[j])*q);out.set(f("x"),f("y"),f("z"))},A0=(e.orb?gi[t-1]:e).cam,A3=(gi[t+2]&&gi[t+2].orb?gi[t+2]:n).cam;h(A0.p,e.cam.p,n.cam.p,A3.p,i,ru);h(A0.t,e.cam.t,n.cam.t,A3.t,i,yp);pn.setCam(ru,yp,(e.cam.sh||0)+((n.cam.sh||0)-(e.cam.sh||0))*i);pn.setBuild(0)}else{const a=n.cam==="build"?iu(n.build):n.cam,l=GE(i);ru.copy(s.p).lerp(a.p,l),yp.copy(s.t).lerp(a.t,l);const c=s.p.distanceTo(a.p);ru.y+=Math.sin(l*Math.PI)*Math.min(c*.25,22),pn.setCam(ru,yp,(s.sh||0)+((a.sh||0)-(s.sh||0))*l),pn.setBuild(e.cam==="build"?1:0),n.cam==="build"&&e.cam!=="build"&&pn.setBuild(0)}const o=i<.5?e:n;pn.setActive(o.block??null)}function ec(){const r=scrollY;pn&&WE(r);const t=document.documentElement.scrollHeight-innerHeight;Be(".progress i").style.transform=`scaleX(${t>0?r/t:0})`,document.body.classList.toggle("scrolled",r>40)}addEventListener("scroll",ec,{passive:!0});const Sp=ln(".steps li");te.create({trigger:"#build",start:"top top",end:"bottom bottom",onUpdate:r=>{const t=r.progress;Be("#bpct").textContent=Math.round(t*100);const e=Math.min(3,Math.floor(t*4));Sp.forEach((n,i)=>n.classList.toggle("on",i===e)),Sp.forEach((n,i)=>n.classList.toggle("done",i<e))}});function XE(){ln(".split").filter(r=>!r.closest(".hero")).forEach(r=>{Le.from(ln(".li",r),{yPercent:110,rotate:3,duration:1.2,ease:"expo.out",stagger:.09,scrollTrigger:{trigger:r,start:"top 85%"}})}),ln(".reveal").filter(r=>!r.closest(".hero")).forEach(r=>{Le.from(r,{y:40,opacity:0,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:r,start:"top 90%"}})}),ln(".split-words").forEach(r=>{Le.fromTo(ln(".w",r),{opacity:.12},{opacity:1,stagger:.05,ease:"none",scrollTrigger:{trigger:r,start:"top 75%",end:"bottom 45%",scrub:!0}})}),ln(".stop .card").forEach(r=>{Le.fromTo(r,{y:80,opacity:0,rotateX:-12},{y:0,opacity:1,rotateX:0,ease:"power3.out",scrollTrigger:{trigger:r,start:"top 92%",end:"top 55%",scrub:.6}}),Le.to(r,{y:-60,opacity:0,ease:"power2.in",scrollTrigger:{trigger:r,start:"bottom 35%",end:"bottom 5%",scrub:.6}})}),Le.to(".hero-in",{yPercent:-25,opacity:0,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:!0}}),Le.to(".hero-facts, .scroll-cue",{opacity:0,ease:"none",scrollTrigger:{trigger:".hero",start:"20% top",end:"60% top",scrub:!0}}),Le.to(".mq",{xPercent:-50,ease:"none",scrollTrigger:{trigger:".marquee",start:"top bottom",end:"bottom top",scrub:1}}),Le.fromTo(".foot-word",{yPercent:40,opacity:0},{yPercent:0,opacity:1,ease:"power3.out",scrollTrigger:{trigger:".foot",start:"top 95%",end:"bottom bottom",scrub:1}})}function H_(r){const t=yh.find(s=>s.id===r)||yh[0];ln("#calcTabs button").forEach(s=>s.setAttribute("aria-selected",s.dataset.id===t.id));const e=(s,o)=>{Be(s).textContent=o};e("#cTotal",Rl(t.total)),e("#cNote",t.note),e("#cBook",Rl(t.book)),e("#cInst",Rl(t.inst)),e("#cCount",`${t.n} quarterly`),e("#cPoss",t.poss);const n=[{l:"Booking",v:t.book,k:"b"},...Array.from({length:t.n},(s,o)=>({l:`Q${o+1}`,v:t.inst,k:"q"}))];let i=0;Be("#cLine").innerHTML=n.map((s,o)=>{i+=s.v;const a=t.possAt>=0&&o===t.possAt;return`<div class="seg ${s.k}${a?" poss":""}" style="flex:${s.v}"><i></i><span>${s.l}</span>${a?"<em>Possession</em>":""}<small>${Math.round(i/t.total*100)}%</small></div>`}).join(""),Le.fromTo("#cLine .seg i",{scaleX:0},{scaleX:1,duration:.9,ease:"expo.out",stagger:.05}),Le.fromTo("#cTotal",{opacity:0,y:12},{opacity:1,y:0,duration:.6,ease:"expo.out"})}Be("#calcTabs").innerHTML=yh.map(r=>`<button role="tab" data-id="${r.id}">${Xn(r.label)}</button>`).join("");ln("#calcTabs button").forEach(r=>r.addEventListener("click",()=>H_(r.dataset.id)));H_("to5");const Sh=Be(".menu"),Th=Be(".drawer");function YE(){Th.hidden=!0,Sh.setAttribute("aria-expanded","false"),document.body.classList.remove("menu-open")}Sh.addEventListener("click",()=>{const r=Th.hidden;Th.hidden=!r,Sh.setAttribute("aria-expanded",String(r)),document.body.classList.toggle("menu-open",r)});if(matchMedia("(pointer:fine)").matches&&!sa){const r=Be("#cursor"),t={x:innerWidth/2,y:innerHeight/2},e=Le.quickTo(r,"x",{duration:.35,ease:"power3"}),n=Le.quickTo(r,"y",{duration:.35,ease:"power3"});addEventListener("pointermove",i=>{t.x=i.clientX,t.y=i.clientY,e(t.x),n(t.y)}),ln("a, button, select, input").forEach(i=>{i.addEventListener("pointerenter",()=>r.classList.add("big")),i.addEventListener("pointerleave",()=>r.classList.remove("big"))}),ln(".magnetic").forEach(i=>{const s=i.firstElementChild;i.addEventListener("pointermove",o=>{const a=i.getBoundingClientRect(),l=o.clientX-a.left-a.width/2,c=o.clientY-a.top-a.height/2;Le.to(i,{x:l*.25,y:c*.35,duration:.5,ease:"power3"}),s&&Le.to(s,{x:l*.12,y:c*.15,duration:.5,ease:"power3"})}),i.addEventListener("pointerleave",()=>{Le.to([i,s],{x:0,y:0,duration:.8,ease:"elastic.out(1,.4)"})})}),ln(".tilt, .stop .card").forEach(i=>{i.addEventListener("pointermove",s=>{const o=i.getBoundingClientRect(),a=(s.clientX-o.left)/o.width-.5,l=(s.clientY-o.top)/o.height-.5;Le.to(i,{rotateY:a*10,rotateX:-l*10,duration:.6,ease:"power3",transformPerspective:900}),i.style.setProperty("--mx",`${(a+.5)*100}%`),i.style.setProperty("--my",`${(l+.5)*100}%`)}),i.addEventListener("pointerleave",()=>Le.to(i,{rotateY:0,rotateX:0,duration:1,ease:"elastic.out(1,.5)"}))})}else Be("#cursor").remove();pn&&te.create({trigger:".solid",start:"top top",end:"bottom top",onToggle:r=>{document.body.classList.toggle("in-solid",r.isActive)}});async function qE(){const r={v:0},t={v:0},e=()=>{Be("#ldn").textContent=Math.round(r.v),Be(".ld-bar i").style.transform=`scaleX(${r.v/100})`};try{const i=await HE(s=>Le.to(r,{v:s*90,duration:.3,overwrite:!0,onUpdate:e}));i.markers=ya.map(s=>({id:s.id,x:s.x,z:s.z,h:s.id==="north"||s.id==="west"?26:7})),pn=kE(Be("#gl"),i)}catch(i){document.body.classList.add("no-gl"),console.warn("3D unavailable",i)}_f(),ec(),pn&&(pn.snap(),pn.start()),Le.timeline().to(r,{v:100,duration:sa?.2:.6,ease:"power2.out",overwrite:!0,onUpdate:e}).to("#loader",{yPercent:-100,duration:sa?.2:1.1,ease:"expo.inOut"}).add(()=>{Be("#loader").remove(),document.body.classList.add("ready"),sa&&pn&&pn.setRise(1.6)},">-0.2").to(t,{v:1.6,duration:sa?.1:3.2,ease:"power2.out",onUpdate:()=>pn&&pn.setRise(t.v)},"-=0.9").from(".hero .li",{yPercent:115,rotate:3,duration:1.4,ease:"expo.out",stagger:.12},"-=3.0").from(".hero .reveal, .nav",{y:30,opacity:0,duration:1.2,ease:"expo.out",stagger:.1},"-=2.4"),XE(),te.refresh()}document.fonts.ready.then(()=>requestAnimationFrame(qE));te.addEventListener("refresh",()=>{_f(),ec()});addEventListener("resize",()=>{_f(),ec()});

/* rate board, plus vanilla takes on React Bits effects (reactbits.dev, David Haz, MIT + Commons Clause): CountUp, ShinyText, StarBorder, ClickSpark, AnimatedList */
{const cells=[["a","5 Marla"],["b","10 Marla"],["k","1 Kanal"]],full=v=>"Rs "+v.toLocaleString("en-US"),
row=(r,n,td)=>`<tr><td><span class="rn">${String(n+1).padStart(2,"0")}</span><b>${Xn(r.n)}</b><small>${Xn(r.at)}</small></td>${td}</tr>`;
const COM=[["The Boulevard","5 Marla",75e6,"25% down 18,750,000, then 4 quarterly installments of 14,062,500"],["The Boulevard","8 Marla",16e7,"25% down 40,000,000, then 4 quarterly installments of 30,000,000"],["The Walk","5 Marla",3e7,"On cash"],["The Walk","10 Marla",85e6,"On cash"],["The Walk II","10 Marla",12e7,"On cash"],["Broadway Commercial","8 Marla",6e7,"On-ground, ready for possession. Limited time offer"],["Tulip Commercial","5 Marla",25e6,"On cash"],["Tulip Overseas Commercial","4 Marla",22e6,"On cash. Limited inventory"]];
Be("#rateRows").innerHTML=RATES.filter(r=>r.src==="dev").map((r,n)=>row(r,n,cells.map(([k,l])=>`<td data-l="${l}">${r.v[k]?Rl(r.v[k]).slice(3)+`<small>${full(r.v[k])}</small>`:"–"}</td>`).join("")+`<td class="tm" data-l="Terms">${Xn(r.tm)}</td>`)).join("");
Be("#mktRows").innerHTML=RATES.filter(r=>r.a&&!r.src).map((r,n)=>row(r,n,cells.slice(0,2).map(([k,l])=>`<td data-l="${l}">${r[k]||"–"}</td>`).join(""))).join("");
Be("#comRows").innerHTML=COM.map(([n,z,p,t])=>`<li><b>${n}, ${z}</b><span>${full(p)}<br>${t}</span><em>${Rl(p).slice(3)}</em></li>`).join("");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});ln("#rateRows tr,#mktRows tr,#comRows li").forEach(e=>io.observe(e));
if(!sa){const f=ln(".hero-facts b");f.forEach(b=>{const m=b.textContent.match(/\d+/);if(!m)return;const T=b.textContent,o={v:0};Le.to(o,{v:+m[0],duration:1.6,delay:1.4,ease:"power3.out",onUpdate:()=>b.textContent=T.replace(m[0],Math.round(o.v)),onComplete:()=>b.textContent=T})});
addEventListener("click",e=>{const g=document.createElement("div");g.className="spark";g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";g.innerHTML=Array.from({length:8},(_,k)=>`<i style="--r:${k*45}deg"></i>`).join("");document.body.appendChild(g);setTimeout(()=>g.remove(),500)})}
_f();te.refresh()}

/* office hours in Lahore time, offer expiry */
{const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",weekday:"short",hour:"2-digit",hourCycle:"h23"}).formatToParts(new Date).map(q=>[q.type,q.value])),h=+p.hour,fri=p.weekday==="Fri",op=!fri&&h>=10&&h<19;ln("[data-open]").forEach(e=>{e.textContent=fri?"Friday: please call first":op?"Open now, until 7 PM":h<10?"Closed now, opens 10 AM":"Closed now";e.classList.toggle("yes",op)});
if(Date.now()>Date.parse("2027-01-01T23:59:59+05:00"))ln("[data-until]").forEach(e=>e.remove());
const m=Be(".omap");m&&new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){m.classList.add("go");ob.disconnect()}}),{threshold:.25}).observe(m)}
