import React, { useEffect, useRef, useState } from 'react';
import './paper-surface.css';

// The React shader mount creates its context asynchronously. Probe before mounting so
// a browser with WebGL disabled keeps the printed CSS surface and the editor works.
function supportsWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function PaperSurface({ speed = 0, cover = false, warm = false }) {
  const layer = useRef(null);
  const [Dithering, setDithering] = useState(null);

  useEffect(() => {
    const node = layer.current;
    const desktop = matchMedia(cover ? '(prefers-reduced-motion: no-preference)' : '(min-width: 48rem) and (prefers-reduced-motion: no-preference)');
    let visible = false;
    let active = true;
    let loaded;

    function update() {
      if (!desktop.matches) {
        setDithering(null);
        return;
      }
      if (!visible) return;
      if (!loaded) {
        if (!supportsWebGL()) return;
        loaded = import('@paper-design/shaders-react').then(module => module.Dithering);
      }
      loaded.then(shader => {
        if (active && desktop.matches) setDithering(() => shader);
      }).catch(() => {});
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      visible = true;
      observer.disconnect();
      update();
    });
    const onContextLost = () => setDithering(null);
    observer.observe(node);
    desktop.addEventListener('change', update);
    node.addEventListener('webglcontextlost', onContextLost, true);
    return () => {
      active = false;
      observer.disconnect();
      desktop.removeEventListener('change', update);
      node.removeEventListener('webglcontextlost', onContextLost, true);
    };
  }, [cover]);

  return <div ref={layer} className={warm ? 'pauta-paper-surface paper-warm' : 'pauta-paper-surface'} aria-hidden="true">
    {Dithering && <Dithering width="100%" height="100%" shape="swirl" type="4x4"
      colorBack={warm ? '#291a17' : '#24201e'} colorFront={warm ? '#da8567' : '#a97964'} size={2.5} scale={.78}
      rotation={-23} speed={speed} minPixelRatio={1} maxPixelCount={450000} />}
  </div>;
}
