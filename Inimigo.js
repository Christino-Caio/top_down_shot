class Inimigo{

    #Px;
    #Py;
    cor;



    constructor(Px,Py,cor){

        this.#Px = Px;
        this.#Py = Py;
        this.cor =cor;

    }


    show(){

        fill(this.cor);
        circle(this.#Px,this.#Py,50);

    }

    //trocar movimento por while??

    movimento(jogadorX,jogadorY){
        let speed =2;

        //posição X maior que a do jogador
        if(this.#Px > jogadorX){

            this.#Px = this.#Px - speed;

        }else if(this.#Px < jogadorX){
            //posição X menor que a do jogador
            this.#Px = this.#Px +speed;

        }
        
        //para posição Y
        
        if(this.#Py > jogadorY){

            this.#Py = this.#Py - speed;

        }else if(this.#Py < jogadorX){
            //posição X menor que a do jogador
            this.#Py = this.#Py+speed;

        }

    }

}