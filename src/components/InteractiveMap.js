import React, { useState, useRef, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { FiPlus, FiMinus, FiMapPin, FiExternalLink } from "react-icons/fi";

const DEFAULT_LAT = 22.3039;
const DEFAULT_LON = 70.8022;
const TILE_SIZE = 256;

const latLonToPixel = (lat, lon, zoom) => {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const x = ((lon + 180) / 360) * scale;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const y =
    (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
};

const InteractiveMap = () => {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 900, height: 400 });
  const [zoom, setZoom] = useState(12);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    window.addEventListener("resize", updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const centerWorld = latLonToPixel(DEFAULT_LAT, DEFAULT_LON, zoom);
  const viewCenterX = centerWorld.x - offset.x;
  const viewCenterY = centerWorld.y - offset.y;

  const topLeftX = viewCenterX - size.width / 2;
  const topLeftY = viewCenterY - size.height / 2;

  const maxTile = Math.pow(2, zoom);
  const startTileX = Math.floor(topLeftX / TILE_SIZE);
  const endTileX = Math.floor((topLeftX + size.width) / TILE_SIZE);
  const startTileY = Math.floor(topLeftY / TILE_SIZE);
  const endTileY = Math.floor((topLeftY + size.height) / TILE_SIZE);

  const tiles = [];
  for (let ty = startTileY; ty <= endTileY; ty++) {
    if (ty < 0 || ty >= maxTile) continue;
    for (let tx = startTileX; tx <= endTileX; tx++) {
      const wrappedX = ((tx % maxTile) + maxTile) % maxTile;
      const left = tx * TILE_SIZE - topLeftX;
      const top = ty * TILE_SIZE - topLeftY;
      tiles.push({
        key: `${zoom}-${tx}-${ty}`,
        url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${ty}.png`,
        left,
        top,
      });
    }
  }

  const pinLeft = centerWorld.x - topLeftX;
  const pinTop = centerWorld.y - topLeftY;

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    setOffset({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleZoom = (delta) => {
    setZoom((z) => {
      const next = Math.min(16, Math.max(10, z + delta));
      if (next !== z) {
        const factor = Math.pow(2, next - z);
        setOffset((o) => ({ x: o.x * factor, y: o.y * factor }));
      }
      return next;
    });
  };

  return (
    <MapBox
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="region"
      aria-label="KV Shops Location Map - Rajkot, Gujarat"
    >
      {/* Live OpenStreetMap Tile Layer (zero iframe bug!) */}
      <div className="tile-layer">
        {tiles.map((t) => (
          <img
            key={t.key}
            src={t.url}
            alt=""
            draggable={false}
            className="map-tile"
            style={{
              left: `${t.left}px`,
              top: `${t.top}px`,
              width: `${TILE_SIZE}px`,
              height: `${TILE_SIZE}px`,
            }}
          />
        ))}
      </div>

      {/* Centered Animated Pin */}
      <div
        className="pin-wrap"
        style={{ left: `${pinLeft}px`, top: `${pinTop}px` }}
      >
        <span className="pin-pulse" />
        <div className="pin-badge">
          <FiMapPin />
        </div>
        <span className="pin-label">KV Shops • Rajkot</span>
      </div>

      {/* Top-Left Store Info Pill */}
      <div className="info-chip" onPointerDown={(e) => e.stopPropagation()}>
        <strong>KV Shops HQ</strong>
        <span>Rajkot, Gujarat, India</span>
      </div>

      {/* Top-Right Zoom Controls */}
      <div className="zoom-controls" onPointerDown={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => handleZoom(1)}
          aria-label="Zoom in"
          disabled={zoom >= 16}
        >
          <FiPlus />
        </button>
        <button
          type="button"
          onClick={() => handleZoom(-1)}
          aria-label="Zoom out"
          disabled={zoom <= 10}
        >
          <FiMinus />
        </button>
      </div>

      {/* Bottom-Left OSM Attribution */}
      <a
        className="osm-attr"
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        onPointerDown={(e) => e.stopPropagation()}
      >
        © OpenStreetMap
      </a>

      {/* Bottom-Right Open in Google Maps CTA */}
      <a
        href="https://maps.google.com/?q=Rajkot,+Gujarat,+India"
        target="_blank"
        rel="noopener noreferrer"
        className="open-map-pill"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <span>Open in Google Maps</span>
        <FiExternalLink />
      </a>
    </MapBox>
  );
};

const pulse = keyframes`
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0.75;
  }
  100% {
    transform: translate(-50%, -50%) scale(2.1);
    opacity: 0;
  }
`;

const MapBox = styled.div`
  position: relative;
  width: 100%;
  height: 42rem;
  border-radius: 2.4rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #e2e8f0;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06);
  touch-action: none;
  user-select: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  .tile-layer {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .map-tile {
    position: absolute;
    display: block;
    max-width: none !important;
    pointer-events: none;
    user-select: none;
  }

  .pin-wrap {
    position: absolute;
    transform: translate(-50%, -100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;
    z-index: 3;
  }

  .pin-pulse {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 3.4rem;
    height: 3.4rem;
    border-radius: 50%;
    background: rgba(14, 165, 233, 0.45);
    animation: ${pulse} 2s ease-out infinite;
  }

  .pin-badge {
    position: relative;
    width: 4.2rem;
    height: 4.2rem;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    background: ${({ theme }) => theme.colors.gradient};
    border: 3px solid #ffffff;
    box-shadow: 0 8px 20px rgba(11, 31, 58, 0.28);
    display: grid;
    place-items: center;

    svg {
      transform: rotate(45deg);
      color: #ffffff;
      font-size: 1.9rem;
    }
  }

  .pin-label {
    margin-top: 0.6rem;
    background: rgba(11, 31, 58, 0.92);
    color: #ffffff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.2rem;
    font-weight: 700;
    padding: 0.35rem 1rem;
    border-radius: 999px;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(11, 31, 58, 0.25);
  }

  .info-chip {
    position: absolute;
    top: 1.6rem;
    left: 1.6rem;
    z-index: 4;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid #e2e8f0;
    border-radius: 1.4rem;
    padding: 1rem 1.5rem;
    box-shadow: 0 6px 20px rgba(11, 31, 58, 0.12);
    cursor: default;

    strong {
      display: block;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.4rem;
      font-weight: 800;
      color: ${({ theme }) => theme.colors.navy};
      line-height: 1.2;
    }

    span {
      font-size: 1.2rem;
      color: ${({ theme }) => theme.colors.muted};
    }
  }

  .zoom-controls {
    position: absolute;
    top: 1.6rem;
    right: 1.6rem;
    z-index: 4;
    display: flex;
    flex-direction: column;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid #e2e8f0;
    border-radius: 1.2rem;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(11, 31, 58, 0.12);

    button {
      width: 3.8rem;
      height: 3.8rem;
      border: none;
      background: transparent;
      color: ${({ theme }) => theme.colors.navy};
      font-size: 1.8rem;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: background 0.15s ease;

      &:first-child {
        border-bottom: 1px solid #e2e8f0;
      }

      &:hover:not(:disabled) {
        background: #f0f9ff;
        color: ${({ theme }) => theme.colors.primary};
      }

      &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
    }
  }

  .osm-attr {
    position: absolute;
    left: 1.2rem;
    bottom: 1rem;
    z-index: 4;
    font-size: 1.08rem;
    font-weight: 600;
    color: #334155;
    background: rgba(255, 255, 255, 0.85);
    padding: 0.25rem 0.7rem;
    border-radius: 0.5rem;
    text-decoration: none;
  }

  .open-map-pill {
    position: absolute;
    right: 1.4rem;
    bottom: 1.4rem;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.8rem 1.4rem;
    border-radius: 999px;
    background: rgba(11, 31, 58, 0.92);
    color: #ffffff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.25rem;
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 6px 18px rgba(11, 31, 58, 0.28);
    backdrop-filter: blur(8px);
    transition: transform 0.2s ease, background 0.2s ease;

    &:hover {
      background: ${({ theme }) => theme.colors.primary};
      transform: translateY(-2px);
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    height: 36rem;
    border-radius: 2rem;
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    height: 30rem;
    border-radius: 1.8rem;

    .info-chip {
      top: 1.2rem;
      left: 1.2rem;
      padding: 0.75rem 1.1rem;

      strong {
        font-size: 1.25rem;
      }

      span {
        font-size: 1.1rem;
      }
    }

    .zoom-controls {
      top: 1.2rem;
      right: 1.2rem;

      button {
        width: 3.4rem;
        height: 3.4rem;
        font-size: 1.6rem;
      }
    }

    .open-map-pill {
      right: 1rem;
      bottom: 1rem;
      font-size: 1.15rem;
      padding: 0.65rem 1.15rem;
    }
  }
`;

export default InteractiveMap;
