import React, { useState } from 'react';
import { MapPin, Phone, Clock, User, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LeafletMap from '../components/LeafletMap';

interface FormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  productType: string;
  message: string;
}

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    company: '',
    productType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟表单提交
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitMessage(t('contact.form.successMessage'));
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        productType: '',
        message: ''
      });
    } catch {
      setSubmitMessage(t('contact.form.errorMessage'));
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 5000);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: t('contact.info.landline.title'),
      content: '086 0755 29041981',
      link: 'tel:+8607552904198'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: t('contact.info.mobile.title'),
      content: '13509652082',
      link: 'tel:+8613509652082'
    },
    {
      icon: <User className="w-6 h-6" />,
      title: t('contact.info.support.title'),
      content: t('contact.info.support.content'),
      link: 'tel:+8613509652082'
    },
    {
      icon: <User className="w-6 h-6" />,
      title: t('contact.info.sales.title'),
      content: t('contact.info.sales.content'),
      link: 'tel:+8613691731981'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: t('contact.info.address.title'),
      content: t('contact.info.address.content'),
      link: ''
    },
    {
      icon: <ExternalLink className="w-6 h-6" />,
      title: t('contact.info.alibaba.title'),
      content: 'sqtled.1688.com',
      link: 'https://sqtled.1688.com/'
    }
  ];

  const productTypes = [
    { value: 'led-strip', label: t('contact.form.productTypes.ledStrip') },
    { value: 'cabinet-light', label: t('contact.form.productTypes.cabinetLight') },
    { value: 'lightbox-strip', label: t('contact.form.productTypes.lightboxStrip') },
    { value: 'shelf-light', label: t('contact.form.productTypes.shelfLight') },
    { value: 'panel-light', label: t('contact.form.productTypes.panelLight') },
    { value: 'tube-light', label: t('contact.form.productTypes.tubeLight') },
    { value: 'other', label: t('contact.form.productTypes.other') }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 联系信息 */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {t('contact.info.title')}
            </h2>
            
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    {item.link ? (
                      <a 
                        href={item.link}
                        className="text-gray-600 hover:text-blue-600 transition-colors"
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-gray-600">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* 工作时间 */}
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">{t('contact.workingHours.title')}</h3>
              </div>
              <div className="text-gray-600 space-y-1">
                <p>{t('contact.workingHours.weekdays')}</p>
                <p>{t('contact.workingHours.saturday')}</p>
                <p>{t('contact.workingHours.sunday')}</p>
              </div>
            </div>
          </div>

          {/* 在线询价表单 */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {t('contact.form.title')}
            </h2>
            
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.form.fields.name.label')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={t('contact.form.fields.name.placeholder')}
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.form.fields.phone.label')}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={t('contact.form.fields.phone.placeholder')}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.form.fields.email.label')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={t('contact.form.fields.email.placeholder')}
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.form.fields.company.label')}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={t('contact.form.fields.company.placeholder')}
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <label htmlFor="productType" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('contact.form.fields.productType.label')}
                </label>
                <select
                  id="productType"
                  name="productType"
                  value={formData.productType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="">{t('contact.form.fields.productType.placeholder')}</option>
                  {productTypes.map((type, index) => (
                    <option key={index} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="mt-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('contact.form.fields.message.label')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  placeholder={t('contact.form.fields.message.placeholder')}
                />
              </div>
              
              {submitMessage && (
                <div className={`mt-4 p-4 rounded-lg ${
                  submitMessage === t('contact.form.successMessage')
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {submitMessage}
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
              </button>
            </form>
          </div>
        </div>

        {/* 地图展示 */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {t('contact.location.title')}
          </h2>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <LeafletMap className="rounded-t-lg" />
            </div>
            
            <div className="p-6 bg-gray-50">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.location.companyName')}
                  </h3>
                  <p className="text-gray-600">
                    {t('contact.location.address')}
                  </p>
                  <p className="text-gray-600 mt-2">
                    {t('contact.location.transportation')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;