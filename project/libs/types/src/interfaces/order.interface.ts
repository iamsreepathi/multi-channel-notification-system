interface BaseOrderEvent {
  orderId: string;
  userId: string;
  customerEmail: string;
  customerPhone?: string;
  timestamp: string;
  source: 'web' | 'mobile' | 'api' | 'admin';
  metadata?: Record<string, any>;
}

interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  imageUrl?: string;
}

interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

// interface PaymentInfo {
//   method:
//     | 'credit_card'
//     | 'debit_card'
//     | 'paypal'
//     | 'stripe'
//     | 'bank_transfer'
//     | 'cod';
//   transactionId?: string;
//   lastFourDigits?: string;
//   amount: number;
//   currency: string;
// }

export interface OrderCreatedEvent extends BaseOrderEvent {
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  shippingAddress: ShippingAddress;
  billingAddress?: ShippingAddress;
  paymentMethod: string;
  estimatedDelivery?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  deviceId?: string;
  preferences: {
    channels: string[];
    enabled: boolean;
  };
}
