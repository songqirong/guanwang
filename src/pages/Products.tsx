import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// 产品类型定义
interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  image: string;
  specs: string[];
  description: string;
  isHot?: boolean;
  isNew?: boolean;
}

// 产品分类
const getCategories = (t: (key: string) => string) => [
  { id: 'all', name: t('products.categories.all'), count: 0 },
  { id: 'led-strip', name: t('products.categories.ledStrip'), count: 12 },
  { id: 'cabinet-light', name: t('products.categories.cabinetLight'), count: 8 },
  { id: 'lightbox-strip', name: t('products.categories.lightboxStrip'), count: 6 },
  { id: 'shelf-light', name: t('products.categories.shelfLight'), count: 10 },
  { id: 'freezer-light', name: t('products.categories.freezerLight'), count: 5 },
  { id: 'panel-light', name: t('products.categories.panelLight'), count: 7 },
];

// 获取产品数据的函数
const getProducts = (t: (key: string) => string): Product[] => [
  {
    id: '1',
    name: t('products.items.led5630.name'),
    category: 'led-strip',
    price: '¥25.00',
    originalPrice: '¥35.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20strip%20light%205630%20SMD%2072%20LEDs%20per%20meter%20warm%20white%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.items.led5630.specs.chip'),
      t('products.items.led5630.specs.ledCount'),
      t('products.items.led5630.specs.colorTemp'),
      t('products.items.led5630.specs.voltage')
    ],
    description: t('products.items.led5630.description'),
    isHot: true,
  },
  {
    id: '2',
    name: t('products.items.led2835.name'),
    category: 'cabinet-light',
    price: '¥18.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20cabinet%20light%20strip%202835%20SMD%2060%20LEDs%20under%20cabinet%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.specifications.ledType'),
      t('products.specifications.ledCount'),
      t('products.specifications.colorTemp'),
      t('products.specifications.voltage')
    ],
    description: t('products.items.led2835.description'),
    isNew: true,
  },
  {
    id: '3',
    name: t('products.items.led3528.name'),
    category: 'lightbox-strip',
    price: '¥22.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20lightbox%20strip%203528%20SMD%20120%20LEDs%20advertising%20lightbox%20illumination%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.specifications.ledType'),
      t('products.specifications.ledCount'),
      t('products.specifications.colorTemp'),
      t('products.specifications.voltage')
    ],
    description: t('products.items.led3528.description'),
  },
  {
    id: '4',
    name: t('products.items.led5050.name'),
    category: 'shelf-light',
    price: '¥32.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20shelf%20light%20strip%205050%20SMD%2030%20LEDs%20retail%20display%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.specifications.ledType'),
      t('products.specifications.ledCount'),
      t('products.specifications.colorTemp'),
      t('products.specifications.voltage')
    ],
    description: t('products.items.led5050.description'),
    isHot: true,
  },
  {
    id: '5',
    name: t('products.items.led2835freezer.name'),
    category: 'freezer-light',
    price: '¥28.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20freezer%20light%20strip%202835%20SMD%2048%20LEDs%20refrigerator%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.specifications.ledType'),
      t('products.specifications.ledCount'),
      t('products.specifications.colorTemp'),
      t('products.specifications.voltage')
    ],
    description: t('products.items.led2835freezer.description'),
  },
  {
    id: '6',
    name: t('products.items.ledpanel.name'),
    category: 'panel-light',
    price: '¥85.00',
    originalPrice: '¥120.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20panel%20light%20600x600mm%20square%20ceiling%20light%20office%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
    specs: [
      t('products.specifications.dimensions'),
      t('products.specifications.power'),
      t('products.specifications.colorTemp'),
      t('products.specifications.voltage')
    ],
    description: t('products.items.ledpanel.description'),
    isNew: true,
  },
];

// 价格范围
const getPriceRanges = (t: (key: string) => string) => [
  { id: 'all', label: t('products.priceRanges.all'), min: 0, max: Infinity },
  { id: 'low', label: t('products.priceRanges.low'), min: 0, max: 30 },
  { id: 'mid', label: t('products.priceRanges.mid'), min: 30, max: 60 },
  { id: 'high', label: t('products.priceRanges.high'), min: 60, max: Infinity },
];

export default function Products() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const categories = getCategories(t);
  const priceRanges = getPriceRanges(t);
  const products = getProducts(t);

  // 筛选产品
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // 分类筛选
      const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
      
      // 价格筛选
      const priceRange = priceRanges.find(range => range.id === selectedPriceRange);
      const productPrice = parseFloat(product.price.replace('¥', ''));
      const priceMatch = !priceRange || (productPrice >= priceRange.min && productPrice <= priceRange.max);
      
      // 搜索筛选
      const searchMatch = searchTerm === '' || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.specs.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return categoryMatch && priceMatch && searchMatch;
    });
  }, [selectedCategory, selectedPriceRange, searchTerm, priceRanges, products]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面头部 */}
      <div className="bg-white shadow-sm pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('products.title')}</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 侧边栏筛选 */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              {/* 搜索框 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('products.search.label')}
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder={t('products.search.placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* 产品分类 */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">{t('products.categories.title')}</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{category.name}</span>
                        {category.count > 0 && (
                          <span className="text-xs text-gray-400">({category.count})</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 价格筛选 */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">{t('products.priceRanges.title')}</h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <button
                      key={range.id}
                      onClick={() => setSelectedPriceRange(range.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedPriceRange === range.id
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 主内容区 */}
          <div className="flex-1">
            {/* 工具栏 */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    {t('products.results.found')} <span className="font-medium text-gray-900">{filteredProducts.length}</span> {t('products.results.products')}
                  </span>
                  
                  {/* 移动端筛选按钮 */}
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <Filter className="w-4 h-4" />
                    {t('products.filter')}
                  </button>
                </div>

                {/* 视图切换 */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'grid'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'list'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 产品列表 */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{t('products.noResults.title')}</h3>
                <p className="text-gray-600">{t('products.noResults.description')}</p>
              </div>
            ) : (
              <div className={`${
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }`}>
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    t={t}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 产品卡片组件
interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  t: (key: string) => string;
}

function ProductCard({ product, viewMode, t }: ProductCardProps) {
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
        <div className="flex gap-6">
          <div className="relative w-32 h-32 flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-lg"
            />
            {product.isHot && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {t('products.tags.hot')}
              </span>
            )}
            {product.isNew && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                {t('products.tags.new')}
              </span>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </h3>
              <div className="text-right">
                <div className="text-xl font-bold text-blue-600">{product.price}</div>
                {product.originalPrice && (
                  <div className="text-sm text-gray-400 line-through">{product.originalPrice}</div>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 mb-3">{product.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {product.specs.map((spec, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                >
                  {spec}
                </span>
              ))}
            </div>
            
            <div className="flex gap-3">
              <Link
                to={`/products/${product.id}`}
                className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('products.viewDetails')}
              </Link>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                {t('products.inquiry')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.isHot && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {t('products.tags.hot')}
          </span>
        )}
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            {t('products.tags.new')}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {product.specs.slice(0, 3).map((spec, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {spec}
            </span>
          ))}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-lg font-bold text-blue-600">{product.price}</div>
            {product.originalPrice && (
              <div className="text-sm text-gray-400 line-through">{product.originalPrice}</div>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Link
            to={`/products/${product.id}`}
            className="flex-1 bg-blue-600 text-white text-center py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            {t('products.viewDetails')}
          </Link>
          <Link
            to="/contact"
            className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm text-center"
          >
            {t('products.inquiry')}
          </Link>
        </div>
      </div>
    </div>
  );
}