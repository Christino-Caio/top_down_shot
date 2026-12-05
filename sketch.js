let j;

//let b;
let inimigos = [];
let pacoteVida = [];

function setup() {
    createCanvas(800, 600);

    angleMode(DEGREES)
    j = new Player(200,300,"green");
    //b = new Inimigo(700,600,"blue");

    //gera o primeiro inimigo
    geraInimigos();
    
    
}

function draw() {
    background(220);
    if(frameCount% 120 ===0){
      geraInimigos();
    }

    text("X:"+mouseX+" Y:"+mouseY,50,50);

    j.showP();
    j.movimento();
    j.atualizarTiros(inimigos);
    fill("green")
    text("Vida Player: " + j.vida + " | Pontos: " + j.getPontos(), 50, 70);


    //b.showI();
    //b.movimento(j.getPx(),j.getPy());

    //checa a colisão entre os objetos;
    verificarDano();
    //verifica drop de vida
    verificarPV();
}

function mousePressed() {
  if (j) {
    j.atirar();
  }
}

//gerador de inimigos

function geraInimigos(){
  let x,y;
  let lado = floor(random(3));

  //por cima
  if(lado ===0){
    x = random(0,800);
    y = -10;
  }else if(lado===1){
    //pela direita
    x = 810;
    y = random(0,600);
  }else{
    //pela esquerda
    x = -10;
    y= random(0,600);
  }

  inimigos.push(new Inimigo(x,y,"blue"));

}

//checa colisao do player com inimigo e tira vida
function verificarDano() {
    // Só atualiza o inimigo se ele ainda tiver vida

    for(let i = inimigos.length-1; i>=0; i--){
      let inimigo = inimigos[i]

      if (inimigo) {
        if(inimigo.vida>0){
          //j.atualizarTiros(inimigo);
          inimigo.showI();
          inimigo.movimento(j.getPx(), j.getPy());

          // colisa joga x ini; pega o centro dos objetos para determinar o limite da colisao
          let centroPlayerX = j.getPx() + 25;
          let centroPlayerY = j.getPy() + 25;

          let centroInimigoX = inimigo.getPosX();
          let centroInimigoY = inimigo.getPosY();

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
              inimigo.empurrar(-empurraoX, -empurraoY);
          }
        }else{
          j.setPontos(2);
          let drop = inimigo.droparItem();
          if(drop!= null){
            pacoteVida.push(drop);
          }
          inimigos.splice(i,1);    
        }
      }
  }

    if (j.vida <= 0) {
        fill("red");
        textSize(32);
        text("GAME OVER", 310, 300);
        noLoop(); // Pausa o jogo
    }
}

function verificarPV(){
  for(let i = pacoteVida.length-1;i >=0;i--){
    let pacote = pacoteVida[i];
    pacote.showPack();

    let centroPlayerX=j.getPosX() +25;
    let centroPlayerY=j.getPosY() +25;

    let distancia = dist(centroPlayerX, 
    centroPlayerY, pacote.getPosX(), 
    pacote.getPosY());
      
      //distancia do jogador ao pacote de vida;
    if(distancia<35){
      j.vida = j.vida + pacote.valorCura;
      pacoteVida.splice(i,1);
    }
      
  }

}

