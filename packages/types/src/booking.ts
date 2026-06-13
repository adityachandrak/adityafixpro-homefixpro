export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface Booking {
  id: number;
  customer_id: number;
  provider_id: number;
  service_id: number;
  status: BookingStatus;
  scheduled_date: string;
  scheduled_time: string;
  address: string;
  total_amount: number;
  notes?: string;
  created_at?: string;
}
