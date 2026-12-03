let j = new Player(200,300,"green",1);

let b = new Inimigo(700,600,"blue",2);


function setup() {
    createCanvas(800, 600);

    angleMode(DEGREES)
}

function draw() {
    background(220);

    text("X:"+mouseX+" Y:"+mouseY,50,50);

    j.showP();
    j.movimento();

    b.showI();
    b.movimento(j.getPx(),j.getPy());
}


