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
    createCanvas(windowWidth,windowHeight)

 tint(156,50,0,20)
    img.resize(0,0)
    img7.resize(windowWidth,windowHeight)
    image(img7,0,0)
     }
   
   




function draw() {

    let imgCopy=img.get()
    let resolution=mouseY;
    if(resolution<1){
        resolution=1
    noSmooth()
}


    let fragment= img.get(mouseX,mouseY,random(1,200),random(1,200))
    image(fragment,mouseX,mouseY)

}





