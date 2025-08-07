import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, Share2, Check, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// 产品详情类型定义
interface ProductDetail {
  id: string;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  images: string[];
  description: string;
  features: string[];
  specifications: {
    [key: string]: string;
  };
  applications: {
    title: string;
    description: string;
    image: string;
  }[];
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
}

// 获取产品详情数据的函数
const getProductDetails = (t: (key: string) => string): { [key: string]: ProductDetail } => ({
  '1': {
    id: '1',
    name: t('products.items.led5630.name'),
    category: t('products.categories.ledStrips'),
    price: '¥25.00',
    originalPrice: '¥35.00',
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20strip%20light%205630%20SMD%2072%20LEDs%20per%20meter%20warm%20white%20professional%20product%20photography%20white%20background&image_size=square',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20strip%20light%205630%20SMD%20installation%20diagram%20technical%20drawing%20white%20background&image_size=square',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20strip%20light%205630%20SMD%20application%20scene%20commercial%20lighting%20showcase&image_size=square',
    ],
    description: t('products.items.led5630.description'),
    features: [
      t('products.items.led5630.specs.chip'),
      t('products.items.led5630.specs.ledCount'),
      t('products.items.led5630.specs.colorTemp'),
      t('products.items.led5630.specs.voltage'),
      t('products.items.led5630.specs.cuttable'),
      t('products.items.led5630.specs.warranty'),
    ],
    specifications: {
      [t('products.specifications.model')]: t('products.items.led5630.values.model'),
      [t('products.specifications.ledType')]: t('products.items.led5630.values.ledType'),
      [t('products.specifications.ledCount')]: t('products.items.led5630.values.ledCount'),
      [t('products.specifications.colorTemp')]: t('products.items.led5630.values.colorTemp'),
      [t('products.specifications.voltage')]: t('products.items.led5630.values.voltage'),
      [t('products.specifications.power')]: t('products.items.led5630.values.power'),
      [t('products.specifications.luminousFlux')]: t('products.items.led5630.values.luminousFlux'),
      [t('products.specifications.beamAngle')]: t('products.items.led5630.values.beamAngle'),
      [t('products.specifications.ipRating')]: t('products.items.led5630.values.ipRating'),
      [t('products.specifications.workingTemp')]: t('products.items.led5630.values.workingTemp'),
      [t('products.specifications.dimensions')]: t('products.items.led5630.values.dimensions'),
      [t('products.specifications.cuttingLength')]: t('products.items.led5630.values.cuttingLength'),
      [t('products.specifications.packaging')]: t('products.items.led5630.values.packaging'),
    },
    applications: [
      {
        title: t('products.applications.commercial.title'),
        description: t('products.applications.commercial.description'),
        image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=commercial%20display%20lighting%20LED%20strip%20showcase%20retail%20store%20modern%20interior&image_size=landscape_4_3',
      },
      {
        title: t('products.applications.home.title'),
        description: t('products.applications.home.description'),
        image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=home%20decoration%20LED%20strip%20lighting%20living%20room%20modern%20interior%20design&image_size=landscape_4_3',
      },
      {
        title: t('products.applications.office.title'),
        description: t('products.applications.office.description'),
        image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=office%20lighting%20LED%20strip%20modern%20workplace%20professional%20environment&image_size=landscape_4_3',
      },
    ],
    rating: 4.8,
    reviews: 156,
    inStock: true,
    tags: ['hot', 'high-brightness', 'energy-saving', 'long-life'],
  },
  // 可以添加更多产品详情...
});

// 获取相关产品数据的函数
const getRelatedProducts = (t: (key: string) => string) => [
  {
    id: '2',
    name: t('products.items.led2835.name'),
    price: '¥18.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20cabinet%20light%20strip%202835%20SMD%2060%20LEDs%20under%20cabinet%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
  },
  {
    id: '3',
    name: t('products.items.led3528.name'),
    price: '¥22.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20lightbox%20strip%203528%20SMD%20120%20LEDs%20advertising%20lightbox%20illumination%20professional%20product%20photography%20white%20background&image_size=square',
  },
  {
    id: '4',
    name: t('products.items.led5050.name'),
    price: '¥32.00',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20shelf%20light%20strip%205050%20SMD%2030%20LEDs%20retail%20display%20lighting%20professional%20product%20photography%20white%20background&image_size=square',
  },
];

export default function ProductDetail() {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'applications'>('description');

  const mockProductDetails = getProductDetails(t);
  const relatedProducts = getRelatedProducts(t);
  const product = id ? mockProductDetails[id] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('products.productDetail.notFound.title')}</h1>
          <p className="text-gray-600 mb-8">{t('products.productDetail.notFound.description')}</p>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('products.productDetail.notFound.backToProducts')}
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 面包屑导航 */}
      <div className="bg-white border-b pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-700">{t('nav.home')}</Link>
            <span className="text-gray-400">/</span>
            <Link to="/products" className="text-gray-500 hover:text-gray-700">{t('nav.products')}</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.category}</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* 产品图片轮播 */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              
              {/* 图片指示器 */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* 缩略图 */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 产品信息 */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full"
                  >
                    {t(`products.tags.${tag}`)}
                  </span>
                ))}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">
                    {product.rating} ({product.reviews} {t('products.reviews')})
                  </span>
                </div>
                
                <div className={`text-sm font-medium ${
                  product.inStock ? 'text-green-600' : 'text-red-600'
                }`}>
                  {product.inStock ? t('products.productDetail.inStock') : t('products.productDetail.outOfStock')}
                </div>
              </div>
              
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold text-blue-600">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">{product.originalPrice}</span>
                )}
              </div>
            </div>

            {/* 产品特点 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('products.productDetail.features')}</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 购买选项 */}
            <div className="border-t pt-6">
              <div className="flex items-center gap-4 mb-6">
                <label className="text-sm font-medium text-gray-700">{t('products.productDetail.quantity')}:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  {t('products.productDetail.inquireNow')}
                </button>
                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 详细信息标签页 */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'description', label: t('products.productDetail.tabs.description') },
                { id: 'specifications', label: t('products.productDetail.tabs.specifications') },
                { id: 'applications', label: t('products.productDetail.tabs.applications') },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'description' | 'specifications' | 'applications')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}
            
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">{key}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'applications' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.applications.map((app, index) => (
                  <div key={index} className="text-center">
                    <img
                      src={app.image}
                      alt={app.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{app.title}</h4>
                    <p className="text-gray-600 text-sm">{app.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 相关产品推荐 */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('products.productDetail.relatedProducts')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <div key={relatedProduct.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <img
                  src={relatedProduct.image}
                  alt={relatedProduct.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                  <p className="text-blue-600 font-bold mb-3">{relatedProduct.price}</p>
                  <Link
                    to={`/products/${relatedProduct.id}`}
                    className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {t('products.viewDetails')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}