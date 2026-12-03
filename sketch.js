let j;

let b;


function setup() {
    createCanvas(800, 600);

    angleMode(DEGREES)
    j = new Player(200,300,"green");
    b = new Inimigo(700,600,"blue");
}

function draw() {
    background(220);

    text("X:"+mouseX+" Y:"+mouseY,50,50);

    j.showP();
    j.movimento();
    j.atualizarTiros();


    b.showI();
    b.movimento(j.getPx(),j.getPy());
}

function mousePressed() {
  if (mouseButton === LEFT) {
    j.atirar();
  }
}

