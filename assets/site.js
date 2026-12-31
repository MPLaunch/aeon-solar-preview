(function(){"use strict";
var D=document,H=D.documentElement,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
/* top bar, phone menu, phone bar */
function onScroll(){H.classList.toggle("scrolled",scrollY>6)}addEventListener("scroll",onScroll,{passive:true});onScroll();
var burger=$(".burger"),menu=$("#menu"),pushed=false;
function setMenu(open,viaBack){if(menu.hidden!==open)return;menu.hidden=!open;H.classList.toggle("locked",open);burger.setAttribute("aria-expanded",open);$("span",burger).textContent=open?"Close":"Menu";$("main").inert=open;
  if(open){history.pushState({menu:1},"");pushed=true}else if(pushed){pushed=false;if(!viaBack)history.back()}}
burger.addEventListener("click",function(){if(menu.hidden&&why&&!why.hidden){back=burger;shutWhy()}setMenu(menu.hidden)});
addEventListener("popstate",function(){setMenu(false,true)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&!menu.hidden){setMenu(false);burger.focus()}});
$$("a",menu).concat($(".logo")).forEach(function(a){a.addEventListener("click",function(e){if(menu.hidden)return;var h=a.getAttribute("href");
  if(/^tel:/.test(h)){setMenu(false);return}
  e.preventDefault();pushed=false;setMenu(false);if(h.charAt(0)==="#"){history.replaceState(null,"",h);var t=$(h);if(t)t.scrollIntoView()}else location.replace(a.href)})});
matchMedia("(min-width:1180px)").addEventListener("change",function(){setMenu(false)});
var pb=$(".phonebar");
if("IntersectionObserver"in window){var vis={},look=function(el,k,m){if(el)new IntersectionObserver(function(x){vis[k]=x[x.length-1].isIntersecting;pb.classList.toggle("away",!!(vis.top||vis.form))},{rootMargin:m||"0px"}).observe(el)};
  pb.classList.add("away");look($(".hero .pair,.first .pair,.first .btn"),"top","-"+($(".bar").offsetHeight)+"px 0px 0px 0px");look($("#quote"),"form")}
/* preview note */
var about=$(".about");$(".concept").addEventListener("click",function(){about.showModal()});about.addEventListener("click",function(e){if(e.target===about||e.target.closest(".btn"))about.close()});

/* "Why these pages?": opens by itself 5 seconds after load, once a visit. It waits for the day in the first screen, for someone typing and for an open menu, and never opens for a speed test */
var why=$("#why"),whyb=$(".whyt"),back=null;
function seen(set){try{if(set)sessionStorage.setItem("aeon-why","1");return!!sessionStorage.getItem("aeon-why")}catch(e){return!!set}}
function openWhy(){if(!why.hidden)return;back=D.activeElement;why.hidden=false;H.classList.add("locked");seen(true);$(".x",why).focus({preventScroll:true})}
function shutWhy(){if(why.hidden)return;why.hidden=true;H.classList.remove("locked");if(back&&back.focus)back.focus({preventScroll:true})}
if(why){whyb.addEventListener("click",openWhy);why.addEventListener("click",function(e){if(e.target===why||e.target.closest(".x"))shutWhy()});
  $$("a",why).forEach(function(a){a.addEventListener("click",function(e){if(a.hasAttribute("aria-current")){e.preventDefault();shutWhy()}})});
  addEventListener("keydown",function(e){if(why.hidden)return;if(e.key==="Escape"){shutWhy();return}if(e.key!=="Tab")return;var f=[$(".x",why),$(".why-b",why)].concat($$("a",why)),i=f.indexOf(D.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}});
  addEventListener("pageshow",function(e){if(e.persisted)shutWhy()});
  if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!seen()){var ran=false,t0=0,poll=function(){if(seen())return;var a=D.activeElement,d=$("#day"),b=$(".again");
      if(d&&(d.classList.contains("playing")||b.hidden&&Date.now()-t0<12000&&!matchMedia("(prefers-reduced-motion:reduce)").matches)){ran=true;setTimeout(poll,150);return}
      if(ran){ran=false;setTimeout(poll,1200);return}
      if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=="range"||!menu.hidden||about.open||D.visibilityState!=="visible"){setTimeout(poll,2000);return}openWhy()},arm=function(){t0=Date.now();setTimeout(poll,5000)};
    if(D.readyState==="complete")arm();else addEventListener("load",arm)}}

