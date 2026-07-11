import init, { update_particles } from "../pkg/mini_physics_sandbox_case.js";

let xs, ys, vxs, vys;
let count = 1000;
let running = false;
let gravity = 200;
let targetFPS = 60;
let frameInterval = 1000 / targetFPS;
let lastUpdate = performance.now();


const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let lastFrameTime = performance.now();
let fps = 0;

function initParticles(n) {
    xs = new Float32Array(n);
    ys = new Float32Array(n);
    vxs = new Float32Array(n);
    vys = new Float32Array(n);

    for (let i = 0; i < n; i++) {
        xs[i] = Math.random() * canvas.width;
        ys[i] = Math.random() * canvas.height;
        vxs[i] = (Math.random() - 0.5) * 200;
        vys[i] = (Math.random() - 0.5) * 200;
    }
}

const fpsSlider = document.getElementById("fpsSlider");
const fpsLabel = document.getElementById("fpsLabel");

fpsSlider.oninput = () => {
    targetFPS = Number(fpsSlider.value);
    fpsLabel.textContent = targetFPS;
    frameInterval = 1000 / targetFPS;
};


function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "blue";

    for (let i = 0; i < count; i++) {
        ctx.fillRect(xs[i], ys[i], 3, 3);
    }
}

function loop() {
    if (!running) return;

    const now = performance.now();
    const delta = now - lastUpdate;

    const frameTime = now - lastFrameTime;
    lastFrameTime = now;
    fps = 1000 / frameTime;
    document.getElementById("fps").textContent = fps.toFixed(0);

    if (delta >= frameInterval) {
        lastUpdate = now;

        const t0 = performance.now();
        update_particles(xs, ys, vxs, vys, canvas.width, canvas.height, count, gravity);
        const t1 = performance.now();

        document.getElementById("ms").textContent = (t1 - t0).toFixed(2);

        drawParticles();
    }

    requestAnimationFrame(loop);
}


async function main() {
    await init();

    const slider = document.getElementById("countSlider");
    const label = document.getElementById("countLabel");

    slider.oninput = () => {
        count = Number(slider.value);
        label.textContent = count;
        initParticles(count);
        drawParticles();
    };

    document.getElementById("btnStart").onclick = () => {
        running = true;
        loop();
    };

    document.getElementById("btnPause").onclick = () => {
        running = !running;
        if (running) loop();
    };

    document.getElementById("btnReset").onclick = () => {
        initParticles(count);
        drawParticles();
    };

    const gravitySlider = document.getElementById("gravitySlider");
    const gravityLabel = document.getElementById("gravityLabel");

    gravitySlider.oninput = () => {
        gravity = Number(gravitySlider.value);
        gravityLabel.textContent = gravity;
    };

    initParticles(count);
    drawParticles();
}

main();
