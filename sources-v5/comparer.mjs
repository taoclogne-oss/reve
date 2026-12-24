// page « Comparer les versions » : node comparer.mjs
import fs from 'fs';const u=f=>new URL(f,import.meta.url),L=JSON.parse(fs.readFileSync(u('liens.json'),'utf8'));
const V=[
['tickets','Les tickets','Sofia Sans Condensed','#167a4c','#fff','Chaque étape est un ticket. Tu en vois un seul à la fois, tu le tires sur le côté quand c’est fait, et le suivant sort. À l’accueil, chaque rêve est un grand billet, avec un trou par étape faite.','tu veux savoir quoi faire maintenant, sans réfléchir.','le temps se voit moins bien que sur la roue.'],
['roue','La roue','Red Hat Display','#1f56b8','#fff','Une grande roue en bas de l’écran, un mois par case. Tu la tournes du pouce : le mois change, avec ce qu’il te restera et ce qu’il y a à faire. Sur la page d’un rêve, la roue fait défiler ses étapes.','tu veux te promener dans le temps d’une seule main.','tu vois un mois à la fois, pas tout le plan d’un coup.'],
['carres','Les carrés','Sora','#157a4a','#fff','Ton argent est découpé en carrés. Tu les poses sur tes rêves, et chaque rêve se dessine : une maison, une valise, une voiture. Ce qui reste vide, c’est ce qu’il manque.','tu veux voir d’un coup ce que ton argent peut payer.','les dates et l’ordre des étapes se voient moins que dans la descente.'],
['chemin','La descente, version 2','Rethink Sans','#1f56b8','#fff','Celle que tu as demandée : tu descends dans le temps, chaque mois est une feuille bien rangée. Tu fais glisser une date ou « travail trouvé », et l’argent de tous les mois change. Un onglet montre tes rêves côte à côte.','tu veux tout voir et tout essayer du doigt.','la page est longue. La barre du haut t’emmène direct à un rêve.'],
['classeur','La version finale','Overpass','#0b4da2','#fff','Un onglet par moment du projet : avant, pendant, dépenses, après. Tout y est, même le simulateur et le point de la semaine.','tu veux tout au même endroit.','c’est celle où il y a le plus à regarder.'],
['case','Une seule case','Schibsted Grotesk','#ff6a13','#14171c','Tu écris « J’ai payé 12 € de repas » ou « Mon vol est annulé ». Le site range au bon endroit.','tu n’aimes pas chercher où appuyer.','tout passe par l’assistant, donc tu attends un peu à chaque message.'],
['rdv','Le rendez-vous','Lexend','#ffa9cc','#14171c','Une fois par semaine, quelques questions. Ensuite, une seule chose à faire jusqu’à la prochaine fois.','tu veux y penser le moins possible.','le reste de la semaine, il y a peu à voir.'],
['jour','Par jour','Archivo','#d8281b','#fff','Tous tes projets mélangés et rangés par date. En haut, ce qu’il y a à faire aujourd’hui.','tu ouvres le site pour savoir quoi faire.','on voit moins bien où en est un projet entier.'],
['descente','La descente','Rethink Sans','#a8d3f3','#14171c','Tu fais défiler et le temps avance, mois par mois. L’argent qu’il te reste est écrit en haut.','tu veux voir tout le chemin.','un rêve dans deux ans est loin en bas. Un bouton t’y emmène.'],
['simu','Le simulateur','Familjen Grotesk','#d9f03f','#14171c','La courbe de ton argent. Tu fais glisser une date et tout se recalcule.','tu hésites entre plusieurs dates.','ça parle surtout d’argent, moins de ce qu’il y a à faire.'],
['cote','Côte à côte','Cabin','#0055c8','#fff','Tes projets en colonnes : date, prix, déjà payé. Tu changes l’ordre et les dates suivent.','tu dois choisir quel rêve passe en premier.','avec un seul projet, elle ne sert pas à grand-chose.'],
['cartes','Une par une','Gabarito','#14171c','#fff','Une seule chose par écran, en grand. Tu glisses pour passer à la suivante.','trop d’infos d’un coup te fatigue.','pour retrouver une chose précise, il faut passer plusieurs écrans.']];
const h=`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>C'est prévu : comparer les douze versions</title>
<meta name="claude:search" content="Page privée qui compare les douze versions du site C’est prévu : une image, comment elle marche, pour qui, son défaut, et son lien.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400..900&family=Sofia+Sans+Condensed:wght@400..900&family=Sora:wght@400..800&family=Archivo:wdth,wght@75..100,400..900&family=Schibsted+Grotesk:wght@400..900&family=Familjen+Grotesk:wght@400..700&family=Rethink+Sans:wght@400..800&family=Lexend:wght@400..800&family=Gabarito:wght@400..900&family=Cabin:wght@400..700&family=Overpass:wght@400..900&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#101317);--ink:light-dark(#14171c,#f1f3f5);--mute:light-dark(#525963,#a9b1bb);--line:light-dark(#d5d8dc,#363c45)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 Overpass,Arial,sans-serif;-webkit-text-size-adjust:100%}
.w{max-width:1360px;margin:auto;padding:36px 18px 60px}h1,h2,p{margin:0}h1{font-size:clamp(34px,6vw,60px);font-weight:900;line-height:1.02;letter-spacing:-.02em;max-width:16ch;text-wrap:balance}
.in{margin-top:16px;max-width:60ch;display:grid;gap:12px}.in a{color:inherit;font-weight:700}
ul{list-style:none;margin:40px 0 0;padding:0;display:grid;gap:44px}
li{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:16px 18px;align-items:start}
.im{background:var(--c);padding:12px 12px 0;border-radius:12px;overflow:hidden;display:block;height:264px}.im img{display:block;width:100%;height:auto;border-radius:8px 8px 0 0}
h2{font:800 25px/1.08 var(--f),Overpass,sans-serif;text-wrap:balance}.tx p{margin-top:8px}.av{grid-column:1/3;display:grid;gap:8px}.av b{font-weight:700}.av p{color:var(--mute)}.av b{color:var(--ink)}
.go{grid-column:1/3;display:flex;align-items:center;justify-content:center;min-height:52px;padding:8px 16px;border-radius:10px;background:var(--c);color:var(--o);font-weight:700;text-decoration:none;text-align:center;border:2px solid var(--b,var(--c))}
a:focus-visible{outline:3px solid var(--ink);outline-offset:3px}@media(hover:hover){.go:hover{text-decoration:underline;text-underline-offset:4px}}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .cartes{--b:#7a828d}}:root[data-theme=dark] .cartes{--b:#7a828d}
@media(max-width:699px){.im{padding:8px 8px 0}h2{font-size:23px}}
@media(min-width:700px){ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 32px}li{grid-template-columns:minmax(0,1fr);grid-template-rows:subgrid;grid-row:span 4;gap:16px}.av,.go{grid-column:auto}.im{height:430px;padding:20px 20px 0}.im img{max-width:300px;margin:auto}.go{align-self:end}}
@media(min-width:1080px){ul{grid-template-columns:repeat(3,minmax(0,1fr));gap:64px 24px}.im{height:380px}}
</style></head><body><main class="w"><h1>Douze façons de faire le même site.</h1>
<div class="in"><p>Les projets et les calculs sont les mêmes partout. Ce qui change, c’est ce que tu vois en ouvrant le site et ce qu’il te demande.</p>
<p>Les trois premières sont toutes nouvelles : <a href="#tickets">les tickets</a>, <a href="#roue">la roue</a> et <a href="#carres">les carrés</a>. La quatrième suit tes retours : <a href="#chemin">la descente, version 2</a>.</p>
<p>Les images montrent un exemple avec des prix inventés. Dans les liens, tu retrouves tes vrais projets. Chaque lien a sa propre copie : ce que tu changes dans l’un ne change pas dans les autres.</p></div>
<ul>${V.map(([k,n,f,c,o,d,p,m])=>`<li id="${k}" class="${k}" style="--c:${c};--o:${o};--f:'${f}'"><a class="im" href="${L[k]}" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="img/${k}.jpg" width="492" height="1065" alt=""></a><div class="tx"><h2>${n}</h2><p>${d}</p></div><div class="av"><p><b>Pour toi si</b> ${p}</p><p><b>Son défaut :</b> ${m}</p></div><a class="go" href="${L[k]}" target="_blank" rel="noopener">Ouvrir « ${n} »</a></li>`).join('\n')}</ul></main></body></html>`;
const H=h.replace(/ ([:;?!»])(?=[\s<.,])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) €/g,'$1\u00a0€');fs.mkdirSync(u('../sorties/comparer/'),{recursive:true});fs.writeFileSync(u('../sorties/comparer/index.html'),H);console.log('comparer ok',h.length);