/* the garage: the sun slides off, evening falls, once. The page itself holds the evening picture */
var shot=$("#shot");
if(shot&&"IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var ev=$("img",shot),lay=["shade","day"].map(function(n){var i=ev.cloneNode();i.className="over "+(n==="day"?"sun":n);i.alt="";["src","srcset"].forEach(function(a){i.setAttribute(a,ev.getAttribute(a).replace(/evening/g,n))});i.loading="lazy";shot.appendChild(i);return i}),
  eye=new IntersectionObserver(function(x){if(!x[x.length-1].isIntersecting)return;eye.disconnect();Promise.race([Promise.all(lay.concat(ev).map(function(i){i.loading="eager";return i.decode().catch(function(){})})),new Promise(function(r){setTimeout(r,2500)})]).then(function(){setTimeout(function(){shot.classList.add("eve");setTimeout(function(){lay.forEach(function(i){i.remove()})},4200)},700)})},{threshold:.5});eye.observe(shot)}
/* quote form: a preview, nothing is sent */
var form=$("#form");
if(form){var said=$(".said",form),bad=function(e,on){if(on)e.setAttribute("aria-invalid","true");else e.removeAttribute("aria-invalid")},send=function(){var n=form.elements.name,p=form.elements.phone,m=form.elements.email,a=!n.value.trim(),b=p.value.replace(/\D/g,"").length<8,c=!!m&&!!m.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim());bad(n,a);bad(p,b);if(m)bad(m,c);said.classList.toggle("bad",a||b||c);
  said.textContent=a||b?"Please add your name and phone number.":c?"Please enter a valid email address.":"This is a preview, so nothing was sent.";if(a)n.focus();else if(b)p.focus();else if(c)m.focus()};
  $("button",form).addEventListener("click",send);form.addEventListener("submit",function(e){e.preventDefault()});form.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();send()}})}

