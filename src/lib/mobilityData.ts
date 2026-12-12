export type CityId = 'bengaluru' | 'pune' | 'jaipur' | 'kochi'
export type RentalMode = 'with_driver' | 'pick_drop'
export type VehicleCategory = 'bike' | 'car'
export type PackageType = 'quick_drop' | 'express_1h' | 'hourly_4h' | 'daily_24h' | 'weekly_7d'
export type DriverPreference = 'men'
export type PaymentMethod = 'upi' | 'cash'
export type LanguageCode = 'en' | 'hi' | 'kn'

export interface CityConfig {
  id: CityId
  name: string
  badge: string
  tier: 'Metro Pilot' | 'Tier-1 Expansion' | 'Tier-2 Tourist Hub'
  rtoNote: string
  cashPreferencePct: number
  centerLat: number
  centerLng: number
  localities: LocalityOption[]
}

export interface LocalityOption {
  id: string
  name: string
  area: string
  lat: number
  lng: number
  xPct: number
  yPct: number
  inServiceZone: boolean
  isHub?: boolean
}

export interface VehicleItem {
  id: string
  name: string
  subtitle: string
  category: VehicleCategory
  rentalMode: RentalMode
  city: CityId
  hubId: string
  hubName: string
  hourly4hInr: number
  daily24hInr: number
  weekly7dInr: number
  quickDropBaseInr?: number
  perKmInr?: number
  driverGender?: 'men'
  depositInr: number
  plateType: string
  plateNumber: string
  fuelType: 'Petrol' | 'Electric' | 'CNG / Petrol'
  transmission: 'Automatic' | 'Manual'
  seats: number
  rating: number
  tripsCompleted: number
  partnerName: string
  driverName: string
  driverPhone: string
  driverRating: number
  driverOnTimePct: number
  driverBehavior: string
  driverStatus: 'On Trip' | 'Available' | 'Offline'
  available: boolean
  kycVerified: boolean
}

export interface BookingRecord {
  id: string
  bookingCode: string
  vehicleId: string
  vehicleName: string
  plateNumber: string
  driverName: string
  driverPhone: string
  driverRating: number
  category: VehicleCategory
  rentalMode: RentalMode
  city: CityId
  riderName: string
  riderPhone: string
  pickupName: string
  dropoffName: string
  distanceKm: number
  etaMins: number
  packageType: PackageType
  driverPreference?: DriverPreference
  paymentMethod: PaymentMethod
  baseFareInr: number
  convenienceFeeInr: number
  discountInr: number
  depositInr: number
  totalPayableInr: number
  upfrontPayableInr: number
  commissionInr: number
  status: 'pending' | 'accepted' | 'active' | 'completed' | 'cancelled'
  liveShareConsent: boolean
  handoverPhotosDone: boolean
  createdAt: string
}

