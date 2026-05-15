import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { KonvaEventObject } from 'konva/lib/Node';
import { Stage, Layer, Rect as KonvaRect } from 'react-konva';
import { ResizableRect } from '../resizableRect';
import maskOneUrl from '@/assets/mask/gold_zone_svg.svg';
import { CircularProgress, useTheme } from '@mui/material';

// const formatTime = (timeInSeconds: number) => {
//   const minutes = Math.floor(timeInSeconds / 60);
//   const seconds = Math.floor(timeInSeconds % 60);
//   return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
// };

  //Converte segundos para centesimos de segundos
  const formatSsCc = (timeInSeconds: number) => {
    const totalCentiseconds = Math.round(((timeInSeconds || 0) + Number.EPSILON) * 100);
    const ss = Math.floor(totalCentiseconds / 100);
    const cc = totalCentiseconds % 100;
    return `${String(ss).padStart(2, '0')},${String(cc).padStart(2, '0')}`;
  };

type VideoPlayerProps = {
  src: string;
  videoRef: React.RefObject<HTMLVideoElement>;
  currentTime: number;
  duration: number;
  zone: boolean;
  maskKey: string;
  onProgressChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  lvlOpacity: number;
  onTimeUpdate?: (time: number) => void;
  onDurationChange?: (dur: number) => void;
};

type Rectangle = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
};

const MIN_HEIGHT = 20;
type RWithIdx = Rectangle & { __i: number };
//type ResizeDir = 'top' | 'bottom';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(n, max));
}
function cloneRects(rects: Rectangle[]): RWithIdx[] {
  return rects.map((r, idx) => ({ ...r, __i: idx }));
}
function sortByTop(rects: RWithIdx[]) {
  return rects.slice().sort((a, b) => a.y - b.y);
}

/** Empilha, remove vãos e preenche até stageH */
function stackAndFill(rects: Rectangle[], stageH: number): Rectangle[] {
  if (!rects.length) return rects;
  const work = cloneRects(rects);
  const ordered = sortByTop(work);

  for (const r of ordered) r.height = Math.max(MIN_HEIGHT, r.height);

  ordered[0].y = 0;
  for (let i = 1; i < ordered.length; i++) {
    const prev = ordered[i - 1];
    ordered[i].y = prev.y + prev.height;
  }

  const last = ordered[ordered.length - 1];
  const bottom = last.y + last.height;
  const delta = stageH - bottom;

  if (delta > 0) {
    last.height += delta;
  } else if (delta < 0) {
    let overflow = -delta;
    for (let i = ordered.length - 1; i >= 0 && overflow > 0; i--) {
      const r = ordered[i];
      const reducible = Math.max(0, r.height - MIN_HEIGHT);
      const take = Math.min(reducible, overflow);
      r.height -= take;
      overflow -= take;
      if (i < ordered.length - 1) {
        const prev = ordered[i];
        const next = ordered[i + 1];
        next.y = prev.y + prev.height;
      }
    }
    const last2 = ordered[ordered.length - 1];
    const finalBottom = last2.y + last2.height;
    if (finalBottom > stageH) {
      last2.height = Math.max(MIN_HEIGHT, last2.height - (finalBottom - stageH));
    }
  }

  const out: Rectangle[] = rects.map((r) => r);
  for (const r of ordered) {
    out[r.__i] = { id: r.id, x: r.x, y: r.y, width: r.width, height: r.height, fill: r.fill };
  }
  return out;
}

/**
 * Lógica de splitter: ao arrastar a borda superior de rect[i], redistribui
 * altura entre rect[i-1] e rect[i]. Ao arrastar a borda inferior de rect[i],
 * redistribui entre rect[i] e rect[i+1]. Garante MIN_HEIGHT para ambos os lados.
 * Reconstrói todas as posições y a partir das alturas para nunca haver vão ou sobreposição.
 */
