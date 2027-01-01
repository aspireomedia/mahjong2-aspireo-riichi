(function(){
  var nav=document.querySelector('.nav');
  if(nav)addEventListener('scroll',function(){nav.classList.toggle('is-s',scrollY>10)},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  function count(el){var t=+el.dataset.count,s=el.dataset.suf||'',d=1100,t0=performance.now();
    (function f(n){var p=Math.min((n-t0)/d,1);el.textContent=(el.dataset.dec?(t*p).toFixed(+el.dataset.dec):Math.round(t*p).toLocaleString('en-US'))+s;if(p<1)requestAnimationFrame(f)})(t0)}
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  document.querySelectorAll('[data-t]').forEach(function(list){
    var btns=list.querySelectorAll('[data-k]'),box=document.querySelector(list.dataset.t);
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-selected',x===b)});
      box.querySelectorAll('[data-p]').forEach(function(p){p.hidden=p.dataset.p!==b.dataset.k})})})});
  document.querySelectorAll('.acc details').forEach(function(d){d.addEventListener('toggle',function(){
    if(d.open)document.querySelectorAll('.acc details').forEach(function(o){if(o!==d)o.open=false})})});
  var m=document.querySelector('.burger'),nl=document.querySelector('.nav__links');
  if(m&&nl)m.addEventListener('click',function(){nl.classList.toggle('open')});
})();