export const CITIES: CityConfig[] = [
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    badge: 'Phase 1 Pilot',
    tier: 'Metro Pilot',
    rtoNote: 'Karnataka Rent-a-Bike / Rent-a-Cab rules apply (verify with KA RTO)',
    cashPreferencePct: 14,
    centerLat: 12.9716,
    centerLng: 77.5946,
    localities: [
      { id: 'blr-krm', name: 'Koramangala 4th Block Hub', area: 'IT & Startup Hub', lat: 12.9352, lng: 77.6245, xPct: 58, yPct: 62, inServiceZone: true, isHub: true },
      { id: 'blr-ind', name: 'Indiranagar Metro Station', area: 'East Metro Corridor', lat: 12.9784, lng: 77.6408, xPct: 68, yPct: 42, inServiceZone: true, isHub: true },
      { id: 'blr-maj', name: 'Majestic Bus & Rail Hub', area: 'Central Transit', lat: 12.9767, lng: 77.5713, xPct: 36, yPct: 44, inServiceZone: true, isHub: true },
      { id: 'blr-ec', name: 'Electronic City Phase 1', area: 'South IT Corridor', lat: 12.8452, lng: 77.6602, xPct: 72, yPct: 82, inServiceZone: true },
      { id: 'blr-wf', name: 'Whitefield ITPL Gate', area: 'Tech Park Zone', lat: 12.9855, lng: 77.7364, xPct: 84, yPct: 38, inServiceZone: true },
      { id: 'blr-kia', name: 'Kempegowda Intl Airport', area: 'Outstation / Chauffeur Only', lat: 13.1986, lng: 77.7066, xPct: 66, yPct: 14, inServiceZone: false },
    ],
  },
  {
    id: 'pune',
    name: 'Pune',
    badge: 'Phase 2 City',
    tier: 'Tier-1 Expansion',
    rtoNote: 'Maharashtra Motor Vehicles rental permit norms apply (verify with MH RTO)',
    cashPreferencePct: 22,
    centerLat: 18.5204,
    centerLng: 73.8567,
    localities: [
      { id: 'pun-hin', name: 'Hinjewadi Phase 1 Hub', area: 'IT Park', lat: 18.5913, lng: 73.7389, xPct: 24, yPct: 28, inServiceZone: true, isHub: true },
      { id: 'pun-kp', name: 'Koregaon Park Lane 5', area: 'Central Lifestyle', lat: 18.5362, lng: 73.8939, xPct: 68, yPct: 48, inServiceZone: true, isHub: true },
      { id: 'pun-st', name: 'Pune Junction Station', area: 'Rail Hub', lat: 18.5289, lng: 73.8744, xPct: 54, yPct: 50, inServiceZone: true, isHub: true },
      { id: 'pun-kot', name: 'Kothrud Stand', area: 'Student Cluster', lat: 18.5074, lng: 73.8077, xPct: 34, yPct: 64, inServiceZone: true },
    ],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    badge: 'Tier-2 Tourist',
    tier: 'Tier-2 Tourist Hub',
    rtoNote: 'Rajasthan Rent-a-Bike & Tourist Permit rules apply (verify with RJ RTO)',
    cashPreferencePct: 38,
    centerLat: 26.9124,
    centerLng: 75.7873,
    localities: [
      { id: 'jai-mi', name: 'MI Road Heritage Hub', area: 'Tourist Center', lat: 26.9154, lng: 75.8051, xPct: 52, yPct: 48, inServiceZone: true, isHub: true },
      { id: 'jai-jnc', name: 'Jaipur Railway Junction', area: 'Transit Hub', lat: 26.9197, lng: 75.7878, xPct: 40, yPct: 44, inServiceZone: true, isHub: true },
      { id: 'jai-mal', name: 'Malviya Nagar GT Mall', area: 'Student & Retail', lat: 26.8549, lng: 75.8243, xPct: 68, yPct: 72, inServiceZone: true },
      { id: 'jai-amr', name: 'Amer Fort Gate', area: 'Heritage Outskirt', lat: 26.9855, lng: 75.8513, xPct: 74, yPct: 18, inServiceZone: false },
    ],
  },
  {
    id: 'kochi',
    name: 'Kochi',
    badge: 'Tier-2 Coastal',
    tier: 'Tier-2 Tourist Hub',
    rtoNote: 'Kerala Motor Vehicles & Tourist Cab rules apply (verify with KL RTO)',
    cashPreferencePct: 32,
    centerLat: 9.9312,
    centerLng: 76.2673,
    localities: [
      { id: 'koc-mg', name: 'MG Road Metro Hub', area: 'City Center', lat: 9.9718, lng: 76.2836, xPct: 54, yPct: 46, inServiceZone: true, isHub: true },
      { id: 'koc-fk', name: 'Fort Kochi Ferry Point', area: 'Tourist Hub', lat: 9.9658, lng: 76.2421, xPct: 28, yPct: 54, inServiceZone: true, isHub: true },
      { id: 'koc-ed', name: 'Edappally Lulu Junction', area: 'North Transit', lat: 10.0261, lng: 76.3082, xPct: 66, yPct: 26, inServiceZone: true },
    ],
  },
]

