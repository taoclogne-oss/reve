/* donne le texte de chaque fenêtre, pour relecture */
window.lireTout=async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),O=[],d=(n,i)=>{const e=document.getElementById(i);O.push('## '+n+' : '+(e.open?e.innerText.replace(/\s*\n+\s*/g,' / ')+' [aides : '+[...e.querySelectorAll('[placeholder]')].map(x=>x.placeholder).filter(Boolean).join(' | ')+']':'fermée'));e.close()};
 location.hash='';await w(100);document.getElementById('bform').click();await w(200);d('formulaire','dr');
 document.getElementById('bvie').click();await w(200);document.querySelectorAll('#dv details').forEach(e=>e.open=true);d('ma vie','dv');
 const b=[...document.querySelectorAll('#puces [data-p^=r]')][0];if(b){b.click();await w(150);document.getElementById('bimp').click();await w(200);d('imprévu','di');
 for(const o of['resume','pendant','depenses']){location.hash='#'+b.dataset.p+'/'+o;await w(120);document.querySelectorAll('#main details').forEach(e=>e.open=true);O.push('## '+o+' : '+document.querySelector('#dit').innerText.replace(/\s*\n+\s*/g,' / ')+' || '+document.querySelector('#main').innerText.replace(/\s*\n+\s*/g,' / '))}}
 return O};
