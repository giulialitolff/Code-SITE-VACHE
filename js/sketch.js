
let img;
let img2;
let img3;
let img4;
let img5;
let img6;
let img7;


function preload (){  

  img= loadImage('js/VACHE (1).JPEG')
  img2= loadImage('js/VACHE (2).JPEG')
  img3= loadImage('js/VACHE (3).JPEG')
  img4= loadImage('js/VACHE (4).JPEG')
  img5= loadImage('js/ville.JPEG')
  img6= loadImage('js/chevaucherVache.JPEG')
  img7= loadImage('js/chevaucherVache2.JPEG')
}

function setup() {
   createCanvas(windowWidth,windowHeight);
   listeImage = [img,img2]
  
      noSmooth()
}
let compteur=0;

function draw() {

   let largeur = 1;
    if(compteur<img.width){
        compteur+=largeur;
    }else{
        compteur=0;
    }


  let imageChoise = random(listeImage)
   let fragment = imageChoise.get(compteur,0,largeur,img.height)
   image(fragment,compteur,random(mouseY*0.1))

let nbrRepetitions = 50; //actions répétées x fois
for (let i = 0; i < nbrRepetitions; i++) {
    let x = random(width);
    let y =random(height);
    let fragment=  get(x,y ,5,5); //get tout seul découpe un morceau du canvas
    //on l'affiche à une position légèrement différente
    image(fragment,x+random(-1,1),y+random(-1,1));
}

}


function mousePressed(){
  noLoop();
}


