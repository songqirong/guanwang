import React, { useState } from 'react';
import { CheckCircle, ArrowRight, Star, Users, Award, Clock, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface CustomFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  requirements: string;
  timeline: string;
}

const CustomService: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<CustomFormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    projectType: '',
    budget: '',
    requirements: '',
    timeline: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(t('customService.contact.form.submitSuccess'));
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      projectType: '',
      budget: '',
      requirements: '',
      timeline: ''
    });
    setIsSubmitting(false);
  };

  const customProcess = [
    {
      step: '01',
      title: t('customService.process.steps.0.title'),
      description: t('customService.process.steps.0.description'),
      icon: '🔍'
    },
    {
      step: '02',
      title: t('customService.process.steps.1.title'),
      description: t('customService.process.steps.1.description'),
      icon: '📐'
    },
    {
      step: '03',
      title: t('customService.process.steps.2.title'),
      description: t('customService.process.steps.2.description'),
      icon: '🔧'
    },
    {
      step: '04',
      title: t('customService.process.steps.3.title'),
      description: t('customService.process.steps.3.description'),
      icon: '🏭'
    }
  ];

  const getServiceTypes = () => [
    {
      title: t('customService.types.smart.title'),
      description: t('customService.types.smart.description'),
      features: [
        t('customService.types.smart.features.0'),
        t('customService.types.smart.features.1'),
        t('customService.types.smart.features.2'),
        t('customService.types.smart.features.3')
      ],
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20smart%20home%20lighting%20system%20with%20LED%20strips%20and%20intelligent%20control%20panels%20in%20luxury%20living%20room&image_size=landscape_4_3'
    },
    {
      title: t('customService.types.commercial.title'),
      description: t('customService.types.commercial.description'),
      features: [
        t('customService.types.commercial.features.0'),
        t('customService.types.commercial.features.1'),
        t('customService.types.commercial.features.2'),
        t('customService.types.commercial.features.3')
      ],
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20commercial%20LED%20lighting%20in%20modern%20office%20building%20with%20sleek%20design&image_size=landscape_4_3'
    },
    {
      title: t('customService.types.outdoor.title'),
      description: t('customService.types.outdoor.description'),
      features: [
        t('customService.types.outdoor.features.0'),
        t('customService.types.outdoor.features.1'),
        t('customService.types.outdoor.features.2'),
        t('customService.types.outdoor.features.3')
      ],
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20outdoor%20landscape%20lighting%20with%20colorful%20LED%20strips%20illuminating%20garden%20and%20architecture&image_size=landscape_4_3'
    }
  ];

  const serviceTypes = getServiceTypes();

  const getSuccessCases = () => [
    {
      title: t('customService.cases.items.0.title'),
      client: t('customService.cases.items.0.client'),
      description: t('customService.cases.items.0.description'),
      result: t('customService.cases.items.0.result'),
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20hotel%20lobby%20with%20elegant%20LED%20lighting%20design%20warm%20atmosphere&image_size=square'
    },
    {
      title: t('customService.cases.items.1.title'),
      client: t('customService.cases.items.1.client'),
      description: t('customService.cases.items.1.description'),
      result: t('customService.cases.items.1.result'),
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20home%20lighting%20control%20system%20in%20modern%20villa%20with%20mobile%20app%20interface&image_size=square'
    },
    {
      title: t('customService.cases.items.2.title'),
      client: t('customService.cases.items.2.client'),
      description: t('customService.cases.items.2.description'),
      result: t('customService.cases.items.2.result'),
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20shopping%20mall%20interior%20with%20energy%20efficient%20LED%20lighting%20bright%20commercial%20space&image_size=square'
    }
  ];

  const successCases = getSuccessCases();

  const getServiceAdvantages = () => [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: t('customService.advantages.items.0.title'),
      description: t('customService.advantages.items.0.description')
    },
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: t('customService.advantages.items.1.title'),
      description: t('customService.advantages.items.1.description')
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: t('customService.advantages.items.2.title'),
      description: t('customService.advantages.items.2.description')
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      title: t('customService.advantages.items.3.title'),
      description: t('customService.advantages.items.3.description')
    }
  ];

  const serviceAdvantages = getServiceAdvantages();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 pt-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('customService.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              {t('customService.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact-form" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                {t('customService.hero.consultNow')}
              </a>
              <a href="#process" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                {t('customService.hero.learnProcess')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Process */}
      <section id="process" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('customService.process.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('customService.process.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {customProcess.map((process, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <span className="text-3xl">{process.icon}</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {process.step}
                  </div>
                  {index < customProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full">
                      <ArrowRight className="w-6 h-6 text-blue-300 mx-auto" />
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('customService.types.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('customService.types.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {serviceTypes.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{t(`customService.types.${index === 0 ? 'smart' : index === 1 ? 'commercial' : 'outdoor'}.title`)}</h3>
                  <p className="text-gray-600 mb-4">{t(`customService.types.${index === 0 ? 'smart' : index === 1 ? 'commercial' : 'outdoor'}.description`)}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {t(`customService.types.${index === 0 ? 'smart' : index === 1 ? 'commercial' : 'outdoor'}.features.${featureIndex}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Cases */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('customService.cases.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('customService.cases.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successCases.map((case_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={case_.image} 
                    alt={case_.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{t(`customService.cases.items.${index}.title`)}</h3>
                  <p className="text-blue-600 font-medium mb-3">{t(`customService.cases.items.${index}.client`)}</p>
                  <p className="text-gray-600 mb-4">{t(`customService.cases.items.${index}.description`)}</p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-700 font-medium text-sm">
                      <Star className="w-4 h-4 inline mr-1" />
                      {t(`customService.cases.items.${index}.result`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Advantages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('customService.advantages.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('customService.advantages.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceAdvantages.map((advantage, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{t(`customService.advantages.items.${index}.title`)}</h3>
                <p className="text-gray-600">{t(`customService.advantages.items.${index}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('customService.contact.title')}
              </h2>
              <p className="text-xl text-gray-600">
                {t('customService.contact.subtitle')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-gray-50 p-8 rounded-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.name')} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('customService.contact.form.namePlaceholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.company')}
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('customService.contact.form.companyPlaceholder')}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.phone')} *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('customService.contact.form.phonePlaceholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.email')} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('customService.contact.form.emailPlaceholder')}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.projectType')} *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">{t('customService.contact.form.projectTypePlaceholder')}</option>
                        <option value="commercial">{t('customService.contact.form.projectTypes.commercial')}</option>
                        <option value="residential">{t('customService.contact.form.projectTypes.residential')}</option>
                        <option value="landscape">{t('customService.contact.form.projectTypes.landscape')}</option>
                        <option value="industrial">{t('customService.contact.form.projectTypes.industrial')}</option>
                        <option value="other">{t('customService.contact.form.projectTypes.other')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('customService.contact.form.budget')}
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">{t('customService.contact.form.budgetPlaceholder')}</option>
                        <option value="under-100k">{t('customService.contact.form.budgetRanges.under100k')}</option>
                        <option value="100k-500k">{t('customService.contact.form.budgetRanges.100k500k')}</option>
                        <option value="500k-1m">{t('customService.contact.form.budgetRanges.500k1m')}</option>
                        <option value="over-1m">{t('customService.contact.form.budgetRanges.over1m')}</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('customService.contact.form.requirements')} *
                    </label>
                    <textarea
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('customService.contact.form.requirementsPlaceholder')}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('customService.contact.form.deadline')}
                    </label>
                    <input
                      type="date"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                  >
                    {isSubmitting ? t('customService.contact.form.submitting') : t('customService.contact.form.submit')}
                  </button>
                </form>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">{t('customService.contact.info.title')}</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-blue-600 mt-1" />
                      <div>
                        <p className="font-medium text-gray-800">{t('customService.contact.info.phone.label')}</p>
                        <p className="text-gray-600">{t('customService.contact.info.phone.office')}</p>
                        <p className="text-gray-600">{t('customService.contact.info.phone.mobile')}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-blue-600 mt-1" />
                      <div>
                        <p className="font-medium text-gray-800">{t('customService.contact.info.email.label')}</p>
                        <p className="text-gray-600">{t('customService.contact.info.email.address')}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                      <div>
                        <p className="font-medium text-gray-800">{t('customService.contact.info.address.label')}</p>
                        <p className="text-gray-600">{t('customService.contact.info.address.detail')}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">{t('customService.contact.promise.title')}</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {t('customService.contact.promise.items.response')}
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {t('customService.contact.promise.items.proposal')}
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {t('customService.contact.promise.items.survey')}
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {t('customService.contact.promise.items.warranty')}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomService;