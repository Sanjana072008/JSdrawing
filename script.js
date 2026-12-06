let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let startX, startY;
let endX, endY;
let drawing = false;

canvas.addEventListener("mousedown", function(event) {
    startX = event.offsetX;
    startY = event.offsetY;
    drawing = true;
});

canvas.addEventListener("mouseup", function(event) {
    if (!drawing) return;

    endX = event.offsetX;
    endY = event.offsetY;

    let shape = document.getElementById("shape").value;

    ctx.beginPath();

    if (shape === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (shape === "circle") {
        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawing = false;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}