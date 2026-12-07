const WHATSAPP="201061575172";
const COLORS=[["#e0446f","وردي"],["#a01826","أحمر"],["#8a5fd0","بنفسجي"],["#2fb5a8","تركواز"],["#f1cdc2","نude"],["#1b1b1d","أسود"],["#e8c26a","ذهبي"]];
const SERV=[["فيك نيلز","ألوان وأشكال جاهزة",250],["هارد جل","تركيب وتقوية",350],["تريتمنت","عناية وتقوية للظفر",300],["فايبر","تطويل بالفايبر",400]];
const TIMES=["9:00 ص","10:00 ص","11:00 ص","12:00 م","1:00 م","2:00 م","3:00 م","4:00 م","5:00 م","6:00 م","7:00 م","8:00 م","9:00 م","10:00 م"];
const gg=document.getElementById("gg"),lb=document.getElementById("lb"),lbi=document.getElementById("lbi");
gg.querySelectorAll("button").forEach(b=>{b.onclick=()=>{lbi.src=b.dataset.full;lb.showModal()}});
document.getElementById("lbc").onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()};
const sl=document.getElementById("slides");let cur=0;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!still){setInterval(()=>{const im=sl.children;im[cur].classList.remove("on");cur=(cur+1)%im.length;im[cur].classList.add("on")},4500);
const hr=document.querySelector(".hero");hr.addEventListener("pointermove",e=>{const r=hr.getBoundingClientRect();sl.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*8+"deg");sl.style.setProperty("--rx",(-((e.clientY-r.top)/r.height-.5))*6+"deg")});hr.addEventListener("pointerleave",()=>{sl.style.setProperty("--ry","0deg");sl.style.setProperty("--rx","0deg")})}
const svc=document.getElementById('svc'),list=document.getElementById('list');
SERV.forEach(([n,d,p],i)=>{svc.add(new Option(n,n));
const r=document.createElement('div');r.className='row';r.innerHTML=`<div>${n}<small>${d}</small></div><div><span class="pr">${p} ج</span> <button class="mini" type="button">احجزي</button></div>`;
r.querySelector('button').onclick=()=>{svc.value=n;document.getElementById('book').scrollIntoView()};list.appendChild(r)});
list.insertAdjacentHTML('beforeend','<div class="row"><div>أي ديزاين 3D<small>إضافة على أي خدمة</small></div><span class="pr">+50 ج</span></div>');
const d3=document.getElementById('d3');const price=()=>SERV.find(s=>s[0]==svc.value)[2]+(d3.checked?50:0);
const dateEl=document.getElementById('date'),slotsEl=document.getElementById('slots'),msg=document.getElementById('msg');
const td=new Date();td.setMinutes(td.getMinutes()-td.getTimezoneOffset());dateEl.min=dateEl.value=td.toISOString().slice(0,10);
let chosen=null;
function booked(){try{return JSON.parse(localStorage.getItem('booked')||'[]')}catch(e){return[]}}
function drawSlots(){slotsEl.innerHTML='';chosen=null;const b=booked();
TIMES.forEach(t=>{const s=document.createElement('button');s.type='button';s.className='slot';s.textContent=t;s.setAttribute('aria-pressed','false');s.disabled=b.includes(dateEl.value+' '+t);
s.onclick=()=>{chosen=t;[...slotsEl.children].forEach(x=>x.setAttribute('aria-pressed',x===s))};slotsEl.appendChild(s)})}
dateEl.onchange=drawSlots;drawSlots();
document.getElementById('f').onsubmit=e=>{e.preventDefault();
if(!chosen){msg.textContent='اختاري الساعة الأول.';return}
const nm=document.getElementById('name').value,ph=document.getElementById('phone').value;
try{const b=booked();b.push(dateEl.value+' '+chosen);localStorage.setItem('booked',JSON.stringify(b))}catch(_){}
const q=`حجز جديد - Nails by Basmala Mostafa\nالاسم: ${nm}\nالموبايل: ${ph}\nالخدمة: ${svc.value}${d3.checked?" + ديزاين 3D":""}\nالسعر: ${price()} ج\nالميعاد: ${dateEl.value} الساعة ${chosen}`;
msg.textContent='تم تسجيل طلبك — كمّلي الإرسال على واتساب لتأكيد الميعاد.';drawSlots();
window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(q),'_blank')};