/* THE DAY: one fixed picture, 5 am to 10 pm. A film with a keyframe on every frame if there is one, else the four stills mixed by time */
(function(){
var box=$("#day"),dd=$("#daydata");if(!box||!dd)return;
var C=JSON.parse(dd.textContent),A=C.day.start,Z=C.day.end,range=$("#time"),sky=$(".sky",box),big=$(".now b span",box),small=$(".now .l",box),btn=$(".again",box),img=$("img",box),cv=$("canvas",box),
 calm=matchMedia("(prefers-reduced-motion:reduce)"),phone=matchMedia(C.phone),cx=cv.getContext("2d"),probe=D.createElement("canvas"),px=probe.getContext("2d",{willReadFrequently:true}),
 cur=A,film=null,pics={},run=null,raf=0,last=0,settle=0,sought=-1,shown="",ready=false,touched=false,hold=0,cam;
probe.width=8;probe.height=2;
function nowT(){var q=/[?&]now=(\d+):(\d+)/.exec(location.search);if(q)return+q[1]*60+ +q[2];
  try{var o={};new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Melbourne",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(p){o[p.type]=+p.value});return(o.hour%24)*60+o.minute}catch(e){return 720}}
function onDay(t){return t<A||t>Z?Z:t}
function clock(t){return((Math.floor(t/60)+11)%12+1)+":"+("0"+t%60).slice(-2)+(t<720?" am.":" pm.")}
/* "It's 2:10 pm." when it shows the real time, plain "2:10 pm." while the day is played or dragged */
function say(t,live){t=Math.round(t)%1440;var l=C.lines[0][1];C.lines.forEach(function(x){if(t>=x[0])l=x[1]});var c=(live?"It\u2019s ":"")+clock(t),k=c+l;if(k===shown)return;shown=k;big.textContent=c;if(small.textContent!==l)small.textContent=l;
  range.setAttribute("aria-valuetext",c+" "+l);range.style.setProperty("--sun",t>=C.day.rise&&t<C.day.set?"#f5a70b":"#2f64a8")}
/* navy or white words: whichever the sky behind them needs */
function ink(){try{var r=box.getBoundingClientRect(),w=$(".now",box).getBoundingClientRect(),k=Math.max(r.width/cv.width,r.height/cv.height),ox=(r.width-cv.width*k)/2;
  px.drawImage(cv,(w.left-r.left-ox)/k,(w.top-r.top)/k,w.width/k,w.height/k,0,0,8,2);var d=px.getImageData(0,0,8,2).data,s=0,f=function(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
  for(var i=0;i<64;i+=4)s+=.2126*f(d[i])+.7152*f(d[i+1])+.0722*f(d[i+2]);s/=16;var dark=cur<C.day.rise||cur>=C.day.set,white=s<(dark?.36:.2);sky.classList.toggle("light",white);box.style.setProperty("--fade",dark&&white?Math.min(.86,Math.max(0,(s-.06)/.14)).toFixed(2):0)}catch(e){}}
/* stills: which two pictures, and how much of the second */
var keys=C.stills.map(function(s){return[+s.slice(0,2)*60+ +s.slice(2),s]}),night=keys[keys.length-1][1];keys=[[A,night],[A+35,night]].concat(keys,[[Z,night]]);keys.forEach(function(k,i){if(k[0]===720)keys.splice(i+1,0,[990,k[1]])});
function mix(t){for(var i=1;i<keys.length-1&&keys[i][0]<t;)i++;var a=keys[i-1],b=keys[i],u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));return[a[1],b[1],u*u*(3-2*u)]}
function near(t){var m=mix(t);return m[2]<.5?m[0]:m[1]}
function draw(dt){if(film){if(film.readyState>=2&&!film.seeking){cx.globalAlpha=settle<=1||!run&&settle>90?1:1-Math.exp(-dt/42);cx.drawImage(film,0,0,cv.width,cv.height)}}
  else{var m=mix(cur),a=pics[m[0]],b=pics[m[1]];if(!a)return; /* the phone was turned: the other set of pictures is still loading */
  cx.globalAlpha=1;cx.drawImage(a,0,0,cv.width,cv.height);if(b&&m[2]>0&&m[0]!==m[1]){cx.globalAlpha=m[2];cx.drawImage(b,0,0,cv.width,cv.height)}}
  cx.globalAlpha=1;if(!cv.classList.contains("on")&&(!film||film.readyState>=2))cv.classList.add("on")}
function seek(){if(!film||film.seeking)return;var n=C.frames||103,i=Math.round((cur-A)/(Z-A)*(n-1)),w=film.duration*(i+.5)/n;if(i!==sought){sought=i;film.currentTime=w;settle=Math.max(settle,24)}}
function loop(now){raf=0;var dt=Math.min(120,now-(last||now-16));last=now;
  if(run){run.p+=dt/run.ms;run.n++;run.sum+=dt;if(run.n===14&&run.sum/14>100)run.p=1;var u=Math.min(1,run.p),e=.5-Math.cos(Math.PI*u)/2;e=e*.6+u*.4;cur=run.from+(run.to-run.from)*e;range.value=cur;
    if(u>=1){cur=run.to;range.value=cur;say(run.label,true);stop();settle=26}else say(Math.round(cur/10)*10)}
  seek();draw(dt);ink();settle--;if(run||settle>0||film&&film.seeking)raf=requestAnimationFrame(loop);else last=0}
function wake(n){settle=Math.max(settle,n||2);if(!raf)raf=requestAnimationFrame(loop)}
function stop(){run=null;box.classList.remove("playing");btn.classList.remove("stop");$("span",btn).textContent="Play";$("em",btn).hidden=false}
function play(){var t=nowT(),to=onDay(t);cur=A;last=0;run={from:A,to:to,label:t,p:0,n:0,sum:0,ms:2200+2000*(to-A)/(Z-A)};box.classList.add("playing");btn.hidden=false;btn.classList.add("stop");$("span",btn).textContent="Stop";$("em",btn).hidden=true;sky.classList.add("set");say(A);wake()}
function pick(){cam=phone.matches?"phone":"pc";cv.width=cam==="pc"?2048:780;cv.height=cam==="pc"?720:860}
function loadStills(done){var n=C.stills.length;C.stills.forEach(function(s){var i=new Image();i.decoding="async";i.onload=function(){pics[s]=i;if(!--n)done()};i.src="assets/film/"+cam+"-"+s+".webp"})}
function load(done){pick();if(!C.film){loadStills(done);return}
  var v=D.createElement("video"),over=false,fin=function(ok){if(over)return;over=true;if(ok)film=v;done&&(ok?done():loadStills(done))};v.muted=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";
  C.film[cam].forEach(function(u){var s=D.createElement("source");s.src=u;s.type=/webm/.test(u)?"video/webm":"video/mp4";s.onerror=function(){if(s===v.lastChild)fin(false)};v.appendChild(s)});
  v.addEventListener("canplaythrough",function(){var p=v.play();if(p&&p.then)p.then(function(){v.pause();fin(true)},function(){fin(true)});else fin(true)},{once:true});setTimeout(function(){fin(v.readyState>=3)},9000);v.load()}
/* the finished picture without movement */
function still(t,live){pick();cur=onDay(t);range.value=cur;say(t,live);sky.classList.add("set");var s=near(cur),i=new Image();i.onload=function(){pics[s]=i;cx.globalAlpha=1;cx.drawImage(i,0,0,cv.width,cv.height);cv.classList.add("on");ink()};i.src="assets/film/"+cam+"-"+s+".webp"}
btn.addEventListener("click",function(){if(run){var c=Math.round(cur/10)*10;stop();cur=c;range.value=c;say(c);wake(26)}else play()});
function moved(){touched=true;if(run)stop();cur=+range.value;say(Math.round(cur/10)*10);box.classList.add("moving");clearTimeout(hold);hold=setTimeout(function(){box.classList.remove("moving")},500);if(ready)wake(26);else if(calm.matches)still(Math.round(cur/10)*10)}
range.addEventListener("input",moved);
range.addEventListener("keydown",function(e){var s={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10,PageUp:60,PageDown:-60}[e.key];if(!s)return;e.preventDefault();range.value=Math.round(+range.value/10)*10+s;moved()});
phone.addEventListener("change",function(){if(run)stop();cv.classList.remove("on");film=null;pics={};sought=-1;if(ready){ready=false;load(function(){ready=true;wake(26)})}else still(cur)});
if(calm.matches){still(nowT(),true);return}
say(A);range.value=A;sky.classList.add("set");if(img.complete)first();else img.addEventListener("load",first);
function first(){if(ready||cv.classList.contains("on"))return;pick();cx.drawImage(img,0,0,cv.width,cv.height);ink()}
function go(){load(function(){ready=true;var s=function(){if(D.visibilityState==="visible"){D.removeEventListener("visibilitychange",s);setTimeout(function(){if(touched)wake(26);else play()},250)}};D.addEventListener("visibilitychange",s);s()})}
if(D.readyState==="complete")go();else addEventListener("load",go);
})();
})();

