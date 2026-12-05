class Inimigo extends Entidade{

    #Px;
    #Py;
    cor;



    constructor(Px,Py,cor){
        super(Px,Py,cor);
        this.#Px = Px;
        this.#Py = Py;
        this.cor =cor;
        this.corOriginal = cor; // Guarda a original
        this.tempoPiscando = 0; // Contador de frames para piscar
        this.vida = 5;

    }



    //trocar movimento por while??
    //while não deu certo. voltar para os if e else.

    movimento(jogadorX,jogadorY){
        let speed =2;
        // + 25 para garantir que o inimigo (circulo) se encontre no centro do jogador
        if(this.#Px!=(jogadorX+ 25) || this.#Py!=(jogadorY+ 25)){   
            //posição X maior que a do jogador
            if(this.#Px > (jogadorX + 25)){

                this.#Px = this.#Px - speed;
                this.setPosX(this.#Px);

            }else if(this.#Px < jogadorX + 25){
                //posição X menor que a do jogador
                this.#Px = this.#Px +speed;
                this.setPosX(this.#Px);

            }
            
            //para posição Y
            
            if(this.#Py > (jogadorY + 25)){

                this.#Py = this.#Py - speed;
                this.setPosY(this.#Py);

            }else if(this.#Py < (jogadorY + 25)){
                //posição X menor que a do jogador
                this.#Py = this.#Py+speed;
                this.setPosY(this.#Py);

            }
        }

    }

     // Indicador que o inimigo recebeu dano
    levarDano() {
        this.cor = "red";
        this.tempoPiscando = 10; // Fica vermelho por 10 frames
        this.vida = this.vida -1;
    }

    // para o inimigo ser empurrado ao tocar o jogador
    empurrar(dx, dy) {
        this.#Px += dx;
        this.#Py += dy;
        this.setPosX(this.#Px);
        this.setPosY(this.#Py);
    }


    // Reescreve ShowI para alternar se recebeu dano ou não
    showI() {
        if (this.tempoPiscando > 0) {
            this.tempoPiscando--;
            if (this.tempoPiscando === 0) {
                this.cor = this.corOriginal;
            }
        }
        super.showI(); // volta a cor original apos os frame
    }
    //funçao para dropar vida
    droparItem(){
        
        if(floor(random(10))===0){
            return new PacoteVida(this.#Px, this.#Py);
        }
        return null;
    }

}