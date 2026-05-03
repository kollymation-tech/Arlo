import { Plus, Edit2, Trash2 } from 'lucide-react';
import { products } from '../../data/products';

export const AdminProducts = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold uppercase tracking-tight">Products</h2>
        <button className="bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest flex items-center hover:bg-gray-900 transition-colors">
          <Plus size={14} className="mr-2" /> Add Product
        </button>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Product</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 flex items-center space-x-4">
                    <img src={product.image} alt={product.name} className="w-10 h-10 object-cover bg-gray-100" />
                    <span className="font-bold text-[11px] uppercase tracking-wider">{product.name}</span>
                  </td>
                  <td className="px-6 py-4 text-[10px] uppercase font-bold text-gray-500 tracking-widest">{product.category}</td>
                  <td className="px-6 py-4 text-[11px] font-bold">Rs. {product.price.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-800 text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-black mr-3 transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button className="text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 size={16} />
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