function splitterAdjust(
  rects: Rectangle[],
  activeIdx: number,
  changing: { height: number; edge: 'top' | 'bottom' },
  stageH: number
): Rectangle[] {
  const heights = rects.map((r) => r.height);

  if (changing.edge === 'top' && activeIdx > 0) {
    // Borda SUPERIOR: par envolvido é [i-1] e [i]
    const totalPair = heights[activeIdx - 1] + heights[activeIdx];
    const clampedH = clamp(
      Math.max(MIN_HEIGHT, changing.height),
      MIN_HEIGHT,
      totalPair - MIN_HEIGHT
    );
    heights[activeIdx] = clampedH;
    heights[activeIdx - 1] = totalPair - clampedH;
  } else if (changing.edge === 'bottom' && activeIdx < rects.length - 1) {
    // Borda INFERIOR: par envolvido é [i] e [i+1]
    const totalPair = heights[activeIdx] + heights[activeIdx + 1];
    const clampedH = clamp(
      Math.max(MIN_HEIGHT, changing.height),
      MIN_HEIGHT,
      totalPair - MIN_HEIGHT
    );
    heights[activeIdx] = clampedH;
    heights[activeIdx + 1] = totalPair - clampedH;
  }
  // Se for o primeiro arrastando o topo, ou o último arrastando o fundo → sem vizinho, ignora.

  // Reconstrói y a partir das alturas (garante zero gaps/overlaps)
  const result = rects.map((r, i) => ({ ...r, height: heights[i] }));
  result[0].y = 0;
  for (let i = 1; i < result.length; i++) {
    result[i].y = result[i - 1].y + result[i - 1].height;
  }
  // Garante que o último retângulo sempre termine exatamente em stageH
  const last = result[result.length - 1];
  if (last.y + last.height !== stageH) {
    last.height = Math.max(MIN_HEIGHT, stageH - last.y);
  }

  return result;
}

