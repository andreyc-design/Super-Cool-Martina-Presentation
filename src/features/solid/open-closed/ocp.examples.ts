export const ocpExamples = {
  component: `type OrderStatus = 'pending' | 'shipped' | 'delivered';

interface IOrderStatusProps {
  status: OrderStatus;
}

function OrderStatus({ status }: IOrderStatusProps) {
  switch (status) {
    case 'pending':
      return <p>Order is being processed</p>;

    case 'shipped':
      return <p>Order has been shipped</p>;

    case 'delivered':
      return <p>Order has been delivered</p>;
  }
}`,

  messages: `export type OrderStatus =
  | 'pending'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export const orderStatusMessages: Record<OrderStatus, string> = {
  pending: 'Order is being processed',
  shipped: 'Order has been shipped',
  delivered: 'Order has been delivered',
  cancelled: 'Order has been cancelled',
};`,

  goodComponent: `import { orderStatusMessages, OrderStatus } from './orderStatusMessages';

interface IOrderStatusProps {
  status: OrderStatus;
}

function OrderStatus({ status }: IOrderStatusProps) {
  return <p>{orderStatusMessages[status]}</p>;
}`,

  extendedMessages: `export type OrderStatus =
  | 'pending'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export const orderStatusMessages: Record<OrderStatus, string> = {
  pending: 'Order is being processed',
  shipped: 'Order has been shipped',
  delivered: 'Order has been delivered',
  cancelled: 'Order has been cancelled',
  refunded: 'Order has been refunded',
};`,
};
