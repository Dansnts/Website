/* Panorama du projet Bachelor : Source, Tuiles, Annotations. À charger avec defer. */
(() => {
const $ = i => document.getElementById(i);
if (!$('pano')) return;
const en=()=>document.documentElement.lang.startsWith('en'),tr=(fr,a)=>en()?a:fr;
const X=(y,u)=>600+(40+(y-310)/290*420)*u,Q=(a,b,y,z)=>`M${X(y,a)} ${y}L${X(y,b)} ${y}L${X(z,b)} ${z}L${X(z,a)} ${z}Z`;
let d='';for(let i=0;i<8;i++)d+=Q(-.88+i*.23,-.76+i*.23,404,446);
d+=Q(-.02,.02,322,336)+Q(-.02,.02,348,372)+Q(-.02,.02,470,506)+Q(-.02,.02,540,600)+Q(.44,.5,512,566)+`M${X(484,.47)} 484L${X(514,.57)} 514L${X(514,.37)} 514Z`;
$('sol').innerHTML=`<path d="${d}"/><ellipse cx="438" cy="528" rx="48" ry="17"/><path d="M402 528h72M412 520h52M412 536h52" stroke="var(--encre)" stroke-width="4"/>`;
const e=1200/8192,T=1008*e,S=768*e;d='';
for(let r=0;r<6;r++)for(let c=0;c<11;c++)d+=`<rect x="${Math.min(c*S,1200-T)}" y="${Math.min(r*S,600-T)}" width="${T}" height="${T}"/>`;
$('tuiles').innerHTML=`<g stroke="var(--accent)" stroke-width="2.5">${d}</g><rect x="${4*S}" y="${2*S}" width="${T}" height="${T}" stroke="var(--accent)" stroke-width="9"/><rect x="${5*S}" y="${2*S}" width="${T-S}" height="${T}" fill="var(--accent)" fill-opacity=".6"/><rect x="${4*S}" y="${2*S-36}" width="118" height="36" fill="var(--accent)"/><text x="${4*S+10}" y="${2*S-10}" fill="var(--sur-accent)">1008 px</text>`;
const Z=(p,x,y,w,t)=>`<path d="${p}" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linejoin="round"/><path d="M${x} ${y}h${w}v34h-${w}z" fill="var(--accent)"/><text x="${x+9}" y="${y+25}" fill="var(--sur-accent)">${t}</text>`;
const zones=()=>{$('zones').innerHTML=Z('M306 154L343 169L358 206L343 243L306 258L269 243L254 206L269 169Z',243,116,126,tr('panneau','sign'))+Z('M902 144L964 254H840Z',839,106,126,tr('panneau','sign'))+Z(Q(-.93,.93,398,452),X(398,-.93)+60,364,140,tr('marquage','marking'))+Z('M382 528L402 508L438 503L474 508L494 528L474 548L438 553L402 548Z',378,466,186,tr('plaque d’égout','manhole cover'))+Z(Q(.34,.6,478,572),X(478,.34)-6,444,140,tr('marquage','marking'))};
const M={source:['Le panorama brut, tel que le véhicule l’a capturé.','The raw panorama, as captured by the vehicle.'],tuiles:['Grille à l’échelle : tuiles de 1008 px, avec 240 px de recouvrement entre voisines pour ne pas couper un objet en deux.','Grid to scale: 1008 px tiles, with a 240 px overlap between neighbours so no object is cut in two.'],annotations:['Chaque objet trouvé devient un polygone, prêt à être relu dans Label Studio. Illustration, pas une capture.','Each object found becomes a polygon, ready for review in Label Studio. An illustration, not a screenshot.']};
const mode=m=>{$('pano').dataset.m=m;$('m-texte').textContent=tr(...M[m]);for(const k in M)$('m-'+k).setAttribute('aria-pressed',k===m)};
for(const k in M)$('m-'+k).addEventListener('click',()=>mode(k));const langue=()=>{zones();mode($('pano').dataset.m);$('m-source').textContent='Source';$('m-tuiles').textContent=tr('Tuiles','Tiles');$('m-annotations').textContent='Annotations'};
addEventListener('langChange',langue);zones();mode('annotations');
})();
