import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '../contexts/LanguageContext';

// 修复Leaflet默认图标问题
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LeafletMapProps {
  className?: string;
}

const LeafletMap: React.FC<LeafletMapProps> = ({ className = '' }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { language, t } = useLanguage();

  // 公司位置坐标 (深圳市宝安区石岩街道塘头社区宏发科技园E栋3楼)
  const companyLocation: [number, number] = [22.6, 113.9];

  useEffect(() => {
    if (!mapRef.current) return;

    // 如果地图已存在，先销毁
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    // 使用高德地图瓦片服务，支持中英文切换
    const getTileLayer = () => {
      const lang = language === 'en' ? 'en' : 'zh_cn';
      const tileUrl = `https://webrd0{s}.is.autonavi.com/appmaptile?lang=${lang}&size=1&scale=1&style=8&x={x}&y={y}&z={z}`;
      const attribution = '&copy; <a href="https://www.amap.com/">高德地图</a>';

      return L.tileLayer(tileUrl, {
        attribution: attribution,
        maxZoom: 18,
        subdomains: ['1', '2', '3', '4'],
      });
    };

    // 创建地图实例
    const map = L.map(mapRef.current, {
      center: companyLocation,
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    // 添加瓦片图层
    const tileLayer = getTileLayer();
    
    // 监听瓦片加载事件
    tileLayer.on('loading', () => setIsLoading(true));
    tileLayer.on('load', () => {
      setIsLoading(false);
      setHasError(false);
    });
    tileLayer.on('tileerror', () => {
      setIsLoading(false);
      setHasError(true);
    });
    
    tileLayer.addTo(map);

    // 添加公司位置标记
    const marker = L.marker(companyLocation).addTo(map);
    
    // 添加弹出窗口
    const popupContent = `
      <div style="text-align: center; font-family: Arial, sans-serif;">
        <h3 style="margin: 0 0 8px 0; color: #1f2937; font-size: 16px;">
          ${t('contact.location.companyName')}
        </h3>
        <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">
          ${t('contact.location.address')}
        </p>
        <p style="margin: 0; color: #6b7280; font-size: 12px;">
          ${t('contact.location.transportation')}
        </p>
      </div>
    `;
    
    marker.bindPopup(popupContent, {
      maxWidth: 300,
      className: 'custom-popup'
    });

    // 保存地图实例引用
    mapInstanceRef.current = map;

    // 清理函数
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [language, t]); // 当语言改变时重新创建地图

  return (
    <>
      <div className={`relative w-full h-full ${className}`} style={{ minHeight: '400px' }}>
        {/* 加载状态 */}
        {isLoading && (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
            <div className="flex flex-col items-center space-y-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="text-sm text-gray-600">{t('contact.location.loading') || '地图加载中...'}</span>
            </div>
          </div>
        )}
        
        {/* 错误状态 */}
        {hasError && !isLoading && (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
            <div className="text-center">
              <div className="text-red-500 mb-2">
                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <p className="text-sm text-gray-600">{t('contact.location.error') || '地图加载失败'}</p>
            </div>
          </div>
        )}
        
        <div 
          ref={mapRef} 
          className="w-full h-full"
          style={{ minHeight: '400px' }}
        />
      </div>
      

      
      <style>{`
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .custom-popup .leaflet-popup-tip {
          background: white;
        }
        .leaflet-container {
          font-family: inherit;
          z-index: 1;
        }
        .leaflet-control-zoom {
          border: none !important;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
        }
        .leaflet-control-zoom a {
          border-radius: 4px !important;
          border: none !important;
          background-color: white !important;
          color: #374151 !important;
          font-weight: bold !important;
        }
        .leaflet-control-zoom a:hover {
          background-color: #f3f4f6 !important;
        }
      `}</style>
    </>
  );
};

export default LeafletMap;