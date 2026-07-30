import { ReservationRecord, OrderRecord, AdminStats, OrderStatus, ReservationStatus } from '../types';

const RESERVATIONS_KEY = 'kingstone_admin_reservations';
const ORDERS_KEY = 'kingstone_admin_orders';

function getFromStorage<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function setToStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function saveReservation(record: ReservationRecord): void {
  const reservations = getFromStorage<ReservationRecord>(RESERVATIONS_KEY);
  reservations.unshift(record);
  setToStorage(RESERVATIONS_KEY, reservations);
}

export function getReservations(): ReservationRecord[] {
  return getFromStorage<ReservationRecord>(RESERVATIONS_KEY);
}

export function updateReservationStatus(id: string, status: ReservationStatus): void {
  const reservations = getFromStorage<ReservationRecord>(RESERVATIONS_KEY);
  const idx = reservations.findIndex((r) => r.id === id);
  if (idx !== -1) {
    reservations[idx].status = status;
    setToStorage(RESERVATIONS_KEY, reservations);
  }
}

export function saveOrder(record: OrderRecord): void {
  const orders = getFromStorage<OrderRecord>(ORDERS_KEY);
  orders.unshift(record);
  setToStorage(ORDERS_KEY, orders);
}

export function getOrders(): OrderRecord[] {
  return getFromStorage<OrderRecord>(ORDERS_KEY);
}

export function updateOrderStatus(id: string, status: OrderStatus): void {
  const orders = getFromStorage<OrderRecord>(ORDERS_KEY);
  const idx = orders.findIndex((o) => o.id === id);
  if (idx !== -1) {
    orders[idx].status = status;
    setToStorage(ORDERS_KEY, orders);
  }
}

export function getAdminStats(): AdminStats {
  const reservations = getFromStorage<ReservationRecord>(RESERVATIONS_KEY);
  const orders = getFromStorage<OrderRecord>(ORDERS_KEY);
  const today = new Date().toISOString().split('T')[0];

  return {
    totalReservations: reservations.length,
    todayReservations: reservations.filter((r) => r.date === today).length,
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === 'new' || o.status === 'preparing').length,
    completedOrders: orders.filter((o) => o.status === 'delivered').length,
  };
}
