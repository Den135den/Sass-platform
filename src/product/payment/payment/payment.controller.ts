import {
  Controller,
  Post,
  Body,
  HttpCode,
  Req,
  Res,
  Get,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { Request, Response } from 'express';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';

@Controller('payment')
export class PaymentController {
  private stripe: Stripe;

  constructor(
    private readonly paymentService: PaymentService,
    private readonly configService: ConfigService,
  ) {
    const stripeKey = this.configService.get<string>('STRIPE_KEY');
    if (!stripeKey) throw new Error('STRIPE_KEY is not defined');

    this.stripe = new Stripe(stripeKey, { apiVersion: '2025-09-30.clover' });
  }

  @Get('success')
  success(@Res() res: Response) {
    return res.send('<h1>✅ Оплата пройшла успішно!</h1>');
  }

  @Post('create-session')
  create(@Body() body: { orderId: number }) {
    console.log('order', body);
    return this.paymentService.createPayment(body.orderId);
  }

  @Post('webhook')
  @HttpCode(200)
  async handleStripeWebhook(@Req() req: Request, @Res() res: Response) {
    const sig = req.headers['stripe-signature'] as string;
    let event: Stripe.Event;

    const stripeWebhook = this.configService.get<string>('STRIPE_WEBHOOK');
    if (!stripeWebhook) throw new Error('STRIPE_WEBHOOK is not defined');

    try {
      event = this.stripe.webhooks.constructEvent(
        req.body, // req.body тепер Buffer
        sig,
        stripeWebhook,
      );
    } catch (err) {
      console.log('❌ Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
      await this.paymentService.handleStripeWebhook(event);
    }

    console.log('✅ Webhook signature verified. Event type:', event.type);
    res.json({ received: true });
  }
}
