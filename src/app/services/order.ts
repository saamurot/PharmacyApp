import { Injectable } from '@angular/core';

export interface Order {
  id: number;
  patientName: string;
  prescription: string;
  status: 'New Order' | 'Process Requested' | 'Processing' | 'Packed' | 'Order Picked Up' | 'Cancelled';
}

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private orders: Order[] = [
    { id: 1, patientName: 'John Doe', prescription: 'assets/prescription.png', status: 'New Order' },
    { id: 2, patientName: 'Jane Smith', prescription: 'assets/prescription.png', status: 'Process Requested' },
    { id: 3, patientName: 'Peter Jones', prescription: 'assets/prescription.png', status: 'Processing' },
    { id: 4, patientName: 'Mary Williams', prescription: 'assets/prescription.png', status: 'Packed' },
    { id: 5, patientName: 'David Brown', prescription: 'assets/prescription.png', status: 'Order Picked Up' },
    { id: 6, patientName: 'Susan Miller', prescription: 'assets/prescription.png', status: 'Cancelled' },
  ];

  getOrders(): Order[] {
    return this.orders;
  }

  getOrder(id: number): Order | undefined {
    return this.orders.find(order => order.id === id);
  }

  updateOrderStatus(id: number, status: Order['status']): void {
    const order = this.getOrder(id);
    if (order) {
      order.status = status;
    }
  }
}
