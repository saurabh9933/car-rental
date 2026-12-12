'use client'

import React, { useEffect, useMemo, useState } from 'react'
import {
  CITIES,
  INITIAL_BOOKINGS,
  TRANSLATIONS,
  VEHICLES,
  haversineKm,
  type BookingRecord,
  type CityId,
  type LanguageCode,
  type LocalityOption,
  type PackageType,
  type PaymentMethod,
  type RentalMode,
  type VehicleCategory,
  type VehicleItem,
} from '@/lib/mobilityData'
import { CityMapPanel } from './CityMapPanel'

type RoleTab = 'rider' | 'partner' | 'admin'

function VehicleIcon({ category, fuelType }: { category: VehicleCategory; fuelType: string }) {
  const isEv = fuelType === 'Electric'
  if (category === 'bike') {
    return (
      <div className={`veh-icon-box ${isEv ? 'veh-ev' : 'veh-bike'}`} aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5.5" cy="17.5" r="3" />
          <circle cx="18.5" cy="17.5" r="3" />
          <path d="M8.5 17.5h5l2.5-6.5h-4l-1.5 3" />
          <path d="M14 7h3l1.5 4" />
        </svg>
      </div>
    )
  }
  return (
    <div className="veh-icon-box veh-car" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13l1.8-5.2A2 2 0 0 1 8.7 6.5h6.6a2 2 0 0 1 1.9 1.3L19 13" />
        <rect x="3" y="13" width="18" height="5" rx="1.5" />
        <circle cx="7" cy="18" r="1.5" />
        <circle cx="17" cy="18" r="1.5" />
      </svg>
    </div>
  )
}

const LAUNCH_CHECKLIST_ITEMS = [
  'State RTO permits verified (Rent-a-Bike / Rent-a-Cab / Yellow-plate)',
  'Commercial vehicle insurance & DPDP-compliant rental agreement signed',
  'Google Maps Platform billing, API key restrictions & daily quotas set',
  'Places Autocomplete session tokens + list-first cost controls enabled',
  'Razorpay/Cashfree UPI Intent + 20% cash-advance flow tested',
  'DigiLocker / Aadhaar + DL KYC verification & 4-corner handover checklist live',
  'Low-bandwidth 3G/offline booking pass & 24x7 SOS escalation tested',
]