export const VEHICLES: VehicleItem[] = [
  {
    id: 'v-blr-dzire',
    name: 'Maruti Dzire (With Driver)',
    subtitle: 'AC Sedan • Verified Chauffeur • City & Outstation',
    category: 'car',
    rentalMode: 'with_driver',
    city: 'bengaluru',
    hubId: 'blr-maj',
    hubName: 'Majestic Bus & Rail Hub',
    hourly4hInr: 999,
    daily24hInr: 2499,
    weekly7dInr: 14500,
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'KA-01-AD-4821',
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    seats: 4,
    rating: 4.7,
    tripsCompleted: 428,
    partnerName: 'Sri Sai Tours & Travels',
    driverName: 'Rajesh Kumar',
    driverPhone: '+91 98451 77210',
    driverRating: 4.8,
    driverOnTimePct: 97,
    driverBehavior: 'Polite • Police & DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-blr-innova',
    name: 'Toyota Innova Crysta (With Driver)',
    subtitle: '7-Seater MPV • Airport & Outstation Specialist',
    category: 'car',
    rentalMode: 'with_driver',
    city: 'bengaluru',
    hubId: 'blr-ind',
    hubName: 'Indiranagar Metro Station',
    hourly4hInr: 1599,
    daily24hInr: 3899,
    weekly7dInr: 22900,
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'KA-03-MN-9014',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    seats: 7,
    rating: 4.9,
    tripsCompleted: 267,
    partnerName: 'Deccan Cabs Collective',
    driverName: 'Mahesh Gowda',
    driverPhone: '+91 98802 31904',
    driverRating: 4.9,
    driverOnTimePct: 99,
    driverBehavior: 'Top Rated • Highway Specialist',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-pun-ertiga',
    name: 'Maruti Ertiga (With Driver)',
    subtitle: '6-Seater • Mumbai/Lonavala Outstation Ready',
    category: 'car',
    rentalMode: 'with_driver',
    city: 'pune',
    hubId: 'pun-st',
    hubName: 'Pune Junction Station',
    hourly4hInr: 1199,
    daily24hInr: 2899,
    weekly7dInr: 16900,
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'MH-12-TR-3318',
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    seats: 6,
    rating: 4.8,
    tripsCompleted: 210,
    partnerName: 'Deccan Fleet Partners',
    driverName: 'Arjun Patil',
    driverPhone: '+91 97650 88211',
    driverRating: 4.8,
    driverOnTimePct: 96,
    driverBehavior: 'Polite • Police & DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-jai-dzire',
    name: 'Maruti Dzire (With Driver)',
    subtitle: 'AC Sedan • Amer/City Tour Package',
    category: 'car',
    rentalMode: 'with_driver',
    city: 'jaipur',
    hubId: 'jai-jnc',
    hubName: 'Jaipur Railway Junction',
    hourly4hInr: 899,
    daily24hInr: 2299,
    weekly7dInr: 13200,
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'RJ-14-TD-5502',
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    seats: 4,
    rating: 4.7,
    tripsCompleted: 175,
    partnerName: 'Rajputana Travels',
    driverName: 'Vikram Singh',
    driverPhone: '+91 94140 66219',
    driverRating: 4.7,
    driverOnTimePct: 95,
    driverBehavior: 'Tourist Guide • DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  // Pick & Drop (Short Time) — Men Driver (All Time)
  {
    id: 'v-blr-men-scooty',
    name: 'Express Scooty Drop (Men Driver)',
    subtitle: 'Short-Time Pick & Drop • Verified Men Pilot • Helmet',
    category: 'bike',
    rentalMode: 'pick_drop',
    city: 'bengaluru',
    hubId: 'blr-ind',
    hubName: 'Indiranagar Metro Station',
    hourly4hInr: 279,
    daily24hInr: 749,
    weekly7dInr: 3999,
    quickDropBaseInr: 35,
    perKmInr: 11,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Commercial Two-Wheeler',
    plateNumber: 'KA-05-EV-1120',
    fuelType: 'Electric',
    transmission: 'Automatic',
    seats: 2,
    rating: 4.9,
    tripsCompleted: 410,
    partnerName: 'MetroHop Pilots',
    driverName: 'Suresh Babu',
    driverPhone: '+91 99002 55410',
    driverRating: 4.9,
    driverOnTimePct: 99,
    driverBehavior: '5-Star Punctual • Helmet Provided',
    driverStatus: 'On Trip',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-blr-quick-bike',
    name: 'Express Bike Drop (Men Driver)',
    subtitle: '15–45 min Metro & Office Pick-Drop • Fast Lane',
    category: 'bike',
    rentalMode: 'pick_drop',
    city: 'bengaluru',
    hubId: 'blr-krm',
    hubName: 'Koramangala 4th Block Hub',
    hourly4hInr: 269,
    daily24hInr: 699,
    weekly7dInr: 3800,
    quickDropBaseInr: 29,
    perKmInr: 10,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Commercial Two-Wheeler',
    plateNumber: 'KA-01-BK-7731',
    fuelType: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    rating: 4.7,
    tripsCompleted: 530,
    partnerName: 'MetroHop Pilots',
    driverName: 'Karthik Reddy',
    driverPhone: '+91 98455 12098',
    driverRating: 4.7,
    driverOnTimePct: 94,
    driverBehavior: 'Fast Metro Drops • DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-blr-men-sedan',
    name: 'QuickRide Sedan (Men Driver)',
    subtitle: 'Short-Time AC Cab Pick & Drop • Live SOS & Share',
    category: 'car',
    rentalMode: 'pick_drop',
    city: 'bengaluru',
    hubId: 'blr-maj',
    hubName: 'Majestic Bus & Rail Hub',
    hourly4hInr: 749,
    daily24hInr: 1899,
    weekly7dInr: 10900,
    quickDropBaseInr: 79,
    perKmInr: 18,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'KA-02-CA-6109',
    fuelType: 'CNG / Petrol',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.9,
    tripsCompleted: 285,
    partnerName: 'Sri Sai Tours & Travels',
    driverName: 'Imran Khan',
    driverPhone: '+91 97400 88321',
    driverRating: 4.9,
    driverOnTimePct: 98,
    driverBehavior: 'Courteous • Clean Cab Certified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-pun-quick-drop',
    name: 'Pune Express Pick & Drop (Men Driver)',
    subtitle: 'Short-Time Scooter/Cab • Hinjewadi & Rail Hub',
    category: 'bike',
    rentalMode: 'pick_drop',
    city: 'pune',
    hubId: 'pun-hin',
    hubName: 'Hinjewadi Phase 1 Hub',
    hourly4hInr: 249,
    daily24hInr: 649,
    weekly7dInr: 3500,
    quickDropBaseInr: 29,
    perKmInr: 10,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Commercial Two-Wheeler',
    plateNumber: 'MH-14-BK-2940',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    seats: 2,
    rating: 4.8,
    tripsCompleted: 215,
    partnerName: 'Sahyadri Rides',
    driverName: 'Rohan Deshmukh',
    driverPhone: '+91 98220 44109',
    driverRating: 4.8,
    driverOnTimePct: 96,
    driverBehavior: 'Punctual • Police & DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-jai-men-drop',
    name: 'Jaipur Express Cab Drop (Men Driver)',
    subtitle: 'Short-Time AC Cab • MI Road & Station',
    category: 'car',
    rentalMode: 'pick_drop',
    city: 'jaipur',
    hubId: 'jai-mi',
    hubName: 'MI Road Heritage Hub',
    hourly4hInr: 649,
    daily24hInr: 1699,
    weekly7dInr: 9500,
    quickDropBaseInr: 69,
    perKmInr: 16,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Yellow Plate Commercial',
    plateNumber: 'RJ-14-CA-8812',
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    seats: 4,
    rating: 4.8,
    tripsCompleted: 160,
    partnerName: 'Rajputana Travels',
    driverName: 'Harish Meena',
    driverPhone: '+91 98290 77312',
    driverRating: 4.8,
    driverOnTimePct: 97,
    driverBehavior: 'Polite • Police & DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
  {
    id: 'v-koc-quick-drop',
    name: 'Kochi Metro Pick & Drop (Men Driver)',
    subtitle: 'Short-Time Scooter Drop • Ferry & Metro Hubs',
    category: 'bike',
    rentalMode: 'pick_drop',
    city: 'kochi',
    hubId: 'koc-mg',
    hubName: 'MG Road Metro Hub',
    hourly4hInr: 259,
    daily24hInr: 679,
    weekly7dInr: 3600,
    quickDropBaseInr: 35,
    perKmInr: 11,
    driverGender: 'men',
    depositInr: 0,
    plateType: 'Commercial Two-Wheeler',
    plateNumber: 'KL-07-BK-3905',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    seats: 2,
    rating: 4.8,
    tripsCompleted: 130,
    partnerName: 'Malabar Wheels',
    driverName: 'Pradeep Nair',
    driverPhone: '+91 98470 33192',
    driverRating: 4.8,
    driverOnTimePct: 98,
    driverBehavior: 'Local Expert • DL Verified',
    driverStatus: 'Available',
    available: true,
    kycVerified: true,
  },
]

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'b-101',
    bookingCode: 'CR-8421',
    vehicleId: 'v-blr-men-scooty',
    vehicleName: 'Express Scooty Drop (Men Driver)',
    plateNumber: 'KA-05-EV-1120',
    driverName: 'Suresh Babu',
    driverPhone: '+91 99002 55410',
    driverRating: 4.9,
    category: 'bike',
    rentalMode: 'pick_drop',
    city: 'bengaluru',
    riderName: 'Aarav Sharma',
    riderPhone: '+91 98450 11234',
    pickupName: 'Koramangala 4th Block Hub',
    dropoffName: 'Indiranagar Metro Station',
    distanceKm: 6.4,
    etaMins: 22,
    packageType: 'quick_drop',
    driverPreference: 'men',
    paymentMethod: 'upi',
    baseFareInr: 105,
    convenienceFeeInr: 15,
    discountInr: 0,
    depositInr: 0,
    totalPayableInr: 120,
    upfrontPayableInr: 120,
    commissionInr: 16,
    status: 'accepted',
    liveShareConsent: true,
    handoverPhotosDone: true,
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: 'b-102',
    bookingCode: 'CR-8422',
    vehicleId: 'v-blr-dzire',
    vehicleName: 'Maruti Dzire (With Driver)',
    plateNumber: 'KA-01-AD-4821',
    driverName: 'Rajesh Kumar',
    driverPhone: '+91 98451 77210',
    driverRating: 4.8,
    category: 'car',
    rentalMode: 'with_driver',
    city: 'bengaluru',
    riderName: 'Priya Nair',
    riderPhone: '+91 99001 44556',
    pickupName: 'Majestic Bus & Rail Hub',
    dropoffName: 'Electronic City Phase 1',
    distanceKm: 19.8,
    etaMins: 48,
    packageType: 'hourly_4h',
    paymentMethod: 'cash',
    baseFareInr: 999,
    convenienceFeeInr: 29,
    discountInr: 100,
    depositInr: 0,
    totalPayableInr: 928,
    upfrontPayableInr: 186,
    commissionInr: 150,
    status: 'pending',
    liveShareConsent: false,
    handoverPhotosDone: false,
    createdAt: 'Today, 11:05 AM',
  },
]

