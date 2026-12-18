$(function(){
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const esc=s=>$('<i>').text(s??'').html(),ST=STATUS.uz;
function show(){$('#login').hide();$('#dash').removeClass('d-none');draw()}
$('#go').on('click',()=>{if($('#u').val()=='admin'&&$('#p').val()=='aquafix2026'){sessionStorage.adm=1;show()}else alert('Login yoki parol xato')});
$('#out').on('click',()=>{sessionStorage.removeItem('adm');location.reload()});
function draw(){const O=G('orders',[]),M=G('masters',[]),R=G('reviews',[]),P=G('prices',[]);
 const st=[['Jami',O.length],['Yangi',O.filter(o=>o.status==0).length],['Yakunlangan',O.filter(o=>o.status==4).length],['Bekor',O.filter(o=>o.status==5).length],['Ustalar',M.filter(m=>m.status=='approved').length],['Kutilmoqda',M.filter(m=>m.status=='pending').length]];
 $('#stats').html(st.map(s=>`<div class="col-6 col-md-2"><div class="card-s text-center"><h3>${s[1]}</h3>${s[0]}</div></div>`).join(''));
 const ap=M.filter(m=>m.status=='approved');
 $('#oT').html(O.map((o,i)=>`<tr><td>${esc(o.id)}</td><td>${esc(o.name)}<br>${esc(o.phone)}</td><td>${esc(SVC[o.service].split('|')[0])}</td><td><select class="form-select form-select-sm os" data-i="${i}">${ST.map((s,j)=>`<option value="${j}" ${j==o.status?'selected':''}>${s}</option>`)}</select></td><td><select class="form-select form-select-sm om" data-i="${i}"><option value="">—</option>${ap.map(m=>`<option value="${m.id}" ${m.id==o.master?'selected':''}>${esc(m.name)}</option>`)}</select></td></tr>`).join('')||'<tr><td>Buyurtma yo\'q</td></tr>');
 $('#mT').html(M.map((m,i)=>`<tr><td>${esc(m.name)}</td><td>${esc(m.city)}</td><td>${m.status}</td><td><button class="btn btn-sm btn-success ma" data-i="${i}" data-s="approved">Tasdiqlash</button> <button class="btn btn-sm btn-danger ma" data-i="${i}" data-s="blocked">Bloklash</button></td></tr>`).join(''));
 $('#rT').html(R.map((r,i)=>`<div class="mb-1">${esc(r.name)}: ${esc(r.text)} <button class="btn btn-sm btn-outline-success rv" data-i="${i}">${r.ok?'Yashirish':'Tasdiqlash'}</button></div>`).join(''));
 $('#pT').html(P.map((p,i)=>`<div class="col-md-4"><label class="small">${esc(SVC[i].split('|')[0])}</label><input type="number" min="0" class="form-control pr" data-i="${i}" value="${p}"></div>`).join(''))}
$(document).on('change','.os',function(){const O=G('orders',[]);O[this.dataset.i].status=+this.value;S('orders',O)});
$(document).on('change','.om',function(){const O=G('orders',[]),o=O[this.dataset.i];o.master=this.value||null;if(o.master&&o.status<2)o.status=2;S('orders',O);draw()});
$(document).on('click','.ma',function(){const M=G('masters',[]);M[this.dataset.i].status=this.dataset.s;S('masters',M);draw()});
$(document).on('click','.rv',function(){const R=G('reviews',[]);R[this.dataset.i].ok=!R[this.dataset.i].ok;S('reviews',R);draw()});
$(document).on('change','.pr',function(){const P=G('prices',[]);P[this.dataset.i]=Math.max(0,+this.value||0);S('prices',P)});
if(sessionStorage.adm)show();
});
