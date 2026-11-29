{
const SC={};const iso=(name,fn)=>{SC[name]=fn};
const draw=(svg,fn)=>{
  const[ox,oy]=svg.dataset.o.split(',').map(Number);let o='';
  const S=(x,y,z)=>[+(ox+x-y).toFixed(1),+(oy+(x+y)/2-z).toFixed(1)];
  const b={S,
    poly(p,f,a=''){o+=`<polygon points="${p.map(q=>S(...q).join(',')).join(' ')}" fill="${f}" ${a}/>`},
    line(p,q,c,w=2,a=''){const A=S(...p),B=S(...q);o+=`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${a}/>`},
    box(x,y,z,w,d,h,t,l,r,a=''){
      b.poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],r,a);
      b.poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],l,a);
      b.poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],t,a)},
    ring(cx,cy,ra,rb,z,n=48){const p=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;p.push([cx+ra*Math.cos(t),cy+rb*Math.sin(t),z])}return p},
    ell(cx,cy,ra,rb,z,f,a=''){b.poly(b.ring(cx,cy,ra,rb,z),f,a)},
    cyl(cx,cy,ra,rb,z,h,side,top){for(let k=0;k<h;k+=2)b.ell(cx,cy,ra,rb,z+k,side);b.ell(cx,cy,ra,rb,z+h,top)},
    vcirc(cx,y,cz,r,f,a=''){const p=[];for(let i=0;i<40;i++){const t=i/40*Math.PI*2;p.push([cx+r*Math.cos(t),y,cz+r*Math.sin(t)])}b.poly(p,f,a)},
    room(R,H,wl,wr,fl,gl){
      b.poly([[0,0,0],[0,R,0],[0,R,H],[0,0,H]],wl);b.poly([[0,0,0],[R,0,0],[R,0,H],[0,0,H]],wr);
      b.poly([[0,0,0],[R,0,0],[R,R,0],[0,R,0]],fl);
      for(let i=50;i<R;i+=50){b.line([i,0,0],[i,R,0],gl,1);b.line([0,i,0],[R,i,0],gl,1)}},
    raw(s){o+=s}};
  fn(b);svg.innerHTML=o;
};

/* dépannage : fuite sous évier, caisse à outils */
iso('fix',b=>{
  const R=240,H=250;
  b.room(R,H,'#dce5ee','#eef3f8','#d3dbe3','#c2ccd6');
  for(let x=0;x<=R;x+=24)b.line([x,0,90],[x,0,170],'#ffffff',1.2);
  for(let z=90;z<=170;z+=40)b.line([0,0,z],[R,0,z],'#ffffff',1.2);
  b.poly([[0,0,90],[R,0,90],[R,0,170],[0,0,170]],'#2a9df4','opacity=".12"');
  // tuyaux apparents sur le mur gauche
  b.box(0,20,34,6,190,8,'#e08b4a','#c8763d','#a85f2e');
  b.box(0,20,60,6,190,8,'#5cb8ff','#2a9df4','#1c7fcf');
  b.box(0,58,30,8,8,16,'#1d2833','#1d2833','#0f1720');
  b.box(2,54,46,4,16,4,'#e5484d','#c93a3f','#a82e33');
  b.box(0,136,31,9,12,14,'#9aa8b5','#7f8e9c','#6b7a88');
  b.ell(34,150,30,20,0,'#5cb8ff','opacity=".55"');b.ell(38,152,16,11,0,'#bfe8ff','opacity=".7"');
  const[jx,jy]=b.S(6,142,31);
  b.raw(`<path class="drip" d="M${jx},${jy}c-4,6 -6,9 -6,12a6,6 0 0 0 12,0c0-3-2-6-6-12z" fill="#2a9df4"/><path class="drip d2" d="M${jx},${jy}c-4,6 -6,9 -6,12a6,6 0 0 0 12,0c0-3-2-6-6-12z" fill="#5cb8ff"/>`);
  // meuble évier sur le mur droit
  b.box(70,0,0,120,58,86,'#1b3a58','#0f2a44','#0b2238');
  b.line([130,58,8],[130,58,80],'#2b5174',2);
  b.box(66,0,86,128,62,6,'#f7f9fb','#e1e8ee','#ccd6df');
  b.poly([[100,12,92],[160,12,92],[160,44,92],[100,44,92]],'#9fb0c0');
  b.line([130,6,92],[130,6,122],'#1d2833',4);b.line([130,6,122],[130,22,118],'#1d2833',4);
  // caisse à outils
  b.ell(160,170,44,26,0,'#000','opacity=".12"');
  b.box(124,150,0,74,40,34,'#ff9d5c','#e8742f','#c85f22');
  b.box(124,150,34,74,40,4,'#ffb07a','#e8742f','#c85f22');
  b.line([146,170,38],[146,170,52],'#1d2833',4);b.line([176,170,38],[176,170,52],'#1d2833',4);b.line([146,170,52],[176,170,52],'#1d2833',4);
  // clé à molette posée au sol
  const[wx,wy]=b.S(200,90,0);
  b.raw(`<g transform="translate(${wx} ${wy}) rotate(-28)"><rect x="-46" y="-5" width="70" height="10" rx="5" fill="#8a99a8"/><path d="M22-14h16a8 8 0 0 1 0 28H22v-8h10v-12H22z" fill="#8a99a8"/><rect x="-46" y="-5" width="70" height="4" rx="2" fill="#c3cfda"/></g>`);
});

