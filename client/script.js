const socket = io("http://localhost:5000");

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drawing = false;

canvas.addEventListener("mousedown", () => {
  drawing = true;
});

canvas.addEventListener("mouseup", () => {
  drawing = false;
});

canvas.addEventListener("mousemove", draw);

function draw(e) {
  if (!drawing) return;

  const x = e.clientX;
  const y = e.clientY;

  ctx.fillRect(x, y, 3, 3);

  socket.emit("drawing", { x, y });
}

socket.on("drawing", (data) => {
  ctx.fillRect(data.x, data.y, 3, 3);
});


// STEP 5 CODE GOES HERE

function clearBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  socket.emit("clear");
}

socket.on("clear", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener("dblclick", (e) => {
  const text = prompt("Enter idea");

  if(!text) return;

  ctx.fillText(text, e.clientX, e.clientY);

  socket.emit("add-object", {
    text,
    x: e.clientX,
    y: e.clientY
  });
});

socket.on("add-object", (data) => {
  ctx.fillText(data.text, data.x, data.y);
});

const colorPicker = document.getElementById("colorPicker");

function draw(e) {
  if (!drawing) return;

  const x = e.clientX;
  const y = e.clientY;

  ctx.fillStyle = colorPicker.value;
  ctx.fillRect(x, y, 3, 3);

  socket.emit("drawing", { x, y, color: colorPicker.value });
}

socket.on("drawing", (data) => {
  ctx.fillStyle = data.color;
  ctx.fillRect(data.x, data.y, 3, 3);
});

function saveBoard(){
  const link = document.createElement("a");
  link.download = "whiteboard.png";
  link.href = canvas.toDataURL();
  link.click();
}