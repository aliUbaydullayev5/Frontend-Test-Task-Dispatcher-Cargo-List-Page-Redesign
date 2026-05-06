export interface CargoType {
  id: string;
  code: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  name_tr?: string;
  name_zh?: string;
}

export interface RoutePoint {
  id: string;
  cargo_id: string;
  type: 'LOAD' | 'UNLOAD' | 'TRANSIT' | 'CUSTOMS';
  city_code: string;
  city_name: string;
  country_code: string;
  address: string;
  date: string;
  is_main_load: boolean;
  is_main_unload: boolean;
  lat: number;
  lng: number;
  point_order: number;
  delivery_asap: boolean;
  ready_enabled: boolean;
  comment: string | null;
  orientir?: string;
  place_id?: string;
  region_code?: string;
}

export interface WayPoint {
  type: string;
  country_code: string;
  city_code: string;
  address: string;
  lat: number;
  lng: number;
  comment: string;
}

export interface Payment {
  id: string;
  cargo_id: string;
  total_amount: number;
  total_currency: string;
  is_negotiable: boolean;
  with_prepayment: boolean;
  prepayment_amount: number | null;
  prepayment_currency: string;
  prepayment_type: string;
  remaining_amount: number | null;
  remaining_currency: string;
  remaining_type: string;
  price_request: boolean;
  payment_note: string | null;
  payment_terms_note: string | null;
}

export interface Cargo {
  id: string;
  name: string;
  status: string;
  created_at: string;
  updated_at: string;
  cargo_type: CargoType | null;
  contact_name: string;
  contact_phone: string;
  comment: string;
  weight: number;
  volume: number;
  vehicles_amount: number;
  vehicles_left: number;
  truck_type: string;
  trailer_plate_type: string;
  power_plate_type: string;
  shipment_type: string | null;
  loading_types: string[];
  unloading_types: string[];
  dimensions: string | null;
  route_points: RoutePoint[];
  way_points: WayPoint[];
  payment: Payment;
  is_liked: boolean;
  adr_enabled: boolean;
  adr_class: string | null;
  documents: Record<string, boolean> | null;
  packaging: string | null;
  packaging_amount: number | null;
  photos: string[];
  temp_min: number | null;
  temp_max: number | null;
  belts_count: number | null;
  is_two_drivers_required: boolean;
  created_by_type: string;
  company_id: string | null;
}

export interface CargoListResponse {
  status: string;
  code: number;
  description: string;
  data: {
    items: Cargo[];
    total: number;
  };
}

export interface CargoFilters {
  fromCity: string;
  toCity: string;
  transport: string;
  weightMin: string;
  weightMax: string;
  dateFrom: string;
  dateTo: string;
  hasOffers: boolean;
  isFavorite: boolean;
  sort: string;
}
