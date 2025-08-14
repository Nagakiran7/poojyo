import { useState } from 'react';
import { Plus, Minus, Search, Filter } from 'lucide-react';

interface StoreItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  rating?: number;
  originalPrice?: number;
}

export default function Store() {
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const storeItems: StoreItem[] = [
    // Prasad Items
    {
      id: 'tirupati-laddu',
      name: 'Tirupati Balaji Laddu',
      category: 'Prasad',
      price: 250,
      image: '🍯',
      description: 'Sacred laddu prasadam from Tirupati temple',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'golden-temple-karah',
      name: 'Golden Temple Karah Prasad',
      category: 'Prasad',
      price: 150,
      image: '🥣',
      description: 'Holy karah prasad from the Golden Temple',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'jagannath-mahaprasad',
      name: 'Jagannath Mahaprasad',
      category: 'Prasad',
      price: 300,
      image: '🍛',
      description: 'Divine mahaprasad from Lord Jagannath',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'kashi-peda',
      name: 'Kashi Vishwanath Peda',
      category: 'Prasad',
      price: 200,
      image: '🍮',
      description: 'Blessed peda from Kashi Vishwanath',
      inStock: true,
      rating: 4.7
    },
    {
      id: 'shirdi-udi',
      name: 'Shirdi Sai Udi',
      category: 'Prasad',
      price: 100,
      image: '🏺',
      description: 'Sacred udi (holy ash) from Shirdi',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'meenakshi-coconut',
      name: 'Meenakshi Temple Coconut',
      category: 'Prasad',
      price: 180,
      image: '🥥',
      description: 'Blessed coconut prasadam from Madurai',
      inStock: true,
      rating: 4.6
    },

    // Rudraksha Items
    {
      id: 'rudraksha-1-mukhi',
      name: '1 Mukhi Rudraksha',
      category: 'Rudraksha',
      price: 15000,
      originalPrice: 18000,
      image: '📿',
      description: 'Rare 1 faced Rudraksha for spiritual awakening',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'rudraksha-5-mukhi',
      name: '5 Mukhi Rudraksha',
      category: 'Rudraksha',
      price: 500,
      image: '📿',
      description: 'Most common Rudraksha for general well-being',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'rudraksha-6-mukhi',
      name: '6 Mukhi Rudraksha',
      category: 'Rudraksha',
      price: 800,
      image: '📿',
      description: 'For knowledge and wisdom enhancement',
      inStock: true,
      rating: 4.7
    },
    {
      id: 'rudraksha-7-mukhi',
      name: '7 Mukhi Rudraksha',
      category: 'Rudraksha',
      price: 1200,
      image: '📿',
      description: 'For wealth and prosperity',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'rudraksha-mala-108',
      name: 'Rudraksha Mala (108 beads)',
      category: 'Rudraksha',
      price: 2500,
      originalPrice: 3000,
      image: '📿',
      description: 'Complete 108 bead Rudraksha mala for meditation',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'rudraksha-bracelet',
      name: 'Rudraksha Bracelet',
      category: 'Rudraksha',
      price: 800,
      image: '📿',
      description: 'Stylish Rudraksha bracelet for daily wear',
      inStock: true,
      rating: 4.6
    },

    // Puja Materials
    {
      id: 'brass-diya-set',
      name: 'Brass Diya Set (5 pieces)',
      category: 'Puja Materials',
      price: 450,
      image: '🪔',
      description: 'Traditional brass diyas for puja and festivals',
      inStock: true,
      rating: 4.7
    },
    {
      id: 'copper-kalash',
      name: 'Copper Kalash',
      category: 'Puja Materials',
      price: 1200,
      image: '🏺',
      description: 'Pure copper kalash for religious ceremonies',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'silver-puja-thali',
      name: 'Silver Puja Thali',
      category: 'Puja Materials',
      price: 3500,
      originalPrice: 4000,
      image: '🥘',
      description: 'Elegant silver plated puja thali set',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'incense-sticks-set',
      name: 'Premium Incense Sticks Set',
      category: 'Puja Materials',
      price: 300,
      image: '🔥',
      description: 'Assorted premium incense sticks (10 varieties)',
      inStock: true,
      rating: 4.5
    },
    {
      id: 'camphor-tablets',
      name: 'Pure Camphor Tablets',
      category: 'Puja Materials',
      price: 150,
      image: '⚪',
      description: 'Pure camphor tablets for aarti',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'kumkum-turmeric-set',
      name: 'Kumkum & Turmeric Set',
      category: 'Puja Materials',
      price: 200,
      image: '🟡',
      description: 'Pure kumkum and turmeric powder set',
      inStock: true,
      rating: 4.7
    },
    {
      id: 'brass-bell',
      name: 'Brass Puja Bell',
      category: 'Puja Materials',
      price: 350,
      image: '🔔',
      description: 'Traditional brass bell with clear sound',
      inStock: true,
      rating: 4.6
    },
    {
      id: 'sandalwood-paste',
      name: 'Pure Sandalwood Paste',
      category: 'Puja Materials',
      price: 800,
      image: '🟤',
      description: 'Authentic sandalwood paste for tilaka',
      inStock: true,
      rating: 4.9
    },

    // Gemstones
    {
      id: 'yellow-sapphire',
      name: 'Yellow Sapphire (Pukhraj)',
      category: 'Gemstones',
      price: 12000,
      originalPrice: 15000,
      image: '💎',
      description: 'Natural yellow sapphire for Jupiter',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'blue-sapphire',
      name: 'Blue Sapphire (Neelam)',
      category: 'Gemstones',
      price: 18000,
      image: '💎',
      description: 'Natural blue sapphire for Saturn',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'ruby-stone',
      name: 'Ruby (Manik)',
      category: 'Gemstones',
      price: 15000,
      image: '💎',
      description: 'Natural ruby stone for Sun',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'emerald-stone',
      name: 'Emerald (Panna)',
      category: 'Gemstones',
      price: 20000,
      image: '💎',
      description: 'Natural emerald for Mercury',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'pearl-moti',
      name: 'Pearl (Moti)',
      category: 'Gemstones',
      price: 5000,
      image: '💎',
      description: 'Natural pearl for Moon',
      inStock: true,
      rating: 4.7
    },

    // Yantras
    {
      id: 'sri-yantra-copper',
      name: 'Sri Yantra (Copper)',
      category: 'Yantras',
      price: 2500,
      image: '🔯',
      description: 'Sacred Sri Yantra in pure copper',
      inStock: true,
      rating: 4.9
    },
    {
      id: 'kuber-yantra',
      name: 'Kuber Yantra',
      category: 'Yantras',
      price: 1500,
      image: '🔯',
      description: 'Yantra for wealth and prosperity',
      inStock: true,
      rating: 4.8
    },
    {
      id: 'ganesh-yantra',
      name: 'Ganesh Yantra',
      category: 'Yantras',
      price: 1200,
      image: '🔯',
      description: 'Yantra for removing obstacles',
      inStock: true,
      rating: 4.7
    },
    {
      id: 'navagraha-yantra',
      name: 'Navagraha Yantra',
      category: 'Yantras',
      price: 3000,
      image: '🔯',
      description: 'Nine planets yantra for astrological benefits',
      inStock: true,
      rating: 4.9
    }
  ];

  const categories = ['All', 'Prasad', 'Rudraksha', 'Puja Materials', 'Gemstones', 'Yantras'];

  const filteredItems = storeItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = {...prev};
      if (newCart[itemId] && newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = storeItems.find(p => p.id === itemId);
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Spiritual Store</h1>
        <p className="text-gray-600">Sacred items, puja materials, and spiritual accessories</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for spiritual items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">
            {filteredItems.length} items found
          </span>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-xl hover:bg-orange-200 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Categories</span>
          </button>
        </div>

        {showFilters && (
          <div className="border-t pt-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedCategory === category
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Cart Summary */}
      {getCartItemCount() > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="font-semibold text-yellow-800">
                {getCartItemCount()} items in cart
              </span>
              <p className="text-sm text-yellow-700">Total: ₹{getCartTotal().toLocaleString()}</p>
            </div>
            <button className="bg-yellow-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-yellow-700 transition-colors">
              View Cart
            </button>
          </div>
        </div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{item.image}</div>
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                
                {item.rating && (
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-xl font-bold text-orange-600">₹{item.price.toLocaleString()}</span>
                  {item.originalPrice && (
                    <span className="text-sm text-gray-500 line-through ml-2">₹{item.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  item.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {item.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              
              <div className="flex justify-center">
                {cart[item.id] ? (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-semibold">{cart[item.id]}</span>
                    <button
                      onClick={() => addToCart(item.id)}
                      className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(item.id)}
                    disabled={!item.inStock}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:shadow-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or category filter</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Checkout Button */}
      {getCartItemCount() > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-30">
          <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95">
            Proceed to Checkout - ₹{getCartTotal().toLocaleString()}
          </button>
        </div>
      )}

      {/* Store Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">✅</span>
            <div>
              <h3 className="font-medium text-gray-900">Authentic Products</h3>
              <p className="text-sm text-gray-600">All items are genuine and blessed</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🚚</span>
            <div>
              <h3 className="font-medium text-gray-900">Safe Delivery</h3>
              <p className="text-sm text-gray-600">Careful packaging and timely delivery</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🔒</span>
            <div>
              <h3 className="font-medium text-gray-900">Secure Payment</h3>
              <p className="text-sm text-gray-600">Multiple payment options available</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📞</span>
            <div>
              <h3 className="font-medium text-gray-900">Expert Support</h3>
              <p className="text-sm text-gray-600">Guidance on product selection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}