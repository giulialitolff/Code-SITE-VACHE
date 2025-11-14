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
    img8= loadImage('js/VACHEUH.JPEG')
}


function setup() {
    createCanvas(windowWidth,windowHeight)

  tint(0,100,100,255)
    img8.resize(windowWidth,windowHeight)
    image(img8,0,0)
     img8.filter(THRESHOLD,0.7)

     noTint

         img7.resize(windowWidth,windowHeight)
    image(img7,0,0)
     img7.filter(THRESHOLD,0.5)

      image(img8,0,0)
}

 
   




function draw() {
   noTint()
if(frameCount%1000==0){
    tint(0,100,100,255)
   image(img8,0,0)
}


 

   let nbrRepetitions = 50;


   for (let i = 0; i < nbrRepetitions; i++) {
    let x = random(width);
    let y = random(height);
    let fragment=  get(x,y ,20,20); //get tout seul découpe un morceau du canvas
    //on l'affiche à une position légèrement différente
    image(fragment,x+random(-1,1),y+random(-1,1));
}
 tint(200,0,0,255)
    let x = mouseX;
    let y =mouseY;
    let fragment=  img7.get(x,y ,50,50); //get tout seul découpe un morceau du canvas
image(fragment,x+random(-1,1),y+random(-1,1));

  



}
