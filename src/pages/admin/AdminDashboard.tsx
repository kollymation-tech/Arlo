import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

export const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold uppercase tracking-tight">Dashboard Overview</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 border border-gray-100 shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold">Rs. 124,500</p>
          <p className="text-[10px] text-green-500 font-bold mt-2">+12% from last week</p>
        </div>
        <div className="bg-white p-6 border border-gray-100 shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">45</p>
          <p className="text-[10px] text-red-500 font-bold mt-2">-2% from last week</p>
        </div>
        <div className="bg-white p-6 border border-gray-100 shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Total Customers</h3>
          <p className="text-3xl font-bold">120</p>
          <p className="text-[10px] text-green-500 font-bold mt-2">+5% from last week</p>
        </div>
      </div>

      <div className="bg-white p-6 border border-gray-100 shadow-sm">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-black mb-6 border-b border-gray-100 pb-2">Sales Overview</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
              />
              <Tooltip 
                 cursor={{ fill: '#f9fafb' }}
                 contentStyle={{ borderRadius: '0', border: '1px solid #e5e7eb', boxShadow: 'none' }}
              />
              <Bar dataKey="sales" fill="#000000" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
