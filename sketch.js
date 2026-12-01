let j = new Player(200,300,"green");

let b = new Inimigo(700,600,"blue");


function setup() {
    createCanvas(800, 600);

    angleMode(DEGREES)
}

function draw() {
    background(220);

    text("X:"+mouseX+" Y:"+mouseY,50,50);

    j.show();
    j.movimento();

    //b.show();
    //b.movimento(j.getPx(),j.getPy());
}


