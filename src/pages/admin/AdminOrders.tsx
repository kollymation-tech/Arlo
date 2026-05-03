import { Eye } from 'lucide-react';

const dummyOrders = [
  { id: 'ORD-001', customer: 'John Doe', date: '2024-03-10', total: 4500, status: 'Processing' },
  { id: 'ORD-002', customer: 'Jane Smith', date: '2024-03-09', total: 6700, status: 'Shipped' },
  { id: 'ORD-003', customer: 'Alex Johnson', date: '2024-03-08', total: 2200, status: 'Delivered' },
  { id: 'ORD-004', customer: 'Sarah Williams', date: '2024-03-08', total: 8500, status: 'Processing' },
  { id: 'ORD-005', customer: 'Mike Brown', date: '2024-03-07', total: 3800, status: 'Delivered' },
];

export const AdminOrders = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold uppercase tracking-tight">Orders</h2>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Order ID</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Total</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dummyOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-[11px] uppercase tracking-wider">{order.id}</td>
                  <td className="px-6 py-4 text-[11px] font-bold">{order.customer}</td>
                  <td className="px-6 py-4 text-[10px] uppercase font-bold text-gray-500 tracking-widest">{order.date}</td>
                  <td className="px-6 py-4 text-[11px] font-bold">Rs. {order.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                      order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-black transition-colors">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