/* salle de bain */
iso('bath',b=>{
  const R=250,H=270;
  b.room(R,H,'#dce5ee','#eef3f8','#d3dbe3','#c2ccd6');
  for(let x=0;x<=R;x+=22)b.line([x,0,0],[x,0,150],'#ffffff',1.2);
  for(let z=0;z<=150;z+=44)b.line([0,0,z],[R,0,z],'#ffffff',1.2);
  b.poly([[0,0,150],[R,0,150],[R,0,154],[0,0,154]],'#c8d6e3');
  b.poly([[0,60,125],[0,175,125],[0,175,235],[0,60,235]],'#0b2a45');
  b.poly([[0,66,131],[0,169,131],[0,169,229],[0,66,229]],'url(#gSky)');
  b.line([0,117,131],[0,117,229],'#0b2a45',4);
  b.poly([[12,70,0],[12,175,0],[150,235,0],[150,125,0]],'#ffffff','opacity=".35"');
  for(const z of [60,82,104,126,148])b.line([0,200,z],[0,240,z],'#1d2833',4);
  b.line([0,200,52],[0,200,156],'#1d2833',5);b.line([0,240,52],[0,240,156],'#1d2833',5);
  b.poly([[0,208,126],[0,232,126],[0,232,78],[0,208,78]],'#2a9df4');
  b.vcirc(78,0,180,44,'#ffffff','opacity=".5"');b.vcirc(78,0,180,38,'url(#gMir)');
  b.box(28,0,72,100,42,30,'#c4915f','#9c6a3d','#7d5230');
  b.box(24,0,102,108,46,6,'#ffffff','#e5ecf2','#d0dae3');
  b.ell(78,24,24,14,108,'#e9f0f6');b.ell(78,24,18,10,108,'#c7d5e1');
  b.line([78,4,108],[78,4,128],'#1d2833',4);b.line([78,4,128],[78,16,126],'#1d2833',4);
  b.box(160,0,0,R-160,88,4,'#ffffff','#e2e9ef','#cdd7e0');
  for(let x=160;x<=R;x+=22)b.line([x,0,0],[x,0,H],'#ffffff',1.2);
  b.line([206,0,250],[206,42,250],'#1d2833',4);
  for(const[dx,dy]of[[-12,-6],[0,-10],[12,-4],[-14,6],[-2,4],[10,8],[2,14],[-8,16]])
    b.line([206+dx,44+dy,240],[206+dx,44+dy,6],'#5cb8ff',2,'class="rain" opacity=".75"');
  b.ell(206,44,26,26,246,'#1d2833');b.ell(206,44,24,24,244,'#3b4a59');
  b.poly([[160,88,4],[R,88,4],[R,88,246],[160,88,246]],'#ffffff','opacity=".16" stroke="#ffffff" stroke-opacity=".7"');
  b.poly([[96,205,0],[200,205,0],[200,245,0],[96,245,0]],'#2a9df4','opacity=".9"');
  b.ell(122,152,90,52,0,'#000','opacity=".14"');
  b.cyl(122,150,84,44,0,58,'url(#gTub)','#ffffff');
  b.ell(122,150,72,34,58,'url(#gWat)');
  b.line([214,150,0],[214,150,96],'#1d2833',5);b.line([214,150,96],[196,150,96],'#1d2833',5);
  b.cyl(228,222,16,16,0,40,'url(#gDark)','#24313d');
  const[px,py]=b.S(228,222,40);
  b.raw(`<g transform="translate(${px} ${py})">`+[-50,-28,-8,12,34,54].map((r,i)=>`<path d="M0 0C-18-30-10-72 0-${88+i%2*16}C10-72 18-30 0 0Z" fill="${i%2?'#2f7a52':'#45a06c'}" transform="rotate(${r})"/>`).join('')+'</g>');
});

