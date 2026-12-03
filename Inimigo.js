class Inimigo extends Entidade{

    #Px;
    #Py;
    cor;



    constructor(Px,Py,cor){
        super(Px,Py,cor);
        this.#Px = Px;
        this.#Py = Py;
        this.cor =cor;

    }



    //trocar movimento por while??

    movimento(jogadorX,jogadorY){
        let speed =2;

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

}