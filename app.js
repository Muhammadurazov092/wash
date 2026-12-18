$(function(){
const $$=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const esc=s=>$('<i>').text(s??'').html();
if(!$$('masters')) S('masters',[["Aziz Karimov",0,"Toshkent",9,4.9,320],["Bobur Aliyev",1,"Samarqand",6,4.7,210],["Sardor Yusupov",2,"Buxoro",12,4.8,415],["Jasur Nazarov",3,"Andijon",4,4.5,96]].map((m,i)=>({id:i+1,name:m[0],spec:m[1],city:m[2],exp:m[3],rating:m[4],jobs:m[5],phone:"+998900000"+(10+i)+"0",free:i%2==0,status:"approved"})));
if(!$$('reviews')) S('reviews',[{name:"Dilnoza",stars:5,text:"Tez va sifatli!",svc:0,date:"2026-11-02",ok:true},{name:"Rustam",stars:4,text:"Хорошая работа.",svc:4,date:"2026-11-20",ok:true}]);
if(!$$('prices')) S('prices',SVC.map(s=>+s.split('|')[3]));
let L=localStorage.lang||'uz';
const tr=k=>(T[L][k]??T.uz[k]??k),sv=i=>SVC[i].split('|');
function render(){
 $('[data-i18n]').each(function(){$(this).text(tr($(this).data('i18n')))});
 $('[data-ph]').each(function(){$(this).attr('placeholder',tr($(this).data('ph')))});
 const P=$$('prices'),q=$('#q').val().toLowerCase();
 $('#svcList').html(SVC.map((s,i)=>sv(i)[{uz:0,ru:1,en:2}[L]].toLowerCase().includes(q)?`<div class="col-md-6 col-lg-4"><div class="card-s" data-i="${i}"><div class="ico"><i class="fa-solid ${sv(i)[4]}"></i></div><h5>${esc(sv(i)[{uz:0,ru:1,en:2}[L]])}</h5><p class="text-info fw-bold">${tr('from')} ${P[i].toLocaleString()} ${tr('sum')}</p></div></div>`:'').join(''));
 $('#oSvc').html(SVC.map((s,i)=>`<option value="${i}">${esc(sv(i)[{uz:0,ru:1,en:2}[L]])}</option>`).join(''));
 $('#pList').html(SVC.map((s,i)=>`<tr><td>${esc(sv(i)[{uz:0,ru:1,en:2}[L]])}</td><td class="text-end">${tr('from')} ${P[i].toLocaleString()} ${tr('sum')}</td></tr>`).join(''));
 const cf=$('#fCity').val()||'',opts=CITIES.map(c=>`<option>${c}</option>`).join('');
 $('#fCity').html(`<option value="">${tr('all')}</option>`+opts).val(cf);$('#oCity,#mCity').html(opts);
 let M=$$('masters').filter(m=>m.status=='approved'&&(!cf||m.city==cf));
 M.sort($('#fSort').val()=='e'?(a,b)=>b.exp-a.exp:(a,b)=>b.rating-a.rating);
 $('#mList').html(M.map(m=>`<div class="col-md-6 col-lg-3"><div class="card-s text-center"><div class="ico mx-auto"><i class="fa fa-user-gear"></i></div><h5>${esc(m.name)}</h5><div>${esc(m.city)} · ${m.exp} ${tr('years')}</div><div class="text-warning">★ ${m.rating} (${m.jobs} ${tr('jobs')})</div><a href="tel:${esc(m.phone)}">${esc(m.phone)}</a><div><span class="dot" style="background:${m.free?'#2ecc71':'#e74c3c'}"></span> ${tr(m.free?'free':'busy')}</div></div></div>`).join(''));
 $('#rList').html($$('reviews').filter(r=>r.ok).map(r=>`<div class="col-md-4"><div class="card-s"><div class="text-warning">${'★'.repeat(r.stars)}</div><p>${esc(r.text)}</p><small>${esc(r.name)} · ${esc(sv(r.svc)[{uz:0,ru:1,en:2}[L]])} · ${esc(r.date)}</small></div></div>`).join(''));
 $('#faq').html(tr('faqs').split('|').map(f=>`<p><b>${esc(f.split(' — ')[0])}</b><br>${esc(f.split(' — ')[1])}</p>`).join(''));
 $('html').attr('lang',L);
}
function toast(m,c='success'){const e=$(`<div class="alert alert-${c}">${esc(m)}</div>`).appendTo('#toast');setTimeout(()=>e.remove(),4500)}
$('#lang').val(L).on('change',function(){L=this.value;localStorage.lang=L;render()});
$('#q,#fCity,#fSort').on('input change',render);
$('#theme').on('click',()=>{const d=document.documentElement.dataset.theme=='dark'?'light':'dark';document.documentElement.dataset.theme=d;localStorage.theme=d});
document.documentElement.dataset.theme=localStorage.theme||'light';
$(document).on('click','.card-s[data-i]',function(){const i=this.dataset.i,P=$$('prices');
 $('#sBody').html(`<h4>${esc(sv(i)[{uz:0,ru:1,en:2}[L]])}</h4><p class="text-info fw-bold">${tr('from')} ${P[i].toLocaleString()} ${tr('sum')}</p><a href="#order" class="btn btn-aqua" data-bs-dismiss="modal" onclick="$('#oSvc').val(${i})">${tr('order')}</a>`);new bootstrap.Modal('#sM').show()});
const okPhone=p=>/^\+998\d{9}$/.test(p.replace(/[\s-]/g,''));
$('#oForm').on('submit',function(e){e.preventDefault();const d=Object.fromEntries(new FormData(this));
 if(d.name.trim().length<2||!okPhone(d.phone)||d.addr.trim().length<3||d.problem.trim().length<5)return toast(tr('bad'),'danger');
 const id='AQ-'+Date.now().toString(36).toUpperCase().slice(-6),file=$('#oImg')[0].files[0];
 const save=img=>{const O=$$('orders',[]);O.push({id,...d,phone:d.phone.replace(/[\s-]/g,''),img,status:0,master:null,created:new Date().toISOString()});S('orders',O);this.reset();toast(tr('ok')+' '+id)};
 if(file&&file.size<400000){const r=new FileReader();r.onload=()=>save(r.result);r.readAsDataURL(file)}else save(null)});
$('#cbtn').on('click',()=>{const o=$$('orders',[]).find(x=>x.id==$('#cid').val().trim().toUpperCase());$('#cres').html(o?`<div class="alert alert-info">${o.id}: <b>${STATUS[L][o.status]}</b></div>`:`<div class="alert alert-warning">${tr('notfound')}</div>`)});
$('#mForm').on('submit',function(e){e.preventDefault();const d=Object.fromEntries(new FormData(this));
 if(!d.fn.trim()||!d.ln.trim()||!okPhone(d.phone)||d.exp==='')return toast(tr('bad'),'danger');
 const M=$$('masters');M.push({id:Date.now(),name:d.fn.trim()+' '+d.ln.trim(),spec:0,city:d.city,exp:+d.exp,rating:0,jobs:0,phone:d.phone,free:true,bio:d.bio,status:'pending'});S('masters',M);this.reset();bootstrap.Modal.getInstance('#mReg').hide();toast(tr('pending'))});
$(window).on('scroll',()=>$('#top').toggle(scrollY>400));$('#top').on('click',()=>scrollTo({top:0,behavior:'smooth'}));
if(localStorage.ck)$('#cookie').remove();$('#ck').on('click',()=>{localStorage.ck=1;$('#cookie').remove()});
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#inst').removeClass('d-none')});$('#inst').on('click',()=>dp&&dp.prompt());
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js').catch(()=>{});
render();setTimeout(()=>$('#loader').css('opacity',0).delay(500).hide(0),600);
});
