import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Upload, Save, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import toast from 'react-hot-toast';

const AddProduct: React.FC = () => {
  const { addProduct } = useAdmin();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    discount: '',
    category: 'Luxury',
    description: '',
    stock: '',
    image: '',
    caseSize: '',
    movement: '',
    waterResistance: '',
    material: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProduct = {
      name: formData.name,
      brand: formData.brand,
      price: Number(formData.price),
      discount: formData.discount ? Number(formData.discount) : undefined,
      category: formData.category,
      image: formData.image || 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
      description: formData.description,
      specs: {
        caseSize: formData.caseSize,
        movement: formData.movement,
        waterResistance: formData.waterResistance,
        material: formData.material
      },
      rating: 0,
      reviews: 0,
      stock: Number(formData.stock)
    };

    const isCreated = await addProduct(newProduct);
    if (isCreated) {
      navigate('/admin/products');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/admin/products')}
          className="p-2 text-zinc-400 hover:text-gray-900 hover:bg-zinc-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
          <p className="text-sm text-zinc-500 mt-1">Create a new watch listing in your store.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6"
          >
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Submariner Date"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                <input 
                  type="text" 
                  name="brand"
                  required
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="e.g. Rolex"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select 
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow bg-white"
                >
                  <option value="Luxury">Luxury</option>
                  <option value="Sport">Sport</option>
                  <option value="Smartwatch">Smartwatch</option>
                  <option value="Classic">Classic</option>
                </select>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea 
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Detailed description of the timepiece..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow resize-none" 
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6"
          >
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Specifications</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Case Size</label>
                <input 
                  type="text" 
                  name="caseSize"
                  required
                  value={formData.caseSize}
                  onChange={handleChange}
                  placeholder="e.g. 41mm"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Movement</label>
                <input 
                  type="text" 
                  name="movement"
                  required
                  value={formData.movement}
                  onChange={handleChange}
                  placeholder="e.g. Automatic"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Water Resistance</label>
                <input 
                  type="text" 
                  name="waterResistance"
                  required
                  value={formData.waterResistance}
                  onChange={handleChange}
                  placeholder="e.g. 300m"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Material</label>
                <input 
                  type="text" 
                  name="material"
                  required
                  value={formData.material}
                  onChange={handleChange}
                  placeholder="e.g. Oystersteel"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar Details */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6"
          >
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Pricing & Inventory</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
                <input 
                  type="number" 
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount (%) <span className="text-zinc-400 font-normal">(Optional)</span></label>
                <input 
                  type="number" 
                  name="discount"
                  min="0"
                  max="100"
                  value={formData.discount}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
                <input 
                  type="number" 
                  name="stock"
                  required
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6"
          >
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Product Image</h3>
            
            <div className="space-y-4">
              <div 
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-zinc-50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2"
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/*';
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setFormData(prev => ({ ...prev, image: reader.result as string }));
                        toast.success('Image uploaded successfully!');
                      };
                      reader.readAsDataURL(file);
                    }
                  };
                  input.click();
                }}
              >
                {formData.image && formData.image.startsWith('data:image') ? (
                  <div className="w-full h-32 relative rounded-lg overflow-hidden">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <span className="text-white text-sm font-medium">Change Image</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 mb-2">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-medium text-gray-900">Click to upload image</p>
                    <p className="text-xs text-zinc-500">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                  </>
                )}
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-2 bg-white text-xs text-zinc-500 uppercase tracking-wider font-medium">Or</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input 
                  type="url" 
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow" 
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="flex gap-4 pt-4"
          >
            <button 
              type="button"
              onClick={() => navigate('/admin/products')}
              className="flex-1 bg-white border border-gray-200 text-gray-900 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 bg-black text-white px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 shadow-md shadow-black/10"
            >
              <Save className="w-4 h-4" /> Save Product
            </button>
          </motion.div>
        </div>

      </form>
    </div>
  );
};

export default AddProduct;
