/**
 * Moving light behind fluted glass. Every frame is computed from the time alone, in one pass over the canvas,
 * so a late frame never makes the picture jump.
 * 压花玻璃后流动的光。每一帧只根据时间计算，一次绘制完成，即使某一帧延迟，画面也不会跳动。
 */

const VERTEX = `#version 300 es
void main() {
  gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0, 1);
}`;

const HEADER = `#version 300 es
precision highp float;
uniform vec2 size; // canvas in pixels
uniform float time, show, dark; // seconds; seconds since opening; 1 in the dark theme
uniform vec3 colors[4]; // from the background to the brightest light
out vec4 color;

// How brightly a ribbon that winds its way up the picture shines at p.
float ribbon(vec2 p, float middle, float swing, float speed, float phase, float thickness) {
  float t = time * speed;
  float x = middle + swing * (sin(p.y * 2.3 - t + phase) + .45 * sin(p.y * 4.1 - t * 1.6 + phase * 2.));
  float d = (p.x - x) / (thickness * (.75 + .45 * sin(p.y * 1.7 + t * .7 + phase)));
  return exp(-d * d);
}`;

/**
 * What is behind the glass: two ribbons of light. Lengths are in picture heights, and `ratio` is the width of the picture.
 * `behind` is how bright it is behind the point that is `across` (-0.5 to 0.5) a flute with the given middle.
 * A flute is a lens: it shows a wider piece of what is behind it, squeezed.
 * 玻璃后的画面：两条光带。长度以画面高度为单位，`ratio` 为画面宽度。
 * `behind` 返回某条玻璃棱上 `across`（-0.5 到 0.5）位置后方的亮度。
 * 每条玻璃棱相当于一个透镜，将后方更宽的画面压缩显示。
 */
const RIBBONS = `
const float FLUTE_WIDTH = .083;

float behind(float middle, float across, float y, float ratio) {
  vec2 p = vec2((middle + across * (.34 + across * across)) * .87 / ratio, y);
  return ribbon(p, .50, .19, .44, 0., .20) + .75 * ribbon(p, .60, .24, .32, 2.4, .13);
}`;

