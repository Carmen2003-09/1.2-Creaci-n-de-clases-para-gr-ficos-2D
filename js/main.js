const canvasOOP = document.getElementById("canvasOOP");
const canvasRandom = document.getElementById("canvasRandom");
const canvasMultiple = document.getElementById("canvasMultiple");

const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

// Tamaños de los canvas
canvasOOP.height = 200;
canvasOOP.width  = 300;

canvasRandom.height = 200;
canvasRandom.width  = 300;

canvasMultiple.height = 200;
canvasMultiple.width  = 300;

// Colores de fondo
canvasOOP.style.background = "#ff8";
canvasRandom.style.background = "#e6f7f6";
canvasMultiple.style.background = "#fcfb97";

class Circle {
  constructor(x, y, radius, color, text, backcolor) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
  }

  draw(context) {
    context.beginPath();
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.fillStyle = this.backcolor;
    context.fill();

    context.lineWidth = 3;
    context.strokeStyle = this.color;
    context.stroke();

    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 16px cursive";
    context.fillStyle = "white";
    context.fillText(this.text, this.posX, this.posY);

    context.closePath();
  }
}

// ====== Círculo fijo centrado ======
let miCirculo = new Circle(
  canvasOOP.width / 2,
  canvasOOP.height / 2,
  50,
  "red",
  "Tec",
  "rgb(66, 135, 245)"
);
miCirculo.draw(ctx);

// ====== Círculo aleatorio ======
const stroke = 3;
const halfStroke = stroke / 2;
const minRRandom = 20;
const maxRRandom = 40;

let randomRadius = Math.floor(Math.random() * (maxRRandom - minRRandom + 1) + minRRandom);
let randomX = Math.random() * (canvasRandom.width  - 2 * (randomRadius + halfStroke)) + (randomRadius + halfStroke);
let randomY = Math.random() * (canvasRandom.height - 2 * (randomRadius + halfStroke)) + (randomRadius + halfStroke);

let miCirculoRandom = new Circle(randomX, randomY, randomRadius, "green", "Tec", "rgb(83, 186, 52)");
miCirculoRandom.draw(ctxRandom);

// ====== Múltiples círculos (sin animación) ======
let arrayCircle = [];

class MovingCircle extends Circle {
  constructor(x, y, radius, color, text, backcolor, dx, dy) {
    super(x, y, radius, color, text, backcolor);
    this.dx = dx;
    this.dy = dy;
  }

  update(context, canvas) {
    if (this.posX + this.radius > canvas.width || this.posX - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.posY + this.radius > canvas.height || this.posY - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.posX += this.dx;
    this.posY += this.dy;

    this.draw(context);
  }
}

// Crear 5 círculos aleatorios un poco más grandes
for (let i = 0; i < 5; i++) {
  let randomRadius = Math.floor(Math.random() * (35 - 20 + 1) + 20);

  let randomX = Math.random() * (canvasMultiple.width  - 2 * randomRadius) + randomRadius;
  let randomY = Math.random() * (canvasMultiple.height - 2 * randomRadius) + randomRadius;

  let dx = (Math.random() - 0.5) * 3;
  let dy = (Math.random() - 0.5) * 3;

  let miCirculoMultiple = new MovingCircle(
    randomX,
    randomY,
    randomRadius,
    "#9e500d",
    i + 1,
    "#f29a4e",
    dx,
    dy
  );

  arrayCircle.push(miCirculoMultiple);
  arrayCircle[i].draw(ctxMultiple); // solo se dibujan una vez
}