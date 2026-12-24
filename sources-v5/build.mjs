/* node build.mjs : site/index.html = version finale ; sorties/<cle>.html = propositions ; site/test.html = tout, avec la barre et un faux assistant */
import fs from 'fs';const D=new URL('.',import.meta.url),r=f=>fs.readFileSync(new URL(f,D),'utf8');
const LIENS=JSON.parse(r(fs.existsSync(new URL('liens.json',D))?'liens.json':'liens.exemple.json')),js=r('app.js').trim();new Function(js);
/* deux fonctions du même nom : la seconde écrase la première sans rien dire */
{const N=[...js.matchAll(/^(?:async )?function (\w+)/gm)].map(m=>m[1]),d=N.filter((n,i)=>N.indexOf(n)!==i);if(d.length)throw Error('Fonctions en double : '+d)}
/* une classe déjà utilisée dans un bloc (.lig .bar) puis redéfinie seule plus loin (.bar{…}) abîme le premier : interdit */
{const c=r('style.css').replace(/\/\*[^]*?\*\//g,''),D1={},S1={};let i=0;for(const m of c.matchAll(/([^{}]+)\{/g)){i++;for(const q of m[1].split(',')){const p=q.trim();let z;if(z=p.match(/^\.([a-z][a-z0-9]*)(::\w+)?$/))S1[z[1]]??=i;else if(z=p.match(/[ >]\.([a-z][a-z0-9]*)$/))D1[z[1]]??=i}}
const X=Object.keys(S1).filter(k=>D1[k]<S1[k]&&k!=='todo');if(X.length)throw Error('Style redéfini plus loin : '+X)}
fs.mkdirSync(new URL('../site/',D),{recursive:true});
const page=(k,site)=>r('tete.html')+'<style>\n'+r('style.css')+'</style>'+r('corps.html')+'<script>\n'+js.replace('__SITE__',()=>site).replace('__FIXE__',k)+'\n</script></body></html>\n',ec=(f,t)=>fs.writeFileSync(new URL(f,D),t);
ec('../site/index.html',page('classeur',LIENS.classeur));for(const k in LIENS)if(k!=='classeur'){fs.mkdirSync(new URL('../sorties/'+k+'/',D),{recursive:true});ec('../sorties/'+k+'/index.html',page(k,LIENS[k]))}
const faux=(k)=>page(k,LIENS.classeur).replace('<body>',()=>'<body><script>'+r('faux.js')+'</script>');ec('../site/test.html',faux(''));for(const k in LIENS)ec('../site/test-'+(k==='classeur'?'final':k)+'.html',faux(k));console.log('ok',page('classeur','').length);
