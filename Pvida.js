//classe para item, pacote de vida
class PacoteVida extends Entidade{

    constructor(px,py){
        super(px,py,"lightgreen");
        this.valorCura=1;
    }


    showPack() {
        fill(this.cor);
        stroke(0);
        strokeWeight(1);
        rectMode(CENTER);
        rect(this.getPosX(), this.getPosY(), 20, 20);
        
        // Cruz vermelha no centro do pacote
        fill("red");
        noStroke();
        rect(this.getPosX(), this.getPosY(), 12, 4);
        rect(this.getPosX(), this.getPosY(), 4, 12);
        rectMode(CORNER); // Restaura o modo padrão para não afetar o Player
    }
}