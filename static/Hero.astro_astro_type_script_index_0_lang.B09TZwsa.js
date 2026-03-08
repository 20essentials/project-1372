function Ct(t){if(!(typeof window>"u")){var e=document.createElement("style");return e.setAttribute("type","text/css"),e.innerHTML=t,document.head.appendChild(e),t}}function Q(t,e){var i=t.__state.conversionName.toString(),n=Math.round(t.r),r=Math.round(t.g),a=Math.round(t.b),u=t.a,l=Math.round(t.h),c=t.s.toFixed(1),h=t.v.toFixed(1);if(e||i==="THREE_CHAR_HEX"||i==="SIX_CHAR_HEX"){for(var m=t.hex.toString(16);m.length<6;)m="0"+m;return"#"+m}else{if(i==="CSS_RGB")return"rgb("+n+","+r+","+a+")";if(i==="CSS_RGBA")return"rgba("+n+","+r+","+a+","+u+")";if(i==="HEX")return"0x"+t.hex.toString(16);if(i==="RGB_ARRAY")return"["+n+","+r+","+a+"]";if(i==="RGBA_ARRAY")return"["+n+","+r+","+a+","+u+"]";if(i==="RGB_OBJ")return"{r:"+n+",g:"+r+",b:"+a+"}";if(i==="RGBA_OBJ")return"{r:"+n+",g:"+r+",b:"+a+",a:"+u+"}";if(i==="HSV_OBJ")return"{h:"+l+",s:"+c+",v:"+h+"}";if(i==="HSVA_OBJ")return"{h:"+l+",s:"+c+",v:"+h+",a:"+u+"}"}return"unknown format"}var Ye=Array.prototype.forEach,te=Array.prototype.slice,d={BREAK:{},extend:function(e){return this.each(te.call(arguments,1),function(i){var n=this.isObject(i)?Object.keys(i):[];n.forEach(function(r){this.isUndefined(i[r])||(e[r]=i[r])}.bind(this))},this),e},defaults:function(e){return this.each(te.call(arguments,1),function(i){var n=this.isObject(i)?Object.keys(i):[];n.forEach(function(r){this.isUndefined(e[r])&&(e[r]=i[r])}.bind(this))},this),e},compose:function(){var e=te.call(arguments);return function(){for(var i=te.call(arguments),n=e.length-1;n>=0;n--)i=[e[n].apply(this,i)];return i[0]}},each:function(e,i,n){if(e){if(Ye&&e.forEach&&e.forEach===Ye)e.forEach(i,n);else if(e.length===e.length+0){var r=void 0,a=void 0;for(r=0,a=e.length;r<a;r++)if(r in e&&i.call(n,e[r],r)===this.BREAK)return}else for(var u in e)if(i.call(n,e[u],u)===this.BREAK)return}},defer:function(e){setTimeout(e,0)},debounce:function(e,i,n){var r=void 0;return function(){var a=this,u=arguments;function l(){r=null,n||e.apply(a,u)}var c=n||!r;clearTimeout(r),r=setTimeout(l,i),c&&e.apply(a,u)}},toArray:function(e){return e.toArray?e.toArray():te.call(e)},isUndefined:function(e){return e===void 0},isNull:function(e){return e===null},isNaN:function(t){function e(i){return t.apply(this,arguments)}return e.toString=function(){return t.toString()},e}(function(t){return isNaN(t)}),isArray:Array.isArray||function(t){return t.constructor===Array},isObject:function(e){return e===Object(e)},isNumber:function(e){return e===e+0},isString:function(e){return e===e+""},isBoolean:function(e){return e===!1||e===!0},isFunction:function(e){return e instanceof Function}},Dt=[{litmus:d.isString,conversions:{THREE_CHAR_HEX:{read:function(e){var i=e.match(/^#([A-F0-9])([A-F0-9])([A-F0-9])$/i);return i===null?!1:{space:"HEX",hex:parseInt("0x"+i[1].toString()+i[1].toString()+i[2].toString()+i[2].toString()+i[3].toString()+i[3].toString(),0)}},write:Q},SIX_CHAR_HEX:{read:function(e){var i=e.match(/^#([A-F0-9]{6})$/i);return i===null?!1:{space:"HEX",hex:parseInt("0x"+i[1].toString(),0)}},write:Q},CSS_RGB:{read:function(e){var i=e.match(/^rgb\(\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*\)/);return i===null?!1:{space:"RGB",r:parseFloat(i[1]),g:parseFloat(i[2]),b:parseFloat(i[3])}},write:Q},CSS_RGBA:{read:function(e){var i=e.match(/^rgba\(\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*\)/);return i===null?!1:{space:"RGB",r:parseFloat(i[1]),g:parseFloat(i[2]),b:parseFloat(i[3]),a:parseFloat(i[4])}},write:Q}}},{litmus:d.isNumber,conversions:{HEX:{read:function(e){return{space:"HEX",hex:e,conversionName:"HEX"}},write:function(e){return e.hex}}}},{litmus:d.isArray,conversions:{RGB_ARRAY:{read:function(e){return e.length!==3?!1:{space:"RGB",r:e[0],g:e[1],b:e[2]}},write:function(e){return[e.r,e.g,e.b]}},RGBA_ARRAY:{read:function(e){return e.length!==4?!1:{space:"RGB",r:e[0],g:e[1],b:e[2],a:e[3]}},write:function(e){return[e.r,e.g,e.b,e.a]}}}},{litmus:d.isObject,conversions:{RGBA_OBJ:{read:function(e){return d.isNumber(e.r)&&d.isNumber(e.g)&&d.isNumber(e.b)&&d.isNumber(e.a)?{space:"RGB",r:e.r,g:e.g,b:e.b,a:e.a}:!1},write:function(e){return{r:e.r,g:e.g,b:e.b,a:e.a}}},RGB_OBJ:{read:function(e){return d.isNumber(e.r)&&d.isNumber(e.g)&&d.isNumber(e.b)?{space:"RGB",r:e.r,g:e.g,b:e.b}:!1},write:function(e){return{r:e.r,g:e.g,b:e.b}}},HSVA_OBJ:{read:function(e){return d.isNumber(e.h)&&d.isNumber(e.s)&&d.isNumber(e.v)&&d.isNumber(e.a)?{space:"HSV",h:e.h,s:e.s,v:e.v,a:e.a}:!1},write:function(e){return{h:e.h,s:e.s,v:e.v,a:e.a}}},HSV_OBJ:{read:function(e){return d.isNumber(e.h)&&d.isNumber(e.s)&&d.isNumber(e.v)?{space:"HSV",h:e.h,s:e.s,v:e.v}:!1},write:function(e){return{h:e.h,s:e.s,v:e.v}}}}}],ie=void 0,de=void 0,Le=function(){de=!1;var e=arguments.length>1?d.toArray(arguments):arguments[0];return d.each(Dt,function(i){if(i.litmus(e))return d.each(i.conversions,function(n,r){if(ie=n.read(e),de===!1&&ie!==!1)return de=ie,ie.conversionName=r,ie.conversion=n,d.BREAK}),d.BREAK}),de},$e=void 0,be={hsv_to_rgb:function(e,i,n){var r=Math.floor(e/60)%6,a=e/60-Math.floor(e/60),u=n*(1-i),l=n*(1-a*i),c=n*(1-(1-a)*i),h=[[n,c,u],[l,n,u],[u,n,c],[u,l,n],[c,u,n],[n,u,l]][r];return{r:h[0]*255,g:h[1]*255,b:h[2]*255}},rgb_to_hsv:function(e,i,n){var r=Math.min(e,i,n),a=Math.max(e,i,n),u=a-r,l=void 0,c=void 0;if(a!==0)c=u/a;else return{h:NaN,s:0,v:0};return e===a?l=(i-n)/u:i===a?l=2+(n-e)/u:l=4+(e-i)/u,l/=6,l<0&&(l+=1),{h:l*360,s:c,v:a/255}},rgb_to_hex:function(e,i,n){var r=this.hex_with_component(0,2,e);return r=this.hex_with_component(r,1,i),r=this.hex_with_component(r,0,n),r},component_from_hex:function(e,i){return e>>i*8&255},hex_with_component:function(e,i,n){return n<<($e=i*8)|e&~(255<<$e)}},Ot=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},B=function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")},N=function(){function t(e,i){for(var n=0;n<i.length;n++){var r=i[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(e,i,n){return i&&t(e.prototype,i),n&&t(e,n),e}}(),G=function t(e,i,n){e===null&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,i);if(r===void 0){var a=Object.getPrototypeOf(e);return a===null?void 0:t(a,i,n)}else{if("value"in r)return r.value;var u=r.get;return u===void 0?void 0:u.call(n)}},X=function(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)},V=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e&&(typeof e=="object"||typeof e=="function")?e:t},w=function(){function t(){if(B(this,t),this.__state=Le.apply(this,arguments),this.__state===!1)throw new Error("Failed to interpret color arguments");this.__state.a=this.__state.a||1}return N(t,[{key:"toString",value:function(){return Q(this)}},{key:"toHexString",value:function(){return Q(this,!0)}},{key:"toOriginal",value:function(){return this.__state.conversion.write(this)}}]),t}();function Me(t,e,i){Object.defineProperty(t,e,{get:function(){return this.__state.space==="RGB"?this.__state[e]:(w.recalculateRGB(this,e,i),this.__state[e])},set:function(r){this.__state.space!=="RGB"&&(w.recalculateRGB(this,e,i),this.__state.space="RGB"),this.__state[e]=r}})}function He(t,e){Object.defineProperty(t,e,{get:function(){return this.__state.space==="HSV"?this.__state[e]:(w.recalculateHSV(this),this.__state[e])},set:function(n){this.__state.space!=="HSV"&&(w.recalculateHSV(this),this.__state.space="HSV"),this.__state[e]=n}})}w.recalculateRGB=function(t,e,i){if(t.__state.space==="HEX")t.__state[e]=be.component_from_hex(t.__state.hex,i);else if(t.__state.space==="HSV")d.extend(t.__state,be.hsv_to_rgb(t.__state.h,t.__state.s,t.__state.v));else throw new Error("Corrupted color state")};w.recalculateHSV=function(t){var e=be.rgb_to_hsv(t.r,t.g,t.b);d.extend(t.__state,{s:e.s,v:e.v}),d.isNaN(e.h)?d.isUndefined(t.__state.h)&&(t.__state.h=0):t.__state.h=e.h};w.COMPONENTS=["r","g","b","h","s","v","hex","a"];Me(w.prototype,"r",2);Me(w.prototype,"g",1);Me(w.prototype,"b",0);He(w.prototype,"h");He(w.prototype,"s");He(w.prototype,"v");Object.defineProperty(w.prototype,"a",{get:function(){return this.__state.a},set:function(e){this.__state.a=e}});Object.defineProperty(w.prototype,"hex",{get:function(){return this.__state.space!=="HEX"&&(this.__state.hex=be.rgb_to_hex(this.r,this.g,this.b),this.__state.space="HEX"),this.__state.hex},set:function(e){this.__state.space="HEX",this.__state.hex=e}});var K=function(){function t(e,i){B(this,t),this.initialValue=e[i],this.domElement=document.createElement("div"),this.object=e,this.property=i,this.__onChange=void 0,this.__onFinishChange=void 0}return N(t,[{key:"onChange",value:function(i){return this.__onChange=i,this}},{key:"onFinishChange",value:function(i){return this.__onFinishChange=i,this}},{key:"setValue",value:function(i){return this.object[this.property]=i,this.__onChange&&this.__onChange.call(this,i),this.updateDisplay(),this}},{key:"getValue",value:function(){return this.object[this.property]}},{key:"updateDisplay",value:function(){return this}},{key:"isModified",value:function(){return this.initialValue!==this.getValue()}}]),t}(),Lt={HTMLEvents:["change"],MouseEvents:["click","mousemove","mousedown","mouseup","mouseover"],KeyboardEvents:["keydown"]},lt={};d.each(Lt,function(t,e){d.each(t,function(i){lt[i]=e})});var Ft=/(\d+(\.\d+)?)px/;function P(t){if(t==="0"||d.isUndefined(t))return 0;var e=t.match(Ft);return d.isNull(e)?0:parseFloat(e[1])}var s={makeSelectable:function(e,i){e===void 0||e.style===void 0||(e.onselectstart=i?function(){return!1}:function(){},e.style.MozUserSelect=i?"auto":"none",e.style.KhtmlUserSelect=i?"auto":"none",e.unselectable=i?"on":"off")},makeFullscreen:function(e,i,n){var r=n,a=i;d.isUndefined(a)&&(a=!0),d.isUndefined(r)&&(r=!0),e.style.position="absolute",a&&(e.style.left=0,e.style.right=0),r&&(e.style.top=0,e.style.bottom=0)},fakeEvent:function(e,i,n,r){var a=n||{},u=lt[i];if(!u)throw new Error("Event type "+i+" not supported.");var l=document.createEvent(u);switch(u){case"MouseEvents":{var c=a.x||a.clientX||0,h=a.y||a.clientY||0;l.initMouseEvent(i,a.bubbles||!1,a.cancelable||!0,window,a.clickCount||1,0,0,c,h,!1,!1,!1,!1,0,null);break}case"KeyboardEvents":{var m=l.initKeyboardEvent||l.initKeyEvent;d.defaults(a,{cancelable:!0,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,keyCode:void 0,charCode:void 0}),m(i,a.bubbles||!1,a.cancelable,window,a.ctrlKey,a.altKey,a.shiftKey,a.metaKey,a.keyCode,a.charCode);break}default:{l.initEvent(i,a.bubbles||!1,a.cancelable||!0);break}}d.defaults(l,r),e.dispatchEvent(l)},bind:function(e,i,n,r){var a=r||!1;return e.addEventListener?e.addEventListener(i,n,a):e.attachEvent&&e.attachEvent("on"+i,n),s},unbind:function(e,i,n,r){var a=r||!1;return e.removeEventListener?e.removeEventListener(i,n,a):e.detachEvent&&e.detachEvent("on"+i,n),s},addClass:function(e,i){if(e.className===void 0)e.className=i;else if(e.className!==i){var n=e.className.split(/ +/);n.indexOf(i)===-1&&(n.push(i),e.className=n.join(" ").replace(/^\s+/,"").replace(/\s+$/,""))}return s},removeClass:function(e,i){if(i)if(e.className===i)e.removeAttribute("class");else{var n=e.className.split(/ +/),r=n.indexOf(i);r!==-1&&(n.splice(r,1),e.className=n.join(" "))}else e.className=void 0;return s},hasClass:function(e,i){return new RegExp("(?:^|\\s+)"+i+"(?:\\s+|$)").test(e.className)||!1},getWidth:function(e){var i=getComputedStyle(e);return P(i["border-left-width"])+P(i["border-right-width"])+P(i["padding-left"])+P(i["padding-right"])+P(i.width)},getHeight:function(e){var i=getComputedStyle(e);return P(i["border-top-width"])+P(i["border-bottom-width"])+P(i["padding-top"])+P(i["padding-bottom"])+P(i.height)},getOffset:function(e){var i=e,n={left:0,top:0};if(i.offsetParent)do n.left+=i.offsetLeft,n.top+=i.offsetTop,i=i.offsetParent;while(i);return n},isActive:function(e){return e===document.activeElement&&(e.type||e.href)}},dt=function(t){X(e,t);function e(i,n){B(this,e);var r=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n)),a=r;r.__prev=r.getValue(),r.__checkbox=document.createElement("input"),r.__checkbox.setAttribute("type","checkbox");function u(){a.setValue(!a.__prev)}return s.bind(r.__checkbox,"change",u,!1),r.domElement.appendChild(r.__checkbox),r.updateDisplay(),r}return N(e,[{key:"setValue",value:function(n){var r=G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"setValue",this).call(this,n);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),this.__prev=this.getValue(),r}},{key:"updateDisplay",value:function(){return this.getValue()===!0?(this.__checkbox.setAttribute("checked","checked"),this.__checkbox.checked=!0,this.__prev=!0):(this.__checkbox.checked=!1,this.__prev=!1),G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"updateDisplay",this).call(this)}}]),e}(K),Ut=function(t){X(e,t);function e(i,n,r){B(this,e);var a=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n)),u=r,l=a;if(a.__select=document.createElement("select"),d.isArray(u)){var c={};d.each(u,function(h){c[h]=h}),u=c}return d.each(u,function(h,m){var _=document.createElement("option");_.innerHTML=m,_.setAttribute("value",h),l.__select.appendChild(_)}),a.updateDisplay(),s.bind(a.__select,"change",function(){var h=this.options[this.selectedIndex].value;l.setValue(h)}),a.domElement.appendChild(a.__select),a}return N(e,[{key:"setValue",value:function(n){var r=G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"setValue",this).call(this,n);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),r}},{key:"updateDisplay",value:function(){return s.isActive(this.__select)?this:(this.__select.value=this.getValue(),G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"updateDisplay",this).call(this))}}]),e}(K),Bt=function(t){X(e,t);function e(i,n){B(this,e);var r=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n)),a=r;function u(){a.setValue(a.__input.value)}function l(){a.__onFinishChange&&a.__onFinishChange.call(a,a.getValue())}return r.__input=document.createElement("input"),r.__input.setAttribute("type","text"),s.bind(r.__input,"keyup",u),s.bind(r.__input,"change",u),s.bind(r.__input,"blur",l),s.bind(r.__input,"keydown",function(c){c.keyCode===13&&this.blur()}),r.updateDisplay(),r.domElement.appendChild(r.__input),r}return N(e,[{key:"updateDisplay",value:function(){return s.isActive(this.__input)||(this.__input.value=this.getValue()),G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"updateDisplay",this).call(this)}}]),e}(K);function We(t){var e=t.toString();return e.indexOf(".")>-1?e.length-e.indexOf(".")-1:0}var ct=function(t){X(e,t);function e(i,n,r){B(this,e);var a=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n)),u=r||{};return a.__min=u.min,a.__max=u.max,a.__step=u.step,d.isUndefined(a.__step)?a.initialValue===0?a.__impliedStep=1:a.__impliedStep=Math.pow(10,Math.floor(Math.log(Math.abs(a.initialValue))/Math.LN10))/10:a.__impliedStep=a.__step,a.__precision=We(a.__impliedStep),a}return N(e,[{key:"setValue",value:function(n){var r=n;return this.__min!==void 0&&r<this.__min?r=this.__min:this.__max!==void 0&&r>this.__max&&(r=this.__max),this.__step!==void 0&&r%this.__step!==0&&(r=Math.round(r/this.__step)*this.__step),G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"setValue",this).call(this,r)}},{key:"min",value:function(n){return this.__min=n,this}},{key:"max",value:function(n){return this.__max=n,this}},{key:"step",value:function(n){return this.__step=n,this.__impliedStep=n,this.__precision=We(n),this}}]),e}(K);function Nt(t,e){var i=Math.pow(10,e);return Math.round(t*i)/i}var xe=function(t){X(e,t);function e(i,n,r){B(this,e);var a=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n,r));a.__truncationSuspended=!1;var u=a,l=void 0;function c(){var S=parseFloat(u.__input.value);d.isNaN(S)||u.setValue(S)}function h(){u.__onFinishChange&&u.__onFinishChange.call(u,u.getValue())}function m(){h()}function _(S){var v=l-S.clientY;u.setValue(u.getValue()+v*u.__impliedStep),l=S.clientY}function g(){s.unbind(window,"mousemove",_),s.unbind(window,"mouseup",g),h()}function O(S){s.bind(window,"mousemove",_),s.bind(window,"mouseup",g),l=S.clientY}return a.__input=document.createElement("input"),a.__input.setAttribute("type","text"),s.bind(a.__input,"change",c),s.bind(a.__input,"blur",m),s.bind(a.__input,"mousedown",O),s.bind(a.__input,"keydown",function(S){S.keyCode===13&&(u.__truncationSuspended=!0,this.blur(),u.__truncationSuspended=!1,h())}),a.updateDisplay(),a.domElement.appendChild(a.__input),a}return N(e,[{key:"updateDisplay",value:function(){return this.__input.value=this.__truncationSuspended?this.getValue():Nt(this.getValue(),this.__precision),G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"updateDisplay",this).call(this)}}]),e}(ct);function Ke(t,e,i,n,r){return n+(r-n)*((t-e)/(i-e))}var Fe=function(t){X(e,t);function e(i,n,r,a,u){B(this,e);var l=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n,{min:r,max:a,step:u})),c=l;l.__background=document.createElement("div"),l.__foreground=document.createElement("div"),s.bind(l.__background,"mousedown",h),s.bind(l.__background,"touchstart",g),s.addClass(l.__background,"slider"),s.addClass(l.__foreground,"slider-fg");function h(v){document.activeElement.blur(),s.bind(window,"mousemove",m),s.bind(window,"mouseup",_),m(v)}function m(v){v.preventDefault();var D=c.__background.getBoundingClientRect();return c.setValue(Ke(v.clientX,D.left,D.right,c.__min,c.__max)),!1}function _(){s.unbind(window,"mousemove",m),s.unbind(window,"mouseup",_),c.__onFinishChange&&c.__onFinishChange.call(c,c.getValue())}function g(v){v.touches.length===1&&(s.bind(window,"touchmove",O),s.bind(window,"touchend",S),O(v))}function O(v){var D=v.touches[0].clientX,Y=c.__background.getBoundingClientRect();c.setValue(Ke(D,Y.left,Y.right,c.__min,c.__max))}function S(){s.unbind(window,"touchmove",O),s.unbind(window,"touchend",S),c.__onFinishChange&&c.__onFinishChange.call(c,c.getValue())}return l.updateDisplay(),l.__background.appendChild(l.__foreground),l.domElement.appendChild(l.__background),l}return N(e,[{key:"updateDisplay",value:function(){var n=(this.getValue()-this.__min)/(this.__max-this.__min);return this.__foreground.style.width=n*100+"%",G(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"updateDisplay",this).call(this)}}]),e}(ct),ft=function(t){X(e,t);function e(i,n,r){B(this,e);var a=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n)),u=a;return a.__button=document.createElement("div"),a.__button.innerHTML=r===void 0?"Fire":r,s.bind(a.__button,"click",function(l){return l.preventDefault(),u.fire(),!1}),s.addClass(a.__button,"button"),a.domElement.appendChild(a.__button),a}return N(e,[{key:"fire",value:function(){this.__onChange&&this.__onChange.call(this),this.getValue().call(this.object),this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue())}}]),e}(K),Ue=function(t){X(e,t);function e(i,n){B(this,e);var r=V(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,i,n));r.__color=new w(r.getValue()),r.__temp=new w(0);var a=r;r.domElement=document.createElement("div"),s.makeSelectable(r.domElement,!1),r.__selector=document.createElement("div"),r.__selector.className="selector",r.__saturation_field=document.createElement("div"),r.__saturation_field.className="saturation-field",r.__field_knob=document.createElement("div"),r.__field_knob.className="field-knob",r.__field_knob_border="2px solid ",r.__hue_knob=document.createElement("div"),r.__hue_knob.className="hue-knob",r.__hue_field=document.createElement("div"),r.__hue_field.className="hue-field",r.__input=document.createElement("input"),r.__input.type="text",r.__input_textShadow="0 1px 1px ",s.bind(r.__input,"keydown",function(v){v.keyCode===13&&_.call(this)}),s.bind(r.__input,"blur",_),s.bind(r.__selector,"mousedown",function(){s.addClass(this,"drag").bind(window,"mouseup",function(){s.removeClass(a.__selector,"drag")})}),s.bind(r.__selector,"touchstart",function(){s.addClass(this,"drag").bind(window,"touchend",function(){s.removeClass(a.__selector,"drag")})});var u=document.createElement("div");d.extend(r.__selector.style,{width:"122px",height:"102px",padding:"3px",backgroundColor:"#222",boxShadow:"0px 1px 3px rgba(0,0,0,0.3)"}),d.extend(r.__field_knob.style,{position:"absolute",width:"12px",height:"12px",border:r.__field_knob_border+(r.__color.v<.5?"#fff":"#000"),boxShadow:"0px 1px 3px rgba(0,0,0,0.5)",borderRadius:"12px",zIndex:1}),d.extend(r.__hue_knob.style,{position:"absolute",width:"15px",height:"2px",borderRight:"4px solid #fff",zIndex:1}),d.extend(r.__saturation_field.style,{width:"100px",height:"100px",border:"1px solid #555",marginRight:"3px",display:"inline-block",cursor:"pointer"}),d.extend(u.style,{width:"100%",height:"100%",background:"none"}),je(u,"top","rgba(0,0,0,0)","#000"),d.extend(r.__hue_field.style,{width:"15px",height:"100px",border:"1px solid #555",cursor:"ns-resize",position:"absolute",top:"3px",right:"3px"}),kt(r.__hue_field),d.extend(r.__input.style,{outline:"none",textAlign:"center",color:"#fff",border:0,fontWeight:"bold",textShadow:r.__input_textShadow+"rgba(0,0,0,0.7)"}),s.bind(r.__saturation_field,"mousedown",l),s.bind(r.__saturation_field,"touchstart",l),s.bind(r.__field_knob,"mousedown",l),s.bind(r.__field_knob,"touchstart",l),s.bind(r.__hue_field,"mousedown",c),s.bind(r.__hue_field,"touchstart",c);function l(v){O(v),s.bind(window,"mousemove",O),s.bind(window,"touchmove",O),s.bind(window,"mouseup",h),s.bind(window,"touchend",h)}function c(v){S(v),s.bind(window,"mousemove",S),s.bind(window,"touchmove",S),s.bind(window,"mouseup",m),s.bind(window,"touchend",m)}function h(){s.unbind(window,"mousemove",O),s.unbind(window,"touchmove",O),s.unbind(window,"mouseup",h),s.unbind(window,"touchend",h),g()}function m(){s.unbind(window,"mousemove",S),s.unbind(window,"touchmove",S),s.unbind(window,"mouseup",m),s.unbind(window,"touchend",m),g()}function _(){var v=Le(this.value);v!==!1?(a.__color.__state=v,a.setValue(a.__color.toOriginal())):this.value=a.__color.toString()}function g(){a.__onFinishChange&&a.__onFinishChange.call(a,a.__color.toOriginal())}r.__saturation_field.appendChild(u),r.__selector.appendChild(r.__field_knob),r.__selector.appendChild(r.__saturation_field),r.__selector.appendChild(r.__hue_field),r.__hue_field.appendChild(r.__hue_knob),r.domElement.appendChild(r.__input),r.domElement.appendChild(r.__selector),r.updateDisplay();function O(v){v.type.indexOf("touch")===-1&&v.preventDefault();var D=a.__saturation_field.getBoundingClientRect(),Y=v.touches&&v.touches[0]||v,Te=Y.clientX,$=Y.clientY,Z=(Te-D.left)/(D.right-D.left),ee=1-($-D.top)/(D.bottom-D.top);return ee>1?ee=1:ee<0&&(ee=0),Z>1?Z=1:Z<0&&(Z=0),a.__color.v=ee,a.__color.s=Z,a.setValue(a.__color.toOriginal()),!1}function S(v){v.type.indexOf("touch")===-1&&v.preventDefault();var D=a.__hue_field.getBoundingClientRect(),Y=v.touches&&v.touches[0]||v,Te=Y.clientY,$=1-(Te-D.top)/(D.bottom-D.top);return $>1?$=1:$<0&&($=0),a.__color.h=$*360,a.setValue(a.__color.toOriginal()),!1}return r}return N(e,[{key:"updateDisplay",value:function(){var n=Le(this.getValue());if(n!==!1){var r=!1;d.each(w.COMPONENTS,function(l){if(!d.isUndefined(n[l])&&!d.isUndefined(this.__color.__state[l])&&n[l]!==this.__color.__state[l])return r=!0,{}},this),r&&d.extend(this.__color.__state,n)}d.extend(this.__temp.__state,this.__color.__state),this.__temp.a=1;var a=this.__color.v<.5||this.__color.s>.5?255:0,u=255-a;d.extend(this.__field_knob.style,{marginLeft:100*this.__color.s-7+"px",marginTop:100*(1-this.__color.v)-7+"px",backgroundColor:this.__temp.toHexString(),border:this.__field_knob_border+"rgb("+a+","+a+","+a+")"}),this.__hue_knob.style.marginTop=(1-this.__color.h/360)*100+"px",this.__temp.s=1,this.__temp.v=1,je(this.__saturation_field,"left","#fff",this.__temp.toHexString()),this.__input.value=this.__color.toString(),d.extend(this.__input.style,{backgroundColor:this.__color.toHexString(),color:"rgb("+a+","+a+","+a+")",textShadow:this.__input_textShadow+"rgba("+u+","+u+","+u+",.7)"})}}]),e}(K),Pt=["-moz-","-o-","-webkit-","-ms-",""];function je(t,e,i,n){t.style.background="",d.each(Pt,function(r){t.style.cssText+="background: "+r+"linear-gradient("+e+", "+i+" 0%, "+n+" 100%); "})}function kt(t){t.style.background="",t.style.cssText+="background: -moz-linear-gradient(top,  #ff0000 0%, #ff00ff 17%, #0000ff 34%, #00ffff 50%, #00ff00 67%, #ffff00 84%, #ff0000 100%);",t.style.cssText+="background: -webkit-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",t.style.cssText+="background: -o-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",t.style.cssText+="background: -ms-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",t.style.cssText+="background: linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);"}var It={load:function(e,i){var n=i||document,r=n.createElement("link");r.type="text/css",r.rel="stylesheet",r.href=e,n.getElementsByTagName("head")[0].appendChild(r)},inject:function(e,i){var n=i||document,r=document.createElement("style");r.type="text/css",r.innerHTML=e;var a=n.getElementsByTagName("head")[0];try{a.appendChild(r)}catch{}}},Mt=`<div id="dg-save" class="dg dialogue">

  Here's the new load parameter for your <code>GUI</code>'s constructor:

  <textarea id="dg-new-constructor"></textarea>

  <div id="dg-save-locally">

    <input id="dg-local-storage" type="checkbox"/> Automatically save
    values to <code>localStorage</code> on exit.

    <div id="dg-local-explain">The values saved to <code>localStorage</code> will
      override those passed to <code>dat.GUI</code>'s constructor. This makes it
      easier to work incrementally, but <code>localStorage</code> is fragile,
      and your friends may not see the same values you do.

    </div>

  </div>

</div>`,Ht=function(e,i){var n=e[i];return d.isArray(arguments[2])||d.isObject(arguments[2])?new Ut(e,i,arguments[2]):d.isNumber(n)?d.isNumber(arguments[2])&&d.isNumber(arguments[3])?d.isNumber(arguments[4])?new Fe(e,i,arguments[2],arguments[3],arguments[4]):new Fe(e,i,arguments[2],arguments[3]):d.isNumber(arguments[4])?new xe(e,i,{min:arguments[2],max:arguments[3],step:arguments[4]}):new xe(e,i,{min:arguments[2],max:arguments[3]}):d.isString(n)?new Bt(e,i):d.isFunction(n)?new ft(e,i,""):d.isBoolean(n)?new dt(e,i):null};function zt(t){setTimeout(t,1e3/60)}var Gt=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.oRequestAnimationFrame||window.msRequestAnimationFrame||zt,Xt=function(){function t(){B(this,t),this.backgroundElement=document.createElement("div"),d.extend(this.backgroundElement.style,{backgroundColor:"rgba(0,0,0,0.8)",top:0,left:0,display:"none",zIndex:"1000",opacity:0,WebkitTransition:"opacity 0.2s linear",transition:"opacity 0.2s linear"}),s.makeFullscreen(this.backgroundElement),this.backgroundElement.style.position="fixed",this.domElement=document.createElement("div"),d.extend(this.domElement.style,{position:"fixed",display:"none",zIndex:"1001",opacity:0,WebkitTransition:"-webkit-transform 0.2s ease-out, opacity 0.2s linear",transition:"transform 0.2s ease-out, opacity 0.2s linear"}),document.body.appendChild(this.backgroundElement),document.body.appendChild(this.domElement);var e=this;s.bind(this.backgroundElement,"click",function(){e.hide()})}return N(t,[{key:"show",value:function(){var i=this;this.backgroundElement.style.display="block",this.domElement.style.display="block",this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)",this.layout(),d.defer(function(){i.backgroundElement.style.opacity=1,i.domElement.style.opacity=1,i.domElement.style.webkitTransform="scale(1)"})}},{key:"hide",value:function(){var i=this,n=function r(){i.domElement.style.display="none",i.backgroundElement.style.display="none",s.unbind(i.domElement,"webkitTransitionEnd",r),s.unbind(i.domElement,"transitionend",r),s.unbind(i.domElement,"oTransitionEnd",r)};s.bind(this.domElement,"webkitTransitionEnd",n),s.bind(this.domElement,"transitionend",n),s.bind(this.domElement,"oTransitionEnd",n),this.backgroundElement.style.opacity=0,this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)"}},{key:"layout",value:function(){this.domElement.style.left=window.innerWidth/2-s.getWidth(this.domElement)/2+"px",this.domElement.style.top=window.innerHeight/2-s.getHeight(this.domElement)/2+"px"}}]),t}(),Vt=Ct(`.dg ul{list-style:none;margin:0;padding:0;width:100%;clear:both}.dg.ac{position:fixed;top:0;left:0;right:0;height:0;z-index:0}.dg:not(.ac) .main{overflow:hidden}.dg.main{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear}.dg.main.taller-than-window{overflow-y:auto}.dg.main.taller-than-window .close-button{opacity:1;margin-top:-1px;border-top:1px solid #2c2c2c}.dg.main ul.closed .close-button{opacity:1 !important}.dg.main:hover .close-button,.dg.main .close-button.drag{opacity:1}.dg.main .close-button{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear;border:0;line-height:19px;height:20px;cursor:pointer;text-align:center;background-color:#000}.dg.main .close-button.close-top{position:relative}.dg.main .close-button.close-bottom{position:absolute}.dg.main .close-button:hover{background-color:#111}.dg.a{float:right;margin-right:15px;overflow-y:visible}.dg.a.has-save>ul.close-top{margin-top:0}.dg.a.has-save>ul.close-bottom{margin-top:27px}.dg.a.has-save>ul.closed{margin-top:0}.dg.a .save-row{top:0;z-index:1002}.dg.a .save-row.close-top{position:relative}.dg.a .save-row.close-bottom{position:fixed}.dg li{-webkit-transition:height .1s ease-out;-o-transition:height .1s ease-out;-moz-transition:height .1s ease-out;transition:height .1s ease-out;-webkit-transition:overflow .1s linear;-o-transition:overflow .1s linear;-moz-transition:overflow .1s linear;transition:overflow .1s linear}.dg li:not(.folder){cursor:auto;height:27px;line-height:27px;padding:0 4px 0 5px}.dg li.folder{padding:0;border-left:4px solid rgba(0,0,0,0)}.dg li.title{cursor:pointer;margin-left:-4px}.dg .closed li:not(.title),.dg .closed ul li,.dg .closed ul li>*{height:0;overflow:hidden;border:0}.dg .cr{clear:both;padding-left:3px;height:27px;overflow:hidden}.dg .property-name{cursor:default;float:left;clear:left;width:40%;overflow:hidden;text-overflow:ellipsis}.dg .cr.function .property-name{width:100%}.dg .c{float:left;width:60%;position:relative}.dg .c input[type=text]{border:0;margin-top:4px;padding:3px;width:100%;float:right}.dg .has-slider input[type=text]{width:30%;margin-left:0}.dg .slider{float:left;width:66%;margin-left:-5px;margin-right:0;height:19px;margin-top:4px}.dg .slider-fg{height:100%}.dg .c input[type=checkbox]{margin-top:7px}.dg .c select{margin-top:5px}.dg .cr.function,.dg .cr.function .property-name,.dg .cr.function *,.dg .cr.boolean,.dg .cr.boolean *{cursor:pointer}.dg .cr.color{overflow:visible}.dg .selector{display:none;position:absolute;margin-left:-9px;margin-top:23px;z-index:10}.dg .c:hover .selector,.dg .selector.drag{display:block}.dg li.save-row{padding:0}.dg li.save-row .button{display:inline-block;padding:0px 6px}.dg.dialogue{background-color:#222;width:460px;padding:15px;font-size:13px;line-height:15px}#dg-new-constructor{padding:10px;color:#222;font-family:Monaco, monospace;font-size:10px;border:0;resize:none;box-shadow:inset 1px 1px 1px #888;word-wrap:break-word;margin:12px 0;display:block;width:440px;overflow-y:scroll;height:100px;position:relative}#dg-local-explain{display:none;font-size:11px;line-height:17px;border-radius:3px;background-color:#333;padding:8px;margin-top:10px}#dg-local-explain code{font-size:10px}#dat-gui-save-locally{display:none}.dg{color:#eee;font:11px 'Lucida Grande', sans-serif;text-shadow:0 -1px 0 #111}.dg.main::-webkit-scrollbar{width:5px;background:#1a1a1a}.dg.main::-webkit-scrollbar-corner{height:0;display:none}.dg.main::-webkit-scrollbar-thumb{border-radius:5px;background:#676767}.dg li:not(.folder){background:#1a1a1a;border-bottom:1px solid #2c2c2c}.dg li.save-row{line-height:25px;background:#dad5cb;border:0}.dg li.save-row select{margin-left:5px;width:108px}.dg li.save-row .button{margin-left:5px;margin-top:1px;border-radius:2px;font-size:9px;line-height:7px;padding:4px 4px 5px 4px;background:#c5bdad;color:#fff;text-shadow:0 1px 0 #b0a58f;box-shadow:0 -1px 0 #b0a58f;cursor:pointer}.dg li.save-row .button.gears{background:#c5bdad url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAANCAYAAAB/9ZQ7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAQJJREFUeNpiYKAU/P//PwGIC/ApCABiBSAW+I8AClAcgKxQ4T9hoMAEUrxx2QSGN6+egDX+/vWT4e7N82AMYoPAx/evwWoYoSYbACX2s7KxCxzcsezDh3evFoDEBYTEEqycggWAzA9AuUSQQgeYPa9fPv6/YWm/Acx5IPb7ty/fw+QZblw67vDs8R0YHyQhgObx+yAJkBqmG5dPPDh1aPOGR/eugW0G4vlIoTIfyFcA+QekhhHJhPdQxbiAIguMBTQZrPD7108M6roWYDFQiIAAv6Aow/1bFwXgis+f2LUAynwoIaNcz8XNx3Dl7MEJUDGQpx9gtQ8YCueB+D26OECAAQDadt7e46D42QAAAABJRU5ErkJggg==) 2px 1px no-repeat;height:7px;width:8px}.dg li.save-row .button:hover{background-color:#bab19e;box-shadow:0 -1px 0 #b0a58f}.dg li.folder{border-bottom:0}.dg li.title{padding-left:16px;background:#000 url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlI+hKgFxoCgAOw==) 6px 10px no-repeat;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.2)}.dg .closed li.title{background-image:url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlGIWqMCbWAEAOw==)}.dg .cr.boolean{border-left:3px solid #806787}.dg .cr.color{border-left:3px solid}.dg .cr.function{border-left:3px solid #e61d5f}.dg .cr.number{border-left:3px solid #2FA1D6}.dg .cr.number input[type=text]{color:#2FA1D6}.dg .cr.string{border-left:3px solid #1ed36f}.dg .cr.string input[type=text]{color:#1ed36f}.dg .cr.function:hover,.dg .cr.boolean:hover{background:#111}.dg .c input[type=text]{background:#303030;outline:none}.dg .c input[type=text]:hover{background:#3c3c3c}.dg .c input[type=text]:focus{background:#494949;color:#fff}.dg .c .slider{background:#303030;cursor:ew-resize}.dg .c .slider-fg{background:#2FA1D6;max-width:100%}.dg .c .slider:hover{background:#3c3c3c}.dg .c .slider:hover .slider-fg{background:#44abda}
`);It.inject(Vt);var Je="dg",qe=72,Qe=20,ue="Default",oe=function(){try{return!!window.localStorage}catch{return!1}}(),ae=void 0,Ze=!0,J=void 0,we=!1,ht=[],b=function t(e){var i=this,n=e||{};this.domElement=document.createElement("div"),this.__ul=document.createElement("ul"),this.domElement.appendChild(this.__ul),s.addClass(this.domElement,Je),this.__folders={},this.__controllers=[],this.__rememberedObjects=[],this.__rememberedObjectIndecesToControllers=[],this.__listening=[],n=d.defaults(n,{closeOnTop:!1,autoPlace:!0,width:t.DEFAULT_WIDTH}),n=d.defaults(n,{resizable:n.autoPlace,hideable:n.autoPlace}),d.isUndefined(n.load)?n.load={preset:ue}:n.preset&&(n.load.preset=n.preset),d.isUndefined(n.parent)&&n.hideable&&ht.push(this),n.resizable=d.isUndefined(n.parent)&&n.resizable,n.autoPlace&&d.isUndefined(n.scrollable)&&(n.scrollable=!0);var r=oe&&localStorage.getItem(q(this,"isLocal"))==="true",a=void 0,u=void 0;if(Object.defineProperties(this,{parent:{get:function(){return n.parent}},scrollable:{get:function(){return n.scrollable}},autoPlace:{get:function(){return n.autoPlace}},closeOnTop:{get:function(){return n.closeOnTop}},preset:{get:function(){return i.parent?i.getRoot().preset:n.load.preset},set:function(g){i.parent?i.getRoot().preset=g:n.load.preset=g,Kt(this),i.revert()}},width:{get:function(){return n.width},set:function(g){n.width=g,Pe(i,g)}},name:{get:function(){return n.name},set:function(g){n.name=g,u&&(u.innerHTML=n.name)}},closed:{get:function(){return n.closed},set:function(g){n.closed=g,n.closed?s.addClass(i.__ul,t.CLASS_CLOSED):s.removeClass(i.__ul,t.CLASS_CLOSED),this.onResize(),i.__closeButton&&(i.__closeButton.innerHTML=g?t.TEXT_OPEN:t.TEXT_CLOSED)}},load:{get:function(){return n.load}},useLocalStorage:{get:function(){return r},set:function(g){oe&&(r=g,g?s.bind(window,"unload",a):s.unbind(window,"unload",a),localStorage.setItem(q(i,"isLocal"),g))}}}),d.isUndefined(n.parent)){if(this.closed=n.closed||!1,s.addClass(this.domElement,t.CLASS_MAIN),s.makeSelectable(this.domElement,!1),oe&&r){i.useLocalStorage=!0;var l=localStorage.getItem(q(this,"gui"));l&&(n.load=JSON.parse(l))}this.__closeButton=document.createElement("div"),this.__closeButton.innerHTML=t.TEXT_CLOSED,s.addClass(this.__closeButton,t.CLASS_CLOSE_BUTTON),n.closeOnTop?(s.addClass(this.__closeButton,t.CLASS_CLOSE_TOP),this.domElement.insertBefore(this.__closeButton,this.domElement.childNodes[0])):(s.addClass(this.__closeButton,t.CLASS_CLOSE_BOTTOM),this.domElement.appendChild(this.__closeButton)),s.bind(this.__closeButton,"click",function(){i.closed=!i.closed})}else{n.closed===void 0&&(n.closed=!0);var c=document.createTextNode(n.name);s.addClass(c,"controller-name"),u=ze(i,c);var h=function(g){return g.preventDefault(),i.closed=!i.closed,!1};s.addClass(this.__ul,t.CLASS_CLOSED),s.addClass(u,"title"),s.bind(u,"click",h),n.closed||(this.closed=!1)}n.autoPlace&&(d.isUndefined(n.parent)&&(Ze&&(J=document.createElement("div"),s.addClass(J,Je),s.addClass(J,t.CLASS_AUTO_PLACE_CONTAINER),document.body.appendChild(J),Ze=!1),J.appendChild(this.domElement),s.addClass(this.domElement,t.CLASS_AUTO_PLACE)),this.parent||Pe(i,n.width)),this.__resizeHandler=function(){i.onResizeDebounced()},s.bind(window,"resize",this.__resizeHandler),s.bind(this.__ul,"webkitTransitionEnd",this.__resizeHandler),s.bind(this.__ul,"transitionend",this.__resizeHandler),s.bind(this.__ul,"oTransitionEnd",this.__resizeHandler),this.onResize(),n.resizable&&Wt(this),a=function(){oe&&localStorage.getItem(q(i,"isLocal"))==="true"&&localStorage.setItem(q(i,"gui"),JSON.stringify(i.getSaveObject()))},this.saveToLocalStorageIfPossible=a;function m(){var _=i.getRoot();_.width+=1,d.defer(function(){_.width-=1})}n.parent||m()};b.toggleHide=function(){we=!we,d.each(ht,function(t){t.domElement.style.display=we?"none":""})};b.CLASS_AUTO_PLACE="a";b.CLASS_AUTO_PLACE_CONTAINER="ac";b.CLASS_MAIN="main";b.CLASS_CONTROLLER_ROW="cr";b.CLASS_TOO_TALL="taller-than-window";b.CLASS_CLOSED="closed";b.CLASS_CLOSE_BUTTON="close-button";b.CLASS_CLOSE_TOP="close-top";b.CLASS_CLOSE_BOTTOM="close-bottom";b.CLASS_DRAG="drag";b.DEFAULT_WIDTH=245;b.TEXT_CLOSED="Close Controls";b.TEXT_OPEN="Open Controls";b._keydownHandler=function(t){document.activeElement.type!=="text"&&(t.which===qe||t.keyCode===qe)&&b.toggleHide()};s.bind(window,"keydown",b._keydownHandler,!1);d.extend(b.prototype,{add:function(e,i){return se(this,e,i,{factoryArgs:Array.prototype.slice.call(arguments,2)})},addColor:function(e,i){return se(this,e,i,{color:!0})},remove:function(e){this.__ul.removeChild(e.__li),this.__controllers.splice(this.__controllers.indexOf(e),1);var i=this;d.defer(function(){i.onResize()})},destroy:function(){if(this.parent)throw new Error("Only the root GUI should be removed with .destroy(). For subfolders, use gui.removeFolder(folder) instead.");this.autoPlace&&J.removeChild(this.domElement);var e=this;d.each(this.__folders,function(i){e.removeFolder(i)}),s.unbind(window,"keydown",b._keydownHandler,!1),et(this)},addFolder:function(e){if(this.__folders[e]!==void 0)throw new Error('You already have a folder in this GUI by the name "'+e+'"');var i={name:e,parent:this};i.autoPlace=this.autoPlace,this.load&&this.load.folders&&this.load.folders[e]&&(i.closed=this.load.folders[e].closed,i.load=this.load.folders[e]);var n=new b(i);this.__folders[e]=n;var r=ze(this,n.domElement);return s.addClass(r,"folder"),n},removeFolder:function(e){this.__ul.removeChild(e.domElement.parentElement),delete this.__folders[e.name],this.load&&this.load.folders&&this.load.folders[e.name]&&delete this.load.folders[e.name],et(e);var i=this;d.each(e.__folders,function(n){e.removeFolder(n)}),d.defer(function(){i.onResize()})},open:function(){this.closed=!1},close:function(){this.closed=!0},hide:function(){this.domElement.style.display="none"},show:function(){this.domElement.style.display=""},onResize:function(){var e=this.getRoot();if(e.scrollable){var i=s.getOffset(e.__ul).top,n=0;d.each(e.__ul.childNodes,function(r){e.autoPlace&&r===e.__save_row||(n+=s.getHeight(r))}),window.innerHeight-i-Qe<n?(s.addClass(e.domElement,b.CLASS_TOO_TALL),e.__ul.style.height=window.innerHeight-i-Qe+"px"):(s.removeClass(e.domElement,b.CLASS_TOO_TALL),e.__ul.style.height="auto")}e.__resize_handle&&d.defer(function(){e.__resize_handle.style.height=e.__ul.offsetHeight+"px"}),e.__closeButton&&(e.__closeButton.style.width=e.width+"px")},onResizeDebounced:d.debounce(function(){this.onResize()},50),remember:function(){if(d.isUndefined(ae)&&(ae=new Xt,ae.domElement.innerHTML=Mt),this.parent)throw new Error("You can only call remember on a top level GUI.");var e=this;d.each(Array.prototype.slice.call(arguments),function(i){e.__rememberedObjects.length===0&&$t(e),e.__rememberedObjects.indexOf(i)===-1&&e.__rememberedObjects.push(i)}),this.autoPlace&&Pe(this,this.width)},getRoot:function(){for(var e=this;e.parent;)e=e.parent;return e},getSaveObject:function(){var e=this.load;return e.closed=this.closed,this.__rememberedObjects.length>0&&(e.preset=this.preset,e.remembered||(e.remembered={}),e.remembered[this.preset]=ce(this)),e.folders={},d.each(this.__folders,function(i,n){e.folders[n]=i.getSaveObject()}),e},save:function(){this.load.remembered||(this.load.remembered={}),this.load.remembered[this.preset]=ce(this),Be(this,!1),this.saveToLocalStorageIfPossible()},saveAs:function(e){this.load.remembered||(this.load.remembered={},this.load.remembered[ue]=ce(this,!0)),this.load.remembered[e]=ce(this),this.preset=e,Ne(this,e,!0),this.saveToLocalStorageIfPossible()},revert:function(e){d.each(this.__controllers,function(i){this.getRoot().load.remembered?_t(e||this.getRoot(),i):i.setValue(i.initialValue),i.__onFinishChange&&i.__onFinishChange.call(i,i.getValue())},this),d.each(this.__folders,function(i){i.revert(i)}),e||Be(this.getRoot(),!1)},listen:function(e){var i=this.__listening.length===0;this.__listening.push(e),i&&mt(this.__listening)},updateDisplay:function(){d.each(this.__controllers,function(e){e.updateDisplay()}),d.each(this.__folders,function(e){e.updateDisplay()})}});function ze(t,e,i){var n=document.createElement("li");return e&&n.appendChild(e),i?t.__ul.insertBefore(n,i):t.__ul.appendChild(n),t.onResize(),n}function et(t){s.unbind(window,"resize",t.__resizeHandler),t.saveToLocalStorageIfPossible&&s.unbind(window,"unload",t.saveToLocalStorageIfPossible)}function Be(t,e){var i=t.__preset_select[t.__preset_select.selectedIndex];e?i.innerHTML=i.value+"*":i.innerHTML=i.value}function Yt(t,e,i){if(i.__li=e,i.__gui=t,d.extend(i,{options:function(u){if(arguments.length>1){var l=i.__li.nextElementSibling;return i.remove(),se(t,i.object,i.property,{before:l,factoryArgs:[d.toArray(arguments)]})}if(d.isArray(u)||d.isObject(u)){var c=i.__li.nextElementSibling;return i.remove(),se(t,i.object,i.property,{before:c,factoryArgs:[u]})}},name:function(u){return i.__li.firstElementChild.firstElementChild.innerHTML=u,i},listen:function(){return i.__gui.listen(i),i},remove:function(){return i.__gui.remove(i),i}}),i instanceof Fe){var n=new xe(i.object,i.property,{min:i.__min,max:i.__max,step:i.__step});d.each(["updateDisplay","onChange","onFinishChange","step","min","max"],function(a){var u=i[a],l=n[a];i[a]=n[a]=function(){var c=Array.prototype.slice.call(arguments);return l.apply(n,c),u.apply(i,c)}}),s.addClass(e,"has-slider"),i.domElement.insertBefore(n.domElement,i.domElement.firstElementChild)}else if(i instanceof xe){var r=function(u){if(d.isNumber(i.__min)&&d.isNumber(i.__max)){var l=i.__li.firstElementChild.firstElementChild.innerHTML,c=i.__gui.__listening.indexOf(i)>-1;i.remove();var h=se(t,i.object,i.property,{before:i.__li.nextElementSibling,factoryArgs:[i.__min,i.__max,i.__step]});return h.name(l),c&&h.listen(),h}return u};i.min=d.compose(r,i.min),i.max=d.compose(r,i.max)}else i instanceof dt?(s.bind(e,"click",function(){s.fakeEvent(i.__checkbox,"click")}),s.bind(i.__checkbox,"click",function(a){a.stopPropagation()})):i instanceof ft?(s.bind(e,"click",function(){s.fakeEvent(i.__button,"click")}),s.bind(e,"mouseover",function(){s.addClass(i.__button,"hover")}),s.bind(e,"mouseout",function(){s.removeClass(i.__button,"hover")})):i instanceof Ue&&(s.addClass(e,"color"),i.updateDisplay=d.compose(function(a){return e.style.borderLeftColor=i.__color.toString(),a},i.updateDisplay),i.updateDisplay());i.setValue=d.compose(function(a){return t.getRoot().__preset_select&&i.isModified()&&Be(t.getRoot(),!0),a},i.setValue)}function _t(t,e){var i=t.getRoot(),n=i.__rememberedObjects.indexOf(e.object);if(n!==-1){var r=i.__rememberedObjectIndecesToControllers[n];if(r===void 0&&(r={},i.__rememberedObjectIndecesToControllers[n]=r),r[e.property]=e,i.load&&i.load.remembered){var a=i.load.remembered,u=void 0;if(a[t.preset])u=a[t.preset];else if(a[ue])u=a[ue];else return;if(u[n]&&u[n][e.property]!==void 0){var l=u[n][e.property];e.initialValue=l,e.setValue(l)}}}}function se(t,e,i,n){if(e[i]===void 0)throw new Error('Object "'+e+'" has no property "'+i+'"');var r=void 0;if(n.color)r=new Ue(e,i);else{var a=[e,i].concat(n.factoryArgs);r=Ht.apply(t,a)}n.before instanceof K&&(n.before=n.before.__li),_t(t,r),s.addClass(r.domElement,"c");var u=document.createElement("span");s.addClass(u,"property-name"),u.innerHTML=r.property;var l=document.createElement("div");l.appendChild(u),l.appendChild(r.domElement);var c=ze(t,l,n.before);return s.addClass(c,b.CLASS_CONTROLLER_ROW),r instanceof Ue?s.addClass(c,"color"):s.addClass(c,Ot(r.getValue())),Yt(t,c,r),t.__controllers.push(r),r}function q(t,e){return document.location.href+"."+e}function Ne(t,e,i){var n=document.createElement("option");n.innerHTML=e,n.value=e,t.__preset_select.appendChild(n),i&&(t.__preset_select.selectedIndex=t.__preset_select.length-1)}function tt(t,e){e.style.display=t.useLocalStorage?"block":"none"}function $t(t){var e=t.__save_row=document.createElement("li");s.addClass(t.domElement,"has-save"),t.__ul.insertBefore(e,t.__ul.firstChild),s.addClass(e,"save-row");var i=document.createElement("span");i.innerHTML="&nbsp;",s.addClass(i,"button gears");var n=document.createElement("span");n.innerHTML="Save",s.addClass(n,"button"),s.addClass(n,"save");var r=document.createElement("span");r.innerHTML="New",s.addClass(r,"button"),s.addClass(r,"save-as");var a=document.createElement("span");a.innerHTML="Revert",s.addClass(a,"button"),s.addClass(a,"revert");var u=t.__preset_select=document.createElement("select");if(t.load&&t.load.remembered?d.each(t.load.remembered,function(_,g){Ne(t,g,g===t.preset)}):Ne(t,ue,!1),s.bind(u,"change",function(){for(var _=0;_<t.__preset_select.length;_++)t.__preset_select[_].innerHTML=t.__preset_select[_].value;t.preset=this.value}),e.appendChild(u),e.appendChild(i),e.appendChild(n),e.appendChild(r),e.appendChild(a),oe){var l=document.getElementById("dg-local-explain"),c=document.getElementById("dg-local-storage"),h=document.getElementById("dg-save-locally");h.style.display="block",localStorage.getItem(q(t,"isLocal"))==="true"&&c.setAttribute("checked","checked"),tt(t,l),s.bind(c,"change",function(){t.useLocalStorage=!t.useLocalStorage,tt(t,l)})}var m=document.getElementById("dg-new-constructor");s.bind(m,"keydown",function(_){_.metaKey&&(_.which===67||_.keyCode===67)&&ae.hide()}),s.bind(i,"click",function(){m.innerHTML=JSON.stringify(t.getSaveObject(),void 0,2),ae.show(),m.focus(),m.select()}),s.bind(n,"click",function(){t.save()}),s.bind(r,"click",function(){var _=prompt("Enter a new preset name.");_&&t.saveAs(_)}),s.bind(a,"click",function(){t.revert()})}function Wt(t){var e=void 0;t.__resize_handle=document.createElement("div"),d.extend(t.__resize_handle.style,{width:"6px",marginLeft:"-3px",height:"200px",cursor:"ew-resize",position:"absolute"});function i(a){return a.preventDefault(),t.width+=e-a.clientX,t.onResize(),e=a.clientX,!1}function n(){s.removeClass(t.__closeButton,b.CLASS_DRAG),s.unbind(window,"mousemove",i),s.unbind(window,"mouseup",n)}function r(a){return a.preventDefault(),e=a.clientX,s.addClass(t.__closeButton,b.CLASS_DRAG),s.bind(window,"mousemove",i),s.bind(window,"mouseup",n),!1}s.bind(t.__resize_handle,"mousedown",r),s.bind(t.__closeButton,"mousedown",r),t.domElement.insertBefore(t.__resize_handle,t.domElement.firstElementChild)}function Pe(t,e){t.domElement.style.width=e+"px",t.__save_row&&t.autoPlace&&(t.__save_row.style.width=e+"px"),t.__closeButton&&(t.__closeButton.style.width=e+"px")}function ce(t,e){var i={};return d.each(t.__rememberedObjects,function(n,r){var a={},u=t.__rememberedObjectIndecesToControllers[r];d.each(u,function(l,c){a[c]=e?l.initialValue:l.getValue()}),i[r]=a}),i}function Kt(t){for(var e=0;e<t.__preset_select.length;e++)t.__preset_select[e].value===t.preset&&(t.__preset_select.selectedIndex=e)}function mt(t){t.length!==0&&Gt.call(window,function(){mt(t)}),d.each(t,function(e){e.updateDisplay()})}var jt=b;function Jt(t){return new URL(t.replace(/^\/+/,""),"https://20essentials.github.io/project-1372/").toString()}const qt=Jt("/assets/texture-webgl.png"),x=document.getElementsByTagName("canvas")[0];Et();let f={SIM_RESOLUTION:128,DYE_RESOLUTION:1024,CAPTURE_RESOLUTION:512,DENSITY_DISSIPATION:1,VELOCITY_DISSIPATION:.2,PRESSURE:.8,PRESSURE_ITERATIONS:20,CURL:30,SPLAT_RADIUS:.25,SPLAT_FORCE:6e3,SHADING:!0,COLORFUL:!0,COLOR_UPDATE_SPEED:10,PAUSED:!1,BACK_COLOR:{r:0,g:0,b:0},TRANSPARENT:!1,BLOOM:!0,BLOOM_ITERATIONS:8,BLOOM_RESOLUTION:256,BLOOM_INTENSITY:.8,BLOOM_THRESHOLD:.6,BLOOM_SOFT_KNEE:.7,SUNRAYS:!0,SUNRAYS_RESOLUTION:196,SUNRAYS_WEIGHT:1};function Ge(){this.id=-1,this.texcoordX=0,this.texcoordY=0,this.prevTexcoordX=0,this.prevTexcoordY=0,this.deltaX=0,this.deltaY=0,this.down=!1,this.moved=!1,this.color=[30,0,300]}let F=[],Ee=[];F.push(new Ge);const{gl:o,ext:T}=Qt(x);pt()&&(f.DYE_RESOLUTION=512);T.supportLinearFiltering||(f.DYE_RESOLUTION=512,f.SHADING=!1,f.BLOOM=!1,f.SUNRAYS=!1);ei();function Qt(t){const e={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1};let i=t.getContext("webgl2",e);const n=!!i;n||(i=t.getContext("webgl",e)||t.getContext("experimental-webgl",e));let r,a;n?(i.getExtension("EXT_color_buffer_float"),a=i.getExtension("OES_texture_float_linear")):(r=i.getExtension("OES_texture_half_float"),a=i.getExtension("OES_texture_half_float_linear")),i.clearColor(0,0,0,1);const u=n?i.HALF_FLOAT:r.HALF_FLOAT_OES;let l,c,h;return n?(l=z(i,i.RGBA16F,i.RGBA,u),c=z(i,i.RG16F,i.RG,u),h=z(i,i.R16F,i.RED,u)):(l=z(i,i.RGBA,i.RGBA,u),c=z(i,i.RGBA,i.RGBA,u),h=z(i,i.RGBA,i.RGBA,u)),{gl:i,ext:{formatRGBA:l,formatRG:c,formatR:h,halfFloatTexType:u,supportLinearFiltering:a}}}function z(t,e,i,n){if(!Zt(t,e,i,n))switch(e){case t.R16F:return z(t,t.RG16F,t.RG,n);case t.RG16F:return z(t,t.RGBA16F,t.RGBA,n);default:return null}return{internalFormat:e,format:i}}function Zt(t,e,i,n){let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,e,4,4,0,i,n,null);let a=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.checkFramebufferStatus(t.FRAMEBUFFER)==t.FRAMEBUFFER_COMPLETE}function ei(){let t=new jt({width:300});t.add(f,"DYE_RESOLUTION",{high:1024,medium:512,low:256,"very low":128}).name("quality").onFinishChange(Se),t.add(f,"SIM_RESOLUTION",{32:32,64:64,128:128,256:256}).name("sim resolution").onFinishChange(Se),t.add(f,"DENSITY_DISSIPATION",0,4).name("density diffusion"),t.add(f,"VELOCITY_DISSIPATION",0,4).name("velocity diffusion"),t.add(f,"PRESSURE",0,1).name("pressure"),t.add(f,"CURL",0,50).name("vorticity").step(1),t.add(f,"SPLAT_RADIUS",.01,1).name("splat radius"),t.add(f,"SHADING").name("shading").onFinishChange(ge),t.add(f,"COLORFUL").name("colorful"),t.add(f,"PAUSED").name("paused").listen(),t.add({fun:()=>{Ee.push(parseInt(Math.random()*20)+5)}},"fun").name("Random splats");let e=t.addFolder("Bloom");e.add(f,"BLOOM").name("enabled").onFinishChange(ge),e.add(f,"BLOOM_INTENSITY",.1,2).name("intensity"),e.add(f,"BLOOM_THRESHOLD",0,1).name("threshold");let i=t.addFolder("Sunrays");i.add(f,"SUNRAYS").name("enabled").onFinishChange(ge),i.add(f,"SUNRAYS_WEIGHT",.3,1).name("weight");let n=t.addFolder("Capture");n.addColor(f,"BACK_COLOR").name("background color"),n.add(f,"TRANSPARENT").name("transparent"),n.add({fun:ti},"fun").name("take screenshot"),t.domElement.style.display="block",pt()&&t.close()}function pt(){return/Mobi|Android/i.test(navigator.userAgent)}function ti(){let t=le(f.CAPTURE_RESOLUTION),e=U(t.width,t.height,T.formatRGBA.internalFormat,T.formatRGBA.format,T.halfFloatTexType,o.NEAREST);yt(e);let i=ii(e);i=ni(i,e.width,e.height);let r=ri(i,e.width,e.height).toDataURL();oi("fluid.png",r),URL.revokeObjectURL(r)}function ii(t){o.bindFramebuffer(o.FRAMEBUFFER,t.fbo);let e=t.width*t.height*4,i=new Float32Array(e);return o.readPixels(0,0,t.width,t.height,o.RGBA,o.FLOAT,i),i}function ni(t,e,i){let n=new Uint8Array(t.length),r=0;for(let a=i-1;a>=0;a--)for(let u=0;u<e;u++){let l=a*e*4+u*4;n[l+0]=fe(t[r+0])*255,n[l+1]=fe(t[r+1])*255,n[l+2]=fe(t[r+2])*255,n[l+3]=fe(t[r+3])*255,r+=4}return n}function fe(t){return Math.min(Math.max(t,0),1)}function ri(t,e,i){let n=document.createElement("canvas"),r=n.getContext("2d");n.width=e,n.height=i;let a=r.createImageData(e,i);return a.data.set(t),r.putImageData(a,0,0),n}function oi(t,e){let i=document.createElement("a");i.download=t,i.href=e,document.body.appendChild(i),i.click(),document.body.removeChild(i)}class ai{constructor(e,i){this.vertexShader=e,this.fragmentShaderSource=i,this.programs=[],this.activeProgram=null,this.uniforms=[]}setKeywords(e){let i=0;for(let r=0;r<e.length;r++)i+=ji(e[r]);let n=this.programs[i];if(n==null){let r=y(o.FRAGMENT_SHADER,this.fragmentShaderSource,e);n=vt(this.vertexShader,r),this.programs[i]=n}n!=this.activeProgram&&(this.uniforms=gt(n),this.activeProgram=n)}bind(){o.useProgram(this.activeProgram)}}class R{constructor(e,i){this.uniforms={},this.program=vt(e,i),this.uniforms=gt(this.program)}bind(){o.useProgram(this.program)}}function vt(t,e){let i=o.createProgram();return o.attachShader(i,t),o.attachShader(i,e),o.linkProgram(i),o.getProgramParameter(i,o.LINK_STATUS)||console.trace(o.getProgramInfoLog(i)),i}function gt(t){let e=[],i=o.getProgramParameter(t,o.ACTIVE_UNIFORMS);for(let n=0;n<i;n++){let r=o.getActiveUniform(t,n).name;e[r]=o.getUniformLocation(t,r)}return e}function y(t,e,i){e=si(e,i);const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)||console.trace(o.getShaderInfoLog(n)),n}function si(t,e){if(e==null)return t;let i="";return e.forEach(n=>{i+="#define "+n+`
`}),i+t}const A=y(o.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),ui=y(o.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        float offset = 1.33333333;
        vL = vUv - texelSize * offset;
        vR = vUv + texelSize * offset;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),li=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;
        sum += texture2D(uTexture, vL) * 0.35294117;
        sum += texture2D(uTexture, vR) * 0.35294117;
        gl_FragColor = sum;
    }
`),di=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`),ci=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`),fi=y(o.FRAGMENT_SHADER,`
    precision mediump float;

    uniform vec4 color;

    void main () {
        gl_FragColor = color;
    }
`),hi=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float aspectRatio;

    #define SCALE 25.0

    void main () {
        vec2 uv = floor(vUv * SCALE * vec2(aspectRatio, 1.0));
        float v = mod(uv.x + uv.y, 2.0);
        v = v * 0.1 + 0.8;
        gl_FragColor = vec4(vec3(v), 1.0);
    }
`),_i=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform sampler2D uBloom;
    uniform sampler2D uSunrays;
    uniform sampler2D uDithering;
    uniform vec2 ditherScale;
    uniform vec2 texelSize;

    vec3 linearToGamma (vec3 color) {
        color = max(color, vec3(0));
        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
    }

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;

    #ifdef SHADING
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
        c *= diffuse;
    #endif

    #ifdef BLOOM
        vec3 bloom = texture2D(uBloom, vUv).rgb;
    #endif

    #ifdef SUNRAYS
        float sunrays = texture2D(uSunrays, vUv).r;
        c *= sunrays;
    #ifdef BLOOM
        bloom *= sunrays;
    #endif
    #endif

    #ifdef BLOOM
        float noise = texture2D(uDithering, vUv * ditherScale).r;
        noise = noise * 2.0 - 1.0;
        bloom += noise / 255.0;
        bloom = linearToGamma(bloom);
        c += bloom;
    #endif

        float a = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c, a);
    }
`,mi=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec3 curve;
    uniform float threshold;

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        float br = max(c.r, max(c.g, c.b));
        float rq = clamp(br - curve.x, 0.0, curve.y);
        rq = curve.z * rq * rq;
        c *= max(rq, br - threshold) / max(br, 0.0001);
        gl_FragColor = vec4(c, 0.0);
    }
`),pi=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum;
    }
`),vi=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform float intensity;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum * intensity;
    }
`),gi=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        vec4 c = texture2D(uTexture, vUv);
        float br = max(c.r, max(c.g, c.b));
        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);
        gl_FragColor = c;
    }
`),bi=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float weight;

    #define ITERATIONS 16

    void main () {
        float Density = 0.3;
        float Decay = 0.95;
        float Exposure = 0.7;

        vec2 coord = vUv;
        vec2 dir = vUv - 0.5;

        dir *= 1.0 / float(ITERATIONS) * Density;
        float illuminationDecay = 1.0;

        float color = texture2D(uTexture, vUv).a;

        for (int i = 0; i < ITERATIONS; i++)
        {
            coord -= dir;
            float col = texture2D(uTexture, coord).a;
            color += col * illuminationDecay * weight;
            illuminationDecay *= Decay;
        }

        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);
    }
