import { useCallback, useEffect, useRef, useState } from 'react';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getTouchDistance(touchA, touchB) {
  const dx = touchA.clientX - touchB.clientX;
  const dy = touchA.clientY - touchB.clientY;
  return Math.hypot(dx, dy);
}

function getTouchMidpoint(touchA, touchB) {
  return {
    x: (touchA.clientX + touchB.clientX) / 2,
    y: (touchA.clientY + touchB.clientY) / 2,
  };
}

export default function Lightbox({ images, activeIndex, onClose, onSelect }) {
  const closeBtnRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);

  const [scale, setScale] = useState(MIN_SCALE);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const transformRef = useRef({ scale: MIN_SCALE, x: 0, y: 0 });
  const gestureRef = useRef({
    mode: null,
    startDist: 0,
    startScale: MIN_SCALE,
    startX: 0,
    startY: 0,
    startTranslateX: 0,
    startTranslateY: 0,
    lastMidX: 0,
    lastMidY: 0,
  });

  const commitTransform = useCallback((nextScale, nextX, nextY) => {
    const clampedScale = clamp(Math.round(nextScale * 100) / 100, MIN_SCALE, MAX_SCALE);

    let boundedX = 0;
    let boundedY = 0;

    if (clampedScale > MIN_SCALE && stageRef.current && imgRef.current) {
      const stageW = stageRef.current.clientWidth;
      const stageH = stageRef.current.clientHeight;
      const imgW = imgRef.current.offsetWidth;
      const imgH = imgRef.current.offsetHeight;
      const maxX = Math.max(0, (imgW * clampedScale - stageW) / 2);
      const maxY = Math.max(0, (imgH * clampedScale - stageH) / 2);
      boundedX = clamp(nextX, -maxX, maxX);
      boundedY = clamp(nextY, -maxY, maxY);
    }

    transformRef.current = { scale: clampedScale, x: boundedX, y: boundedY };
    setScale(clampedScale);
    setTranslate({ x: boundedX, y: boundedY });
  }, []);

  const zoomAtPoint = useCallback(
    (targetScale, clientX, clientY) => {
      const prev = transformRef.current;
      const clampedTarget = clamp(targetScale, MIN_SCALE, MAX_SCALE);

      if (clampedTarget <= MIN_SCALE) {
        commitTransform(MIN_SCALE, 0, 0);
        return;
      }

      if (!stageRef.current || clientX == null || clientY == null) {
        const ratio = clampedTarget / prev.scale;
        commitTransform(clampedTarget, prev.x * ratio, prev.y * ratio);
        return;
      }

      const rect = stageRef.current.getBoundingClientRect();
      const focalX = clientX - (rect.left + rect.width / 2);
      const focalY = clientY - (rect.top + rect.height / 2);
      const ratio = clampedTarget / prev.scale;

      const nextX = focalX - (focalX - prev.x) * ratio;
      const nextY = focalY - (focalY - prev.y) * ratio;

      commitTransform(clampedTarget, nextX, nextY);
    },
    [commitTransform]
  );

  const resetZoom = useCallback(() => {
    commitTransform(MIN_SCALE, 0, 0);
  }, [commitTransform]);

  // Reset zoom whenever image changes or modal closes
  useEffect(() => {
    resetZoom();
  }, [activeIndex, resetZoom]);

  // Keyboard & body scroll lock
  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    const previousFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomAtPoint(transformRef.current.scale + ZOOM_STEP);
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        zoomAtPoint(transformRef.current.scale - ZOOM_STEP);
      } else if (event.key === '0') {
        event.preventDefault();
        resetZoom();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocused && typeof previousFocused.focus === 'function') {
        previousFocused.focus();
      }
    };
  }, [activeIndex, images.length, onClose, onSelect, resetZoom, zoomAtPoint]);

  // Non-passive wheel zoom listener on the lightbox image container
  useEffect(() => {
    const stageEl = stageRef.current;
    if (activeIndex === null || !stageEl) {
      return undefined;
    }

    function handleWheel(event) {
      event.preventDefault();
      if (event.deltaY === 0) {
        return;
      }

      const modeMultiplier =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
      const normalizedDeltaY = clamp(event.deltaY * modeMultiplier, -250, 250);
      const zoomFactor = Math.exp(-normalizedDeltaY * 0.0025);
      const nextScale = transformRef.current.scale * zoomFactor;

      zoomAtPoint(nextScale, event.clientX, event.clientY);
    }

    stageEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      stageEl.removeEventListener('wheel', handleWheel);
    };
  }, [activeIndex, zoomAtPoint]);

  // Non-passive touch pinch-to-zoom & single-finger pan listeners
  useEffect(() => {
    const stageEl = stageRef.current;
    if (activeIndex === null || !stageEl) {
      return undefined;
    }

    function handleTouchStart(event) {
      if (event.touches.length === 2) {
        event.preventDefault();
        const dist = getTouchDistance(event.touches[0], event.touches[1]);
        const mid = getTouchMidpoint(event.touches[0], event.touches[1]);
        gestureRef.current = {
          ...gestureRef.current,
          mode: 'pinch',
          startDist: dist || 1,
          startScale: transformRef.current.scale,
          lastMidX: mid.x,
          lastMidY: mid.y,
        };
        setIsInteracting(true);
      } else if (event.touches.length === 1 && transformRef.current.scale > MIN_SCALE) {
        event.preventDefault();
        gestureRef.current = {
          ...gestureRef.current,
          mode: 'pan',
          startX: event.touches[0].clientX,
          startY: event.touches[0].clientY,
          startTranslateX: transformRef.current.x,
          startTranslateY: transformRef.current.y,
        };
        setIsInteracting(true);
      }
    }

    function handleTouchMove(event) {
      if (event.touches.length === 2 && gestureRef.current.mode === 'pinch') {
        event.preventDefault();
        const dist = getTouchDistance(event.touches[0], event.touches[1]);
        const mid = getTouchMidpoint(event.touches[0], event.touches[1]);
        const prev = transformRef.current;
        const targetScale = clamp(
          gestureRef.current.startScale * (dist / gestureRef.current.startDist),
          MIN_SCALE,
          MAX_SCALE
        );

        const rect = stageEl.getBoundingClientRect();
        const focalX = mid.x - (rect.left + rect.width / 2);
        const focalY = mid.y - (rect.top + rect.height / 2);
        const ratio = targetScale / prev.scale;
        const deltaMidX = mid.x - gestureRef.current.lastMidX;
        const deltaMidY = mid.y - gestureRef.current.lastMidY;

        const nextX = focalX - (focalX - prev.x) * ratio + deltaMidX;
        const nextY = focalY - (focalY - prev.y) * ratio + deltaMidY;

        gestureRef.current.lastMidX = mid.x;
        gestureRef.current.lastMidY = mid.y;

        commitTransform(targetScale, nextX, nextY);
      } else if (
        event.touches.length === 1 &&
        gestureRef.current.mode === 'pan' &&
        transformRef.current.scale > MIN_SCALE
      ) {
        event.preventDefault();
        const dx = event.touches[0].clientX - gestureRef.current.startX;
        const dy = event.touches[0].clientY - gestureRef.current.startY;
        commitTransform(
          transformRef.current.scale,
          gestureRef.current.startTranslateX + dx,
          gestureRef.current.startTranslateY + dy
        );
      }
    }

    function handleTouchEnd(event) {
      if (event.touches.length === 1 && transformRef.current.scale > MIN_SCALE) {
        gestureRef.current = {
          ...gestureRef.current,
          mode: 'pan',
          startX: event.touches[0].clientX,
          startY: event.touches[0].clientY,
          startTranslateX: transformRef.current.x,
          startTranslateY: transformRef.current.y,
        };
      } else if (event.touches.length === 0) {
        gestureRef.current.mode = null;
        setIsInteracting(false);
      }
    }

    stageEl.addEventListener('touchstart', handleTouchStart, { passive: false });
    stageEl.addEventListener('touchmove', handleTouchMove, { passive: false });
    stageEl.addEventListener('touchend', handleTouchEnd);
    stageEl.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      stageEl.removeEventListener('touchstart', handleTouchStart);
      stageEl.removeEventListener('touchmove', handleTouchMove);
      stageEl.removeEventListener('touchend', handleTouchEnd);
      stageEl.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [activeIndex, commitTransform]);

  if (activeIndex === null || !images[activeIndex]) {
    return null;
  }

  const current = images[activeIndex];
  const prevIndex = (activeIndex - 1 + images.length) % images.length;
  const nextIndex = (activeIndex + 1) % images.length;
  const zoomPercent = Math.round(scale * 100);
  const isZoomed = scale > MIN_SCALE;

  function handlePointerDown(event) {
    if (event.pointerType !== 'mouse' || !isZoomed || event.button !== 0) {
      return;
    }
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    gestureRef.current = {
      ...gestureRef.current,
      mode: 'mouse-pan',
      startX: event.clientX,
      startY: event.clientY,
      startTranslateX: transformRef.current.x,
      startTranslateY: transformRef.current.y,
    };
    setIsInteracting(true);
  }

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse' || gestureRef.current.mode !== 'mouse-pan') {
      return;
    }
    const dx = event.clientX - gestureRef.current.startX;
    const dy = event.clientY - gestureRef.current.startY;
    commitTransform(
      transformRef.current.scale,
      gestureRef.current.startTranslateX + dx,
      gestureRef.current.startTranslateY + dy
    );
  }

  function handlePointerUp(event) {
    if (event.pointerType !== 'mouse' || gestureRef.current.mode !== 'mouse-pan') {
      return;
    }
    gestureRef.current.mode = null;
    setIsInteracting(false);
  }

  function handleDoubleClick(event) {
    if (isZoomed) {
      resetZoom();
    } else {
      zoomAtPoint(2, event.clientX, event.clientY);
    }
  }

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${activeIndex + 1} of ${images.length}: ${current.caption}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-topbar">
          <span className="lightbox-counter">
            {activeIndex + 1} / {images.length}
          </span>

          <div className="lightbox-zoom-controls" role="group" aria-label="Zoom controls">
            <button
              type="button"
              className="lightbox-btn lightbox-btn--icon"
              onClick={() => zoomAtPoint(scale - ZOOM_STEP)}
              disabled={scale <= MIN_SCALE}
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="lightbox-zoom-readout" aria-live="polite">
              {zoomPercent}%
            </span>
            <button
              type="button"
              className="lightbox-btn lightbox-btn--icon"
              onClick={() => zoomAtPoint(scale + ZOOM_STEP)}
              disabled={scale >= MAX_SCALE}
              aria-label="Zoom in"
            >
              +
            </button>
            {isZoomed ? (
              <button
                type="button"
                className="lightbox-btn lightbox-btn--reset"
                onClick={resetZoom}
                aria-label="Reset zoom to 100%"
              >
                Reset
              </button>
            ) : null}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-btn"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            Close
          </button>
        </div>

        <figure className="lightbox-figure">
          <div
            ref={stageRef}
            className={`lightbox-stage${isZoomed ? ' lightbox-stage--zoomed' : ''}${
              isInteracting ? ' lightbox-stage--interacting' : ''
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={handleDoubleClick}
          >
            <img
              ref={imgRef}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              draggable={false}
              className="lightbox-img"
              style={{
                transform: `translate3d(${translate.x}px, ${translate.y}px, 0) scale(${scale})`,
              }}
            />
          </div>
          <figcaption className="lightbox-caption">
            <span>{current.caption}</span>
            <span className="lightbox-hint">
              {isZoomed
                ? 'Drag to pan · Double-click or Reset to fit'
                : 'Scroll, pinch, or double-click to zoom'}
            </span>
          </figcaption>
        </figure>

        <div className="lightbox-controls">
          <button
            type="button"
            className="lightbox-btn"
            onClick={() => onSelect(prevIndex)}
            aria-label="Previous photo"
          >
            Previous
          </button>
          <button
            type="button"
            className="lightbox-btn"
            onClick={() => onSelect(nextIndex)}
            aria-label="Next photo"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
