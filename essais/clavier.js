/* clavier et lecteur d'écran : noms, titres, focus gardé après un geste, titre annoncé en changeant de page */
window.clavier=async()=>{const O=[],w=ms=>new Promise(r=>setTimeout(r,ms)),vis=e=>e.checkVisibility({visibilityProperty:true})&&e.getClientRects().length;
 const nom=e=>(e.getAttribute('aria-label')||(e.getAttribute('aria-labelledby')||'').split(' ').map(i=>document.getElementById(i)?.textContent||'').join('')||[...(e.labels||[])].map(l=>l.textContent).join('')||(e.matches('button,a,summary')?e.textContent:'')||e.title||'').trim();
 const voir=(n,z)=>{for(const e of z.querySelectorAll('button,a,summary,input,select,textarea'))if(vis(e)&&!nom(e))O.push(n+' : sans nom '+e.outerHTML.slice(0,90));
  let p=0;for(const h of z.querySelectorAll('h1,h2,h3,h4'))if(vis(h)){const k=+h.tagName[1];if(p&&k>p+1)O.push(n+' : titre saute de h'+p+' à h'+k+' « '+h.textContent.slice(0,25)+' »');p=k}
  const ids={};for(const e of document.querySelectorAll('[id]'))ids[e.id]=(ids[e.id]||0)+1;for(const i in ids)if(ids[i]>1)O.push(n+' : id en double '+i);
  for(const e of z.querySelectorAll('[aria-labelledby]:not(dialog),[aria-controls],label[for]'))for(const i of(e.getAttribute('aria-labelledby')||e.getAttribute('aria-controls')||e.htmlFor).split(' '))if(!document.getElementById(i))O.push(n+' : renvoi vide '+i);
  for(const e of z.querySelectorAll('svg'))if(vis(e)&&!e.getAttribute('aria-hidden')&&!e.getAttribute('aria-label')&&!e.closest('[aria-hidden=true],[aria-label]'))O.push(n+' : dessin non décrit '+(e.id||e.parentElement.className));
  for(const e of z.querySelectorAll('[tabindex]'))if(+e.getAttribute('tabindex')>0)O.push(n+' : ordre forcé')};
 const ids=[...document.querySelectorAll('#puces [data-p^=r],#puces [data-p^=x]')].map(b=>b.dataset.p),pages=['','faire','notes','argent','simu',...ids.flatMap(i=>['resume','avant','pendant','depenses','apres'].map(o=>i+'/'+o))];
 for(const h of pages){location.hash='#'+h;await w(110);voir(h||'accueil',document.body);
  /* focus gardé : chaque bouton qui redessine sans changer de page */
  for(const s of['input[type=checkbox]','[data-a=zt]','[data-a=mmt]','[data-a=pt]']){const e=[...document.querySelectorAll('#main '+s)].find(vis);if(!e)continue;const d=location.hash;e.focus();if(document.activeElement!==e)continue;e.click();await w(160);if(location.hash===d&&document.activeElement===document.body)O.push((h||'accueil')+' : focus perdu après '+s)}}
 /* changer d'onglet et de page au clavier */
 location.hash='';await w(120);for(const s of['#tabs button:nth-child(2)','#puces button:nth-child(2)','#tabs button:nth-child(2)']){const e=document.querySelector(s);if(!e||!vis(e))continue;e.focus();e.click();await w(160);if(document.activeElement===document.body)O.push('focus perdu après '+s+' '+location.hash)}
 return[...new Set(O)]};
