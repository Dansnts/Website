/* Article ACL Cisco : simulateur et schéma réseau. À charger avec defer. */
(() => {
const $ = i => document.getElementById(i);
if (!$('regles')) return;
// Simulateur : première règle qui matche, sinon deny implicite
const ACL={'20':[['deny','192.168.1.50']],'MGMT-ACCESS':[['permit','192.168.1.10'],['deny','any']],'10':[['deny','192.168.10.5'],['permit','any']]},SRC=['192.168.1.10','192.168.1.50','192.168.10.5'];
let sa='20',ss=SRC[0];
$('s-src').innerHTML=SRC.map(x=>`<button type="button" data-v="${x}">${x}</button>`).join('');$('s-acl').innerHTML=Object.keys(ACL).map(x=>`<button type="button" data-v="${x}">${x}</button>`).join('');
const simuler=()=>{for(const[i,v]of[['s-src',ss],['s-acl',sa]])document.querySelectorAll(`#${i} button`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
const R=[...ACL[sa],['deny','any']],k=R.findIndex(r=>r[1]==='any'||r[1]===ss),imp=k===R.length-1,ok=R[k][0]==='permit';
$('regles').innerHTML=R.map(([a,s],i)=>{const d=i===R.length-1;return`<li class="${i===k?'oui':''}${d?' imp':''}"><span>${a} ${s==='any'?'any':'host '+s}</span><small>${i<k?'Lue, ne matche pas':i===k?'Matche':'Jamais lue'}${d?', règle invisible':''}</small></li>`}).join('');
$('verdict').className='verdict '+(ok?'ok':'non');$('verdict').innerHTML=`<b>${ok?'Il passe':'Il est jeté'}</b><p>${imp?`Aucune ligne écrite ne concerne ${ss}. Le deny implicite l’arrête, sans rien montrer dans la config.`:`La ligne ${k+1} matche en premier. La suite de la liste n’est pas regardée.`}</p>`};
$('s-src').addEventListener('click',e=>{const b=e.target.closest('button');if(b){ss=b.dataset.v;simuler()}});$('s-acl').addEventListener('click',e=>{const b=e.target.closest('button');if(b){sa=b.dataset.v;simuler()}});simuler();

// Topologie : [nom, x du blocage, y, atteint : internet, .30, .100, texte]
const TP=[['Standard sur R1',352,0,0,0,'L’hôte est coupé de tout dès la sortie de R1, internet compris.'],['Standard sur R3',716,1,0,0,'Internet reste ouvert. Tout le réseau 192.168.30.0/24 est coupé pour cet hôte.'],['Extended sur R1',214,1,1,0,'Seul le trafic vers 192.168.30.100 est jeté, à l’entrée de R1. Tout le reste passe.']];
$('t-choix').innerHTML=TP.map((t,i)=>`<button type="button" data-v="${i}">${t[0]}</button>`).join('');
const topo=i=>{const[,x,n,a,b,t]=TP[i],boite=(X,Y,w,l1,l2,on)=>`<rect x="${X}" y="${Y}" width="${w}" height="70" fill="${on?'var(--accent)':'none'}" stroke="${on?'var(--accent)':'currentColor'}" stroke-width="4" ${on?'':'stroke-dasharray="9 7"'}/><text x="${X+w/2}" y="${Y+30}" text-anchor="middle" style="fill:${on?'var(--sur-accent)':'currentColor'}">${l1}</text><text x="${X+w/2}" y="${Y+56}" text-anchor="middle" style="font-size:18px;fill:${on?'var(--sur-accent)':'currentColor'}">${on?'accessible':'coupé'}${l2}</text>`;
$('t-svg').innerHTML=`<path d="M160 110H640M660 110H760V60H800M760 110V160H800M480 110V220" fill="none" stroke="currentColor" stroke-width="5"/><rect x="4" y="75" width="166" height="70" fill="var(--btn)"/><text x="87" y="105" text-anchor="middle" style="fill:var(--sur-btn)">192.168.10.5</text><text x="87" y="131" text-anchor="middle" style="font-size:18px;fill:var(--sur-btn)">hôte</text>`
+[['R1',285],['R2',480],['R3',650]].map(([r,X])=>`<circle cx="${X}" cy="110" r="40" fill="var(--btn)"/><text x="${X}" y="118" text-anchor="middle" style="font-size:25px;fill:var(--sur-btn)">${r}</text>`).join('')
+boite(800,22,196,'192.168.30.100','',b)+boite(800,130,196,'192.168.30.30','',a)+boite(400,220,160,'Internet','',n)
+`<path d="M${x} 68V152" stroke="currentColor" stroke-width="16"/><path d="M${x} 74V146" stroke="var(--accent)" stroke-width="7"/><text x="${x}" y="54" text-anchor="middle">ACL ${i===2?110:10}</text>`;
$('t-txt').textContent=t;document.querySelectorAll('#t-choix button').forEach((e,k)=>e.setAttribute('aria-pressed',k===i))};
$('t-choix').addEventListener('click',e=>{const b=e.target.closest('button');if(b)topo(+b.dataset.v)});topo(0);
})();
