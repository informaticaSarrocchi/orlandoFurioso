const I={
    b:['2019/09/bocklinorlandofurioso','Böcklin, Orlando furioso, 1901'],
    s:['2019/12/schnorrangelicamedoro','Schnorr von Carolsfeld, affresco a Casa Massimo, Roma'],
    t:['2019/12/tiepoloangelicamedorowriting','Tiepolo, Angelica incide il nome di Medoro, 1757'],
    a:['2019/12/doreangelicamedoro','Doré, Angelica e Medoro incidono i nomi'],
    f:['2019/12/dore2413','Doré, Orlando furioso sradica gli alberi'],
    p:['2019/12/dore2261','Doré, il mago fugge dal palazzo che crolla'],
    m:['2019/09/delacroixmarfisa','Delacroix, Marfisa, 1852'],
    l:['2020/02/dore3470','Doré, il viaggio verso la Luna'],
    n:['2020/02/schnorrvoncaroesfeldastolfo','Schnorr von Carolsfeld, Astolfo, Casa Massimo'],
    o:['2020/02/dore3513','Doré, il vecchio porta i destini al fiume Lete'],
    g:['2020/02/dore3460','Doré, Astolfo accolto da san Giovanni'],
    r:['2020/02/dore3531','Doré, tavola dal canto XXXV']
};

const GRUPPO=['Marco Barone','Cesar Daniel Hernandez Almonte','Mattia Accordi'];

// id:[breve descrizione,titolo,testo,immagine,scelte|tipo di finale]

const D={
start:['','Scegli tu la vita di Orlando','','b',[['Comincia a giocare','uno']]],
uno:['Parigi assediata','Il sogno','Sei Orlando, il paladino più forte di Carlo Magno. I Saraceni sono alle porte, ma tu hai sognato Angelica in pericolo. Non riesci a pensare ad altro.','p',[['Scappa di notte a cercarla','due'],['Resta: c’è una guerra','e1']]],
due:['Canto nono','Olimpia','Per strada incontri Olimpia. Un re prepotente le ha sterminato la famiglia e le tiene prigioniero il fidanzato. Ti chiede aiuto. Angelica intanto chissà dov’è.','m',[['Aiutala, sei un cavaliere','arch'],['Tira dritto','atl']]],
arch:['Canto nono','L’archibugio','Batti il re e ti ritrovi in mano la sua arma nuova, che ammazza da lontano. Con questa anche un fifone può far fuori un eroe.','g',[['Buttala in fondo al mare','atl'],['Tienila, può servire','e2']]],
atl:['Canto dodicesimo','Il palazzo incantato','Senti la voce di Angelica e corri per scale e stanze. Tutti qui dentro cercano qualcosa e nessuno lo trova. Poi appare lei, quella vera, e scappa fuori.','p',[['Seguila','nomi'],['Continua a cercare la voce','e3']]],
nomi:['Canto ventitreesimo','I nomi sugli alberi','In un boschetto c’è scritto dappertutto «Angelica e Medoro». La scrittura è la sua. Ti dici che Medoro è un soprannome che ha dato a te. Sì, certo.','t',[['Chiedi al pastore che vive lì','past'],['Spacca tutto con la spada','furia']]],
past:['La casa del pastore','Il bracciale','Il pastore ti racconta di quei due innamorati. Poi ti mostra il bracciale che tu avevi regalato ad Angelica. Lei lo ha dato a lui.','a',[['Corri nel bosco e urla','furia'],['Manda giù e torna da Carlo','e4']]],
furia:['Canto ventiquattresimo','Furioso','Via armatura, via vestiti. Sradichi querce, non riconosci nessuno. I tuoi amici provano ad avvicinarsi.','f',[['Scappa verso il mare','africa'],['Lasciati prendere','luna']]],
africa:['Canto trentesimo','A nuoto','Arrivi allo stretto di Gibilterra e ti butti. L’Africa è di là. Sei fortissimo, ma nemmeno tu sei un delfino.','s',[['Nuota fino a riva, dove ci sono i tuoi amici','luna'],['Continua al largo','e5']]],
luna:['Canto trentanovesimo','L’ampolla','Astolfo è andato fino sulla Luna a recuperare il tuo senno. Ti legano in tanti e ti mettono l’ampolla sotto il naso.','l',[['Respira','savio'],['Dai una testata e rompila','e6']]],
savio:['Canto quarantunesimo','Lipadusa','Sei di nuovo te stesso. Sull’isola di Lipadusa si combatte tre contro tre, e il tuo migliore amico Brandimarte è in difficoltà contro Gradasso.','m',[['Buttati in mezzo per salvarlo','e7'],['Finisci prima il tuo avversario','e8']]],
e1:['Finale 1 di 8','Il soldato perfetto','Vinci la guerra, Carlo ti fa i complimenti. Di Angelica non sai più niente. Vita tranquilla, ma nessuno ci scriverebbe un poema.','n','Alternativo'],
e2:['Finale 2 di 8','Colpito da lontano','Qualcuno ti ruba l’archibugio mentre dormi e ti spara. Il paladino che la spada non poteva ferire muore così, senza neanche vedere chi è stato.','o','Morte'],
e3:['Finale 3 di 8','Prigioniero','Passano gli anni e tu apri ancora porte. La voce è sempre nella stanza accanto.','p','Alternativo'],
e4:['Finale 4 di 8','Te ne fai una ragione','Fa malissimo, ma lei ha scelto. Torni a Parigi con la testa a posto. Onestamente, sei stato più maturo dell’Orlando vero.','a','Alternativo'],
e5:['Finale 5 di 8','Inghiottito dal mare','Le onde sono alte e tu non ricordi nemmeno perché nuoti. Vai a fondo a metà dello stretto.','o','Morte'],
e6:['Finale 6 di 8','Matto per sempre','L’ampolla va in pezzi e il senno vola via. Resti a correre nudo per i campi. Astolfo ci rimane malissimo.','f','Alternativo'],
e7:['Finale 7 di 8','Per un amico','Salvi Brandimarte, ma cadi e Gradasso trova il tuo unico punto debole, la pianta del piede. Muori sulla sabbia di Lipadusa. Almeno stavolta hai perso la testa per qualcuno che ti voleva bene.','r','Morte'],
e8:['Finale 8 di 8','Come va in Ariosto','Vinci il duello, ma Brandimarte muore. Sei salvo, savio e libero dall’amore. La morte per te arriverà a Roncisvalle, ma quella è un’altra storia: la Chanson de Roland.','n','Il vero finale']};

