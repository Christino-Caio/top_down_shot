class Player extends Entidade{

    #Px;
    #Py;
    cor;



    constructor(Px,Py,cor){
        super(Px,Py,cor);
        this.#Px = Px;
        this.#Py = Py;
        this.cor =cor;
        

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
        }

        //se for pra direita, volta pela esquerda;
        if(this.#Px>755){

            this.#Px = 1;
        }

        //se for pra cima, volta por baixo;
        if(this.#Py<1){

            this.#Py = 547;
        }

        if(this.#Py>547){

            this.#Py = 1;
        }

    }

    getPx(){

        return this.#Px;
    }

    getPy(){

        return this.#Py;
    }
}