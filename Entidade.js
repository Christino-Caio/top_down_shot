class Entidade {
  #posX;
  #posY;
  cor;

  constructor(x, y,cores) {
    this.#posX = x;
    this.#posY = y;
    this.cor = cores;
  }
   show(){

        fill(this.cor);
        square(this.#posX,this.#posY,50);

        cursor(CROSS)

    }

  getPosX() {
    return this.#posX;
  }
  setPosX(x) {
    this.#posX = x;
  }
  getPosY() {
    return this.#posY;
  }
  setPosY(y) {
    this.#posY = y;
  }
  getTipo() {
    return this.constructor.name; // Retorna "Nave", "Bala" ou "Entidade"
  }
}