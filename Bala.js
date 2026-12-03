class Bala extends Entidade {


  constructor(x, y, angulo, cor="yellow") {
    super(x, y, "yellow");
    this.angulo = angulo;
    this.velocidade = 10;
    this.cor = cor;
  }

  mover() {
    let novoX = this.getPosX() + cos(this.angulo) * this.velocidade;
    let novoY = this.getPosY() + sin(this.angulo) * this.velocidade;
    this.setPosX(novoX);
    this.setPosY(novoY);
  }

  mostrar() {
    fill(this.cor);
    noStroke();
    circle(this.getPosX(), this.getPosY(), 10);
  }

  foraDaTela() {
    let x = this.getPosX();
    let y = this.getPosY();
    return (x < 0 || x > 800 || y < 0 || y > 600);
  }
}