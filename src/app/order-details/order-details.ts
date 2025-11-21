import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Order, OrderService } from '../services/order';
import { ReplacePipe } from '../replace-space.pipe';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, ReplacePipe],
  templateUrl: './order-details.html',
  styleUrls: ['./order-details.scss']
})
export class OrderDetailsComponent implements OnInit {
  order: Order | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.order = this.orderService.getOrder(id);
  }

  updateStatus(status: Order['status']): void {
    if (this.order) {
      this.orderService.updateOrderStatus(this.order.id, status);
      this.order = this.orderService.getOrder(this.order.id);
    }
  }

  goBack(): void {
    this.router.navigate(['/orders']);
  }
}
