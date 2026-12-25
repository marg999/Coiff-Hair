const $=i=>document.getElementById(i),R=Math.random,pick=a=>a[R()*a.length|0],PI=Math.PI,{sin,cos,abs,sqrt,min,max,exp,floor}=Math,clamp=(v,a,b)=>max(a,min(b,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
ciseaux:svg('<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M7.500 15.500 17 3M16.500 15.500 7 3"/>'),
peigne:svg('<path d="M3 6h18v5H3zM5 11v8M9 11v8M13 11v8M17 11v8M20 11v8"/>'),
noeud:svg('<path d="M12 11C8 5 3 5 3 8v6c0 3 5 3 9-3 4 6 9 6 9 3V8c0-3-5-3-9 3zM11 13l-3 7M13 13l3 7"/>'),
sechoir:svg('<path d="M3 5l11-1a5 5 0 0 1 0 10L3 13zM11 14l1 7h4l-1-7"/><circle cx="14" cy="9" r="1.500"/>'),
fleur:svg('<circle cx="12" cy="12" r="2.500"/><circle cx="12" cy="6" r="3"/><circle cx="17.500" cy="10" r="3"/><circle cx="15.500" cy="17" r="3"/><circle cx="8.500" cy="17" r="3"/><circle cx="6.500" cy="10" r="3"/>'),
couronne:svg('<path d="M3 7l4 5 5-8 5 8 4-5-2 12H5z"/>'),
son:svg('<path d="M4 9h4l5-4v14l-5-4H4zM16 9c1.500 2 1.500 4 0 6M19 6c3 4 3 8 0 12"/>'),note:svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),muet:svg('<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>')};
const LOGOS=['ciseaux','peigne','noeud','sechoir','fleur','couronne'];
const THEMES=[['Framboise','#e8356d','#ffe6ec'],['Mandarine','#f0641e','#ffeadd'],['Lagon','#0b8f9e','#dcf4f6'],['Violette','#8a4bc9','#f1e6fb'],['Bleu roi','#2f62d9','#e4ecff']];
const SKIN=['#f7cbb0','#e8b088','#cb8b5b','#935733','#5c3823'];
const COL=[['Noir','#241c22'],['Brun','#4a2a1b'],['Châtain','#84502c'],['Blond','#efcb82'],['Roux','#c04a1a'],['Rose','#ff5fa2'],['Violet','#7d45cc'],['Bleu','#2f7be6'],['Turquoise','#17b3ad'],['Rouge','#cc1a34'],['Argent','#c3c7d4'],['Menthe','#7fe3b4'],['Lavande','#b9a0f5'],['Corail','#ff7a5c'],['Fuchsia','#e0189a'],['Émeraude','#128a5c'],['Bleu nuit','#24316e'],['Pêche','#ffb38a'],['Platine','#f3ead8']];
const RUB=[['Rouge','#e0213c'],['Rose','#ff7fb4'],['Jaune','#ffc21f'],['Bleu','#2769e0'],['Violet','#8044c7'],['Blanc','#ffffff'],['Noir','#2b2228']];
const STY=[['lache','Lâchés'],['queue','Queue de cheval'],['couettes','Couettes'],['tresse','Tresse'],['tresses','Deux tresses'],['chignon','Chignon'],['demi','Demi-queue'],['africaine','Tresse africaine'],['flou','Chignon flou'],['buns','Space buns'],['couronne','Couronne tressée'],['afro','Afro'],['box','Box braids'],['hnat','Naturel'],['hpom','Pompadour'],['hraie','Raie de côté'],['hpic','En pics']];
const ORN=[['noeud','Nœud'],['bandeau','Bandeau'],['fleur','Fleur'],['perles','Perles'],['papillon','Papillon'],['etoiles','Étoiles'],['diademe','Diadème']];
const MASQ=[['Coco','#fff3dc'],['Fraise','#ff9db4'],['Avocat','#a9cf6b'],['Miel','#f0b13c']];
const SHOP=[
['c11','Menthe',60,'#7fe3b4','Teintes'],['c12','Lavande',60,'#b9a0f5','Teintes'],['c13','Corail',60,'#ff7a5c','Teintes'],['c14','Fuchsia',90,'#e0189a','Teintes'],['c17','Pêche',90,'#ffb38a','Teintes'],['c15','Émeraude',140,'#128a5c','Teintes'],['c16','Bleu nuit',140,'#24316e','Teintes'],['c18','Platine',220,'#f3ead8','Teintes'],
['demi','Coiffure Demi-queue',80,'#84502c','Style'],['afro','Coiffure Afro',150,'#2b2228','Style'],['box','Coiffure Box braids',240,'#5c3423','Style'],['perles','Barrette de perles',90,'#f4eee6','Style'],['papillon','Barrette papillon',120,'#5b8cff','Style'],['etoiles','Barrettes étoiles',160,'#ffd76a','Style'],['diademe','Diadème',400,'#e9b44c','Style'],
['m_rayures','Mur à rayures',100,'#ffc4d2','Déco','mur'],['m_pois','Mur à pois',100,'#ffb3c6','Déco','mur'],['m_fleurs','Mur fleuri',200,'#ffe08a','Déco','mur'],['m_etoiles','Mur étoilé',300,'#ffd76a','Déco','mur'],['m_coeurs','Mur à cœurs',300,'#ff8fb0','Déco','mur'],
['s_damier','Sol à damier',220,'#3b1230','Déco','sol'],['s_terrazzo','Sol terrazzo',180,'#f0e6df','Déco','sol'],['s_coeurs','Sol à cœurs',260,'#ff9dbb','Déco','sol'],['s_marbre','Sol en marbre',450,'#e9e2dd','Déco','sol'],
['i_ovale','Miroir ovale',140,'#d9b25a','Déco','mir'],['i_fleur','Miroir fleur',260,'#ffb3c6','Déco','mir'],['i_etoile','Miroir étoile',380,'#ffd76a','Déco','mir'],['i_coeur','Miroir cœur',500,'#e8356d','Déco','mir'],
['f_rose','Fauteuil velours rose',120,'#ea6f9d','Déco','fau'],['f_menthe','Fauteuil menthe',120,'#58bfa2','Déco','fau'],['f_blanc','Fauteuil blanc',180,'#efe6de','Déco','fau'],['f_or','Fauteuil doré',150,'#e2ab3c','Déco','fau'],['f_leopard','Fauteuil léopard',420,'#d9a25c','Déco','fau'],['plantes','Jungle de plantes',180,'#3f8f4f','Déco']];
const BASED={mur:'Mur uni',sol:'Parquet',mir:'Miroir rond',fau:'Fauteuil prune'};
/* outils à améliorer : 3 niveaux */
const OUTILS=[['brosse','Brosse','Démêler'],['bain','Bac à shampoing','Mousse, massage, masque et rinçage'],['sechoir','Sèche-cheveux','Sécher et brushing'],['ciseaux','Ciseaux','Couper'],['pinceau','Pinceau','Couleur, mèches et balayage'],['fer','Fer à coiffer','Lisser, onduler, boucler']],OPRIX=[90,240,520];
const OUT={demeler:'brosse',gomme:'brosse',mousse:'bain',massage:'bain',rincer:'bain',masque:'bain',rincer2:'bain',secher:'sechoir',brushing:'sechoir',couper:'ciseaux',barbe:'ciseaux',frange:'ciseaux',couleur:'pinceau',maquillage:'pinceau',ongles:'pinceau',lisser:'fer',wavy:'fer',bigoudis:'fer'};
const EQUIPE=[['Camille',250],['Mehdi',600]],FORM=[180,420];
const NOMSH=['Lucas','Adam','Noah','Karim','Gabin','Malo','Yanis','Théo','Ibrahim','Raphaël','Enzo','Samir','Jules','Léon','Hugo'];
const MKZ={lev:['Lèvres',[['Rouge','#c8102e'],['Rose','#e8588f'],['Nude','#b9705f'],['Prune','#7a2348'],['Corail','#f0644a']]],fard:['Paupières',[['Rose','#e889b8'],['Doré','#d9a441'],['Bleu','#4f86e0'],['Violet','#8a5bc9'],['Fumé','#3f3640']]],joue:['Joues',[['Pêche','#f59a7a'],['Rose','#f2608a'],['Bronze','#b8683f']]]};
const ONC=[['Rouge','#d0142f'],['Rose','#ff5f9e'],['Corail','#ff7a5c'],['Violet','#8a5bc9'],['Bleu','#2f7be6'],['Menthe','#7fe3b4'],['Noir','#241c22'],['Doré','#d9a441'],['Blanc','#ffffff']],ONT={uni:'Uni',paillettes:'Paillettes',french:'French'};
const BAR={ras:'Rasé de près',trois:'Barbe de 3 jours',courte:'Barbe courte',moust:'Moustache',bouc:'Bouc'};
const TEN5=['Patineuse','Sirène','Pantalon','Tailleur','Robe de bal'],ROBC=[['Rose','#ff5fa2'],['Rouge','#d0213f'],['Bleu','#3757c4'],['Vert','#1f9e8f'],['Violet','#8a4bc9'],['Jaune','#f2b52c'],['Noir','#2b2228'],['Blanc','#fff4ee']];
const DEFIS=[['clientes','Coiffe 6 clients',6,50],['cinq','Obtiens 3 fois 5 étoiles',3,70],['balayage','Réussis 2 balayages',2,70],['meches','Réussis 2 fois des mèches',2,70],['coupe','Fais 3 coupes réussies',3,60],['tresse','Fais 3 tresses',3,60],['chignon','Fais 3 chignons ou buns',3,60],['bonus','Attrape 12 bonus',12,50],['tenue','Choisis 2 tenues réussies',2,60],['garcon','Coiffe 2 garçons',2,60],['serie','4 clients contents d’affilée',4,80],['fidele','Reçois 2 fidèles',2,60],['depense','Dépense 100 pièces',100,50]];
const NOMS=['Léa','Inès','Chloé','Aya','Jade','Manon','Zoé','Lina','Rose','Nour','Emma','Fatou','Mila','Clara','Mei','Anaïs','Salomé','Yasmine','Louise','Awa','Romane','Lou','Kenza','Alba','Margaux','Naïma','Sofia','Agathe','Leïla','Céleste'];
const TX={lisse:'Lisses',frise:'Bouclés',wavy:'Wavy'},LG={court:'Courts',mi:'Mi-longs',long:'Longs',plong:'Carré plongeant',degrade:'Dégradé',courth:'Coupe courte'},LV={court:.2,mi:.5,long:.86,plong:.24,degrade:.2,courth:.2};
/* étapes : clé, titre, consigne, caméra, geste */
const ALL=[
['gomme','Enlève le chewing-gum','Frotte chaque chewing-gum avec le glaçon pour le décoller.','dos','o'],
['demeler','Démêle ses cheveux','Glisse la brosse de haut en bas sur les nœuds.','dos','v'],
['mousse','Fais mousser','Frotte le shampoing partout sur les cheveux.','bac','o'],
['massage','Masse sa tête','Fais des petits ronds sur sa tête avec ton doigt.','bacm','o'],
['rincer','Rince la mousse','Passe la douchette jusqu’à ce qu’il n’y ait plus de mousse.','bac','v'],
['masque','Applique un masque','Choisis un masque en bas, puis étale-le sur les cheveux.','bac','v'],
['rincer2','Rince le masque','Passe la douchette pour révéler la brillance.','bac','v'],
['secher','Sèche ses cheveux','Passe le sèche-cheveux sur les mèches mouillées.','dos','v'],
['couper','Coupe les cheveux','Glisse les ciseaux de gauche à droite sur la ligne.','dos','h'],
['couleur','Colore ses cheveux','Choisis un tube en bas, puis peins les mèches.','dos','v'],
['forme','Lisses ou bouclés ?','Choisis un outil en bas, puis passe-le sur les cheveux.','dos','v'],
['coiffer','Choisis la coiffure','Touche une coiffure en bas pour l’essayer.','coif',''],
['brushing','Fais le brushing','Passe la brosse et le sèche-cheveux sur toutes les mèches.','dos','v'],
['frange','Égalise sa frange','Passe les ciseaux partout sur sa frange.','vis','o'],
['barbe','Taille la barbe','Choisis un style, puis passe la tondeuse sur ses joues.','vis','o'],
['tenue','Choisis la tenue','Touche une tenue, puis sa couleur.','plein',''],
['rubans','Ajoute un accessoire','Touche un accessoire, puis sa couleur.','coif','']];
let STEPS=ALL;const setSteps=p=>{STEPS=p&&p.et?p.et.map(k=>ALL.find(s=>s[0]===k)):ALL};
const BAIN=['mousse','rincer'],SOIN=['mousse','massage','rincer','masque','rincer2'];
/* types de rendez-vous : poids, étapes, phrase de la cliente */
const RDV={
pointes:[3,()=>['demeler','couper'],['Juste les pointes, s’il te plaît ! Rien d’autre.','Coupe-moi juste les pointes, je veux garder ma longueur.']],
brushing:[2,()=>['demeler',...BAIN,'brushing'],['Un shampoing et un brushing, je suis pressée !']],
coupe:[3,()=>['demeler',...BAIN,'couper','brushing'],['Une coupe et un brushing, et c’est tout !','Pas de couleur aujourd’hui : une coupe et un brushing.']],
soin:[2,()=>['demeler',...SOIN,'secher'],['Je veux juste me détendre… un bon soin !','Mes cheveux sont abîmés, il leur faut un soin.']],
couleur:[2,()=>['demeler','couleur','brushing'],['Je veux changer de couleur, sans couper !']],
meches:[3,()=>['demeler','couleur',...(R()<.5?BAIN:[]),'brushing'],['Juste quelques mèches, pas toute la tête !','Des petites mèches, ce serait trop joli.']],
balayage:[3,()=>['demeler','couleur',...(R()<.5?BAIN:[]),'brushing'],['Un balayage, tout en dégradé vers les pointes !','Garde ma couleur en haut, je veux un balayage.']],
soiree:[2,()=>['demeler','forme','coiffer','rubans','tenue'],['J’ai une soirée ce soir, coiffe-moi !','Je sors ce soir ! Pas besoin de laver ni de couper.']],
express:[2,()=>['demeler','coiffer','rubans'],['Vite, une jolie coiffure avant l’école de danse !']],
surprise:[5,()=>['demeler','couper','couleur','forme','coiffer','rubans','tenue'],['Fais ce que tu veux !','Je n’ai aucune idée… fais ce que tu veux !','Carte blanche ! Étonne-moi.','Je te fais confiance, fais ce que tu veux !']],
totale:[3,()=>['demeler',...SOIN,'secher','couper','couleur','forme','coiffer','rubans'],['La totale ! Je veux tout changer.','Nouvelle année, nouvelle tête : on change tout !']]};
Object.assign(RDV,{
gomme:[2,()=>['gomme','demeler',...BAIN,'brushing'],['Au secours, j’ai du chewing-gum dans les cheveux !','Mon petit frère m’a collé un chewing-gum…']],
rate:[2,()=>['demeler','couleur','brushing'],['J’ai raté ma couleur à la maison… Rattrape ça !','Ne ris pas. J’ai voulu me colorer les cheveux toute seule.']],
indice:[3,()=>['demeler','couleur','coiffer','rubans'],['']],
theme:[0,()=>['demeler','couleur','coiffer','rubans'],['']],
mariee:[0,()=>['demeler',...SOIN,'secher','forme','coiffer','rubans'],['Je me marie tout à l’heure ! Tout doit être parfait.','C’est le grand jour… je compte sur toi !']],
influ:[0,()=>['demeler','couleur','forme','coiffer','rubans'],['Je te filme pour mes deux millions d’abonnés !','Fais-moi un look qui fera le buzz.']],
star:[0,()=>['demeler',...SOIN,'secher','couper','couleur','forme','coiffer','rubans','tenue'],['J’ai un tapis rouge dans une heure. Pas d’erreur.','Tu sais qui je suis, j’espère ?']]});
Object.assign(RDV,{
racines:[0,()=>['demeler','couleur',...BAIN,'brushing'],['Refais-moi mes racines, on voit ma vraie couleur !','Aïe, mes racines se voient… Tu me les refais ?','J’adore ma couleur, mais mes racines ont repoussé !']],
degorge:[0,()=>['demeler','couleur',...BAIN,'brushing'],['Ma couleur a dégorgé, regarde comme elle est pâle… Tu me la ravives ?','Trop de shampoings, ma couleur est toute délavée !']],
regret:[0,()=>['demeler','couleur','brushing'],['Je regrette un peu… Je veux retrouver ma couleur naturelle.','Ma mère a crié en voyant ma couleur. On revient au naturel ?']],
comme:[0,()=>['demeler',...BAIN,'brushing','coiffer','rubans'],['Comme la dernière fois, s’il te plaît !','La même coiffure que la dernière fois. Tu te souviens ?']],
gjour:[0,()=>['demeler',...BAIN,'forme','coiffer','rubans'],['Je me marie aujourd’hui, et c’est toi que je veux !']],
copine:[0,()=>['demeler','couleur','coiffer','rubans'],['']],
frange:[2,()=>['demeler','frange','brushing'],['J’ai coupé ma frange moi-même… Au secours !','Ne rigole pas. J’ai suivi un tuto pour couper ma frange.']],
photo:[3,()=>['demeler','couleur','coiffer','rubans'],['Je veux exactement ça ! Regarde ma photo.','J’ai trouvé cette photo, tu peux me faire pareil ?']],
look:[2,()=>['demeler','coiffer','rubans','tenue'],['Relooke-moi de la tête aux pieds !']],
hcoupe:[0,()=>['demeler',...BAIN,'couper','secher','coiffer','barbe'],['Une coupe et la barbe, comme d’habitude.','Rafraîchis-moi tout ça !']],
hrapide:[0,()=>['demeler','couper','coiffer'],['Juste une petite coupe, je suis pressé.']],
hbarbe:[0,()=>['barbe'],['Ma barbe part dans tous les sens…','Je viens juste pour la barbe.']],
hcouleur:[0,()=>['demeler','couleur','coiffer'],['Je veux changer de couleur, ose !']],
hlibre:[0,()=>['demeler','couper','couleur','coiffer','barbe'],['Fais ce que tu veux, je te fais confiance !','Carte blanche ! Étonne-moi.']]});
const RDVN={pointes:'Juste les pointes',brushing:'Brushing',coupe:'Coupe',soin:'Soin',couleur:'Couleur',meches:'Mèches',balayage:'Balayage',racines:'Racines',degorge:'Couleur ravivée',regret:'Retour au naturel',frange:'Frange ratée',photo:'La photo',comme:'Comme la dernière fois',copine:'La copine',gjour:'Le grand jour',soiree:'Soirée',express:'Coiffure express',surprise:'Carte blanche',totale:'La totale',gomme:'Chewing-gum',rate:'Couleur ratée',indice:'Devinette',theme:'Événement',mariee:'Mariée',influ:'Influenceuse',star:'Star',look:'Relooking',hcoupe:'Coupe et barbe',hrapide:'Coupe homme',hbarbe:'Barbe',hcouleur:'Couleur homme',hlibre:'Carte blanche homme'};
const VIP={mariee:['Mariée',2],influ:['Influenceuse',3],star:['Star',4]};
const INDICES=[
{t:'Je veux ressembler à un coucher de soleil.',col:['Roux','Rose','Corail','Rouge'],sty:['lache','demi','flou','queue'],rub:['Jaune','Rouge','Rose']},
{t:'Transforme-moi en sirène !',col:['Turquoise','Bleu','Menthe'],sty:['lache','demi','tresse','africaine'],rub:['Bleu','Violet','Blanc']},
{t:'Je veux être aussi douce qu’un flocon de neige.',col:['Argent'],sty:['chignon','flou','tresse','africaine'],rub:['Blanc','Bleu']},
{t:'Un look de bonbon à la fraise !',col:['Rose','Rouge'],sty:['couettes','tresses','queue'],rub:['Rose','Rouge','Blanc']},
{t:'Façon vampire, mais chic.',col:['Noir','Rouge'],sty:['lache','chignon','queue'],rub:['Noir','Rouge']},
{t:'Je veux des cheveux couleur de miel et de blé.',col:['Blond','Châtain'],sty:['tresse','tresses','africaine','flou'],rub:['Jaune','Blanc','Rouge']},
{t:'Comme un champ de lavande en Provence.',col:['Violet','Lavande'],sty:['flou','tresse','demi','lache','africaine'],rub:['Violet','Jaune','Blanc']}];
const EVT={
noel:{nom:'Noël',t:'C’est pour le réveillon de Noël !',col:['Rouge','Argent','Blond'],sty:['chignon','flou','tresses','lache','tresse'],rub:['Rouge','Blanc'],pal:['#1f7a43','#c8152f','#e9b44c','#2c9356','#1f7a43']},
promo:{nom:'Bal de promo',t:'C’est le bal de promo ce soir, je veux briller !',col:['Blond','Rose','Violet'],sty:['chignon','demi','flou','lache','queue'],rub:['Rose','Violet','Blanc'],pal:['#b9a0f5','#ffd36b','#ff9dc4','#ffffff']},
mariage:{nom:'Mariage',t:'Je suis invitée à un mariage !',col:['Châtain','Blond','Roux'],sty:['chignon','flou','tresse','africaine','demi'],rub:['Blanc','Rose'],pal:['#ffffff','#ffd9e2','#ffb3c7','#f6ead9']},
halloween:{nom:'Halloween',t:'Je vais à une fête d’Halloween, fais-moi peur !',col:['Noir','Roux','Violet'],sty:['couettes','tresses','queue','lache'],rub:['Noir','Violet','Rouge'],pal:['#f0761e','#3a2150','#f0761e','#1d1422','#7d45cc']},
defile:{nom:'Défilé de mode',t:'Je défile dans une heure, ose tout !',col:['Bleu','Turquoise','Argent','Rose'],sty:['queue','chignon','tresse','africaine'],rub:['Noir','Blanc','Bleu'],pal:['#1b1620','#e9b44c','#ffffff','#1b1620']}};
const NIV=[[0,'Petit salon'],[30,'Salon de quartier'],[80,'Salon branché'],[150,'Salon réputé'],[240,'Salon de stars'],[360,'Palace de la coiffure']];
const GAIN={2:'la tresse africaine, les space buns et les mariées',3:'le chignon flou et les influenceuses',4:'la couronne tressée et les stars',5:'encore plus de stars',6:'le titre suprême'};
const CTN={tout:'Tout',meches:'Mèches',balayage:'Balayage',racines:'Racines'};
const lab=(a,k)=>a.find(x=>x[0]===k||x[1]===k);
const KEY='coiffhair3d';
let S={nom:'',logo:'ciseaux',th:0,av:{skin:SKIN[1],col:COL[2][1],sty:'chignon',rob:'#3b1230',frange:1},son:1,mus:1,or:0,rep:null,file:[],sel:0,fid:{},out:{},emp:[],vu:{sty:{},col:{},ty:{},orn:{}},serie:0,mix:'m',nb:0,nj:0,jour:1,own:[],album:[],open:0,cl:null,step:-1,face:''};