const $=x=>document.getElementById(x);

let got=[];

try{
    got=JSON.parse(localStorage.orlando||'[]')
}catch(e){}

function draw(k){
    const[o,t,x,g,c]=D[k],end=typeof c=='string';
    
    if(end&&!got.includes(k)){
        got.push(k);
        try{
            localStorage.orlando=JSON.stringify(got)
        }catch(e){}
        }
    const im=$('i');
    im.style.display='';
    im.onerror=()=>{
        im.style.display='none';
        $('cap').textContent='Immagine non caricata: serve internet. '+I[g][1]
    };

    im.src='https://eclecticlight.co/wp-content/uploads/'+I[g][0]+'.jpg?w=1200';
    im.alt=$('cap').textContent=I[g][1];

    const words=x.split(' '),after=.3+words.length*.045;

    const ch=end?[['Torna all’ultimo bivio','back'],['Ricomincia da capo','start']]:c;
    
    $('s').innerHTML=`<small>${o}</small><h1>${t}</h1>${k=='start'?`<ul><li class="lab">Sviluppato da</li>${GRUPPO.map((n,j)=>`<li style="animation-delay:${.4+j*.25}s">${n}</li>`).join('')}</ul>`:''}<p>${words.map((w,n)=>`<span style="animation-delay:${.3+n*.045}s">${w}</span>`).join(' ')}</p>${end?`<div class="stamp">${c}</div>`:''}<div class="c">${ch.map((a,n)=>`<button data-k="${a[1]}" style="animation-delay:${Math.min(after,1.8)+n*.18}s">${a[0]}</button>`).join('')}</div><div class="count">Finali scoperti: ${got.length} di 8</div>`;
    document.body.className=c=='Morte'?'death':k=='start'?'home':'';scrollTo(0,0)
}

let cur='start',prev='start',busy=false;

$('s').onclick=e=>{
    const b=e.target.closest('button');
    if(!b||busy)return;
    busy=true;
    const k=b.dataset.k=='back'?prev:b.dataset.k;
    const w=$('w');
    w.className='';
    void w.offsetWidth;
    w.className='go';
    setTimeout(()=>{
        if(typeof D[k][4]=='string')prev=cur;cur=k;draw(k)
    },500);
    setTimeout(()=>busy=false,1100)
};

draw('start');

const cv=document.querySelector('canvas'),q=cv.getContext('2d'),P=Array.from({length:55},()=>[Math.random(),Math.random(),Math.random()*2+.5]);

(function loop(){cv.width=innerWidth;cv.height=innerHeight;q.fillStyle=document.body.className=='death'?'#c0201099':'#d9a94177';for(const p of P){p[1]-=p[2]/3000;if(p[1]<0)p[1]=1;q.beginPath();q.arc(p[0]*cv.width+Math.sin(p[1]*20)*12,p[1]*cv.height,p[2],0,7);q.fill()}requestAnimationFrame(loop)})();
