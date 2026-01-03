class Sumatoria {
  constructor(base) {
    this.base = base; 
    this.total = base;
    this.incremento = 1;
    this.pantalla = document.getElementById("salida");
    
    this.imprimir(`[Constructor] Base: ${this.base}, Total inicial: ${this.total}`);
  }

  sumar() { 
    let totalAnterior = this.total;
    this.total += this.incremento;
    
    this.imprimir(`Sumar #${this.incremento} (+${this.incremento}) → Total: ${this.total}`);
    
    this.incremento++;
  }

  imprimir(mensaje) {
    const p = document.createElement("p");
    p.textContent = mensaje;
    this.pantalla.appendChild(p);
    console.log(mensaje); 
  }
}

const baseAzar = Math.floor(Math.random() * 10) + 1;
const miSuma = new Sumatoria(baseAzar);

document.getElementById("btnSumar").onclick = () => miSuma.sumar();

class Cronometro {
  constructor() {
    this.inicio = new Date(); 
    this.output = document.getElementById("log-consola");
    this.imprimir(`Este objeto fue creado a las ${this.inicio.toLocaleTimeString()}`);
  }

  mostrarTiempo() {
    const ahora = new Date();
    const transcurrido = Math.floor((ahora - this.inicio) / 1000);

    const mm = Math.floor(transcurrido / 60).toString().padStart(2, '0');
    const ss = (transcurrido % 60).toString().padStart(2, '0');
    
    document.getElementById("pantalla-reloj").innerText = `${mm}:${ss}`;
}

  reiniciar() {
    this.inicio = new Date();
    this.imprimir("Cronómetro reiniciado a 00:00");
  }

  imprimir(mensaje) {
    const p = document.createElement("p");
    p.textContent = `> ${mensaje}`;
    this.output.appendChild(p);
    console.log(mensaje);
  }
}

const miReloj = new Cronometro();

document.getElementById("btnVer").onclick = () => miReloj.mostrarTiempo();
document.getElementById("btnReset").onclick = () => miReloj.reiniciar();