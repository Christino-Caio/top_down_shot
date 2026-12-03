class Player extends Entidade{

    #Px;
    #Py;
    cor;



    constructor(Px,Py,cor){
        super(Px,Py,cor);
        this.#Px = Px;
        this.#Py = Py;
        this.cor =cor;
        this.balas = []; //armazena disparos
        

    }


    movimento(){
        let speed =3;

        

        if(keyIsDown(UP_ARROW)){

            this.#Py = this.#Py - speed;
            this.setPosY(this.#Py);
        }

        if(keyIsDown(DOWN_ARROW)){

            this.#Py = this.#Py + speed;
            this.setPosY(this.#Py);
        }

        if(keyIsDown(LEFT_ARROW)){

            this.#Px = this.#Px - speed;
            this.setPosX(this.#Px);
        }
        
        if(keyIsDown(RIGHT_ARROW)){

            this.#Px = this.#Px + speed;
            this.setPosX(this.#Px);
        }

        //se for pra direita, volta pela esquerda;
        if(this.#Px>755){

            this.#Px = 1;
        }

        //se for pra direita, volta pela esquerda;
        if(this.#Px<1){

            this.#Px = 755;
            this.setPosX(this.#Px);
        }

        //se for pra direita, volta pela esquerda;
        if(this.#Px>755){

            this.#Px = 1;
            this.setPosX(this.#Px);
        }

        //se for pra cima, volta por baixo;
        if(this.#Py<1){

            this.#Py = 547;
            this.setPosY(this.#Py);
        }

        if(this.#Py>547){

            this.#Py = 1;
            this.setPosY(this.#Py)
        }

    }

    getPx(){

        return this.#Px;
    }

    getPy(){

        return this.#Py;
    }


    // Sobrescreve showP para desenhar o quadrado original + o canhão seguindo o mouse
  showP() {
    super.showP(); // Desenha o quadrado original da Entidade

    // Centro do quadrado (50x50)
    let centroX = this.#Px + 25;
    let centroY = this.#Py + 25;
    let angulo = atan2(mouseY - centroY, mouseX - centroX);

    push();
    translate(centroX, centroY);
    rotate(angulo);
    fill(80); // Cor do canhão
    rectMode(CENTER);
    rect(20, 0, 35, 12); // Desenho do cano
    pop();
  }

  // Função para disparar
  atirar() {
    let centroX = this.#Px + 25;
    let centroY = this.#Py + 25;
    let angulo = atan2(mouseY - centroY, mouseX - centroX);

    // Sai da ponta do canhão
    let pontaX = centroX + cos(angulo) * 35;
    let pontaY = centroY + sin(angulo) * 35;

    this.balas.push(new Bala(pontaX, pontaY, angulo,"yellow"));
  }

  // Função para movimentar e desenhar as balas ativas
  atualizarTiros() {
    for (let i = this.balas.length - 1; i >= 0; i--) {
      this.balas[i].mover();
      this.balas[i].mostrar();

      if (this.balas[i].foraDaTela()) {
        this.balas.splice(i, 1);
      }
    }
  }




}