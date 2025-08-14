export default function Orders() {
  const orders = [
    {
      id: 'ORD001',
      type: 'Priest Booking',
      service: 'Ganesh Puja',
      date: '2024-01-15',
      status: 'Completed',
      amount: 1500,
      statusColor: 'text-green-600 bg-green-100',
    },
    {
      id: 'ORD002',
      type: 'Astrology',
      service: 'Horoscope Reading',
      date: '2024-01-12',
      status: 'Completed',
      amount: 500,
      statusColor: 'text-green-600 bg-green-100',
    },
    {
      id: 'ORD003',
      type: 'Prasad Order',
      service: 'Tirupati Laddu (2x)',
      date: '2024-01-10',
      status: 'Delivered',
      amount: 500,
      statusColor: 'text-blue-600 bg-blue-100',
    },
    {
      id: 'ORD004',
      type: 'Priest Booking',
      service: 'Durga Puja',
      date: '2024-01-20',
      status: 'Upcoming',
      amount: 2500,
      statusColor: 'text-orange-600 bg-orange-100',
    },
    {
      id: 'ORD005',
      type: 'Prasad Order',
      service: 'Golden Temple Karah Prasad',
      date: '2024-01-18',
      status: 'In Transit',
      amount: 150,
      statusColor: 'text-yellow-600 bg-yellow-100',
    },
  ];

  const getOrderIcon = (type: string) => {
    switch (type) {
      case 'Priest Booking': return '🕉️';
      case 'Astrology': return '⭐';
      case 'Prasad Order': return '🍯';
      default: return '📋';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track your bookings and purchases</p>
      </div>

      {/* Order Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-green-600">3</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-orange-600">1</div>
          <div className="text-sm text-gray-600">Upcoming</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-blue-600">₹5,150</div>
          <div className="text-sm text-gray-600">Total Spent</div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getOrderIcon(order.type)}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{order.service}</h3>
                  <p className="text-sm text-gray-600">{order.type}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                  {order.status}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                <p>Order ID: {order.id}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-gray-900">₹{order.amount}</div>
                {order.status === 'In Transit' && (
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Track Order
                  </button>
                )}
                {order.status === 'Completed' && order.type === 'Astrology' && (
                  <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                    View Report
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}