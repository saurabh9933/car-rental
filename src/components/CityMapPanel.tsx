'use client'

import React from 'react'
import type { CityConfig, LocalityOption } from '@/lib/mobilityData'

interface CityMapPanelProps {
  city: CityConfig
  pickup: LocalityOption
  dropoff: LocalityOption
  distanceKm: number
  etaMins: number
  isTripActive: boolean
  tripProgressPct: number
  onSelectPickup: (loc: LocalityOption) => void
  onSelectDropoff: (loc: LocalityOption) => void
}

export function CityMapPanel({
  city,
  pickup,
  dropoff,
  distanceKm,
  etaMins,
  isTripActive,
  tripProgressPct,
  onSelectPickup,
  onSelectDropoff,
}: CityMapPanelProps) {
  const riderX = pickup.xPct + ((dropoff.xPct - pickup.xPct) * tripProgressPct) / 100
  const riderY = pickup.yPct + ((dropoff.yPct - pickup.yPct) * tripProgressPct) / 100

  const googleMapsDirUrl = `https://www.google.com/maps/dir/?api=1&origin=${pickup.lat},${pickup.lng}&destination=${dropoff.lat},${dropoff.lng}&travelmode=driving`

  return (
    <div className="map-card">
      <div className="map-header">
        <div>
          <span className="map-eyebrow">Google Maps Discovery & Geofence</span>
          <h3>{city.name} Live Service Zone</h3>
        </div>
        <div className="map-metrics">
          <span className="pill pill-emerald">{distanceKm} km</span>
          <span className="pill pill-slate">~{etaMins} min</span>
        </div>
      </div>

      <div className="map-canvas" role="region" aria-label={`${city.name} interactive service map`}>
        <svg viewBox="0 0 100 100" className="map-svg" preserveAspectRatio="none">
          <defs>
            <pattern id="roadGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#e2e8f0" strokeWidth="0.28" />
            </pattern>
            <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          <rect width="100" height="100" fill="#f8fafc" />
          <rect width="100" height="100" fill="url(#roadGrid)" />

          {/* Subtle park & water accents */}
          <ellipse cx="32" cy="72" rx="14" ry="8" fill="#e0f2fe" opacity="0.7" />
          <ellipse cx="78" cy="24" rx="12" ry="7" fill="#dcfce7" opacity="0.75" />

          {/* Major arterial road curves */}
          <path d="M 0 52 Q 45 40 100 58" fill="none" stroke="#cbd5e1" strokeWidth="1.4" />
          <path d="M 48 0 Q 56 50 42 100" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Geofenced service-area boundary polygon */}
          <polygon
            points="16,22 88,24 91,86 16,84"
            fill="rgba(16, 185, 129, 0.07)"
            stroke="#10b981"
            strokeWidth="0.65"
            strokeDasharray="2.2 1.4"
          />

          {/* Route line between pickup and dropoff */}
          <line
            x1={pickup.xPct}
            y1={pickup.yPct}
            x2={dropoff.xPct}
            y2={dropoff.yPct}
            stroke="url(#routeGrad)"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeDasharray="2.4 1.4"
          />

          {/* Live moving vehicle marker when trip is active */}
          {isTripActive && (
            <g transform={`translate(${riderX}, ${riderY})`}>
              <circle r="5" fill="#10b981" opacity="0.18" />
              <circle r="3.2" fill="#10b981" opacity="0.32" />
              <circle r="1.9" fill="#059669" stroke="#ffffff" strokeWidth="0.65" />
            </g>
          )}
        </svg>

        {/* Interactive Locality & Hub Pins */}
        {city.localities.map((loc) => {
          const isPickup = loc.id === pickup.id
          const isDropoff = loc.id === dropoff.id
          return (
            <button
              key={loc.id}
              type="button"
              className={`map-pin ${isPickup ? 'pin-pickup' : ''} ${isDropoff ? 'pin-dropoff' : ''} ${
                !loc.inServiceZone ? 'pin-outside' : ''
              }`}
              style={{ left: `${loc.xPct}%`, top: `${loc.yPct}%` }}
              onClick={() => (isPickup ? onSelectDropoff(loc) : onSelectPickup(loc))}
              title={`${loc.name} (${loc.area}) — Click to set as Pickup`}
            >
              <span className="pin-dot">{loc.isHub ? 'H' : '•'}</span>
              <span className="pin-label">
                {loc.name.split(' ')[0]}
                {isPickup ? ' • Start' : isDropoff ? ' • End' : ''}
              </span>
            </button>
          )
        })}

        <div className="map-legend">
          <span>
            <i className="dot dot-green" /> Geofence
          </span>
          <span>
            <i className="dot dot-dark" /> Route
          </span>
          <span>
            <i className="dot dot-amber" /> Outstation
          </span>
        </div>
      </div>

      <div className="route-strip">
        <div className="route-stop">
          <span className="stop-dot stop-green" />
          <div>
            <small>Pickup</small>
            <strong>{pickup.name}</strong>
          </div>
        </div>
        <div className="route-stop">
          <span className="stop-dot stop-dark" />
          <div>
            <small>Drop-off</small>
            <strong>{dropoff.name}</strong>
          </div>
        </div>
      </div>

      <div className="map-footer">
        <div className="cost-saver-note">
          <strong>Cost Control:</strong> Places session tokens + 350ms debounce + deep-link navigation.
        </div>
        <a href={googleMapsDirUrl} target="_blank" rel="noopener noreferrer" className="btn-map-ext">
          Google Maps ↗
        </a>
      </div>
    </div>
  )
}
