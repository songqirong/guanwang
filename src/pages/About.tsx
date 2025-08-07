import React from 'react';
import { Building2, Award, Factory, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  
  const advantages = [
    {
      icon: Building2,
      title: 'about.advantages.items.manufacturing.title',
      description: 'about.advantages.items.manufacturing.description'
    },
    {
      icon: Award,
      title: 'about.advantages.items.quality.title',
      description: 'about.advantages.items.quality.description'
    },
    {
      icon: Factory,
      title: 'about.advantages.items.customization.title',
      description: 'about.advantages.items.customization.description'
    },
    {
      icon: Users,
      title: 'about.advantages.items.service.title',
      description: 'about.advantages.items.service.description'
    }
  ];

  const timeline = [
    {
      year: "2009",
      title: t('about.timeline.items.2009.title'),
      description: t('about.timeline.items.2009.description')
    },
    {
      year: "2012",
      title: t('about.timeline.items.2012.title'),
      description: t('about.timeline.items.2012.description')
    },
    {
      year: "2015",
      title: t('about.timeline.items.2015.title'),
      description: t('about.timeline.items.2015.description')
    },
    {
      year: "2018",
      title: t('about.timeline.items.2018.title'),
      description: t('about.timeline.items.2018.description')
    },
    {
      year: "2021",
      title: t('about.timeline.items.2021.title'),
      description: t('about.timeline.items.2021.description')
    },
    {
      year: "2025",
      title: t('about.timeline.items.2025.title'),
      description: t('about.timeline.items.2025.description')
    }
  ];

  const certifications = [
    {
      name: t('about.certifications.items.iso9001.name'),
      description: t('about.certifications.items.iso9001.description')
    },
    {
      name: t('about.certifications.items.iso14001.name'),
      description: t('about.certifications.items.iso14001.description')
    },
    {
      name: t('about.certifications.items.ce.name'),
      description: t('about.certifications.items.ce.description')
    },
    {
      name: t('about.certifications.items.rohs.name'),
      description: t('about.certifications.items.rohs.description')
    },
    {
      name: t('about.certifications.items.fcc.name'),
      description: t('about.certifications.items.fcc.description')
    },
    {
      name: t('about.certifications.items.patent.name'),
      description: t('about.certifications.items.patent.description')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 pt-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t('about.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t('about.hero.subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold">16+</div>
              <div className="text-blue-200">{t('about.hero.stats.experience')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">12000+</div>
              <div className="text-blue-200">{t('about.hero.stats.facility')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-blue-200">{t('about.hero.stats.clients')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-blue-200">{t('about.hero.stats.countries')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {t('about.introduction.title')}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  {t('about.introduction.paragraph1')}
                </p>
                <p>
                  {t('about.introduction.paragraph2')}
                </p>
                <p>
                  {t('about.introduction.paragraph3')}
                </p>
                <p>
                  {t('about.introduction.paragraph4')}
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20LED%20manufacturing%20facility%20with%20advanced%20production%20lines%20and%20quality%20control%20equipment%2C%20clean%20and%20bright%20industrial%20environment&image_size=landscape_4_3" 
                alt={t('about.images.facilityAlt')} 
                className="rounded-lg shadow-lg w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Advantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('about.advantages.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('about.advantages.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t(advantage.title)}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t(advantage.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Corporate Culture */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('about.culture.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('about.culture.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('about.culture.values.title')}
              </h3>
              <p className="text-gray-600">
                {t('about.culture.values.description')}
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('about.culture.mission.title')}
              </h3>
              <p className="text-gray-600">
                {t('about.culture.mission.description')}
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('about.culture.spirit.title')}
              </h3>
              <p className="text-gray-600">
                {t('about.culture.spirit.description')}
              </p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('about.culture.motto.title')}
              </h3>
              <p className="text-gray-600 text-lg">
                {t('about.culture.motto.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Development Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('about.timeline.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('about.timeline.subtitle')}
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Factory & Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('about.facility.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('about.facility.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20LED%20production%20line%20with%20automated%20equipment%20and%20workers%20in%20clean%20uniforms&image_size=landscape_4_3" 
                alt={t('about.images.workshopAlt')} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {t('about.facility.workshop.title')}
                </h3>
                <p className="text-gray-600">
                  {t('about.facility.workshop.description')}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=quality%20control%20laboratory%20with%20testing%20equipment%20for%20LED%20products&image_size=landscape_4_3" 
                alt={t('about.images.qualityControlAlt')} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {t('about.facility.qc.title')}
                </h3>
                <p className="text-gray-600">
                  {t('about.facility.qc.description')}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=research%20and%20development%20laboratory%20with%20LED%20testing%20equipment%20and%20engineers&image_size=landscape_4_3" 
                alt={t('about.images.rdCenterAlt')} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {t('about.facility.rd.title')}
                </h3>
                <p className="text-gray-600">
                  {t('about.facility.rd.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('about.certifications.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('about.certifications.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {t('about.contact.title')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t('about.contact.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {t('about.contact.contact')}
            </Link>
            <Link 
              to="/products" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              {t('about.contact.products')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;