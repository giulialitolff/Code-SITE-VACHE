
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
let compteur=0;


function setup() {
   createCanvas(windowWidth,windowHeight);
      listeImage = [img,img2]
    background(255)
     img.resize(width,0)


     img.loadPixels(); // charge les pixels du canvas
  for (let i = 0; i < img.pixels.length; i += 10) {
   let r =img.pixels[i]
    let v =img.pixels[i+1]
    let b =img.pixels[i+2]
    let a =img.pixels[i+3]


    if(b>80){
        img.pixels[i+3] = 0
    }else{
        img.pixels[i+1]=random(250)
    }


 
  }
  img.updatePixels(); // applique les modifs
frameRate(2)

}


function draw() {
    
    
  image(img,0,0)


let posX=random(width);
let largeur = random(10,200);

 let imageChoise = random(listeImage);


   let fragment = imageChoise.get(posX,0,largeur,img.height)


   image(fragment, posX,random(mouseY*0.1))

   
let nbrRepetitions = 50; //actions répétées x fois
for (let i = 0; i < nbrRepetitions; i++) {
    let x = random(width);
    let y =random(height);
    let fragment=  get(x,y ,6,6); //get tout seul découpe un morceau du canvas
    //on l'affiche à une position légèrement différente
    image(fragment,x+random(width),y+random(-1,1));
}

}






