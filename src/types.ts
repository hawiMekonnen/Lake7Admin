export type DriverStatus = 'pending' | 'approved' | 'suspended';

export interface Driver {
  id: string;
  name: string;
  email: string;
  status: DriverStatus;
  totalRides: number;
  rating: number;
  vehicleInfo?: string;
  licensePlate?: string;
  vehicleType?: string;
  phoneNumber?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  totalRides: number;
  totalDeliveries: number;
  role?: string;
}

export interface Ride {
  id: string;
  passenger: string;
  driver: string;
  start: string;
  end: string;
  status: 'pending' | 'accepted' | 'inprogress' | 'completed' | 'cancelled';
  fare: number;
  date: string;
}

export interface Delivery {
  id: string;
  sender: string;
  receiver: string;
  item: string;
  status: 'pending' | 'in-transit' | 'delivered' | 'cancelled';
  fee: number;
}

export interface Payment {
  id: string;
  amount: number;
  method: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface Stats {
  totalRevenue: number;
  activeDrivers: number;
  pendingApprovals: number;
  totalRides: number;
  totalUsers: number;
  activeRides: number;
}

export interface Restaurant {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  description: string;
  imageUrl?: string;
  category: string;
  isActive: boolean;
}

export interface Order {
  id: string;
  user: string;
  deliveryId?: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  pickup: string;
  dropoff: string;
  cyclist: string;
}