`),xi=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
    }
`),Ei=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;

        vec2 iuv = floor(st);
        vec2 fuv = fract(st);

        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main () {
    #ifdef MANUAL_FILTERING
        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
        vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
    #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
    }`,T.supportLinearFiltering?null:["MANUAL_FILTERING"]),yi=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;

        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }

        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`),Si=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
`),Ti=y(o.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;

        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;

        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),wi=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`),Ri=y(o.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),E=(o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),o.STATIC_DRAW),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),o.STATIC_DRAW),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.enableVertexAttribArray(0),(t,e=!1)=>{t==null?(o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.bindFramebuffer(o.FRAMEBUFFER,null)):(o.viewport(0,0,t.width,t.height),o.bindFramebuffer(o.FRAMEBUFFER,t.fbo)),e&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)),o.drawElements(o.TRIANGLES,6,o.UNSIGNED_SHORT,0)});let C,p,ke,Ie,M,Xe,W=[],ye,bt,it=Oi(qt);const ne=new R(ui,li),nt=new R(A,di),Re=new R(A,ci),rt=new R(A,fi),ot=new R(A,hi),he=new R(A,mi),re=new R(A,pi),_e=new R(A,vi),at=new R(A,gi),Ae=new R(A,bi),I=new R(A,xi),L=new R(A,Ei),Ce=new R(A,yi),De=new R(A,Si),j=new R(A,Ti),me=new R(A,wi),pe=new R(A,Ri),H=new ai(A,_i);function Se(){let t=le(f.SIM_RESOLUTION),e=le(f.DYE_RESOLUTION);const i=T.halfFloatTexType,n=T.formatRGBA,r=T.formatRG,a=T.formatR,u=T.supportLinearFiltering?o.LINEAR:o.NEAREST;o.disable(o.BLEND),C==null?C=Oe(e.width,e.height,n.internalFormat,n.format,i,u):C=st(C,e.width,e.height,n.internalFormat,n.format,i,u),p==null?p=Oe(t.width,t.height,r.internalFormat,r.format,i,u):p=st(p,t.width,t.height,r.internalFormat,r.format,i,u),ke=U(t.width,t.height,a.internalFormat,a.format,i,o.NEAREST),Ie=U(t.width,t.height,a.internalFormat,a.format,i,o.NEAREST),M=Oe(t.width,t.height,a.internalFormat,a.format,i,o.NEAREST),Ai(),Ci()}function Ai(){let t=le(f.BLOOM_RESOLUTION);const e=T.halfFloatTexType,i=T.formatRGBA,n=T.supportLinearFiltering?o.LINEAR:o.NEAREST;Xe=U(t.width,t.height,i.internalFormat,i.format,e,n),W.length=0;for(let r=0;r<f.BLOOM_ITERATIONS;r++){let a=t.width>>r+1,u=t.height>>r+1;if(a<2||u<2)break;let l=U(a,u,i.internalFormat,i.format,e,n);W.push(l)}}function Ci(){let t=le(f.SUNRAYS_RESOLUTION);const e=T.halfFloatTexType,i=T.formatR,n=T.supportLinearFiltering?o.LINEAR:o.NEAREST;ye=U(t.width,t.height,i.internalFormat,i.format,e,n),bt=U(t.width,t.height,i.internalFormat,i.format,e,n)}function U(t,e,i,n,r,a){o.activeTexture(o.TEXTURE0);let u=o.createTexture();o.bindTexture(o.TEXTURE_2D,u),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,a),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,i,t,e,0,n,r,null);let l=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,l),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,u,0),o.viewport(0,0,t,e),o.clear(o.COLOR_BUFFER_BIT);let c=1/t,h=1/e;return{texture:u,fbo:l,width:t,height:e,texelSizeX:c,texelSizeY:h,attach(m){return o.activeTexture(o.TEXTURE0+m),o.bindTexture(o.TEXTURE_2D,u),m}}}function Oe(t,e,i,n,r,a){let u=U(t,e,i,n,r,a),l=U(t,e,i,n,r,a);return{width:t,height:e,texelSizeX:u.texelSizeX,texelSizeY:u.texelSizeY,get read(){return u},set read(c){u=c},get write(){return l},set write(c){l=c},swap(){let c=u;u=l,l=c}}}function Di(t,e,i,n,r,a,u){let l=U(e,i,n,r,a,u);return nt.bind(),o.uniform1i(nt.uniforms.uTexture,t.attach(0)),E(l),l}function st(t,e,i,n,r,a,u){return t.width==e&&t.height==i||(t.read=Di(t.read,e,i,n,r,a,u),t.write=U(e,i,n,r,a,u),t.width=e,t.height=i,t.texelSizeX=1/e,t.texelSizeY=1/i),t}function Oi(t){let e=o.createTexture();o.bindTexture(o.TEXTURE_2D,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.REPEAT),o.texImage2D(o.TEXTURE_2D,0,o.RGB,1,1,0,o.RGB,o.UNSIGNED_BYTE,new Uint8Array([255,255,255]));let i={texture:e,width:1,height:1,attach(r){return o.activeTexture(o.TEXTURE0+r),o.bindTexture(o.TEXTURE_2D,e),r}},n=new Image;return n.onload=()=>{i.width=n.width,i.height=n.height,o.bindTexture(o.TEXTURE_2D,e),o.texImage2D(o.TEXTURE_2D,0,o.RGB,o.RGB,o.UNSIGNED_BYTE,n)},n.src=t,i}function ge(){let t=[];f.SHADING&&t.push("SHADING"),f.BLOOM&&t.push("BLOOM"),f.SUNRAYS&&t.push("SUNRAYS"),H.setKeywords(t)}ge();Se();St(parseInt(Math.random()*20)+5);let ut=Date.now(),ve=0;xt();function xt(){const t=Li();Et()&&Se(),Fi(t),Ui(),f.PAUSED||Bi(t),yt(null),requestAnimationFrame(xt)}function Li(){let t=Date.now(),e=(t-ut)/1e3;return e=Math.min(e,.016666),ut=t,e}function Et(){let t=k(x.clientWidth),e=k(x.clientHeight);return x.width!=t||x.height!=e?(x.width=t,x.height=e,!0):!1}function Fi(t){f.COLORFUL&&(ve+=t*f.COLOR_UPDATE_SPEED,ve>=1&&(ve=Wi(ve,0,1),F.forEach(e=>{e.color=Ve()})))}function Ui(){Ee.length>0&&St(Ee.pop()),F.forEach(t=>{t.moved&&(t.moved=!1,zi(t))})}function Bi(t){o.disable(o.BLEND),De.bind(),o.uniform2f(De.uniforms.texelSize,p.texelSizeX,p.texelSizeY),o.uniform1i(De.uniforms.uVelocity,p.read.attach(0)),E(Ie),j.bind(),o.uniform2f(j.uniforms.texelSize,p.texelSizeX,p.texelSizeY),o.uniform1i(j.uniforms.uVelocity,p.read.attach(0)),o.uniform1i(j.uniforms.uCurl,Ie.attach(1)),o.uniform1f(j.uniforms.curl,f.CURL),o.uniform1f(j.uniforms.dt,t),E(p.write),p.swap(),Ce.bind(),o.uniform2f(Ce.uniforms.texelSize,p.texelSizeX,p.texelSizeY),o.uniform1i(Ce.uniforms.uVelocity,p.read.attach(0)),E(ke),Re.bind(),o.uniform1i(Re.uniforms.uTexture,M.read.attach(0)),o.uniform1f(Re.uniforms.value,f.PRESSURE),E(M.write),M.swap(),me.bind(),o.uniform2f(me.uniforms.texelSize,p.texelSizeX,p.texelSizeY),o.uniform1i(me.uniforms.uDivergence,ke.attach(0));for(let i=0;i<f.PRESSURE_ITERATIONS;i++)o.uniform1i(me.uniforms.uPressure,M.read.attach(1)),E(M.write),M.swap();pe.bind(),o.uniform2f(pe.uniforms.texelSize,p.texelSizeX,p.texelSizeY),o.uniform1i(pe.uniforms.uPressure,M.read.attach(0)),o.uniform1i(pe.uniforms.uVelocity,p.read.attach(1)),E(p.write),p.swap(),L.bind(),o.uniform2f(L.uniforms.texelSize,p.texelSizeX,p.texelSizeY),T.supportLinearFiltering||o.uniform2f(L.uniforms.dyeTexelSize,p.texelSizeX,p.texelSizeY);let e=p.read.attach(0);o.uniform1i(L.uniforms.uVelocity,e),o.uniform1i(L.uniforms.uSource,e),o.uniform1f(L.uniforms.dt,t),o.uniform1f(L.uniforms.dissipation,f.VELOCITY_DISSIPATION),E(p.write),p.swap(),T.supportLinearFiltering||o.uniform2f(L.uniforms.dyeTexelSize,C.texelSizeX,C.texelSizeY),o.uniform1i(L.uniforms.uVelocity,p.read.attach(0)),o.uniform1i(L.uniforms.uSource,C.read.attach(1)),o.uniform1f(L.uniforms.dissipation,f.DENSITY_DISSIPATION),E(C.write),C.swap()}function yt(t){f.BLOOM&&Ii(C.read,Xe),f.SUNRAYS&&(Mi(C.read,C.write,ye),Hi(ye,bt,1)),t==null||!f.TRANSPARENT?(o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.enable(o.BLEND)):o.disable(o.BLEND),f.TRANSPARENT||Ni(t,$i(f.BACK_COLOR)),t==null&&f.TRANSPARENT&&Pi(t),ki(t)}function Ni(t,e){rt.bind(),o.uniform4f(rt.uniforms.color,e.r,e.g,e.b,1),E(t)}function Pi(t){ot.bind(),o.uniform1f(ot.uniforms.aspectRatio,x.width/x.height),E(t)}function ki(t){let e=t==null?o.drawingBufferWidth:t.width,i=t==null?o.drawingBufferHeight:t.height;if(H.bind(),f.SHADING&&o.uniform2f(H.uniforms.texelSize,1/e,1/i),o.uniform1i(H.uniforms.uTexture,C.read.attach(0)),f.BLOOM){o.uniform1i(H.uniforms.uBloom,Xe.attach(1)),o.uniform1i(H.uniforms.uDithering,it.attach(2));let n=Ki(it,e,i);o.uniform2f(H.uniforms.ditherScale,n.x,n.y)}f.SUNRAYS&&o.uniform1i(H.uniforms.uSunrays,ye.attach(3)),E(t)}function Ii(t,e){if(W.length<2)return;let i=e;o.disable(o.BLEND),he.bind();let n=f.BLOOM_THRESHOLD*f.BLOOM_SOFT_KNEE+1e-4,r=f.BLOOM_THRESHOLD-n,a=n*2,u=.25/n;o.uniform3f(he.uniforms.curve,r,a,u),o.uniform1f(he.uniforms.threshold,f.BLOOM_THRESHOLD),o.uniform1i(he.uniforms.uTexture,t.attach(0)),E(i),re.bind();for(let l=0;l<W.length;l++){let c=W[l];o.uniform2f(re.uniforms.texelSize,i.texelSizeX,i.texelSizeY),o.uniform1i(re.uniforms.uTexture,i.attach(0)),E(c),i=c}o.blendFunc(o.ONE,o.ONE),o.enable(o.BLEND);for(let l=W.length-2;l>=0;l--){let c=W[l];o.uniform2f(re.uniforms.texelSize,i.texelSizeX,i.texelSizeY),o.uniform1i(re.uniforms.uTexture,i.attach(0)),o.viewport(0,0,c.width,c.height),E(c),i=c}o.disable(o.BLEND),_e.bind(),o.uniform2f(_e.uniforms.texelSize,i.texelSizeX,i.texelSizeY),o.uniform1i(_e.uniforms.uTexture,i.attach(0)),o.uniform1f(_e.uniforms.intensity,f.BLOOM_INTENSITY),E(e)}function Mi(t,e,i){o.disable(o.BLEND),at.bind(),o.uniform1i(at.uniforms.uTexture,t.attach(0)),E(e),Ae.bind(),o.uniform1f(Ae.uniforms.weight,f.SUNRAYS_WEIGHT),o.uniform1i(Ae.uniforms.uTexture,e.attach(0)),E(i)}function Hi(t,e,i){ne.bind();for(let n=0;n<i;n++)o.uniform2f(ne.uniforms.texelSize,t.texelSizeX,0),o.uniform1i(ne.uniforms.uTexture,t.attach(0)),E(e),o.uniform2f(ne.uniforms.texelSize,0,t.texelSizeY),o.uniform1i(ne.uniforms.uTexture,e.attach(0)),E(t)}function zi(t){let e=t.deltaX*f.SPLAT_FORCE,i=t.deltaY*f.SPLAT_FORCE;Tt(t.texcoordX,t.texcoordY,e,i,t.color)}function St(t){for(let e=0;e<t;e++){const i=Ve();i.r*=10,i.g*=10,i.b*=10;const n=Math.random(),r=Math.random(),a=1e3*(Math.random()-.5),u=1e3*(Math.random()-.5);Tt(n,r,a,u,i)}}function Tt(t,e,i,n,r){I.bind(),o.uniform1i(I.uniforms.uTarget,p.read.attach(0)),o.uniform1f(I.uniforms.aspectRatio,x.width/x.height),o.uniform2f(I.uniforms.point,t,e),o.uniform3f(I.uniforms.color,i,n,0),o.uniform1f(I.uniforms.radius,Gi(f.SPLAT_RADIUS/100)),E(p.write),p.swap(),o.uniform1i(I.uniforms.uTarget,C.read.attach(0)),o.uniform3f(I.uniforms.color,r.r,r.g,r.b),E(C.write),C.swap()}function Gi(t){let e=x.width/x.height;return e>1&&(t*=e),t}x.addEventListener("mousedown",t=>{let e=k(t.offsetX),i=k(t.offsetY),n=F.find(r=>r.id==-1);n==null&&(n=new Ge),wt(n,-1,e,i)});x.addEventListener("mousemove",t=>{let e=F[0];if(!e.down)return;let i=k(t.offsetX),n=k(t.offsetY);Rt(e,i,n)});window.addEventListener("mouseup",()=>{At(F[0])});x.addEventListener("touchstart",t=>{t.preventDefault();const e=t.targetTouches;for(;e.length>=F.length;)F.push(new Ge);for(let i=0;i<e.length;i++){let n=k(e[i].pageX),r=k(e[i].pageY);wt(F[i+1],e[i].identifier,n,r)}});x.addEventListener("touchmove",t=>{t.preventDefault();const e=t.targetTouches;for(let i=0;i<e.length;i++){let n=F[i+1];if(!n.down)continue;let r=k(e[i].pageX),a=k(e[i].pageY);Rt(n,r,a)}},!1);window.addEventListener("touchend",t=>{const e=t.changedTouches;for(let i=0;i<e.length;i++){let n=F.find(r=>r.id==e[i].identifier);n!=null&&At(n)}});window.addEventListener("keydown",t=>{t.code==="KeyP"&&(f.PAUSED=!f.PAUSED),t.key===" "&&Ee.push(parseInt(Math.random()*20)+5)});function wt(t,e,i,n){t.id=e,t.down=!0,t.moved=!1,t.texcoordX=i/x.width,t.texcoordY=1-n/x.height,t.prevTexcoordX=t.texcoordX,t.prevTexcoordY=t.texcoordY,t.deltaX=0,t.deltaY=0,t.color=Ve()}function Rt(t,e,i){t.prevTexcoordX=t.texcoordX,t.prevTexcoordY=t.texcoordY,t.texcoordX=e/x.width,t.texcoordY=1-i/x.height,t.deltaX=Xi(t.texcoordX-t.prevTexcoordX),t.deltaY=Vi(t.texcoordY-t.prevTexcoordY),t.moved=Math.abs(t.deltaX)>0||Math.abs(t.deltaY)>0}function At(t){t.down=!1}function Xi(t){let e=x.width/x.height;return e<1&&(t*=e),t}function Vi(t){let e=x.width/x.height;return e>1&&(t/=e),t}function Ve(){let t=Yi(Math.random(),1,1);return t.r*=.15,t.g*=.15,t.b*=.15,t}function Yi(t,e,i){let n,r,a,u,l,c,h,m;switch(u=Math.floor(t*6),l=t*6-u,c=i*(1-e),h=i*(1-l*e),m=i*(1-(1-l)*e),u%6){case 0:n=i,r=m,a=c;break;case 1:n=h,r=i,a=c;break;case 2:n=c,r=i,a=m;break;case 3:n=c,r=h,a=i;break;case 4:n=m,r=c,a=i;break;case 5:n=i,r=c,a=h;break}return{r:n,g:r,b:a}}function $i(t){return{r:t.r/255,g:t.g/255,b:t.b/255}}function Wi(t,e,i){let n=i-e;return(t-e)%n+e}function le(t){let e=o.drawingBufferWidth/o.drawingBufferHeight;e<1&&(e=1/e);let i=Math.round(t),n=Math.round(t*e);return o.drawingBufferWidth>o.drawingBufferHeight?{width:n,height:i}:{width:i,height:n}}function Ki(t,e,i){return{x:e/t.width,y:i/t.height}}function k(t){let e=window.devicePixelRatio||1;return Math.floor(t*e)}function ji(t){if(t.length==0)return 0;let e=0;for(let i=0;i<t.length;i++)e=(e<<5)-e+t.charCodeAt(i),e|=0;return e}