/* counts a visit only from our own links (?v=) */
(function(){try{
  if(navigator.webdriver)return;
  var v=new URLSearchParams(location.search).get('v');
  if(!v)return;
  var slug="aeon-solar-preview", label="", phone="";
  var k="mpl_seen_"+slug, last=+localStorage.getItem(k)||0;
  if(Date.now()-last<432e5)return;
  var fired=false,dwell=0,t=null;
  function live(){return document.visibilityState==="visible";}
  function send(how){
    if(fired||!live())return; fired=true; if(t)clearInterval(t);
    localStorage.setItem(k,String(Date.now()));
    new Image().src="https://mplaunch.com.au/api/preview-view?slug="+encodeURIComponent(slug)
      +"&label="+encodeURIComponent(label)+"&phone="+encodeURIComponent(phone)
      +"&src="+encodeURIComponent(v)+"&via="+how+"&t="+Date.now();
  }
  function start(){
    t=setInterval(function(){if(!live())return; dwell+=500; if(dwell>=5000)send("dwell");},500);
    ["pointerdown","scroll","keydown"].forEach(function(e){
      addEventListener(e,function(){send("interaction");},{once:true,passive:true});});
  }
  if(document.prerendering){document.addEventListener("prerenderingchange",start,{once:true});}
  else{start();}
}catch(e){}})();