/* cuisine */
iso('kit',b=>{
  const R=205,H=200;
  b.room(R,H,'#e6ecf2','#f3f6f9','#d9e0e7','#c8d1da');
  for(let x=0;x<=R;x+=18)b.line([x,0,76],[x,0,128],'#ffffff',1);
  b.poly([[0,0,76],[R,0,76],[R,0,128],[0,0,128]],'#2a9df4','opacity=".18"');
  b.box(0,0,132,125,32,56,'#1b3a58','#0f2a44','#0b2238');
  b.box(0,60,0,46,52,180,'#e9eef3','#dbe3ea','#c8d2dc');
  b.line([46,72,90],[46,72,130],'#8a99a8',3);
  b.box(0,0,0,R,46,70,'#1b3a58','#0f2a44','#0b2238');
  b.poly([[128,46,10],[178,46,10],[178,46,60],[128,46,60]],'#071521');
  b.poly([[134,46,18],[172,46,18],[172,46,44],[134,46,44]],'#ff9d5c','opacity=".35"');
  b.box(0,0,70,R,50,6,'#f7f9fb','#e1e8ee','#ccd6df');
  b.poly([[40,10,76],[92,10,76],[92,36,76],[40,36,76]],'#9fb0c0');
  b.line([66,6,76],[66,6,104],'#1d2833',4);b.line([66,6,104],[66,20,100],'#1d2833',4);
  for(const x of[95,150]){b.line([x,140,H],[x,140,148],'#1d2833',1.5);const[cx,cy]=b.S(x,140,148);
    b.raw(`<circle cx="${cx}" cy="${cy+10}" r="22" fill="url(#gGlow)"/><path d="M${cx-13},${cy+6}a13,12 0 0 1 26,0z" fill="#2a9df4"/>`)}
  b.ell(130,142,70,46,0,'#000','opacity=".1"');
  b.box(78,112,0,110,60,70,'#1b3a58','#0f2a44','#0b2238');
  b.box(72,106,70,122,72,7,'#f7f9fb','#e1e8ee','#ccd6df');
  b.poly([[100,126,77],[118,126,77],[118,140,77],[100,140,77]],'#c4915f');
  for(const x of[105,160]){b.line([x,192,0],[x,192,52],'#1d2833',3);b.cyl(x,192,13,13,52,5,'#9c6a3d','#c4915f')}
});

