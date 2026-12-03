import { ShaderMount, dotGridFragmentShader, getShaderColorFromString, wavesFragmentShader } from '@paper-design/shaders';

const width = 1080;
const height = 1350;
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

function canvasFallback(shape, ink, paper) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  context.fillStyle = paper;
  context.fillRect(0, 0, width, height);
  context.fillStyle = context.strokeStyle = ink;
  if (shape === 'pontos') {
    for (let y = -20; y < height + 24; y += 34) {
      for (let x = -20; x < width + 24; x += 34) {
        context.beginPath();
        context.arc(x, y, 7 + 5 * Math.sin(x / 190 + y / 240), 0, Math.PI * 2);
        context.fill();
      }
    }
  } else {
    context.lineWidth = 16;
    for (let y = -120; y < height + 130; y += 31) {
      context.beginPath();
      for (let x = -5; x <= width + 5; x += 4) {
        context.lineTo(x, y + 74 * Math.sin(x / 182 + y / 380));
      }
      context.stroke();
    }
  }
  return canvas;
}

const toPng = canvas => new Promise((resolve, reject) => canvas.toBlob(blob => {
  if (blob) resolve(blob);
  else reject(new Error('O navegador não conseguiu criar o PNG.'));
}, 'image/png'));

export async function renderTexture(shape, ink, paper) {
  const host = document.createElement('div');
  host.className = 'texture-render-target';
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  const background = getShaderColorFromString(paper);
  const foreground = getShaderColorFromString(ink);
  const sizing = { u_colorBack: background, u_fit: 0, u_scale: 1.5, u_rotation: 18,
    u_offsetX: 0, u_offsetY: 0, u_originX: .5, u_originY: .5, u_worldWidth: 0, u_worldHeight: 0 };
  const dots = shape === 'pontos';
  const uniforms = dots
    ? { ...sizing, u_colorFill: foreground, u_colorStroke: foreground, u_dotSize: 10, u_gapX: 27,
        u_gapY: 27, u_strokeWidth: 0, u_sizeRange: .65, u_opacityRange: 0, u_shape: 0 }
    : { ...sizing, u_colorFront: foreground, u_shape: 2.25, u_frequency: .2,
        u_amplitude: .78, u_spacing: 1.15, u_proportion: .53, u_softness: 0 };
  let mount;
  try {
    mount = new ShaderMount(host, dots ? dotGridFragmentShader : wavesFragmentShader, uniforms,
      { preserveDrawingBuffer: true }, 0, 0, 1, width * height);
    // ShaderMount sizes its buffer from a ResizeObserver before it draws the first full frame.
    await nextFrame();
    await nextFrame();
    mount.setFrame(0);
    const canvas = mount.canvasElement;
    const gl = canvas.getContext('webgl2');
    const pixel = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    if (canvas.width === width && canvas.height === height && pixel[3] === 255 && !gl.isContextLost()) {
      return await toPng(canvas);
    }
  } catch { /* The 2D path produces an exportable pattern when the device cannot use WebGL. */ }
  finally { mount?.dispose(); host.remove(); }
  return toPng(canvasFallback(shape, ink, paper));
}
