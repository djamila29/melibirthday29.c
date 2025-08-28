const texte = document.querySelector('.texte');
const bunny = document.querySelector('.bunny');
const btn= document.querySelector('.btn')
const imgcontain=[
    {texte: 'Jai appris que les gens oublieront ce que vous avez dit, les gens oublieront ce que vous avez fait, mais les gens n\'oublieront jamais ce que vous leur avez fait ressentir  et je n\'ai ressenti que du positif avec toi' ,   
    texteimg:'meli.jpg'     }  ,
    {texte: 'Garde toujours ce sourire que tu as toujours eu ' ,   
    texteimg:'meli2.jpg'     }  ,
     {texte: 'Les choses seront parfois diffficile pour toi mais rapelle toi toujours que Dieu sera toujours là pour te soutenir ' ,   
    texteimg:'mali3.jpg'     }  ,
     {texte: 'Tu as été ma meilleur rencontre cette année et j\'espère que nous resterons longtemps proche et que je serais tourjours là pour te soutenir' ,   
    texteimg:'meli1.jpg'     }   

];
  var compt=0;

btn.addEventListener('click',function() {
    
    const image = document.getElementById('image');
    image.classList.add('changed-image');
    const tete = document.querySelector('.header');
    tete.style.display = 'none';
    texte.textContent= imgcontain[compt].texte;
    image.src=imgcontain[compt].texteimg; 
    compt+=1;
});