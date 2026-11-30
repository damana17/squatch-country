// Rust port of phWatercolor() from js/photography.js (std only, no crates).
use std::{env, fs, time::Instant};

fn hash(x: i64, y: i64) -> f64 {
    let mut h = x.wrapping_mul(374761393).wrapping_add(y.wrapping_mul(668265263)) as i32;
    h = (h ^ ((h as u32) >> 13) as i32).wrapping_mul(1274126177);
    (((h ^ ((h as u32) >> 16) as i32) as u32) as f64) / 4294967296.0
}
fn vnoise(x: f64, y: f64) -> f64 {
    let (xi, yi) = (x.floor(), y.floor());
    let (xf, yf) = (x - xi, y - yi);
    let s = |t: f64| t * t * (3.0 - 2.0 * t);
    let (xi, yi) = (xi as i64, yi as i64);
    let (a, b, c, d) = (hash(xi, yi), hash(xi + 1, yi), hash(xi, yi + 1), hash(xi + 1, yi + 1));
    let (u, v) = (s(xf), s(yf));
    a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
fn clamp(v: f64, lo: f64, hi: f64) -> f64 { v.max(lo).min(hi) }
fn clampi(v: i64, lo: i64, hi: i64) -> i64 { v.max(lo).min(hi) }
fn u8c(v: f64) -> u8 { clamp(v, 0.0, 255.0).round_ties_even() as u8 }

// area-average downscale, then bilinear upscale (like canvas drawImage smoothing)
fn blur(src: &[u8], w: usize, h: usize, k: f64) -> Vec<u8> {
    let tw = ((w as f64 / k).round() as usize).max(1);
    let th = ((h as f64 / k).round() as usize).max(1);
    let weights = |n: usize, t: usize| -> Vec<Vec<(usize, f64)>> {
        let r = n as f64 / t as f64;
        (0..t).map(|i| {
            let (a, b) = (i as f64 * r, (i + 1) as f64 * r);
            let mut v = vec![]; let mut tot = 0.0;
            for p in (a.floor() as usize)..(b.ceil() as usize).min(n) {
                let ov = (b.min(p as f64 + 1.0) - a.max(p as f64)).max(0.0);
                if ov > 0.0 { v.push((p, ov)); tot += ov; }
            }
            v.iter_mut().for_each(|e| e.1 /= tot); v
        }).collect()
    };
    let (wx, wy) = (weights(w, tw), weights(h, th));
    let mut tmp = vec![0f64; tw * h * 4];
    for y in 0..h { for x in 0..tw { for c in 0..4 {
        tmp[(y * tw + x) * 4 + c] = wx[x].iter().map(|&(p, q)| src[(y * w + p) * 4 + c] as f64 * q).sum();
    }}}
    let mut small = vec![0f64; tw * th * 4];
    for y in 0..th { for x in 0..tw { for c in 0..4 {
        small[(y * tw + x) * 4 + c] = wy[y].iter().map(|&(p, q)| tmp[(p * tw + x) * 4 + c] * q).sum();
    }}}
    let mut out = vec![0u8; w * h * 4];
    for y in 0..h {
        let fy = ((y as f64 + 0.5) * th as f64 / h as f64 - 0.5).max(0.0);
        let y0 = (fy.floor() as usize).min(th - 1); let y1 = (y0 + 1).min(th - 1); let ty = fy - y0 as f64;
        for x in 0..w {
            let fx = ((x as f64 + 0.5) * tw as f64 / w as f64 - 0.5).max(0.0);
            let x0 = (fx.floor() as usize).min(tw - 1); let x1 = (x0 + 1).min(tw - 1); let tx = fx - x0 as f64;
            for c in 0..4 {
                let g = |xx: usize, yy: usize| small[(yy * tw + xx) * 4 + c];
                let v = (g(x0, y0) * (1.0 - tx) + g(x1, y0) * tx) * (1.0 - ty) + (g(x0, y1) * (1.0 - tx) + g(x1, y1) * tx) * ty;
                out[(y * w + x) * 4 + c] = u8c(v);
            }
        }
    }
    out
}

fn watercolor(s: &[u8], w_: usize, h_: usize, wob: f64) -> Vec<u8> {
    let (ww, hh) = (w_ as i64, h_ as i64);
    let b = blur(s, w_, h_, 2.5);
    let paper = [251.0, 247.0, 238.0];
    let lum: Vec<f32> = (0..w_ * h_).map(|i| ((b[i*4] as f64*0.3 + b[i*4+1] as f64*0.59 + b[i*4+2] as f64*0.11) / 255.0) as f32).collect();
    let mut d = vec![0u8; w_ * h_ * 4];
    for y in 0..hh { for x in 0..ww {
        let dx = ((vnoise(x as f64 / 22.0, y as f64 / 22.0) - 0.5) * 3.0 * wob + 0.5).floor() as i64;
        let dy = ((vnoise(x as f64 / 22.0 + 50.0, y as f64 / 22.0) - 0.5) * 3.0 * wob + 0.5).floor() as i64;
        let sx = clampi(x + dx, 1, ww - 2); let sy = clampi(y + dy, 1, hh - 2);
        let j = ((sy * ww + sx) * 4) as usize; let i = ((y * ww + x) * 4) as usize; let q = (sy * ww + sx) as usize;
        let l = |k: usize| lum[k] as f64;
        let gx = l(q + 1) - l(q - 1); let gy = l(q + w_) - l(q - w_);
        let edge = clamp(gx.hypot(gy) * 3.2, 0.0, 0.6);
        let ll = l(q);
        let gran = (hash(x * 7, y * 13) * 0.5 + vnoise(x as f64 / 2.5, y as f64 / 2.5) * 0.5) * clamp(1.0 - ll, 0.0, 1.0) * 0.12;
        let pap = 0.965 + hash(x, y * 3) * 0.035;
        let avg = (b[j] as f64 + b[j+1] as f64 + b[j+2] as f64) / 3.0;
        for k in 0..3 {
            let mut v = b[j+k] as f64 * 0.65 + s[j+k] as f64 * 0.35;
            v = avg + (v - avg) * 1.18;
            v = v * 0.7 + (v / 28.0).round() * 28.0 * 0.3;   // JS Math.round: positive values, ties differ only at exact .5
            v += (255.0 - v) * 0.1;
            v *= 1.0 - edge * 0.45 - gran;
            d[i+k] = u8c(v * pap);
        }
        let m = x.min(y).min(ww - 1 - x).min(hh - 1 - y) as f64;
        let edge_n = 6.0 + vnoise(x as f64 / 8.0, y as f64 / 8.0) * 12.0 + hash(x, y) * 3.0;
        let a = clamp((edge_n - m) / 7.0, 0.0, 1.0);
        for k in 0..3 { d[i+k] = u8c(d[i+k] as f64 * (1.0 - a) + paper[k] * a); }
        d[i+3] = 255;
    }}
    d
}

fn main() {
    let a: Vec<String> = env::args().collect();
    let raw = fs::read(&a[1]).unwrap();
    let w = u32::from_le_bytes(raw[0..4].try_into().unwrap()) as usize;
    let h = u32::from_le_bytes(raw[4..8].try_into().unwrap()) as usize;
    let px = &raw[8..];
    let mut times = vec![]; let mut out = vec![];
    for _ in 0..5 { let t = Instant::now(); out = watercolor(px, w, h, 1.0); times.push(t.elapsed().as_secs_f64() * 1000.0); }
    println!("rust  {}x{}: first {:.1} ms, best {:.1} ms", w, h, times[0], times.iter().cloned().fold(f64::MAX, f64::min));
    let mut o = raw[..8].to_vec(); o.extend(out); fs::write(&a[2], o).unwrap();
}