const GLASS = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 p = gl_FragCoord.xy / size.y;
  float ratio = size.x / size.y;
  float flute = ratio / floor(ratio / FLUTE_WIDTH + .5);
  float across = fract(p.x / flute) - .5;

  float glow = behind((floor(p.x / flute) + .5) * flute, across, p.y, ratio);
  float opened = max(show * .42 - .1, 0.);
  glow *= smoothstep(0., .8, opened - p.y * .55); // the light rises from the bottom

  float shade = smoothstep(.5, .12, abs(across)), edge = smoothstep(.34, .5, across);
  float glass = smoothstep(0., 1.2, show);

  // The dark theme is the light one turned around: pale light on deep blue, with the same soft steps between the colors.
  vec3 night = mix(colors[0], colors[1], smoothstep(0., .6, glow));
  night = mix(night, colors[2], smoothstep(.3, 1.25, glow));
  night = mix(night, colors[3], smoothstep(1., 1.7, glow) * .8);
  night *= 1. - .10 * (1. - shade) * glass;
  night += .05 * edge * glass;

  vec3 day = mix(colors[0], colors[1], smoothstep(.02, .45, glow));
  day = mix(day, colors[2], smoothstep(.35, 1.05, glow));
  day = mix(day, colors[3], smoothstep(1.05, 1.6, glow) * .6);
  day *= 1. - .06 * (1. - shade) * glass;
  day += .10 * edge * glass;

  // A trace of fixed grain keeps the soft gradients from showing bands.
  color = vec4(mix(day, night, dark) + (hash(gl_FragCoord.xy) - .5) / 200., 1);
}`;

const UNIFORMS = ["size", "time", "show", "dark", "colors"] as const;

export interface FlutedGlassColors {
  isDark: boolean;
  /**
   * From the background to the brightest light, as hex colours
   * 从背景到最亮的光，使用十六进制颜色
   */
  colors: string[];
}

// Large high-density screens get a slightly softer picture instead of a slower one
// 在大尺寸高分屏上略微降低清晰度，避免变慢
const MAX_PIXELS = 3_000_000;

function compile(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  const fragment = HEADER + RIBBONS + GLASS;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function toRgb(hex: string): number[] {
  return [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16) / 255);
}

/**
 * Draws the picture on the canvas. Where it cannot be drawn the canvas is hidden, which uncovers what is behind it.
 * 在画布上绘制画面。无法绘制时会隐藏画布，露出后面的背景。
 *
 * @param canvas The canvas to draw on 要绘制的画布
 * @param getColors Called for every frame, so the colours follow the theme 每帧调用一次，颜色会跟随主题变化
 * @returns `update` draws at once, `stop` ends everything `update` 立即重新绘制，`stop` 停止绘制
 */
export function startFlutedGlass(canvas: HTMLCanvasElement, getColors: () => FlutedGlassColors): { update: () => void; stop: () => void } {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let gl: WebGL2RenderingContext | null = null;
  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let request = 0;
  let last = 0;
  let show = 0;

  // The GPU reports when it has finished a frame, and only then gets the next one.
  // If it keeps falling behind, the picture is drawn with fewer pixels.
  // GPU 完成一帧后才会收到下一帧。如果持续跟不上，则降低绘制的像素数量。
  let quality = 1;
  let work: WebGLSync | null = null;
  let waited = false;
  let late = 0;

  function prepare() {
    gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
    const program = gl && compile(gl);
    if (!gl || !program) {
      gl = null;
      canvas.hidden = true;
      return false;
    }
    gl.useProgram(program);
    uniforms = Object.fromEntries(UNIFORMS.map(name => [name, gl!.getUniformLocation(program, name)]));
    work = null;
    canvas.hidden = false;
    return true;
  }

  function draw() {
    if (!gl) {
      return;
    }
    // Setting the size clears the canvas, so it is done right before drawing and never shows
    // 设置尺寸会清空画布，因此在绘制前才设置，用户不会看到空白
    const { clientWidth, clientHeight } = canvas;
    const scale = quality * Math.min(2, window.devicePixelRatio, Math.sqrt(MAX_PIXELS / (clientWidth * clientHeight)));
    const width = Math.round(clientWidth * scale);
    const height = Math.round(clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.size, width, height);
    gl.uniform1f(uniforms.time, 10 + show);
    gl.uniform1f(uniforms.show, show);
    const { isDark, colors } = getColors();
    gl.uniform1f(uniforms.dark, isDark ? 1 : 0);
    gl.uniform3fv(uniforms.colors, colors.flatMap(toRgb));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function tick(now: number) {
    request = requestAnimationFrame(tick);
    const passed = now - last;
    // 60 frames a second are plenty for something this soft, also on faster screens
    // 对这样柔和的画面来说，每秒 60 帧已经足够，高刷新率屏幕也是如此
    if (!gl || passed < 12) {
      return;
    }
    if (work) {
      if (gl.getSyncParameter(work, gl.SYNC_STATUS) !== gl.SIGNALED) {
        waited = true;
        return;
      }
      gl.deleteSync(work);
      late = Math.max(0, late + (waited && passed > 25 ? 1 : -0.25));
      waited = false;
      if (late > 12 && quality > 0.5) {
        quality *= 0.8;
        late = 0;
      }
    }
    last = now;
    // Keeps to real time even at one frame a second. After a longer pause (a hidden tab) it goes on from where it was
    // 即使每秒只有一帧也与真实时间同步；长时间暂停（例如标签页被隐藏）后，从暂停处继续
    show += Math.min(passed, 1000) / 1000;
    draw();
    work = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  }

  // Runs on every resize and theme change, before the browser paints, so the picture is never seen stretched or in the old colours.
  // Nothing is set up or drawn while the canvas is not shown and has no size, as on phones.
  // 每次尺寸或主题变化时，在浏览器绘制前执行，因此不会看到拉伸或颜色未更新的画面。
  // 画布未显示、没有尺寸时（例如在手机上）不会初始化，也不会绘制。
  function update() {
    cancelAnimationFrame(request);
    if (!canvas.clientWidth && !canvas.hidden) {
      return;
    }
    if (!gl && !prepare()) {
      return;
    }
    if (still.matches) {
      show = Math.max(show, 60);
    } else {
      last ||= performance.now();
      request = requestAnimationFrame(tick);
    }
    draw();
  }

  const onLost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(request);
    gl = null;
    canvas.hidden = true;
  };

  const resize = new ResizeObserver(update);
  resize.observe(canvas);
  still.addEventListener("change", update);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", update);

  function stop() {
    cancelAnimationFrame(request);
    resize.disconnect();
    still.removeEventListener("change", update);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", update);
  }

  return { update, stop };
}