export const VideoPlayer = ({
  src,
  videoRef,
  currentTime,
  duration,
  zone,
  maskKey,
  onProgressChange,
  lvlOpacity,
  onTimeUpdate,
  onDurationChange,
}: VideoPlayerProps) => {
  const theme = useTheme();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rectangles, setRectangles] = useState<Rectangle[]>([]);
  const rectanglesRef = useRef<Rectangle[]>([]);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rAFId = useRef<number | null>(null);
  const [maskScale, setMaskScale] = useState(1);
  const MIN_SCALE = 0.3;
  const MAX_SCALE = 3;
  const clampScale = (s: number) => Math.max(MIN_SCALE, Math.min(MAX_SCALE, s));
  const clampScaleMaskOne = (s: number) => Math.max(MIN_SCALE, s);
  const [svgSize, setSvgSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  // centro da máscara (relativo ao vídeo)
  const [maskPosition, setMaskPosition] = useState({ x: 0, y: 0 });

  const [videoContentRect, setVideoContentRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const [interaction, setInteraction] = useState<'none' | 'drag' | 'resize'>('none');
  const dragStartRef = useRef({ x: 0, y: 0 });

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [loadingVideo, setLoadingVideo] = useState(true);

  const [previewSize, setPreviewSize] = useState({ width: 0, height: 0 });

 

  // limita o centro para a máscara (tamanho = vídeo * scale) não sair da área
  const clampMaskCenter = (cx: number, cy: number, scale = maskScale) => {
    const base = getBaseBox();
    const halfW = (base.width * scale) / 2;
    const halfH = (base.height * scale) / 2;
    const minX = halfW;
    const maxX = stageSize.width - halfW;
    const minY = halfH;
    const maxY = stageSize.height - halfH;
    return { x: clamp(cx, minX, maxX), y: clamp(cy, minY, maxY) };
  };

  const clampMaskCenterMaskOne = (cx: number, cy: number, scale = maskScale) => {
  const base = getBaseBoxMaskOne();
  const halfW = (base.width * scale) / 2;
  const halfH = (base.height * scale) / 2;

  const maxW = previewSize.width;
  const maxH = previewSize.height;

  return {
    x: clamp(cx, -halfW, maxW + halfW),
    y: clamp(cy, -halfH, maxH + halfH),
  };
};

  useEffect(() => {
    let cancelled = false;

    const loadFromViewBox = async () => {
      try {
        const resp = await fetch(maskOneUrl);
        const text = await resp.text();
        const m = text.match(
          /viewBox\s*=\s*["']\s*([0-9.\-]+)\s+([0-9.\-]+)\s+([0-9.\-]+)\s+([0-9.\-]+)\s*["']/i
        );
        if (m) {
          const w = parseFloat(m[3]);
          const h = parseFloat(m[4]);
          if (!cancelled && w > 0 && h > 0) {
            setSvgSize({ w, h });
            return;
          }
        }
        // fallback natural size
        const img = new Image();
        img.onload = () => {
          if (!cancelled) setSvgSize({ w: img.naturalWidth || 0, h: img.naturalHeight || 0 });
        };
        img.src = maskOneUrl;
      } catch {
        const img = new Image();
        img.onload = () => {
          if (!cancelled) setSvgSize({ w: img.naturalWidth || 0, h: img.naturalHeight || 0 });
        };
        img.src = maskOneUrl;
      }
    };

    loadFromViewBox();
    return () => {
      cancelled = true;
    };
  }, []);
  // box base do SVG (sem escala), já "contain" dentro do vídeo (sem sobras laterais/superiores)
  const getBaseBox = React.useCallback(() => {
    const stageW = stageSize.width;
    const stageH = stageSize.height;
    if (!stageW || !stageH) return { width: 0, height: 0 };

    const hasSvg = svgSize.w > 0 && svgSize.h > 0;
    const svgRatio = hasSvg ? svgSize.w / svgSize.h : 1; // fallback 1:1
    const stageRatio = stageW / stageH;

    let width = stageW;
    let height = stageH;

    if (stageRatio >= svgRatio) {
      // limitado pela ALTURA do vídeo
      height = stageH;
      width = height * svgRatio;
    } else {
      // limitado pela LARGURA do vídeo
      width = stageW;
      height = width / svgRatio;
    }
    return { width, height };
  }, [stageSize.width, stageSize.height, svgSize.w, svgSize.h]);

  const getBaseBoxMaskOne = React.useCallback(() => {
    const stageW = maskKey === '1' ? previewSize.width : stageSize.width;
    const stageH = maskKey === '1' ? previewSize.height : stageSize.height;
    if (!stageW || !stageH) return { width: 0, height: 0 };

    const hasSvg = svgSize.w > 0 && svgSize.h > 0;
    const svgRatio = hasSvg ? svgSize.w / svgSize.h : 1; // fallback 1:1
    const stageRatio = stageW / stageH;

    let width = stageW;
    let height = stageH;

    if (stageRatio >= svgRatio) {
      // limitado pela ALTURA do vídeo
      height = stageH;
      width = height * svgRatio;
    } else {
      // limitado pela LARGURA do vídeo
      width = stageW;
      height = width / svgRatio;
    }
    return { width, height };
  }, [stageSize.width, stageSize.height, svgSize.w, svgSize.h]);

  // recentraliza quando o vídeo muda de tamanho
  useEffect(() => {
    if (stageSize.width && stageSize.height) {
      setMaskPosition({ x: stageSize.width / 2, y: stageSize.height / 2 });
    }
  }, [stageSize.width, stageSize.height]);

  // revalida centro quando escala muda
  useEffect(() => {
    setMaskPosition((prev) =>
      maskKey === '1' ? clampMaskCenterMaskOne(prev.x, prev.y) : clampMaskCenter(prev.x, prev.y)
    );
  }, [maskScale, stageSize.width, stageSize.height, maskKey]);

  const MASK_SVGS: Record<string, string> = {
    '1': maskOneUrl,
  };

  // box escalado (para contorno + alças)
  const getScaledBox = React.useCallback(() => {
    const base = getBaseBox();
    const w = base.width * maskScale;
    const h = base.height * maskScale;
    return {
      left: maskPosition.x - w / 2,
      top: maskPosition.y - h / 2,
      width: w,
      height: h,
    };
  }, [getBaseBox, maskScale, maskPosition.x, maskPosition.y]);

  /** ---------- Máscara '2': zonas verticais ---------- */
  const baseVerticalZones = useMemo(
    () => [
      { id: 'v1', y: 20, height: 80, fill: '#D9534F' },
      { id: 'v2', y: 110, height: 50, fill: '#F0AD4E' },
      { id: 'v3', y: 170, height: 40, fill: '#5CB85C' },
      { id: 'v4', y: 220, height: 50, fill: '#F0AD4E' },
      { id: 'v5', y: 280, height: 80, fill: '#D9534F' },
    ],
    []
  );

  useEffect(() => {
    if (stageSize.width <= 0 || stageSize.height <= 0) return;
    const withFullWidth: Rectangle[] = baseVerticalZones.map((z, i) => ({
      id: `v${i + 1}`,
      x: 0,
      y: z.y,
      width: stageSize.width,
      height: z.height,
      fill: z.fill,
    }));
    const noGaps = stackAndFill(withFullWidth, stageSize.height);
    rectanglesRef.current = noGaps;
    setRectangles(noGaps);
  }, [baseVerticalZones, stageSize.width, stageSize.height]);

  /** ---------- Medidas do vídeo ---------- */
  useEffect(() => {
    const videoEl = videoRef.current;
    const containerEl = containerRef.current;
    if (!videoEl || !containerEl) return;

    const update = () => {
      const r = videoEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      setPreviewSize({
        width: containerRect.width,
        height: containerRect.height,
      });
      const containerW = r.width;
      const containerH = r.height;
      const vw = videoEl.videoWidth;
      const vh = videoEl.videoHeight;

      if (vw > 0 && vh > 0 && containerW > 0 && containerH > 0) {
        const videoRatio = vw / vh;
        const containerRatio = containerW / containerH;
        let contentW: number, contentH: number;
        if (videoRatio > containerRatio) {
          contentW = containerW;
          contentH = containerW / videoRatio;
        } else {
          contentH = containerH;
          contentW = containerH * videoRatio;
        }
        const offsetX = (containerW - contentW) / 2;
        const offsetY = (containerH - contentH) / 2;
        setStageSize({ width: contentW, height: contentH });
        setVideoContentRect({ x: offsetX, y: offsetY, width: contentW, height: contentH });
      } else {
        // metadados ainda não carregados — usa todo o container
        setStageSize({ width: containerW, height: containerH });
        setVideoContentRect({ x: 0, y: 0, width: containerW, height: containerH });
      }
    };

    const onLoadedMetadata = () => update();
    videoEl.addEventListener('loadedmetadata', onLoadedMetadata);

    const ro = new ResizeObserver(() => update());
    ro.observe(containerEl);
    ro.observe(videoEl);

    update();

    return () => {
      videoEl.removeEventListener('loadedmetadata', onLoadedMetadata);
      ro.disconnect();
    };
  }, [videoRef, src]);

  useEffect(() => {
    if (stageSize.width <= 0 || stageSize.height <= 0) return;
    if (!rectanglesRef.current.length) return;

    const updated = rectanglesRef.current.map((r) => ({
      ...r,
      x: 0,
      width: stageSize.width,
    }));
    const noGaps = stackAndFill(updated, stageSize.height);
    rectanglesRef.current = noGaps;
    setRectangles(noGaps);
  }, [stageSize.width, stageSize.height]);

  const scheduleRender = () => {
    if (rAFId.current != null) return;
    rAFId.current = requestAnimationFrame(() => {
      rAFId.current = null;
      setRectangles(rectanglesRef.current);
    });
  };

  const checkDeselect = (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) setSelectedId(null);
  };

  const getPointerPos = (p: { clientX: number; clientY: number }) => {
    const el = overlayRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    return { x: p.clientX - rect.left, y: p.clientY - rect.top };
  };

  /** ---------- Handlers: drag & resize da máscara '1' ---------- */
  const baseBox = getBaseBox();
  const baseDiag = Math.max(1, Math.hypot(baseBox.width, baseBox.height));

  const startDrag = (clientX: number, clientY: number) => {
    dragStartRef.current = { x: clientX, y: clientY };
    setInteraction('drag');
  };
  const startResize = (clientX: number, clientY: number) => {
    dragStartRef.current = { x: clientX, y: clientY };
    setInteraction('resize');
  };

  // Mouse
  const handleMouseDownMask = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    startDrag(e.clientX, e.clientY);
  };
  const handleMouseMoveOverlay = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interaction === 'none') return;
    e.preventDefault();

    if (interaction === 'drag') {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      setMaskPosition((prev) =>
        maskKey === '1'
          ? clampMaskCenterMaskOne(prev.x + dx, prev.y + dy)
          : clampMaskCenter(prev.x + dx, prev.y + dy)
      );
    } else if (interaction === 'resize') {
      const p = getPointerPos(e);
      const cx = maskPosition.x;
      const cy = maskPosition.y;
      const r = Math.hypot(p.x - cx, p.y - cy);
      const newScale =
        maskKey === '1' ? clampScaleMaskOne((2 * r) / baseDiag) : clampScale((2 * r) / baseDiag);

      setMaskScale(newScale);

      setMaskPosition((prev) =>
        maskKey === '1'
          ? clampMaskCenterMaskOne(prev.x, prev.y, newScale)
          : clampMaskCenter(prev.x, prev.y, newScale)
      );
    }
  };
  const handleMouseUpOverlay = () => setInteraction('none');

  // Touch
  const handleTouchStartMask = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  };
  const handleTouchMoveOverlay = (e: React.TouchEvent<HTMLDivElement>) => {
    if (interaction === 'none') return;
    if (e.touches.length !== 1) return;
    const t = e.touches[0];

    if (interaction === 'drag') {
      const dx = t.clientX - dragStartRef.current.x;
      const dy = t.clientY - dragStartRef.current.y;
      dragStartRef.current = { x: t.clientX, y: t.clientY };
      setMaskPosition((prev) => clampMaskCenter(prev.x + dx, prev.y + dy));
    } else if (interaction === 'resize') {
      const p = getPointerPos(t);
      const cx = maskPosition.x;
      const cy = maskPosition.y;
      const r = Math.hypot(p.x - cx, p.y - cy);
      const newScale =
        maskKey === '1' ? clampScaleMaskOne((2 * r) / baseDiag) : clampScale((2 * r) / baseDiag);

      setMaskScale(newScale);

      setMaskPosition((prev) =>
        maskKey === '1'
          ? clampMaskCenterMaskOne(prev.x, prev.y, newScale)
          : clampMaskCenter(prev.x, prev.y, newScale)
      );
    }
  };
  const handleTouchEndOverlay = () => setInteraction('none');

  // inicia resize ao clicar nas alças (cantos)
  const handleMouseDownHandle = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    startResize(e.clientX, e.clientY);
  };
  const handleTouchStartHandle = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (e.touches.length !== 1) return;
    startResize(e.touches[0].clientX, e.touches[0].clientY);
  };

  useEffect(() => {
    setLoadingVideo(true);
  }, [src]);

  return (
    <>
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: '.75rem',
          overflow: 'hidden',
          backgroundColor: 'black',
        }}
      >
        <video
          key={src}
          ref={videoRef}
          src={src}
          style={{
            width: '100%',
            height: '25rem',
            display: 'block',
            objectFit: 'contain',
          }}
          controls={false}
          onLoadStart={() => setLoadingVideo(true)}
          onCanPlay={() => setLoadingVideo(false)}
          onWaiting={() => setLoadingVideo(true)}
          onPlaying={() => setLoadingVideo(false)}
          onError={() => setLoadingVideo(false)}
          onClick={() => videoRef.current?.pause()}
          onTimeUpdate={(e) => onTimeUpdate?.(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            setLoadingVideo(false);
            onDurationChange?.(e.currentTarget.duration);
          }}
        />
        {loadingVideo && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 4,
              background: 'rgba(0, 0, 0, 0.25)',
              pointerEvents: 'none',
            }}
          >
            <CircularProgress size={28} />
          </div>
        )}

        {/* Máscara 1 — mover + redimensionar direto (handles fora da escala) */}
        {zone && maskKey === '1' && stageSize.width > 0 && stageSize.height > 0 && (
          <div
            ref={overlayRef}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: previewSize.width,
              height: previewSize.height,
              zIndex: 3,
              overflow: 'hidden',
            }}
            // Zoom
            onWheel={(e) => {
              if (!(e.ctrlKey || e.metaKey)) return;
              e.preventDefault();
              const delta = e.deltaY > 0 ? -0.05 : 0.05;
              const newScale = clampScaleMaskOne(maskScale + delta);
              setMaskScale(newScale);
              setMaskPosition((prev) => clampMaskCenterMaskOne(prev.x, prev.y, newScale));
            }}
            onMouseMove={handleMouseMoveOverlay}
            onMouseUp={handleMouseUpOverlay}
            onMouseLeave={handleMouseUpOverlay}
            onTouchMove={handleTouchMoveOverlay}
            onTouchEnd={handleTouchEndOverlay}
          >
            {/* Imagem escalada e arrastável (drag pelo centro) */}
            <div
              style={{
                position: 'absolute',
                left: `${maskPosition.x}px`,
                top: `${maskPosition.y}px`,
                transform: `translate(-50%, -50%) scale(${maskScale})`,
                transformOrigin: 'center center',
                cursor: interaction === 'drag' ? 'grabbing' : 'grab',
                pointerEvents: 'auto',
                userSelect: 'none',
                zIndex: 1,
              }}
              onMouseDown={handleMouseDownMask}
              onTouchStart={handleTouchStartMask}
            >
              <div
                style={{ position: 'relative', width: stageSize.width, height: stageSize.height }}
              >
                <img
                  src={MASK_SVGS['1']}
                  alt="Máscara SVG"
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'fill',
                    pointerEvents: 'none',
                    userSelect: 'none',
                    opacity: 1 - lvlOpacity,
                  }}
                />
              </div>
            </div>

            {/* Contorno + alças fora da escala */}
            {(() => {
              const box = getScaledBox();
              const handleCommon: React.CSSProperties = {
                position: 'absolute',
                width: 14,
                height: 14,
                background: '#fff',
                border: '2px solid #1e88e5',
                borderRadius: 4,
                boxShadow: '0 0 0 1px rgba(0,0,0,.15)',
                pointerEvents: 'auto',
                zIndex: 4,
              };

              return (
                <>
                  {/* contorno */}
                  <div
                    style={{
                      position: 'absolute',
                      left: box.left,
                      top: box.top,
                      width: box.width,
                      height: box.height,
                      border: '1.5px dashed #1e88e5',
                      pointerEvents: 'none',
                      zIndex: 3,
                    }}
                  />

                  {/* TL */}
                  <div
                    style={{
                      ...handleCommon,
                      left: box.left,
                      top: box.top,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'nwse-resize',
                    }}
                    onMouseDown={handleMouseDownHandle}
                    onTouchStart={handleTouchStartHandle}
                  />
                  {/* TR */}
                  <div
                    style={{
                      ...handleCommon,
                      left: box.left + box.width,
                      top: box.top,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'nesw-resize',
                    }}
                    onMouseDown={handleMouseDownHandle}
                    onTouchStart={handleTouchStartHandle}
                  />
                  {/* BL */}
                  <div
                    style={{
                      ...handleCommon,
                      left: box.left,
                      top: box.top + box.height,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'nesw-resize',
                    }}
                    onMouseDown={handleMouseDownHandle}
                    onTouchStart={handleTouchStartHandle}
                  />
                  {/* BR */}
                  <div
                    style={{
                      ...handleCommon,
                      left: box.left + box.width,
                      top: box.top + box.height,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'nwse-resize',
                    }}
                    onMouseDown={handleMouseDownHandle}
                    onTouchStart={handleTouchStartHandle}
                  />
                </>
              );
            })()}
          </div>
        )}

        {/* Máscara 2 — retângulos interativos */}
        {zone && maskKey === '2' && stageSize.width > 0 && stageSize.height > 0 && (
          <Stage
            width={stageSize.width}
            height={stageSize.height}
            style={{
              position: 'absolute',
              top: videoContentRect.y,
              left: videoContentRect.x,
              zIndex: 2,
            }}
            onMouseDown={checkDeselect}
            onTouchStart={checkDeselect}
          >
            <Layer>
              {/* Zonas coloridas — apenas exibição */}
              {rectangles.map((rect) => (
                <ResizableRect
                  key={rect.id}
                  opacity={1 - lvlOpacity}
                  shapeProps={rect}
                  isSelected={rect.id === selectedId}
                  onSelect={() => setSelectedId(rect.id)}
                />
              ))}

              {/*
               * Handles de drag entre zonas.
               * Cada handle é uma faixa invisível de 12px centrada na borda entre
               * rect[i] e rect[i+1]. Usar Konva draggable nativo elimina
               * completamente o problema de props stale do React: toda a lógica
               * de limite e atualização vive em refs, sem necessidade de re-renders
               * intermediários.
               */}
              {rectangles.slice(0, -1).map((rect, i) => (
                <KonvaRect
                  key={`handle-${rect.id}`}
                  x={0}
                  y={rect.y + rect.height - 6}
                  width={stageSize.width}
                  height={12}
                  fill="rgba(255,255,255,0.01)"
                  draggable
                  dragBoundFunc={(pos) => {
                    // Limita o drag para que AMBOS os vizinhos mantenham MIN_HEIGHT.
                    // Usa rectanglesRef.current para ter sempre os valores mais recentes.
                    const rects = rectanglesRef.current;
                    const minY = rects[i].y + MIN_HEIGHT - 6;
                    const maxY =
                      rects[i].y + rects[i].height + rects[i + 1].height - MIN_HEIGHT - 6;
                    return { x: 0, y: clamp(pos.y, minY, maxY) };
                  }}
                  onDragMove={(e) => {
                    // borderY = posição real da borda (centro do handle)
                    const borderY = e.target.y() + 6;
                    const rects = rectanglesRef.current;
                    // Nova altura de rect[i] = distância do seu topo até a borda
                    const newHeightI = Math.max(MIN_HEIGHT, borderY - rects[i].y);
                    const resolved = splitterAdjust(
                      rects,
                      i,
                      { height: newHeightI, edge: 'bottom' },
                      stageSize.height
                    );
                    rectanglesRef.current = resolved;
                    // Reposiciona o handle para a borda corrigida (após clamp do splitter)
                    e.target.y(resolved[i].y + resolved[i].height - 6);
                    scheduleRender();
                  }}
                  onMouseEnter={(e) => {
                    const stage = e.target.getStage();
                    if (stage) stage.container().style.cursor = 'ns-resize';
                  }}
                  onMouseLeave={(e) => {
                    const stage = e.target.getStage();
                    if (stage) stage.container().style.cursor = 'default';
                  }}
                  onDragEnd={(e) => {
                    const stage = e.target.getStage();
                    if (stage) stage.container().style.cursor = 'default';
                  }}
                />
              ))}
            </Layer>
          </Stage>
        )}
      </div>

      {/* slider de tempo */}
      <input
        type="range"
        min="0"
        max={Number.isFinite(duration) ? duration : 0}
        value={Number.isFinite(currentTime) ? currentTime : 0}
        onChange={onProgressChange}
        step="0.01"
        style={{ width: '100%', marginTop: '1rem', accentColor: theme.palette.inputs?.digitStroke }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.9em',
          color: '#555',
          padding: '0 5px',
        }}
      >
        <span>{formatSsCc(Number.isFinite(currentTime) ? currentTime : 0)}</span>
        <span>{formatSsCc(Number.isFinite(duration) ? duration : 0)}</span>
      </div>
    </>
  );
};
