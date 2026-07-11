mod utils;

use wasm_bindgen::prelude::*;

// When the `wee_alloc` feature is enabled, use `wee_alloc` as the global
// allocator.
#[cfg(feature = "wee_alloc")]
#[global_allocator]
static ALLOC: wee_alloc::WeeAlloc = wee_alloc::WeeAlloc::INIT;

#[wasm_bindgen]
extern {
    fn alert(s: &str);
}

#[wasm_bindgen]
pub fn greet() {
    alert("Hello, mini-physics-sandbox-case!");
}

#[wasm_bindgen]
pub fn update_particles(
    xs: &mut [f32],
    ys: &mut [f32],
    vxs: &mut [f32],
    vys: &mut [f32],
    width: f32,
    height: f32,
    count: usize,
    gravity: f32,
) {
    let dt = 0.016;

    for i in 0..count {
        // gravity
        vys[i] += gravity * dt;

        // update positions
        xs[i] += vxs[i] * dt;
        ys[i] += vys[i] * dt;

        // bounce X
        if xs[i] < 0.0 {
            xs[i] = 0.0;
            vxs[i] = -vxs[i];
        }
        if xs[i] > width {
            xs[i] = width;
            vxs[i] = -vxs[i];
        }

        // bounce Y
        if ys[i] < 0.0 {
            ys[i] = 0.0;
            vys[i] = -vys[i];
        }
        if ys[i] > height {
            ys[i] = height;
            vys[i] = -vys[i];
        }
    }
}
