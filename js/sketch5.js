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
   createCanvas(windowWidth,windowHeight);
    background(255)
     img8.resize(width,0)




}


function draw() {
    background(180,0,0,255)
    
    let FRAG = img8.get()
            altererImg(FRAG,frameCount*0.4,0)
            image(FRAG,0,0)
  

  

}


function altererImg(img8,treshold){  //img : pick une image que tu as donné, puis lui applique la dégradation TRESHOLD
   img8.loadPixels(); // charge les pixels du canvas
  for (let i = 0; i < img8.pixels.length; i += 4) {
   let r =img8.pixels[i]
    let v =img8.pixels[i+1]
    let b =img8.pixels[i+2]
    let a =img8.pixels[i+3]


    if((r+v+b)/3<treshold){
        img8.pixels[i+3]=0
        //face.pixels[i]=0
    }
  }
  img8.updatePixels(); // applique les modifs

 

}