export function MobilityPlatformApp() {
  const [roleTab, setRoleTab] = useState<RoleTab>('admin')
  const [adminSearch, setAdminSearch] = useState('')
  const [lang, setLang] = useState<LanguageCode>('en')
  const [cityId, setCityId] = useState<CityId>('bengaluru')
  const [lowBandwidthMode, setLowBandwidthMode] = useState(false)

  // Rider booking state
  const [rentalMode, setRentalMode] = useState<RentalMode>('pick_drop')
  const [categoryFilter, setCategoryFilter] = useState<VehicleCategory | 'all'>('all')
  const [packageType, setPackageType] = useState<PackageType>('quick_drop')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi')
  const [promoCode, setPromoCode] = useState('')
  const [riderName, setRiderName] = useState('Rohan Verma')
  const [riderPhone, setRiderPhone] = useState('+91 98450 22910')
  const [kycVerified, setKycVerified] = useState(true)
  const [liveShareConsent, setLiveShareConsent] = useState(true)

  const city = useMemo(() => CITIES.find((c) => c.id === cityId) ?? CITIES[0], [cityId])
  const [pickup, setPickup] = useState<LocalityOption>(city.localities[0])
  const [dropoff, setDropoff] = useState<LocalityOption>(city.localities[1])
  const [pickupQuery, setPickupQuery] = useState(city.localities[0].name)
  const [dropoffQuery, setDropoffQuery] = useState(city.localities[1].name)
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false)
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false)

  // Fleet & Bookings state
  const [vehicles, setVehicles] = useState<VehicleItem[]>(VEHICLES)
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS)
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id)
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null)
  const [tripProgressPct, setTripProgressPct] = useState(35)
  const [sosTriggered, setSosTriggered] = useState(false)
  const [checklist, setChecklist] = useState<boolean[]>(LAUNCH_CHECKLIST_ITEMS.map((_, idx) => idx < 5))

  const t = TRANSLATIONS[lang]

  // Sync pickup/dropoff when city changes
  useEffect(() => {
    const nextCity = CITIES.find((c) => c.id === cityId) ?? CITIES[0]
    setPickup(nextCity.localities[0])
    setDropoff(nextCity.localities[1] ?? nextCity.localities[0])
    setPickupQuery(nextCity.localities[0].name)
    setDropoffQuery((nextCity.localities[1] ?? nextCity.localities[0]).name)
  }, [cityId])

  // Animate active trip marker
  useEffect(() => {
    if (!activeBookingId) return
    const timer = setInterval(() => {
      setTripProgressPct((prev) => (prev >= 95 ? 15 : prev + 8))
    }, 1800)
    return () => clearInterval(timer)
  }, [activeBookingId])

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      if (v.city !== cityId) return false
      if (v.rentalMode !== rentalMode) return false
      if (categoryFilter !== 'all' && v.category !== categoryFilter) return false
      return true
    })
  }, [vehicles, cityId, rentalMode, categoryFilter])

  const selectedVehicle = useMemo(() => {
    return filteredVehicles.find((v) => v.id === selectedVehicleId) ?? filteredVehicles[0] ?? null
  }, [filteredVehicles, selectedVehicleId])

  const distanceKm = useMemo(
    () => haversineKm(pickup.lat, pickup.lng, dropoff.lat, dropoff.lng),
    [pickup, dropoff],
  )
  const etaMins = useMemo(() => Math.max(12, Math.round(distanceKm * 2.6)), [distanceKm])

  const pricing = useMemo(() => {
    if (!selectedVehicle) {
      return { baseFare: 0, convenienceFee: 0, discount: 0, deposit: 0, total: 0, upfront: 0, commission: 0 }
    }
    const baseFare =
      packageType === 'quick_drop'
        ? (selectedVehicle.quickDropBaseInr ?? 39) + Math.round(distanceKm * (selectedVehicle.perKmInr ?? 12))
        : packageType === 'express_1h'
          ? Math.max(99, Math.round(selectedVehicle.hourly4hInr * 0.45))
          : packageType === 'hourly_4h'
            ? selectedVehicle.hourly4hInr
            : packageType === 'daily_24h'
              ? selectedVehicle.daily24hInr
              : selectedVehicle.weekly7dInr
    const convenienceFee = packageType === 'quick_drop' ? 15 : 29
    const discount = promoCode.trim().toUpperCase() === 'FIRST100' ? 100 : 0
    const deposit = 0
    const total = Math.max(0, baseFare + convenienceFee - discount + deposit)
    const upfront = paymentMethod === 'upi' ? total : Math.round((baseFare + convenienceFee - discount) * 0.2)
    const commissionRate = 0.15
    const commission = Math.round(baseFare * commissionRate)
    return { baseFare, convenienceFee, discount, deposit, total, upfront, commission }
  }, [selectedVehicle, packageType, promoCode, paymentMethod, distanceKm])

  const outsideZoneWarning = !pickup.inServiceZone || !dropoff.inServiceZone
  const activeBooking = bookings.find((b) => b.id === activeBookingId) ?? null

  const pickupMatches = city.localities.filter(
    (l) =>
      l.name.toLowerCase().includes(pickupQuery.toLowerCase()) ||
      l.area.toLowerCase().includes(pickupQuery.toLowerCase()),
  )
  const dropoffMatches = city.localities.filter(
    (l) =>
      l.name.toLowerCase().includes(dropoffQuery.toLowerCase()) ||
      l.area.toLowerCase().includes(dropoffQuery.toLowerCase()),
  )

  function handleConfirmBooking(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedVehicle) return
    const newId = `b-${Date.now()}`
    const newBooking: BookingRecord = {
      id: newId,
      bookingCode: `CR-${Math.floor(1000 + Math.random() * 9000)}`,
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      plateNumber: selectedVehicle.plateNumber,
      driverName: selectedVehicle.driverName,
      driverPhone: selectedVehicle.driverPhone,
      driverRating: selectedVehicle.driverRating,
      category: selectedVehicle.category,
      rentalMode: selectedVehicle.rentalMode,
      city: cityId,
      riderName: riderName || 'Guest Rider',
      riderPhone: riderPhone || '+91 98000 00000',
      pickupName: pickup.name,
      dropoffName: dropoff.name,
      distanceKm,
      etaMins,
      packageType,
      driverPreference: 'men',
      paymentMethod,
      baseFareInr: pricing.baseFare,
      convenienceFeeInr: pricing.convenienceFee,
      discountInr: pricing.discount,
      depositInr: pricing.deposit,
      totalPayableInr: pricing.total,
      upfrontPayableInr: pricing.upfront,
      commissionInr: pricing.commission,
      status: 'pending',
      liveShareConsent,
      handoverPhotosDone: false,
      createdAt: 'Just now',
    }
    setBookings((prev) => [newBooking, ...prev])
    setActiveBookingId(newId)
    setTripProgressPct(18)
  }

  function updateBookingStatus(id: string, status: BookingRecord['status'], handoverPhotosDone?: boolean) {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              handoverPhotosDone: handoverPhotosDone ?? b.handoverPhotosDone,
            }
          : b,
      ),
    )
  }

  function toggleVehicleKyc(id: string) {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, kycVerified: !v.kycVerified } : v)))
  }

  function cycleDriverStatus(id: string) {
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v
        const next: VehicleItem['driverStatus'] =
          v.driverStatus === 'Available' ? 'On Trip' : v.driverStatus === 'On Trip' ? 'Offline' : 'Available'
        return { ...v, driverStatus: next }
      }),
    )
  }

  const adminQuery = adminSearch.trim().toLowerCase()
  const adminBookings = useMemo(() => {
    if (!adminQuery) return bookings
    return bookings.filter(
      (b) =>
        b.bookingCode.toLowerCase().includes(adminQuery) ||
        b.riderName.toLowerCase().includes(adminQuery) ||
        b.riderPhone.toLowerCase().includes(adminQuery) ||
        b.driverName.toLowerCase().includes(adminQuery) ||
        b.vehicleName.toLowerCase().includes(adminQuery) ||
        b.plateNumber.toLowerCase().includes(adminQuery),
    )
  }, [bookings, adminQuery])

  const adminVehicles = useMemo(() => {
    if (!adminQuery) return vehicles
    return vehicles.filter(
      (v) =>
        v.driverName.toLowerCase().includes(adminQuery) ||
        v.driverPhone.toLowerCase().includes(adminQuery) ||
        v.name.toLowerCase().includes(adminQuery) ||
        v.plateNumber.toLowerCase().includes(adminQuery) ||
        v.city.toLowerCase().includes(adminQuery),
    )
  }, [vehicles, adminQuery])

  const adminMetrics = useMemo(() => {
    const activeTrips = bookings.filter((b) => b.status === 'active' || b.status === 'accepted').length
    const gmv = bookings.reduce((sum, b) => sum + b.baseFareInr + b.convenienceFeeInr, 0)
    const totalCommission = bookings.reduce((sum, b) => sum + b.commissionInr, 0)
    return {
      totalBookings: bookings.length,
      activeTrips,
      gmv,
      totalCommission,
      verifiedFleet: vehicles.filter((v) => v.kycVerified).length,
    }
  }, [bookings, vehicles])

  return (
    <div className="app-shell">
      {/* Top Navigation Bar */}
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-logo">CR</div>
          <div>
            <div className="brand-title">
              ChaloRide <span className="badge-india">INDIA</span>
            </div>
            <p className="brand-sub">{t.brandTagline}</p>
          </div>
        </div>

        <div className="topbar-controls">
          <select
            aria-label="Select City"
            className="select-pill"
            value={cityId}
            onChange={(e) => setCityId(e.target.value as CityId)}
          >
            {CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.badge})
              </option>
            ))}
          </select>

          <select
            aria-label="Select Language"
            className="select-pill"
            value={lang}
            onChange={(e) => setLang(e.target.value as LanguageCode)}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>

          <button
            type="button"
            className={`toggle-chip ${lowBandwidthMode ? 'chip-active' : ''}`}
            onClick={() => setLowBandwidthMode((v) => !v)}
            title="Switch between interactive map and low-bandwidth list mode to save data & Maps API cost"
          >
            {lowBandwidthMode ? 'Lite Mode (Maps Saved)' : 'Interactive Map'}
          </button>

          <button
            type="button"
            className="btn-sos"
            onClick={() => setSosTriggered(true)}
          >
            {t.sosLabel}
          </button>
        </div>
      </header>

      {/* Role Switcher */}
      <nav className="role-tabs" aria-label="Platform Views">
        <button
          type="button"
          className={`role-tab ${roleTab === 'rider' ? 'active' : ''}`}
          onClick={() => setRoleTab('rider')}
        >
          1. {t.riderTab}
        </button>
        <button
          type="button"
          className={`role-tab ${roleTab === 'partner' ? 'active' : ''}`}
          onClick={() => setRoleTab('partner')}
        >
          2. {t.partnerTab} ({bookings.filter((b) => b.status === 'pending').length} new)
        </button>
        <button
          type="button"
          className={`role-tab ${roleTab === 'admin' ? 'active' : ''}`}
          onClick={() => setRoleTab('admin')}
        >
          3. {t.adminTab}
        </button>
      </nav>

      {/* City Regulatory & Ops Banner */}
      <div className="city-banner">
        <span>
          <strong>{city.name}</strong> ({city.tier}) • {city.rtoNote}
        </span>
        <span>Est. Cash Share: {city.cashPreferencePct}% • UPI Preferred</span>
      </div>

      {/* SOS Alert Banner */}
      {sosTriggered && (
        <div className="sos-banner" role="alert">
          <div>
            <strong>24x7 Trust & Safety Desk Activated:</strong> Live GPS coordinates shared with ChaloRide Safety Team & emergency contact. Helpline: <code>1800-XXX-CHALO</code>
          </div>
          <button type="button" className="btn-small" onClick={() => setSosTriggered(false)}>
            Dismiss
          </button>
        </div>
      )}

      {/* VIEW 1: RIDER APP */}
      {roleTab === 'rider' && (
        <main className="grid-main">
          <section className="panel">
            {/* Mode Toggle: Pick & Drop vs With Driver */}
            <div className="segmented-control">
              <button
                type="button"
                className={rentalMode === 'pick_drop' ? 'seg-active' : ''}
                onClick={() => {
                  setRentalMode('pick_drop')
                  setPackageType('quick_drop')
                }}
              >
                {t.pickDrop} (Short Time)
              </button>
              <button
                type="button"
                className={rentalMode === 'with_driver' ? 'seg-active' : ''}
                onClick={() => {
                  setRentalMode('with_driver')
                  if (packageType === 'quick_drop' || packageType === 'express_1h') setPackageType('hourly_4h')
                }}
              >
                {t.withDriver} (Hourly / Outstation)
              </button>
            </div>

            {rentalMode === 'pick_drop' && (
              <div className="pref-box">
                <span className="pref-label" style={{ marginBottom: 0 }}>
                  Short-Time Pick & Drop • Verified Men Drivers Available All-Time (24×7)
                </span>
              </div>
            )}

            {/* Category Filter */}
            <div className="filter-row">
              <button
                type="button"
                className={`chip ${categoryFilter === 'all' ? 'chip-selected' : ''}`}
                onClick={() => setCategoryFilter('all')}
              >
                All Vehicles
              </button>
              <button
                type="button"
                className={`chip ${categoryFilter === 'bike' ? 'chip-selected' : ''}`}
                onClick={() => setCategoryFilter('bike')}
              >
                Scooters & Bikes
              </button>
              <button
                type="button"
                className={`chip ${categoryFilter === 'car' ? 'chip-selected' : ''}`}
                onClick={() => setCategoryFilter('car')}
              >
                Cars & MPVs
              </button>
            </div>

            {/* Pickup & Dropoff Autocomplete */}
            <div className="location-inputs">
              <div className="autocomplete-wrap">
                <label>{t.pickupLabel}</label>
                <input
                  type="text"
                  value={pickupQuery}
                  onFocus={() => setShowPickupSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowPickupSuggestions(false), 150)}
                  onChange={(e) => {
                    setPickupQuery(e.target.value)
                    setShowPickupSuggestions(true)
                  }}
                  placeholder="Search hub, metro, or locality..."
                />
                {showPickupSuggestions && (
                  <ul className="suggestions-list">
                    {pickupMatches.map((loc) => (
                      <li key={loc.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setPickup(loc)
                            setPickupQuery(loc.name)
                            setShowPickupSuggestions(false)
                          }}
                        >
                          <span>{loc.name}</span>
                          <small>{loc.area}</small>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="autocomplete-wrap">
                <label>{t.dropoffLabel}</label>
                <input
                  type="text"
                  value={dropoffQuery}
                  onFocus={() => setShowDropoffSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowDropoffSuggestions(false), 150)}
                  onChange={(e) => {
                    setDropoffQuery(e.target.value)
                    setShowDropoffSuggestions(true)
                  }}
                  placeholder="Enter destination..."
                />
                {showDropoffSuggestions && (
                  <ul className="suggestions-list">
                    {dropoffMatches.map((loc) => (
                      <li key={loc.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setDropoff(loc)
                            setDropoffQuery(loc.name)
                            setShowDropoffSuggestions(false)
                          }}
                        >
                          <span>{loc.name}</span>
                          <small>{loc.area}</small>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {outsideZoneWarning && (
              <div className="warning-box">
                <strong>Geofence Alert:</strong> Selected point is outside the {city.name} self-drive zone. Switch to <em>With Driver</em> or pick an in-zone hub.
              </div>
            )}

            {/* Available Vehicles */}
            <h3 className="section-heading">Available in {city.name}</h3>
            <div className="vehicle-list">
              {filteredVehicles.length === 0 ? (
                <div className="empty-state">
                  No vehicles match this filter in {city.name}. Try switching to <strong>All Vehicles</strong> or another mode.
                </div>
              ) : (
                filteredVehicles.map((v) => {
                  const active = selectedVehicle?.id === v.id
                  const displayPrice =
                    packageType === 'quick_drop'
                      ? (v.quickDropBaseInr ?? 39) + Math.round(distanceKm * (v.perKmInr ?? 12))
                      : packageType === 'express_1h'
                        ? Math.max(99, Math.round(v.hourly4hInr * 0.45))
                        : packageType === 'hourly_4h'
                          ? v.hourly4hInr
                          : packageType === 'daily_24h'
                            ? v.daily24hInr
                            : v.weekly7dInr
                  return (
                    <button
                      key={v.id}
                      type="button"
                      className={`vehicle-card ${active ? 'vehicle-selected' : ''}`}
                      onClick={() => setSelectedVehicleId(v.id)}
                    >
                      <div className="vehicle-left">
                        <VehicleIcon category={v.category} fuelType={v.fuelType} />
                        <div className="vehicle-main">
                          <div className="vehicle-title-row">
                            <strong>{v.name}</strong>
                            <span className="rating-badge">★ {v.rating}</span>
                          </div>
                          <p className="vehicle-sub">{v.subtitle}</p>
                          <div className="vehicle-tags">
                            <span>{v.hubName}</span>
                            <span>{v.fuelType}</span>
                            <span>{v.plateType}</span>
                          </div>
                        </div>
                      </div>
                      <div className="vehicle-price">
                        <strong>₹{displayPrice}</strong>
                        <small>
                          {packageType === 'quick_drop'
                            ? '/ quick drop'
                            : packageType === 'express_1h'
                              ? '/ 1 hr'
                              : packageType === 'hourly_4h'
                                ? '/ 4 hrs'
                                : packageType === 'daily_24h'
                                  ? '/ 24 hrs'
                                  : '/ 7 days'}
                        </small>
                      </div>
                    </button>
                  )
                })
              )}
            </div>

            {/* Booking & Payment Form */}
            {selectedVehicle && (
              <form className="checkout-box" onSubmit={handleConfirmBooking}>
                {rentalMode === 'pick_drop' ? (
                  <div className="package-row" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                    <button
                      type="button"
                      className={packageType === 'quick_drop' ? 'pkg-active' : ''}
                      onClick={() => setPackageType('quick_drop')}
                    >
                      Quick Drop (15–45m)
                    </button>
                    <button
                      type="button"
                      className={packageType === 'express_1h' ? 'pkg-active' : ''}
                      onClick={() => setPackageType('express_1h')}
                    >
                      1 Hr Express (Wait & Return)
                    </button>
                  </div>
                ) : (
                  <div className="package-row">
                    <button
                      type="button"
                      className={packageType === 'hourly_4h' ? 'pkg-active' : ''}
                      onClick={() => setPackageType('hourly_4h')}
                    >
                      4 Hrs
                    </button>
                    <button
                      type="button"
                      className={packageType === 'daily_24h' ? 'pkg-active' : ''}
                      onClick={() => setPackageType('daily_24h')}
                    >
                      24 Hrs (Best)
                    </button>
                    <button
                      type="button"
                      className={packageType === 'weekly_7d' ? 'pkg-active' : ''}
                      onClick={() => setPackageType('weekly_7d')}
                    >
                      7 Days
                    </button>
                  </div>
                )}

                <div className="two-col">
                  <div>
                    <label>Rider Name</label>
                    <input value={riderName} onChange={(e) => setRiderName(e.target.value)} required />
                  </div>
                  <div>
                    <label>Mobile (+91)</label>
                    <input value={riderPhone} onChange={(e) => setRiderPhone(e.target.value)} required />
                  </div>
                </div>

                <div className="two-col">
                  <div>
                    <label>Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    >
                      <option value="upi">{t.upiLabel}</option>
                      <option value="cash">{t.cashLabel}</option>
                    </select>
                  </div>
                  <div>
                    <label>Promo Code (try FIRST100)</label>
                    <input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="FIRST100"
                    />
                  </div>
                </div>

                <div className="consent-row">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={kycVerified}
                      onChange={(e) => setKycVerified(e.target.checked)}
                    />
                    <span>{t.kycVerified} (DigiLocker)</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={liveShareConsent}
                      onChange={(e) => setLiveShareConsent(e.target.checked)}
                    />
                    <span>Consent to live trip sharing link</span>
                  </label>
                </div>

                <div className="fare-summary">
                  <div>
                    <span>Package Fare</span>
                    <span>₹{pricing.baseFare}</span>
                  </div>
                  <div>
                    <span>Platform & Convenience Fee</span>
                    <span>₹{pricing.convenienceFee}</span>
                  </div>
                  {pricing.discount > 0 && (
                    <div className="fare-discount">
                      <span>Promo Discount</span>
                      <span>-₹{pricing.discount}</span>
                    </div>
                  )}
                  {pricing.deposit > 0 && (
                    <div>
                      <span>Refundable Security Deposit</span>
                      <span>₹{pricing.deposit}</span>
                    </div>
                  )}
                  <div className="fare-total">
                    <strong>Pay Now ({paymentMethod === 'upi' ? 'Full UPI' : '20% UPI Advance'})</strong>
                    <strong>₹{pricing.upfront}</strong>
                  </div>
                </div>

                <button type="submit" className="btn-primary">
                  {t.bookNow} • ₹{pricing.upfront}
                </button>
              </form>
            )}
          </section>

          {/* Right Column: Map + Active Trip Tracking */}
          <aside className="side-column">
            {!lowBandwidthMode ? (
              <CityMapPanel
                city={city}
                pickup={pickup}
                dropoff={dropoff}
                distanceKm={distanceKm}
                etaMins={etaMins}
                isTripActive={Boolean(activeBooking && activeBooking.status !== 'cancelled')}
                tripProgressPct={tripProgressPct}
                onSelectPickup={(loc) => {
                  setPickup(loc)
                  setPickupQuery(loc.name)
                }}
                onSelectDropoff={(loc) => {
                  setDropoff(loc)
                  setDropoffQuery(loc.name)
                }}
              />
            ) : (
              <div className="lite-card">
                <span className="map-eyebrow">Low-Bandwidth / 3G Mode</span>
                <h3>{city.name} Offline-Ready Route</h3>
                <p>
                  <strong>Pickup:</strong> {pickup.name}
                </p>
                <p>
                  <strong>Drop-off:</strong> {dropoff.name}
                </p>
                <p>
                  <strong>Est. Distance:</strong> {distanceKm} km (~{etaMins} mins)
                </p>
                <p className="cost-saver-note">
                  Interactive map disabled to save mobile data & Google Maps API load costs.
                </p>
              </div>
            )}

            {/* Live Booking Pass & Consent-Based Tracking */}
            {activeBooking && (
              <div className="trip-pass-card">
                <div className="trip-pass-head">
                  <div>
                    <span className="pill pill-emerald">{activeBooking.bookingCode}</span>
                    <h4>{activeBooking.vehicleName}</h4>
                  </div>
                  <span className="status-badge">{activeBooking.status.toUpperCase()}</span>
                </div>
                <p className="trip-route">
                  {activeBooking.pickupName} → {activeBooking.dropoffName}
                </p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${tripProgressPct}%` }} />
                </div>
                <div className="trip-pass-actions">
                  {activeBooking.liveShareConsent ? (
                    <span className="share-pill">Live Share Link Active: chaloride.in/t/{activeBooking.bookingCode}</span>
                  ) : (
                    <span className="share-pill muted">Live location sharing off (no consent)</span>
                  )}
                  <button
                    type="button"
                    className="btn-small"
                    onClick={() => updateBookingStatus(activeBooking.id, 'cancelled')}
                  >
                    Cancel Ride
                  </button>
                </div>
              </div>
            )}
          </aside>
        </main>
      )}

      {/* VIEW 2: PARTNER / DRIVER APP */}
      {roleTab === 'partner' && (
        <main className="partner-grid">
          <section className="panel">
            <h2 className="panel-title">Partner & Driver Dispatch Queue</h2>
            <p className="panel-sub">
              Accept bookings, complete the mandatory 4-corner photo handover checklist, and launch turn-by-turn Google Maps navigation.
            </p>

            <div className="booking-queue">
              {bookings.map((b) => {
                const navUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.dropoffName + ', ' + b.city)}`
                return (
                  <div key={b.id} className="queue-card">
                    <div className="queue-top">
                      <div>
                        <span className="pill pill-slate">{b.bookingCode}</span>{' '}
                        <strong>{b.vehicleName}</strong>
                      </div>
                      <span className="status-badge">{b.status}</span>
                    </div>
                    <p className="queue-meta">
                      Rider: {b.riderName} ({b.riderPhone}) • {b.pickupName} → {b.dropoffName} ({b.distanceKm} km) • Men Driver
                    </p>
                    <p className="queue-money">
                      Fare: ₹{b.baseFareInr} • Platform Commission: ₹{b.commissionInr} •{' '}
                      <strong>Partner Net: ₹{b.baseFareInr - b.commissionInr}</strong> ({b.paymentMethod.toUpperCase()})
                    </p>
                    <div className="queue-actions">
                      {b.status === 'pending' && (
                        <>
                          <button
                            type="button"
                            className="btn-small btn-emerald"
                            onClick={() => updateBookingStatus(b.id, 'accepted')}
                          >
                            Accept Booking
                          </button>
                          <button
                            type="button"
                            className="btn-small btn-danger"
                            onClick={() => updateBookingStatus(b.id, 'cancelled')}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {b.status === 'accepted' && (
                        <button
                          type="button"
                          className="btn-small btn-emerald"
                          onClick={() => updateBookingStatus(b.id, 'active', true)}
                        >
                          Complete 4-Corner Photo Check & Start Trip
                        </button>
                      )}
                      {b.status === 'active' && (
                        <button
                          type="button"
                          className="btn-small"
                          onClick={() => updateBookingStatus(b.id, 'completed')}
                        >
                          End Trip & Settle
                        </button>
                      )}
                      <a href={navUrl} target="_blank" rel="noopener noreferrer" className="btn-link">
                        Navigate (Google Maps) ↗
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </main>
      )}

      {/* VIEW 3: ADMIN OPS DASHBOARD */}
      {roleTab === 'admin' && (
        <main className="admin-grid">
          <section className="kpi-row">
            <div className="kpi-card">
              <span>Total Bookings</span>
              <strong>{adminMetrics.totalBookings}</strong>
            </div>
            <div className="kpi-card">
              <span>Active / Accepted</span>
              <strong>{adminMetrics.activeTrips}</strong>
            </div>
            <div className="kpi-card">
              <span>Gross Booking Value</span>
              <strong>₹{adminMetrics.gmv}</strong>
            </div>
            <div className="kpi-card">
              <span>Platform Commission</span>
              <strong>₹{adminMetrics.totalCommission}</strong>
            </div>
            <div className="kpi-card">
              <span>KYC Verified Fleet</span>
              <strong>
                {adminMetrics.verifiedFleet}/{vehicles.length}
              </strong>
            </div>
          </section>

          {/* Search Filter */}
          <div className="panel admin-search-bar">
            <div>
              <h2 className="panel-title">Admin Control Center — Drivers, Vehicles & Customers</h2>
              <p className="panel-sub" style={{ marginBottom: 0 }}>
                Full visibility into who is driving which vehicle, driver ratings & behaviour, and customer trip details.
              </p>
            </div>
            <input
              type="text"
              className="admin-search-input"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder="Search customer, driver, phone, vehicle, or plate..."
            />
          </div>

          {/* Table 1: Customer Details & Assigned Driver */}
          <section className="panel" style={{ marginTop: 16 }}>
            <h2 className="panel-title">Customer Bookings & Assigned Drivers ({adminBookings.length})</h2>
            <p className="panel-sub">Who booked, route, payment, and which driver & vehicle is assigned.</p>
            <div className="table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Booking</th>
                    <th>Customer Details</th>
                    <th>Route & Mode</th>
                    <th>Assigned Driver</th>
                    <th>Vehicle & Plate</th>
                    <th>Fare & Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {adminBookings.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>{b.bookingCode}</strong>
                        <small>{b.createdAt}</small>
                      </td>
                      <td>
                        <strong>{b.riderName}</strong>
                        <small>{b.riderPhone}</small>
                        <span className="pill pill-emerald" style={{ fontSize: 10 }}>KYC Verified</span>
                      </td>
                      <td>
                        <strong>{b.pickupName}</strong>
                        <small>→ {b.dropoffName} ({b.distanceKm} km)</small>
                      </td>
                      <td>
                        <strong>{b.driverName}</strong>
                        <small>{b.driverPhone}</small>
                        <small>★ {b.driverRating} • Men Driver</small>
                      </td>
                      <td>
                        <strong>{b.vehicleName}</strong>
                        <small>{b.plateNumber}</small>
                      </td>
                      <td>
                        <strong>₹{b.totalPayableInr}</strong>
                        <small>{b.paymentMethod.toUpperCase()} (Comm: ₹{b.commissionInr})</small>
                      </td>
                      <td>
                        <span className="status-badge">{b.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Table 2: Driver Roster & Performance ("How is the driver") */}
          <section className="panel" style={{ marginTop: 16 }}>
            <h2 className="panel-title">Driver Roster & Performance ({adminVehicles.length})</h2>
            <p className="panel-sub">Monitor driver ratings, on-time score, behaviour verification, and live availability.</p>
            <div className="table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Driver</th>
                    <th>Assigned Vehicle & Plate</th>
                    <th>City & Hub</th>
                    <th>How is Driver (Rating & Behaviour)</th>
                    <th>Trips</th>
                    <th>Live Status</th>
                  </tr>
                </thead>
                <tbody>
                  {adminVehicles.map((v) => (
                    <tr key={v.id}>
                      <td>
                        <strong>{v.driverName}</strong>
                        <small>{v.driverPhone}</small>
                        <small>{v.partnerName}</small>
                      </td>
                      <td>
                        <strong>{v.name}</strong>
                        <small>{v.plateNumber} • {v.plateType}</small>
                      </td>
                      <td>
                        <strong style={{ textTransform: 'capitalize' }}>{v.city}</strong>
                        <small>{v.hubName}</small>
                      </td>
                      <td>
                        <span className="rating-badge">★ {v.driverRating}</span>{' '}
                        <span className="pill pill-emerald">{v.driverOnTimePct}% On-Time</span>
                        <small>{v.driverBehavior}</small>
                      </td>
                      <td>
                        <strong>{v.tripsCompleted}</strong>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`btn-small ${
                            v.driverStatus === 'On Trip'
                              ? 'btn-emerald'
                              : v.driverStatus === 'Offline'
                                ? 'btn-danger'
                                : ''
                          }`}
                          onClick={() => cycleDriverStatus(v.id)}
                          title="Click to cycle driver status"
                        >
                          {v.driverStatus}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="two-col-admin" style={{ marginTop: 16 }}>
            <div className="panel">
              <h2 className="panel-title">Fleet Compliance & Verification</h2>
              <div className="admin-list">
                {vehicles.slice(0, 6).map((v) => (
                  <div key={v.id} className="admin-row">
                    <div>
                      <strong>{v.name} ({v.plateNumber})</strong>
                      <small>
                        Driver: {v.driverName} • {v.plateType}
                      </small>
                    </div>
                    <button
                      type="button"
                      className={`btn-small ${v.kycVerified ? 'btn-emerald' : ''}`}
                      onClick={() => toggleVehicleKyc(v.id)}
                    >
                      {v.kycVerified ? 'RC/Permit Verified' : 'Approve Docs'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <h2 className="panel-title">Pilot Launch & Google Maps Checklist</h2>
              <div className="checklist-wrap">
                {LAUNCH_CHECKLIST_ITEMS.map((item, idx) => (
                  <label key={item} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={checklist[idx]}
                      onChange={() =>
                        setChecklist((prev) => prev.map((val, i) => (i === idx ? !val : val)))
                      }
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  )
}