(function(){
  function hash(a){var h=2166136261;for(var i=0;i<a.length;i++){h^=a.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%100}
  function rp(n){return 'Rp '+n.toLocaleString('id-ID')}
  var grid=document.getElementById('grid');if(!grid)return;
  var DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var HRS=['18:00','19:00','20:00','21:00','22:00','23:00','00:00','01:00'];
  var ROWS=[];for(var i=1;i<=10;i++)ROWS.push({id:'T'+i,n:'Table '+i,s:'4 seats',r:75000});
  ROWS.push({id:'R1',n:'Room A',s:'Private, 8 seats',r:150000},{id:'R2',n:'Room B',s:'Private, 8 seats',r:150000});
  var base=new Date();base.setHours(0,0,0,0);var day=0,sel={row:null,from:-1,to:-1};
  var dsel=document.getElementById('dsel');
  for(var d=0;d<5;d++){var dt=new Date(base);dt.setDate(base.getDate()+d);var b=document.createElement('button');b.type='button';b.innerHTML=DN[dt.getDay()]+'<b>'+dt.getDate()+'</b>';if(!d)b.className='is-on';
    (function(b,d){b.addEventListener('click',function(){day=d;sel={row:null,from:-1,to:-1};dsel.querySelectorAll('button').forEach(function(x){x.classList.toggle('is-on',x===b)});draw()})})(b,d);dsel.appendChild(b)}
  function taken(r,h){var wk=(new Date(base.getTime()+day*864e5).getDay()%6===5||new Date(base.getTime()+day*864e5).getDay()===6)?40:22;return hash('d'+day+r.id+h)<wk+(h>=2&&h<=5?14:0)}
  function draw(){
    grid.innerHTML='';var hd=document.createElement('div');hd.className='gr';hd.innerHTML='<span></span>'+HRS.map(function(h){return '<span class="hd">'+h+'</span>'}).join('');grid.appendChild(hd);
    ROWS.forEach(function(r){var row=document.createElement('div');row.className='gr';row.innerHTML='<span class="rn">'+r.n+'<small>'+r.s+'</small></span>';
      HRS.forEach(function(h,i){var c=document.createElement('button');c.type='button';c.setAttribute('aria-label',r.n+' at '+h);
        if(taken(r,i))c.disabled=true;
        else if(sel.row===r.id&&i>=sel.from&&i<=sel.to)c.className='s';
        c.addEventListener('click',function(){click(r,i)});row.appendChild(c)});grid.appendChild(row)});
    sum()}
  function click(r,i){
    if(sel.row!==r.id){sel={row:r.id,from:i,to:i}}
    else if(i>=sel.from&&i<=sel.to){if(i===sel.from&&i===sel.to)sel={row:null,from:-1,to:-1};else if(i===sel.to)sel.to--;else sel.from=i}
    else if(i===sel.to+1||i===sel.from-1){var lo=Math.min(i,sel.from),hi=Math.max(i,sel.to),ok=true;for(var k=lo;k<=hi;k++)if(taken(r,k))ok=false;if(ok){sel.from=lo;sel.to=hi}else sel={row:r.id,from:i,to:i}}
    else sel={row:r.id,from:i,to:i};
    draw()}
  function sum(){var sv=document.getElementById('sv'),sp=document.getElementById('sp');
    if(!sel.row){sv.textContent='Nothing selected yet';sp.textContent='Rp 0';return}
    var r=ROWS.filter(function(x){return x.id===sel.row})[0],h=sel.to-sel.from+1,end=(+HRS[sel.to].slice(0,2)+1)%24;
    sv.textContent=r.n+', '+HRS[sel.from]+' to '+(end<10?'0':'')+end+':00 ('+h+' h)';sp.textContent=rp(r.r*h)}
  document.getElementById('go').addEventListener('click',function(){var m=document.getElementById('msg');m.textContent=sel.row?'Demo: '+document.getElementById('sv').textContent+' would be held for 15 minutes. Nothing was saved.':'Select at least one free hour first.'});
  draw();
  var EV=[['Friday Riichi Open','Fri, 19.30','Rp 200.000 buy-in',16,12,'Four hanchan, rank points, free drink for every seat.'],['Hong Kong Classic','Sun, 14.00','Rp 150.000 buy-in',24,17,'Fast three hour format with a dim sum brunch included.'],['Newbies Cup','Sat, 16.00','Rp 90.000 buy-in',12,5,'Friendly table for first timers, with a host at each table.']];
  var evg=document.getElementById('evg');
  EV.forEach(function(e){var a=document.createElement('article');a.className='ec rv in';a.innerHTML='<time>'+e[1]+'</time><h3>'+e[0]+'</h3><p>'+e[5]+'</p><div class="meta"><span>'+e[2]+'</span></div><div class="bar2"><i style="width:'+Math.round(e[4]/e[3]*100)+'%"></i></div><div class="seats"><span class="sn">'+e[4]+' of '+e[3]+' seats taken</span><span>'+(e[3]-e[4])+' left</span></div><button class="btn btn--n" type="button">Register</button>';
    var btn=a.querySelector('button'),on=false,n=e[4];btn.addEventListener('click',function(){on=!on;n+=on?1:-1;btn.textContent=on?'Registered':'Register';btn.classList.toggle('is-done',on);a.querySelector('.sn').textContent=n+' of '+e[3]+' seats taken';a.querySelector('.bar2 i').style.width=Math.round(n/e[3]*100)+'%';a.querySelector('.seats span:last-child').textContent=(e[3]-n)+' left'});evg.appendChild(a)});
  var P=[['Kenji Tan',48,71,1840],['Maya Putri',52,66,1722],['Budi Santoso',44,61,1605],['Sherly Wong',39,58,1411],['Andre Lim',41,54,1302],['Dewi Anggraini',36,52,1190],['Rio Pratama',33,49,1044],['Lina Chen',30,47,962]];
  function fill(id,mult){document.getElementById(id).innerHTML=P.map(function(p,i){var ini=p[0].split(' ').map(function(x){return x[0]}).join('');return '<tr><td>'+(i+1)+'</td><td><span class="av">'+ini+'</span>'+p[0]+'</td><td>'+Math.round(p[1]*mult)+'</td><td>'+p[2]+'%</td><td><b>'+Math.round(p[3]*mult).toLocaleString('id-ID')+'</b></td></tr>'}).join('')}
  fill('tm',1);fill('ta',4.2);
})();
