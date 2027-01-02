// EduMath LMS — hình học không gian trực quan trong tab "Đồ thị & mô phỏng".
// Tự vẽ khối cơ bản THPT và tọa độ Oxyz trên Canvas 2D, xoay bằng chuột hoặc phím mũi tên.
(() => {
  "use strict";

  const canvas = document.getElementById("geo-canvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const DEFAULT_VIEW = { yaw: 0.65, pitch: 0.42 };
  const view = { ...DEFAULT_VIEW };
  const valuesByKind = {};
  let currentKind = "pyramid";

  // ---------- Định dạng & vector ----------
  const round2 = (n) => {
    const v = Math.round(Number(n) * 100) / 100;
    return Object.is(v, -0) ? 0 : v;
  };
  const fmt = (n) => String(round2(n)).replace("-", "−");
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const scaleV = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const normalize = (v) => {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
  };
  const avg3 = (pts) => {
    const out = [0, 0, 0];
    pts.forEach((p) => {
      out[0] += p[0];
      out[1] += p[1];
      out[2] += p[2];
    });
    return scaleV(out, 1 / (pts.length || 1));
  };

  // ---------- Màu theo token CSS (tự đổi theo dark mode) ----------
  function parseColor(color) {
    const str = String(color || "").trim();
    if (str.startsWith("#")) {
      let hex = str.slice(1);
      if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
      const num = parseInt(hex, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const parts = m[1].split(",").map(Number);
      return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
    }
    return [0, 0, 0];
  }

  function rgba(color, alpha) {
    const [r, g, b] = parseColor(color);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function tokens() {
    const css = getComputedStyle(document.documentElement);
    const t = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
    return {
      primary: t("--color-primary", "#15803d"),
      accent: t("--color-accent", "#ea580c"),
      blue: t("--badge-4", "#2563eb"),
      text: t("--color-text", "#0f172a"),
      muted: t("--color-text-muted", "#475569"),
      border: t("--color-border", "#e2e8f0"),
      surface: t("--color-surface", "#ffffff"),
    };
  }

  // ---------- Cấu hình từng chế độ ----------
  const KINDS = {
    pyramid: {
      group: "solid",
      label: "Chóp tứ giác đều",
      params: [
        ["a", "Cạnh đáy a", 2, 6, 0.5, 4],
        ["h", "Chiều cao h", 2, 8, 0.5, 5],
      ],
    },
    prism: {
      group: "solid",
      label: "Lăng trụ đứng tam giác",
      params: [
        ["a", "Cạnh đáy a", 2, 6, 0.5, 4],
        ["h", "Chiều cao h", 2, 8, 0.5, 5],
      ],
    },
    cylinder: {
      group: "solid",
      label: "Hình trụ",
      params: [
        ["r", "Bán kính r", 1, 5, 0.5, 2.5],
        ["h", "Chiều cao h", 2, 8, 0.5, 5],
      ],
    },
    cone: {
      group: "solid",
      label: "Hình nón",
      params: [
        ["r", "Bán kính r", 1, 5, 0.5, 2.5],
        ["h", "Chiều cao h", 2, 8, 0.5, 5],
      ],
    },
    sphere: {
      group: "solid",
      label: "Hình cầu",
      params: [["r", "Bán kính R", 1, 5, 0.5, 3]],
    },
    point: {
      group: "oxyz",
      label: "Điểm M & vectơ OM",
      params: [
        ["x", "Hoành độ x", -4, 4, 0.5, 2],
        ["y", "Tung độ y", -4, 4, 0.5, 3],
        ["z", "Cao độ z", -4, 4, 0.5, 2],
      ],
    },
    plane: {
      group: "oxyz",
      label: "Mặt phẳng (P)",
      params: [
        ["A", "Hệ số A", -3, 3, 0.5, 1],
        ["B", "Hệ số B", -3, 3, 0.5, 1],
        ["C", "Hệ số C", -3, 3, 0.5, 1],
        ["D", "Hệ số tự do D", -8, 8, 0.5, -2],
      ],
    },
    line: {
      group: "oxyz",
      label: "Đường thẳng",
      params: [
        ["x0", "Điểm x₀", -4, 4, 0.5, 1],
        ["y0", "Điểm y₀", -4, 4, 0.5, 1],
        ["z0", "Điểm z₀", -4, 4, 0.5, 1],
        ["p", "Hướng p", -3, 3, 0.5, 2],
        ["q", "Hướng q", -3, 3, 0.5, 1],
        ["r", "Hướng r", -3, 3, 0.5, -1],
      ],
    },
    sphere3d: {
      group: "oxyz",
      label: "Mặt cầu (S)",
      params: [
        ["a", "Tâm a", -3, 3, 0.5, 1],
        ["b", "Tâm b", -3, 3, 0.5, 0],
        ["c", "Tâm c", -3, 3, 0.5, 1],
        ["r", "Bán kính R", 1, 4, 0.5, 2.5],
      ],
    },
  };

  function currentValues(kind) {
    if (!valuesByKind[kind]) {
      valuesByKind[kind] = {};
      KINDS[kind].params.forEach(([key, , , , , def]) => {
        valuesByKind[kind][key] = def;
      });
    }
    return valuesByKind[kind];
  }

  // ---------- Phép chiếu trực giao có xoay ----------
  function makeP(scale, cx, cy) {
    const cyaw = Math.cos(view.yaw);
    const syaw = Math.sin(view.yaw);
    const cp = Math.cos(view.pitch);
    const sp = Math.sin(view.pitch);
    return (pt) => {
      const x = pt[0];
      const y = pt[1];
      const z = pt[2];
      const rx = x * cyaw - y * syaw;
      const ry = x * syaw + y * cyaw;
      return {
        x: cx + rx * scale,
        y: cy - (z * cp - ry * sp) * scale,
        d: ry * cp + z * sp,
      };
    };
  }

  function fitView(points, opts = {}) {
    const padX = opts.padX ?? 76;
    const padY = opts.padY ?? 52;
    const maxScale = opts.maxScale ?? 64;
    const cyaw = Math.cos(view.yaw);
    const syaw = Math.sin(view.yaw);
    const cp = Math.cos(view.pitch);
    const sp = Math.sin(view.pitch);
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    points.forEach(([x, y, z]) => {
      const rx = x * cyaw - y * syaw;
      const ry = x * syaw + y * cyaw;
      const sx = rx;
      const sy = -(z * cp - ry * sp);
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    });
    const availW = W - padX * 2;
    const availH = H - padY * 2;
    const width = Math.max(maxX - minX, 0.001);
    const height = Math.max(maxY - minY, 0.001);
    const scale = Math.min(availW / width, availH / height, maxScale);
    return {
      scale,
      cx: W / 2 - ((minX + maxX) / 2) * scale,
      cy: H / 2 - ((minY + maxY) / 2) * scale,
    };
  }

  // ---------- Nguyên thuỷ vẽ ----------
  function clearCanvas(tok) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = tok.surface;
    ctx.fillRect(0, 0, W, H);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
  }

  function drawLine(a, b, color, width = 1.5, dash = []) {
    ctx.save();
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawLoop3(P, pts3, color, width = 1.5, dash = []) {
    ctx.save();
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    pts3.forEach((pt, i) => {
      const p = P(pt);
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function drawBaseLoop(P, pts3, zCenter, tok) {
    const centerD = P([0, 0, zCenter]).d;
    const n = pts3.length;
    for (let i = 0; i < n; i += 1) {
      const a = P(pts3[i]);
      const b = P(pts3[(i + 1) % n]);
      const front = (a.d + b.d) / 2 >= centerD;
      drawLine(a, b, front ? tok.primary : rgba(tok.muted, 0.85), front ? 2.2 : 1.5, front ? [] : [6, 5]);
    }
  }

  function drawDot(pt, color, radius = 4.5, tok) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (tok) {
      ctx.strokeStyle = tok.surface;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function drawArrowHead(from, to, color, size = 10) {
    const ang = Math.atan2(to.y - from.y, to.x - from.x);
    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - size * Math.cos(ang - 0.42), to.y - size * Math.sin(ang - 0.42));
    ctx.lineTo(to.x - size * Math.cos(ang + 0.42), to.y - size * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawVector(P, a3, b3, color, tok) {
    const a = P(a3);
    const b = P(b3);
    if (Math.hypot(b.x - a.x, b.y - a.y) < 5) {
      drawDot(b, color, 4, tok);
      return;
    }
    drawLine(a, b, color, 2.4);
    drawArrowHead(a, b, color, 11);
  }

  function drawText(text, x, y, color, tok, opts = {}) {
    const font = opts.font || "600 13px Inter, system-ui, sans-serif";
    const align = opts.align || "center";
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = tok.surface;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function fillHull(points2D, color) {
    const hull = convexHull(points2D);
    if (!hull.length) return;
    ctx.beginPath();
    hull.forEach((p, i) => {
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function convexHull(points) {
    const pts = points.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    if (pts.length <= 1) return pts;
    const cross2 = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lower = [];
    for (const p of pts) {
      while (lower.length >= 2 && cross2(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }
    const upper = [];
    for (let i = pts.length - 1; i >= 0; i -= 1) {
      const p = pts[i];
      while (upper.length >= 2 && cross2(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
  }

  // ---------- Khối đa diện: tô mặt nhìn thấy, cạnh khuất nét đứt ----------
  function drawPolyhedron(P, verts, faces, tok, opts = {}) {
    const keys = Object.keys(verts);
    const proj = {};
    keys.forEach((k) => {
      proj[k] = P(verts[k]);
    });

    const faceData = faces.map((ids) => {
      const p0 = verts[ids[0]];
      const p1 = verts[ids[1]];
      const p2 = verts[ids[2]];
      const n = cross(sub(p1, p0), sub(p2, p0));
      const len = Math.hypot(n[0], n[1], n[2]) || 1;
      const nu = [n[0] / len, n[1] / len, n[2] / len];
      const c3 = avg3(ids.map((id) => verts[id]));
      const d0 = P(c3).d;
      const d1 = P(add(c3, scaleV(nu, 0.05))).d;
      return { ids, visible: d1 > d0, depth: d0 };
    });

    faceData
      .filter((f) => f.visible)
      .sort((a, b) => a.depth - b.depth)
      .forEach((f) => {
        ctx.beginPath();
        f.ids.forEach((id, i) => {
          const p = proj[id];
          if (i) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = rgba(tok.primary, 0.13);
        ctx.fill();
      });

    const edgeMap = new Map();
    faceData.forEach((f) => {
      f.ids.forEach((id, i) => {
        const next = f.ids[(i + 1) % f.ids.length];
        const key = [id, next].sort().join("|");
        if (!edgeMap.has(key)) edgeMap.set(key, { a: id, b: next, visible: false });
        if (f.visible) edgeMap.get(key).visible = true;
      });
    });
    const edges = [...edgeMap.values()];
    edges.filter((e) => !e.visible).forEach((e) => {
      drawLine(proj[e.a], proj[e.b], rgba(tok.muted, 0.9), 1.6, [6, 5]);
    });
    edges.filter((e) => e.visible).forEach((e) => {
      drawLine(proj[e.a], proj[e.b], tok.primary, 2.4);
    });

    if (opts.labels !== false) {
      let cx = 0;
      let cy = 0;
      keys.forEach((k) => {
        cx += proj[k].x;
        cy += proj[k].y;
      });
      cx /= keys.length;
      cy /= keys.length;
      keys.forEach((k) => {
        const p = proj[k];
        let dx = p.x - cx;
        let dy = p.y - cy;
        const len = Math.hypot(dx, dy) || 1;
        drawText(k, p.x + (dx / len) * 15, p.y + (dy / len) * 15, tok.muted, tok, {
          font: "700 13px Inter, system-ui, sans-serif",
        });
        drawDot(p, tok.primary, 3, tok);
      });
    }
    return proj;
  }

  function drawSolidLabelEdge(P, p3, text, tok, center) {
    const p = P(p3);
    let dx = p.x - center.x;
    let dy = p.y - center.y;
    const len = Math.hypot(dx, dy) || 1;
    drawText(text, p.x + (dx / len) * 16, p.y + (dy / len) * 16, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
  }

  // ---------- Khối cơ bản ----------
  function drawPyramid(cfg, tok) {
    const half = cfg.a / 2;
    const h = cfg.h;
    const verts = {
      S: [0, 0, h],
      A: [-half, -half, 0],
      B: [half, -half, 0],
      C: [half, half, 0],
      D: [-half, half, 0],
    };
    const faces = [
      ["S", "A", "B"],
      ["S", "B", "C"],
      ["S", "C", "D"],
      ["S", "D", "A"],
      ["A", "D", "C", "B"],
    ];
    const fit = fitView(Object.values(verts), { padX: 66, padY: 48 });
    const P = makeP(fit.scale, fit.cx, fit.cy);
    const proj = drawPolyhedron(P, verts, faces, tok);
    drawLine(P([0, 0, h]), P([0, 0, 0]), tok.accent, 1.8, [6, 5]);
    let cx = 0;
    let cy = 0;
    Object.values(proj).forEach((p) => {
      cx += p.x;
      cy += p.y;
    });
    const center = { x: cx / 5, y: cy / 5 };
    drawSolidLabelEdge(P, [0, -half, 0], "a", tok, center);
    drawSolidLabelEdge(P, [0, 0, h / 2], "h", tok, center);
  }

  function drawPrism(cfg, tok) {
    const a = cfg.a;
    const h = cfg.h;
    const R = a / Math.sqrt(3);
    const angles = [Math.PI / 2, (7 * Math.PI) / 6, (11 * Math.PI) / 6];
    const base = angles.map((t) => [R * Math.cos(t), R * Math.sin(t), 0]);
    const verts = {
      A: base[0],
      B: base[1],
      C: base[2],
      "A'": [base[0][0], base[0][1], h],
      "B'": [base[1][0], base[1][1], h],
      "C'": [base[2][0], base[2][1], h],
    };
    const faces = [
      ["A", "C", "B"],
      ["A'", "B'", "C'"],
      ["A", "B", "B'", "A'"],
      ["B", "C", "C'", "B'"],
      ["C", "A", "A'", "C'"],
    ];
    const fit = fitView(Object.values(verts), { padX: 66, padY: 48 });
    const P = makeP(fit.scale, fit.cx, fit.cy);
    const proj = drawPolyhedron(P, verts, faces, tok);
    let cx = 0;
    let cy = 0;
    Object.values(proj).forEach((p) => {
      cx += p.x;
      cy += p.y;
    });
    const center = { x: cx / 6, y: cy / 6 };

    let bestEdge = null;
    let bestDepth = -Infinity;
    [["A", "B"], ["B", "C"], ["C", "A"]].forEach(([k1, k2]) => {
      const mid = [(verts[k1][0] + verts[k2][0]) / 2, (verts[k1][1] + verts[k2][1]) / 2, 0];
      const d = P(mid).d;
      if (d > bestDepth) {
        bestDepth = d;
        bestEdge = mid;
      }
    });
    drawSolidLabelEdge(P, bestEdge, "a", tok, center);

    let bestH = null;
    let bestHDepth = -Infinity;
    base.forEach((pt) => {
      const mid = [pt[0], pt[1], h / 2];
      const d = P(mid).d;
      if (d > bestHDepth) {
        bestHDepth = d;
        bestH = mid;
      }
    });
    drawSolidLabelEdge(P, bestH, "h", tok, center);
  }

  function circleXY(r, z, N = 72) {
    const pts = [];
    for (let i = 0; i < N; i += 1) {
      const t = (i / N) * Math.PI * 2;
      pts.push([r * Math.cos(t), r * Math.sin(t), z]);
    }
    return pts;
  }

  function drawCylinder(cfg, tok) {
    const r = cfg.r;
    const h = cfg.h;
    const bottom = circleXY(r, 0);
    const top = circleXY(r, h);
    const fit = fitView([...bottom, ...top], { padX: 74, padY: 50 });
    const P = makeP(fit.scale, fit.cx, fit.cy);
    fillHull([...bottom.map(P), ...top.map(P)], rgba(tok.primary, 0.12));
    drawBaseLoop(P, bottom, 0, tok);
    drawLoop3(P, top, tok.primary, 2.3);
    [-view.yaw, Math.PI - view.yaw].forEach((t) => {
      const x = r * Math.cos(t);
      const y = r * Math.sin(t);
      drawLine(P([x, y, 0]), P([x, y, h]), tok.primary, 2.4);
    });
    const botC = P([0, 0, 0]);
    const topC = P([0, 0, h]);
    drawLine(botC, topC, tok.accent, 1.8, [6, 5]);
    drawText("h", (botC.x + topC.x) / 2 + 14, (botC.y + topC.y) / 2, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
    const rim = P([r, 0, 0]);
    drawLine(botC, rim, tok.accent, 1.8, [6, 5]);
    drawText("r", (botC.x + rim.x) / 2, (botC.y + rim.y) / 2 + 14, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
  }

  function drawCone(cfg, tok) {
    const r = cfg.r;
    const h = cfg.h;
    const base = circleXY(r, 0);
    const apex3 = [0, 0, h];
    const fit = fitView([apex3, ...base], { padX: 74, padY: 50 });
    const P = makeP(fit.scale, fit.cx, fit.cy);
    fillHull([P(apex3), ...base.map(P)], rgba(tok.primary, 0.12));
    drawBaseLoop(P, base, 0, tok);
    const extrema = [-view.yaw, Math.PI - view.yaw];
    extrema.forEach((t) => {
      drawLine(P([r * Math.cos(t), r * Math.sin(t), 0]), P(apex3), tok.primary, 2.4);
    });
    const apex = P(apex3);
    const c = P([0, 0, 0]);
    drawLine(apex, c, tok.accent, 1.8, [6, 5]);
    drawText("h", (apex.x + c.x) / 2 + 14, (apex.y + c.y) / 2, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
    const rim = P([r, 0, 0]);
    drawLine(c, rim, tok.accent, 1.8, [6, 5]);
    drawText("r", (c.x + rim.x) / 2, (c.y + rim.y) / 2 + 14, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
    const p1 = P([r * Math.cos(extrema[0]), r * Math.sin(extrema[0]), 0]);
    drawText("l", (p1.x + apex.x) / 2 - 12, (p1.y + apex.y) / 2, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
  }

  function drawSphere(cfg, tok) {
    const r = cfg.r;
    const N = 72;
    const circles = [
      (t) => [r * Math.cos(t), r * Math.sin(t), 0],
      (t) => [r * Math.cos(t), 0, r * Math.sin(t)],
      (t) => [0, r * Math.cos(t), r * Math.sin(t)],
    ];
    const samples = [];
    circles.forEach((f) => {
      for (let i = 0; i < 24; i += 1) samples.push(f((i / 24) * Math.PI * 2));
    });
    const fit = fitView(samples, { padX: 70, padY: 52 });
    const P = makeP(fit.scale, fit.cx, fit.cy);
    const c = P([0, 0, 0]);
    const radiusPx = r * fit.scale;
    ctx.beginPath();
    ctx.arc(c.x, c.y, radiusPx, 0, Math.PI * 2);
    ctx.fillStyle = rgba(tok.primary, 0.12);
    ctx.fill();
    ctx.strokeStyle = tok.primary;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    circles.forEach((f) => {
      const pts = [];
      for (let i = 0; i < N; i += 1) pts.push(f((i / N) * Math.PI * 2));
      drawLoop3(P, pts, rgba(tok.primary, 0.45), 1.3, [5, 4]);
    });
    const edge = P([r, 0, 0]);
    drawLine(c, edge, tok.accent, 1.8, [6, 5]);
    drawDot(c, tok.accent, 3.5, tok);
    drawText("R", (c.x + edge.x) / 2 + 6, (c.y + edge.y) / 2 - 10, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
  }

  // ---------- Tọa độ Oxyz ----------
  const O_SCALE = 36;
  const O_ORIGIN_X = W / 2;
  const O_ORIGIN_Y = H / 2 + 6;
  const O_LIMIT = 5;

  function drawAxes(tok) {
    const P = makeP(O_SCALE, O_ORIGIN_X, O_ORIGIN_Y);
    ctx.save();
    ctx.strokeStyle = rgba(tok.border, 0.75);
    ctx.lineWidth = 1;
    for (let i = -O_LIMIT; i <= O_LIMIT; i += 1) {
      if (i === 0) continue;
      const a = P([i, -O_LIMIT, 0]);
      const b = P([i, O_LIMIT, 0]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      const c = P([-O_LIMIT, i, 0]);
      const d = P([O_LIMIT, i, 0]);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }
    ctx.restore();
    drawAxis(P, [1, 0, 0], tok.primary, "x", tok);
    drawAxis(P, [0, 1, 0], tok.accent, "y", tok);
    drawAxis(P, [0, 0, 1], tok.blue, "z", tok);
    const o = P([0, 0, 0]);
    drawText("O", o.x, o.y + 16, tok.muted, tok, { font: "700 14px Inter, system-ui, sans-serif" });
    return P;
  }

  function drawAxis(P, dir, color, label, tok) {
    const L = O_LIMIT;
    const from = P(scaleV(dir, -L));
    const to = P(scaleV(dir, L));
    const near = P(scaleV(dir, L - 0.45));
    drawLine(from, to, color, 2.2);
    drawArrowHead(near, to, color, 10);
    const lp = P(scaleV(dir, L + 0.55));
    drawText(label, lp.x, lp.y, color, tok, { font: "700 16px Inter, system-ui, sans-serif" });
  }

  function drawCubeFrame(P, tok) {
    const L = O_LIMIT;
    const corners = [];
    for (const x of [-L, L]) for (const y of [-L, L]) for (const z of [-L, L]) corners.push([x, y, z]);
    ctx.save();
    ctx.strokeStyle = rgba(tok.border, 0.9);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    for (let i = 0; i < corners.length; i += 1) {
      for (let j = i + 1; j < corners.length; j += 1) {
        let diff = 0;
        for (let k = 0; k < 3; k += 1) if (corners[i][k] !== corners[j][k]) diff += 1;
        if (diff === 1) {
          const a = P(corners[i]);
          const b = P(corners[j]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawPointShape(cfg, tok) {
    const P = drawAxes(tok);
    const m = [cfg.x, cfg.y, cfg.z];
    const pm = P(m);
    const foot = P([cfg.x, cfg.y, 0]);
    drawLine(pm, foot, rgba(tok.muted, 0.85), 1.5, [5, 4]);
    if (cfg.x !== 0 || cfg.y !== 0) {
      drawLine(foot, P([cfg.x, 0, 0]), rgba(tok.muted, 0.7), 1.3, [4, 4]);
      drawLine(foot, P([0, cfg.y, 0]), rgba(tok.muted, 0.7), 1.3, [4, 4]);
    }
    if (cfg.z !== 0) drawLine(pm, P([0, 0, cfg.z]), rgba(tok.muted, 0.7), 1.3, [4, 4]);
    drawVector(P, [0, 0, 0], m, tok.primary, tok);
    drawDot(pm, tok.accent, 5, tok);
    const label = `M(${fmt(cfg.x)}; ${fmt(cfg.y)}; ${fmt(cfg.z)})`;
    let lx = pm.x + 12;
    let ly = pm.y - 14;
    let align = "left";
    if (lx > W - 150) {
      lx = pm.x - 12;
      align = "right";
    }
    if (ly < 22) ly = pm.y + 18;
    if (ly > H - 18) ly = pm.y - 18;
    drawText(label, lx, ly, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
      align,
    });
  }

  function planePolygon(A, B, C, D, L) {
    const corners = [];
    for (const x of [-L, L]) for (const y of [-L, L]) for (const z of [-L, L]) corners.push([x, y, z]);
    const f = (p) => A * p[0] + B * p[1] + C * p[2] + D;
    const pts = [];
    for (let i = 0; i < corners.length; i += 1) {
      for (let j = i + 1; j < corners.length; j += 1) {
        let diff = 0;
        for (let k = 0; k < 3; k += 1) if (corners[i][k] !== corners[j][k]) diff += 1;
        if (diff !== 1) continue;
        const p = corners[i];
        const q = corners[j];
        const fp = f(p);
        const fq = f(q);
        if (Math.abs(fp) < 1e-9) pts.push(p);
        else if (Math.abs(fq) < 1e-9) pts.push(q);
        else if (fp * fq < 0) {
          const t = fp / (fp - fq);
          pts.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]);
        }
      }
    }
    const uniq = [];
    pts.forEach((p) => {
      if (!uniq.some((u) => Math.hypot(u[0] - p[0], u[1] - p[1], u[2] - p[2]) < 1e-6)) uniq.push(p);
    });
    if (uniq.length < 3) return null;
    const n = normalize([A, B, C]);
    const ref = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    const u = normalize(cross(n, ref));
    const v = cross(n, u);
    const c = avg3(uniq);
    uniq.sort((p, q) => {
      const dp = sub(p, c);
      const dq = sub(q, c);
      const ap = Math.atan2(dp[0] * v[0] + dp[1] * v[1] + dp[2] * v[2], dp[0] * u[0] + dp[1] * u[1] + dp[2] * u[2]);
      const aq = Math.atan2(dq[0] * v[0] + dq[1] * v[1] + dq[2] * v[2], dq[0] * u[0] + dq[1] * u[1] + dq[2] * u[2]);
      return ap - aq;
    });
    return uniq;
  }

  function drawPlaneShape(cfg, tok) {
    const P = drawAxes(tok);
    drawCubeFrame(P, tok);
    const { A, B, C, D } = cfg;
    if (Math.abs(A) + Math.abs(B) + Math.abs(C) < 1e-9) return;
    const poly = planePolygon(A, B, C, D, O_LIMIT);
    if (!poly) return;
    ctx.beginPath();
    poly.forEach((pt, i) => {
      const p = P(pt);
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = rgba(tok.blue, 0.16);
    ctx.fill();
    ctx.strokeStyle = tok.blue;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    const n = normalize([A, B, C]);
    const centroid = avg3(poly);
    const tip = add(centroid, scaleV(n, 2.2));
    drawVector(P, centroid, tip, tok.accent, tok);
    const tp = P(tip);
    let lx = tp.x + 10;
    let align = "left";
    if (lx > W - 30) {
      lx = tp.x - 10;
      align = "right";
    }
    drawText("n", lx, tp.y - 8, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
      align,
    });
  }

  function clipLineToBox(m0, u, L) {
    let tMin = -Infinity;
    let tMax = Infinity;
    for (let i = 0; i < 3; i += 1) {
      if (Math.abs(u[i]) < 1e-9) {
        if (m0[i] < -L || m0[i] > L) return null;
      } else {
        let t1 = (-L - m0[i]) / u[i];
        let t2 = (L - m0[i]) / u[i];
        if (t1 > t2) [t1, t2] = [t2, t1];
        tMin = Math.max(tMin, t1);
        tMax = Math.min(tMax, t2);
      }
    }
    return tMin <= tMax ? [tMin, tMax] : null;
  }

  function drawLineShape(cfg, tok) {
    const P = drawAxes(tok);
    const m0 = [cfg.x0, cfg.y0, cfg.z0];
    const u = [cfg.p, cfg.q, cfg.r];
    const ulen = Math.hypot(u[0], u[1], u[2]);
    if (ulen < 1e-9) {
      drawDot(P(m0), tok.accent, 5, tok);
      return;
    }
    const range = clipLineToBox(m0, u, O_LIMIT);
    if (range) {
      drawLine(P(add(m0, scaleV(u, range[0]))), P(add(m0, scaleV(u, range[1]))), tok.primary, 2.6);
    }
    const pm0 = P(m0);
    drawDot(pm0, tok.accent, 5, tok);
    const dirTip = add(m0, scaleV(u, 1.6 / ulen));
    drawVector(P, m0, dirTip, tok.accent, tok);
    const tp = P(dirTip);
    drawText("u", tp.x + 10, tp.y - 10, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
      align: "left",
    });
    const label = `M₀(${fmt(m0[0])}; ${fmt(m0[1])}; ${fmt(m0[2])})`;
    let lx = pm0.x + 12;
    let ly = pm0.y + 16;
    let align = "left";
    if (lx > W - 160) {
      lx = pm0.x - 12;
      align = "right";
    }
    if (ly > H - 16) ly = pm0.y - 16;
    if (ly < 20) ly = pm0.y + 16;
    drawText(label, lx, ly, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
      align,
    });
  }

  function drawSphere3d(cfg, tok) {
    const P = drawAxes(tok);
    const I = [cfg.a, cfg.b, cfg.c];
    const R = cfg.r;
    const pi = P(I);
    const radiusPx = R * O_SCALE;
    ctx.beginPath();
    ctx.arc(pi.x, pi.y, radiusPx, 0, Math.PI * 2);
    ctx.fillStyle = rgba(tok.primary, 0.12);
    ctx.fill();
    ctx.strokeStyle = tok.primary;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    const N = 72;
    const circles = [
      (t) => [I[0] + R * Math.cos(t), I[1] + R * Math.sin(t), I[2]],
      (t) => [I[0] + R * Math.cos(t), I[1], I[2] + R * Math.sin(t)],
      (t) => [I[0], I[1] + R * Math.cos(t), I[2] + R * Math.sin(t)],
    ];
    circles.forEach((f) => {
      const pts = [];
      for (let i = 0; i < N; i += 1) pts.push(f((i / N) * Math.PI * 2));
      drawLoop3(P, pts, rgba(tok.primary, 0.45), 1.3, [5, 4]);
    });
    const edge = P([I[0] + R, I[1], I[2]]);
    drawLine(pi, edge, tok.accent, 1.8, [6, 5]);
    drawDot(pi, tok.accent, 4, tok);
    const label = `I(${fmt(cfg.a)}; ${fmt(cfg.b)}; ${fmt(cfg.c)})`;
    let lx = pi.x + 10;
    let ly = pi.y - 14;
    let align = "left";
    if (lx > W - 140) {
      lx = pi.x - 10;
      align = "right";
    }
    if (ly < 20) ly = pi.y + 16;
    drawText(label, lx, ly, tok.accent, tok, {
      font: "700 13px Inter, system-ui, sans-serif",
      align,
    });
    drawText("R", (pi.x + edge.x) / 2 + 6, (pi.y + edge.y) / 2 - 10, tok.accent, tok, {
      font: "700 14px Inter, system-ui, sans-serif",
    });
  }

  // ---------- Công thức & kết quả ----------
  function linearEquation(coeffs, vars, constant) {
    let out = "";
    coeffs.forEach((raw, i) => {
      const c = round2(raw);
      if (c === 0) return;
      const abs = Math.abs(c);
      const mag = abs === 1 ? "" : fmt(abs);
      if (!out) out += (c < 0 ? "−" : "") + mag + vars[i];
      else out += (c < 0 ? " − " : " + ") + mag + vars[i];
    });
    const k = round2(constant);
    if (k !== 0 || !out) {
      if (!out) out += fmt(k);
      else out += k > 0 ? ` + ${fmt(k)}` : ` − ${fmt(Math.abs(k))}`;
    }
    return `${out} = 0`;
  }

  function sphereEquation(a, b, c, R) {
    const term = (name, val) => {
      const v = round2(val);
      if (v === 0) return `${name}²`;
      return `(${name} ${v > 0 ? "−" : "+"} ${fmt(Math.abs(v))})²`;
    };
    return `${term("x", a)} + ${term("y", b)} + ${term("z", c)} = ${fmt(R * R)}`;
  }

  function paramLine(x0, y0, z0, p, q, r) {
    const comp = (name, v0, k) => {
      let s = `${name} = ${fmt(v0)}`;
      if (k !== 0) {
        const abs = Math.abs(k);
        const mag = abs === 1 ? "" : fmt(abs);
        s += ` ${k > 0 ? "+" : "−"} ${mag}t`;
      }
      return s;
    };
    return `${comp("x", x0, p)}, ${comp("y", y0, q)}, ${comp("z", z0, r)}`;
  }

  function symmetricLine(x0, y0, z0, p, q, r) {
    if (p === 0 || q === 0 || r === 0) return null;
    const part = (name, v0, k) => {
      const c = round2(v0);
      const num = c === 0 ? name : `(${name} ${c > 0 ? "−" : "+"} ${fmt(Math.abs(c))})`;
      const kk = round2(k);
      if (kk === 1) return num;
      if (kk === -1) return `−${num}`;
      return `${num}/(${fmt(kk)})`;
    };
    return `${part("x", x0, p)} = ${part("y", y0, q)} = ${part("z", z0, r)}`;
  }

  function statsFor(kind, cfg) {
    const PI = Math.PI;
    switch (kind) {
      case "pyramid": {
        const { a, h } = cfg;
        const l = Math.sqrt(h * h + (a / 2) ** 2);
        const Sxq = 2 * a * l;
        return [
          { formula: "V = ⅓a²h", value: `≈ ${fmt((a * a * h) / 3)}` },
          { formula: "l = √(h² + (a/2)²)", value: `≈ ${fmt(l)}` },
          { formula: "Sxq = 2a·l", value: `≈ ${fmt(Sxq)}` },
          { formula: "Stp = Sxq + a²", value: `≈ ${fmt(Sxq + a * a)}` },
        ];
      }
      case "prism": {
        const { a, h } = cfg;
        const Sbase = (Math.sqrt(3) / 4) * a * a;
        const Sxq = 3 * a * h;
        return [
          { formula: "V = (√3/4)a²h", value: `≈ ${fmt(Sbase * h)}` },
          { formula: "Sxq = 3ah", value: `≈ ${fmt(Sxq)}` },
          { formula: "Stp = 3ah + (√3/2)a²", value: `≈ ${fmt(Sxq + 2 * Sbase)}` },
        ];
      }
      case "cylinder": {
        const { r, h } = cfg;
        return [
          { formula: "V = πr²h", value: `≈ ${fmt(PI * r * r * h)}` },
          { formula: "Sxq = 2πrh", value: `≈ ${fmt(2 * PI * r * h)}` },
          { formula: "Stp = 2πr(r + h)", value: `≈ ${fmt(2 * PI * r * (r + h))}` },
        ];
      }
      case "cone": {
        const { r, h } = cfg;
        const l = Math.sqrt(r * r + h * h);
        return [
          { formula: "l = √(r² + h²)", value: `≈ ${fmt(l)}` },
          { formula: "V = ⅓πr²h", value: `≈ ${fmt((PI * r * r * h) / 3)}` },
          { formula: "Sxq = πrl", value: `≈ ${fmt(PI * r * l)}` },
          { formula: "Stp = πr(r + l)", value: `≈ ${fmt(PI * r * (r + l))}` },
        ];
      }
      case "sphere": {
        const { r } = cfg;
        return [
          { formula: "V = 4/3πR³", value: `≈ ${fmt((4 / 3) * PI * r ** 3)}` },
          { formula: "S = 4πR²", value: `≈ ${fmt(4 * PI * r * r)}` },
        ];
      }
      case "point": {
        const { x, y, z } = cfg;
        return [
          { formula: "M(x; y; z)", value: `= (${fmt(x)}; ${fmt(y)}; ${fmt(z)})` },
          { formula: "OM = √(x² + y² + z²)", value: `≈ ${fmt(Math.sqrt(x * x + y * y + z * z))}` },
        ];
      }
      case "plane": {
        const { A, B, C, D } = cfg;
        const nLen = Math.hypot(A, B, C);
        if (!nLen) {
          return [{ formula: "Mặt phẳng", value: "Cần (A; B; C) ≠ (0; 0; 0)" }];
        }
        return [
          { formula: "(P)", value: linearEquation([A, B, C], ["x", "y", "z"], D) },
          { formula: "n→", value: `(${fmt(A)}; ${fmt(B)}; ${fmt(C)})` },
          { formula: "d(O, (P))", value: `≈ ${fmt(Math.abs(D) / nLen)}` },
        ];
      }
      case "line": {
        const { x0, y0, z0, p, q, r } = cfg;
        if (Math.abs(p) + Math.abs(q) + Math.abs(r) < 1e-9) {
          return [{ formula: "Đường thẳng", value: "Cần vectơ chỉ phương khác 0" }];
        }
        const items = [
          { formula: "M₀", value: `(${fmt(x0)}; ${fmt(y0)}; ${fmt(z0)})` },
          { formula: "u→", value: `(${fmt(p)}; ${fmt(q)}; ${fmt(r)})` },
          { formula: "Tham số", value: paramLine(x0, y0, z0, p, q, r) },
        ];
        const sym = symmetricLine(x0, y0, z0, p, q, r);
        if (sym) items.push({ formula: "Chính tắc", value: sym });
        return items;
      }
      case "sphere3d": {
        const { a, b, c, r } = cfg;
        return [
          { formula: "Phương trình", value: sphereEquation(a, b, c, r) },
          { formula: "Tâm I", value: `(${fmt(a)}; ${fmt(b)}; ${fmt(c)})` },
          { formula: "Bán kính R", value: fmt(r) },
          { formula: "S = 4πR²", value: `≈ ${fmt(4 * PI * r * r)}` },
        ];
      }
      default:
        return [];
    }
  }

  // ---------- Vẽ tổng hợp ----------
  function drawGeo() {
    const tok = tokens();
    clearCanvas(tok);
    const cfg = currentValues(currentKind);
    switch (currentKind) {
      case "pyramid":
        drawPyramid(cfg, tok);
        break;
      case "prism":
        drawPrism(cfg, tok);
        break;
      case "cylinder":
        drawCylinder(cfg, tok);
        break;
      case "cone":
        drawCone(cfg, tok);
        break;
      case "sphere":
        drawSphere(cfg, tok);
        break;
      case "point":
        drawPointShape(cfg, tok);
        break;
      case "plane":
        drawPlaneShape(cfg, tok);
        break;
      case "line":
        drawLineShape(cfg, tok);
        break;
      case "sphere3d":
        drawSphere3d(cfg, tok);
        break;
      default:
        break;
    }
    const summary = statsFor(currentKind, cfg)
      .map((s) => `${s.formula} ${s.value}`)
      .join("; ");
    canvas.setAttribute(
      "aria-label",
      `${KINDS[currentKind].label}. ${summary}. Kéo hình hoặc dùng phím mũi tên để xoay góc nhìn.`
    );
  }

  // ---------- Giao diện điều khiển ----------
  function updateChipStates() {
    document.querySelectorAll(".geo-chip").forEach((btn) => {
      const active = btn.dataset.geo === currentKind;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderChips() {
    const groups = {
      solid: document.getElementById("geo-chips-solid"),
      oxyz: document.getElementById("geo-chips-oxyz"),
    };
    Object.entries(KINDS).forEach(([key, def]) => {
      const host = groups[def.group];
      if (!host) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "geo-chip";
      btn.dataset.geo = key;
      btn.textContent = def.label;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        currentKind = key;
        updateChipStates();
        renderControls();
        drawGeo();
        updateStats();
      });
      host.append(btn);
    });
  }

  function renderControls() {
    const host = document.getElementById("geo-controls");
    if (!host) return;
    host.textContent = "";
    const cfg = currentValues(currentKind);
    KINDS[currentKind].params.forEach(([key, label, min, max, step]) => {
      const valueSpan = document.createElement("span");
      valueSpan.textContent = fmt(cfg[key]);
      const labelEl = document.createElement("label");
      labelEl.className = "field__label";
      labelEl.htmlFor = `geo-param-${key}`;
      labelEl.append(document.createTextNode(`${label}: `), valueSpan);
      const range = document.createElement("input");
      range.type = "range";
      range.id = `geo-param-${key}`;
      range.min = String(min);
      range.max = String(max);
      range.step = String(step);
      range.value = String(cfg[key]);
      range.addEventListener("input", () => {
        cfg[key] = Number(range.value);
        valueSpan.textContent = fmt(cfg[key]);
        drawGeo();
        updateStats();
      });
      const field = document.createElement("div");
      field.className = "field";
      field.append(labelEl, range);
      host.append(field);
    });
  }

  function updateStats() {
    const host = document.getElementById("geo-stats");
    if (!host) return;
    host.textContent = "";
    statsFor(currentKind, currentValues(currentKind)).forEach(({ formula, value }) => {
      const item = document.createElement("div");
      item.className = "geo__stat";
      if (String(value).length > 26) item.classList.add("geo__stat--wide");
      const f = document.createElement("span");
      f.className = "geo__stat-formula";
      f.textContent = formula;
      const v = document.createElement("strong");
      v.className = "geo__stat-value";
      v.textContent = value;
      item.append(f, v);
      host.append(item);
    });
  }

  function bindCanvas() {
    let drag = null;
    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Trình duyệt có thể từ chối pointer capture với sự kiện tổng hợp.
      }
      canvas.classList.add("is-dragging");
      event.preventDefault();
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      view.yaw += dx * 0.012;
      view.pitch = clamp(view.pitch + dy * 0.01, 0.08, 1.25);
      drawGeo();
    });
    const endDrag = (event) => {
      if (!drag || (event && event.pointerId !== drag.id)) return;
      drag = null;
      canvas.classList.remove("is-dragging");
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("lostpointercapture", endDrag);
    canvas.addEventListener("keydown", (event) => {
      const step = 0.12;
      let changed = true;
      if (event.key === "ArrowLeft") view.yaw -= step;
      else if (event.key === "ArrowRight") view.yaw += step;
      else if (event.key === "ArrowUp") view.pitch = clamp(view.pitch - step, 0.08, 1.25);
      else if (event.key === "ArrowDown") view.pitch = clamp(view.pitch + step, 0.08, 1.25);
      else changed = false;
      if (changed) {
        event.preventDefault();
        drawGeo();
      }
    });
  }

  function init() {
    renderChips();
    updateChipStates();
    renderControls();
    bindCanvas();
    drawGeo();
    updateStats();
    document.getElementById("geo-reset-view")?.addEventListener("click", () => {
      view.yaw = DEFAULT_VIEW.yaw;
      view.pitch = DEFAULT_VIEW.pitch;
      drawGeo();
    });
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      setTimeout(drawGeo, 0);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
