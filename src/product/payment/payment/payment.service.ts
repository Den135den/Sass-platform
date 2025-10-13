import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Order } from 'src/product/order/order/entities/order.entity';
import Stripe from 'stripe';
import { DataSource } from 'typeorm';

@Injectable()
export class PaymentService {
  private stripe: Stripe;

  constructor(private dataSource: DataSource, private readonly configService: ConfigService) {
    const stripeKey = this.configService.get<string>('STRIPE_KEY');
console.log('Stripe Key:', stripeKey);
if (!stripeKey) throw new Error('STRIPE_KEY is not defined');

    this.stripe = new Stripe(stripeKey, { apiVersion: '2025-09-30.clover' });
  }

  async createPayment(orderId: number) {
    const orderRepo = this.dataSource.getRepository(Order);
    const order = await orderRepo.findOneBy({ id: orderId });

    if (!order) {
      throw new Error(`Order with ID ${orderId} not found`);
    }

    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: { name: order.productedName || 'Default product' },
            unit_amount: order.amount * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      metadata: { orderId: order.id.toString() },
      success_url: 'https://ebd960cc5bf7.ngrok-free.app/payment/success',
      cancel_url: 'https://ebd960cc5bf7.ngrok-free.app/payment/cancel',
    });

    return session;
  }

  async handleStripeWebhook(event: Stripe.Event) {
    console.log('event', event);

    if (event.type !== 'checkout.session.completed') return;

    const session = event.data.object;
    const orderId = Number(session.metadata?.orderId);

    console.log('order.id', orderId);

    if (!orderId) return;

    const queryBuilder = this.dataSource.createQueryRunner();
    await queryBuilder.connect();
    await queryBuilder.startTransaction();

    try {
      const order = await queryBuilder.manager.findOneBy(Order, {
        id: orderId,
      });
      if (!order) throw new Error('Order not found');

      order.status = 'PAID';

      await queryBuilder.manager.save(order);
      await queryBuilder.commitTransaction();
    } catch (err) {
      await queryBuilder.rollbackTransaction();
      console.log(err);
    }
  }
}