/* chauffage : pompe à chaleur */
iso('heat',b=>{
  b.poly([[0,0,0],[150,0,0],[150,150,0],[0,150,0]],'#d6e3ee');
  b.box(-5,-5,-8,160,160,8,'#d6e3ee','#c2d2e0','#b2c4d4');
  b.ell(70,70,70,40,0,'#000','opacity=".1"');
  b.box(15,25,0,120,52,96,'#ffffff','#eef3f7','#d7e1ea');
  b.vcirc(58,77,48,32,'#1d2833');b.vcirc(58,77,48,26,'#33475a');
  for(const r of[8,14,20])b.vcirc(58,77,48,r,'none','stroke="#1d2833" stroke-width="2"');
  for(let z=16;z<86;z+=10)b.line([135,32,z],[135,70,z],'#b8c6d3',2);
  b.line([110,77,20],[120,77,20],'#2a9df4',3);
  b.box(40,95,0,12,12,4,'#8a99a8','#748493','#66737f');
  b.line([30,40,0],[30,40,-8],'#c8763d',5);
  for(const[i,x]of[[0,-48],[1,-22],[2,4]]){const[cx,cy]=b.S(150+x,0,140);
    b.raw(`<path d="M${cx},${cy}c-8-10 8-18 0-28s8-18 0-28" fill="none" stroke="#ff8a3d" stroke-width="3.5" stroke-linecap="round" opacity="${.9-i*.2}"/>`)}
});

/* plomberie : chauffe-eau et réseau */
iso('plomb',b=>{
  b.box(-5,-5,-8,160,160,8,'#d6e3ee','#c2d2e0','#b2c4d4');
  b.ell(50,50,40,40,0,'#000','opacity=".12"');
  b.box(55,46,22,100,7,7,'#e08b4a','#c8763d','#a85f2e');
  b.box(55,58,42,100,7,7,'#5cb8ff','#2a9df4','#1c7fcf');
  b.box(120,40,18,12,30,16,'#1d2833','#1d2833','#0f1720');
  b.cyl(50,50,34,34,0,150,'url(#gCyl)','#eef3f7');
  b.ell(50,50,34,34,150,'#e3eaf0');
  b.vcirc(50,84,110,7,'#2a9df4');
  b.line([72,74,62],[72,74,90],'#b8c6d3',3);
  const[cx,cy]=b.S(150,120,50);
  b.raw(`<path d="M${cx},${cy-38}c-14,20 -20,30 -20,40a20,20 0 0 0 40,0c0-10-6-20-20-40z" fill="url(#gWat)"/>`);
});

document.querySelectorAll('svg[data-scene]').forEach(s=>{const fn=SC[s.dataset.scene];if(fn)draw(s,fn)});
const y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
const f=document.getElementById('f');
if(f){
const ok=document.getElementById('ok'),btn=f.querySelector('button[type=submit]');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  ok.textContent='';ok.classList.remove('done');ok.classList.add('show');
  if(!v('nom')||!v('tel')){ok.textContent='Merci d\'indiquer au moins votre nom et votre téléphone.';return}
  if(v('hp'))return;
  btn.disabled=true;btn.textContent='Envoi en cours…';ok.classList.remove('done');let sent=false;
  const data={Nom:v('nom'),'Téléphone':v('tel'),'E-mail':v('mail'),Ville:v('ville'),Projet:v('type'),Message:v('msg'),
    _subject:'Nouvelle demande site SPS – '+v('type')+' – '+v('nom'),_template:'table',_captcha:'false'};
  if(v('mail'))data._replyto=v('mail');
  try{
    const r=await fetch('https://formsubmit.co/ajax/solutionplomberieservice@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||String(j.success)==='false')throw new Error(j.message||'erreur');
    ok.innerHTML='<strong class="sent">✓ Demande envoyée</strong>Merci ! Vincent vous recontacte rapidement. En cas d\'urgence, appelez le 06 21 19 36 98.';
    ok.classList.add('done');f.reset();sent=true;
  }catch(err){
    ok.textContent='Désolé, l\'envoi n\'a pas fonctionné. Appelez directement le 06 21 19 36 98 ou écrivez à solutionplomberieservice@gmail.com.';
  }finally{if(sent){btn.textContent='✓ Demande envoyée';btn.classList.add('okb');setTimeout(()=>{btn.disabled=false;btn.textContent='Envoyer ma demande';btn.classList.remove('okb')},6000)}else{btn.disabled=false;btn.textContent='Envoyer ma demande'}}
});
}
}
