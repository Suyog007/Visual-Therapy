const canvas = document.getElementById('canvas'),
    context = canvas.getContext('2d'),
    WIDTH = window.innerWidth,
    HEIGHT = window.innerHeight,
    GRID_SIZE = 12,
    CELL_SIZE = WIDTH / GRID_SIZE;
canvas.width = WIDTH;
canvas.height = HEIGHT - 5;

// function for title
function titleRender(){
    context.beginPath();
    context.font="30px Comic Sans MS";
    context.fillStyle = "red";
    context.textAlign = "center";
    context.fillText("Welcome To", canvas.width/2, canvas.height/2-50);
    context.fillText("Visual Therapy Games!!!", canvas.width/2, canvas.height/2);
}


// //function draw the circles
// function drawCircles() {
//     for (let i = 0; i < GRID_SIZE - 1; i++) {
//         for (let j = 0; j < GRID_SIZE - 1; j++) {
//             drawCircle(CELL_SIZE * (i + 1), CELL_SIZE * (j + 1));
//         }
//     }
// }

// //function draw circle
// function drawCircle(x, y) {
//     context.beginPath();
//     context.fillStyle = '#123456';
//     context.arc(x, y, CELL_SIZE / 10, 0, 2 * Math.PI);
//     context.fill();
//     context.closePath();
// }

//loop function
function gameLoop() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    titleRender();
    requestAnimationFrame(gameLoop);
}
gameLoop();