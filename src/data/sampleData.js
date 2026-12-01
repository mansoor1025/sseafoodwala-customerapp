// Sample content for screens that have no API yet (orders, tracking,
// notifications, live-cutting sessions, referral stats).
//
// It is only used in development builds (__DEV__) so the designs can be
// reviewed. Release builds show the real empty states instead of fake orders.
// Replace each export with an API call when the endpoint exists.

const DEV = typeof __DEV__ !== 'undefined' && __DEV__;

export const sampleOrders = DEV
  ? [
      {
        id: 'Fb5T3',
        image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735378663/Rectangle_40_ezblav.png',
        summary: '1 kg Pomfret, 1 kg Prawns',
        placedAt: 'Today, 10:15 AM',
        deliveryWindow: '2:00 – 4:00 PM',
        total: 3530,
        status: 'in_progress',
      },
      {
        id: 'Fa91K',
        image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735382294/Rectangle_40_1_kciues.png',
        summary: '2 kg Surmai',
        placedAt: '12 Oct, 6:40 PM',
        deliveryWindow: 'Delivered',
        total: 4500,
        status: 'completed',
      },
      {
        id: 'F7Q2M',
        image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735383876/Rectangle_40_2_aow3dx.png',
        summary: '1 kg Crab, 500 g Fish eggs',
        placedAt: '3 Oct, 1:05 PM',
        deliveryWindow: 'Cancelled',
        total: 2150,
        status: 'cancelled',
      },
    ]
  : [];

export const sampleTracking = DEV
  ? {
      orderId: 'Fb5T3',
      date: 'Wed, 14 Oct',
      total: 3530,
      eta: 'Arriving in about 4 hrs 15 min',
      address: 'House 1546, 2nd Floor, Sector 56, Karachi',
      steps: [
        { key: 'placed', title: 'Order placed', description: 'We have received your order.', time: '10:15 AM', done: true },
        { key: 'paid', title: 'Payment confirmed', description: 'Your payment went through.', time: '10:20 AM', done: true },
        { key: 'prepared', title: 'Cleaning and cutting', description: 'We are preparing your seafood.', time: '10:25 AM', done: true },
        { key: 'dispatch', title: 'Out for delivery', description: 'A rider will pick up your order soon.', time: '', done: false },
      ],
    }
  : null;

export const sampleNotifications = DEV
  ? [
      { id: 1, kind: 'order', title: 'Order confirmed', body: "Thanks for your order! We've started preparing it. Order Fb5T3.", time: '9:25 AM' },
      { id: 2, kind: 'cutting', title: 'Cut and weighed', body: 'Your fish has been cut and weighs 1.85 kg. Ready for dispatch.', time: '11:45 AM' },
      { id: 3, kind: 'rider', title: 'Rider picked up your order', body: 'Your order is on its way.', time: '4:01 PM' },
      { id: 4, kind: 'delivered', title: 'Order delivered', body: 'Your order has been delivered. Enjoy your meal!', time: '6:45 PM' },
    ]
  : [];

export const sampleSessions = DEV
  ? [
      {
        id: 1,
        vendor: 'Mansoor Muhammad',
        date: 'Dec 4, 2024, 4:00 PM',
        duration: '30 min',
        status: 'Completed',
        yourComment: 'Great session, very professional!',
        vendorComment: 'Happy to help. Looking forward to the next one.',
      },
    ]
  : [];

export const sampleReferralStats = DEV
  ? { sent: 3, accepted: 1, earned: 1 }
  : { sent: 0, accepted: 0, earned: 0 };
