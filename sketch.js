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
    j.atualizarTiros(b);


    b.showI();
    b.movimento(j.getPx(),j.getPy());

    //checa a colisão entre os objetos;
    verificarDano();
}

function mousePressed() {
  if (j) {
    j.atirar();
  }
}

//checa colisao do player com inimigo e tira vida
function verificarDano() {
    // Só atualiza o inimigo se ele ainda tiver vida
    if (b.vida > 0) {
        j.atualizarTiros(b);
        b.showI();
        b.movimento(j.getPx(), j.getPy());

        // colisa joga x ini; pega o centro dos objetos para determinar o limite da colisao
        let centroPlayerX = j.getPx() + 25;
        let centroPlayerY = j.getPy() + 25;

        let centroInimigoX = b.getPosX();
        let centroInimigoY = b.getPosY();

        let distancia = dist(centroPlayerX, centroPlayerY, centroInimigoX, centroInimigoY);

        // Soma dos raios (25 + 25 = 50); se o objeto estiver dentro do limite do raio
        if (distancia < 50) {
            j.levarDano();

            // Calcula o ângulo do impacto para empurrar em direções opostas
            let angulo = atan2(centroPlayerY - centroInimigoY, centroPlayerX - centroInimigoX);
            let forcaEmpurrao = 40;

            let empurraoX = cos(angulo) * forcaEmpurrao;
            let empurraoY = sin(angulo) * forcaEmpurrao;

            // jogador e inimigo são empurrados em direções diferentes
            j.empurrar(empurraoX, empurraoY);
            b.empurrar(-empurraoX, -empurraoY);
        }
    }

    if (j.vida <= 0) {
        fill("red");
        textSize(32);
        text("GAME OVER", 310, 300);
        noLoop(); // Pausa o jogo
    }
  }