export const TRANSLATIONS: Record<
  LanguageCode,
  {
    brandTagline: string
    riderTab: string
    partnerTab: string
    adminTab: string
    withDriver: string
    pickDrop: string
    pickupLabel: string
    dropoffLabel: string
    bookNow: string
    upiLabel: string
    cashLabel: string
    kycVerified: string
    sosLabel: string
  }
> = {
  en: {
    brandTagline: 'simple Car & Bike Rentals across India',
    riderTab: 'Rider App',
    partnerTab: 'Partner / Driver',
    adminTab: 'Admin Ops',
    withDriver: 'With Driver',
    pickDrop: 'Pick & Drop',
    pickupLabel: 'Pickup Location',
    dropoffLabel: 'Drop-off / Destination',
    bookNow: 'Confirm & Pay',
    upiLabel: 'UPI (GPay / PhonePe / Paytm)',
    cashLabel: 'Cash at Pickup (20% UPI Advance)',
    kycVerified: 'Aadhaar + DL KYC Verified',
    sosLabel: '24x7 SOS',
  },
  hi: {
    brandTagline: 'भारत में आसान कार और बाइक रेंटल',
    riderTab: 'राइडर ऐप',
    partnerTab: 'पार्टनर / ड्राइवर',
    adminTab: 'एडमिन ऑप्स',
    withDriver: 'ड्राइवर के साथ',
    pickDrop: 'पिक और ड्रॉप',
    pickupLabel: 'पिकअप स्थान',
    dropoffLabel: 'ड्रॉप-ऑफ स्थान',
    bookNow: 'बुक करें और भुगतान करें',
    upiLabel: 'UPI (GPay / PhonePe / Paytm)',
    cashLabel: 'पिकअप पर कैश (20% UPI एडवांस)',
    kycVerified: 'आधार + DL KYC सत्यापित',
    sosLabel: '24x7 SOS सहायता',
  },
  kn: {
    brandTagline: 'ಭಾರತದಾದ್ಯಂತ ಸುಲಭ ಕಾರು ಮತ್ತು ಬೈಕ್ ಬಾಡಿಗೆ',
    riderTab: 'ರೈಡರ್ ಆ್ಯಪ್',
    partnerTab: 'ಪಾರ್ಟ್ನರ್ / ಡ್ರೈವರ್',
    adminTab: 'ಅಡ್ಮಿನ್ ಆಪ್ಸ್',
    withDriver: 'ಡ್ರೈವರ್ ಜೊತೆ',
    pickDrop: 'ಪಿಕ್ & ಡ್ರಾಪ್',
    pickupLabel: 'ಪಿಕಪ್ ಸ್ಥಳ',
    dropoffLabel: 'ಡ್ರಾಪ್-ಆಫ್ ಸ್ಥಳ',
    bookNow: 'ಬುಕ್ ಮಾಡಿ ಮತ್ತು ಪಾವತಿಸಿ',
    upiLabel: 'UPI (GPay / PhonePe / Paytm)',
    cashLabel: 'ಪಿಕಪ್‌ನಲ್ಲಿ ನಗದು (20% UPI ಮುಂಗಡ)',
    kycVerified: 'ಆಧಾರ್ + DL KYC ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    sosLabel: '24x7 SOS',
  },
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const roadFactor = 1.28 // Typical Indian urban road detour multiplier
  return Math.max(1.5, Number((2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * roadFactor).toFixed(1)))
}
