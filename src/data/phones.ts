// Dữ liệu mẫu (giá, thông số, màu sắc) - hãy thay bằng dữ liệu thật của cửa hàng.
export type Tag = 'Mới' | 'Like New' | 'Hot'

export interface PhoneColor {
  name: string
  hex: string
  image?: string
  model3d?: string
}

export interface Phone {
  id: string
  brand: string
  name: string
  storage: string
  colors: PhoneColor[]
  price: number // VND
  tag: Tag
  specs: { label: string; value: string }[]
  image?: string
  model3d?: string
}

const spec = (screen: string, chip: string, ram: string, camera: string, battery: string, os: string) => [
  { label: 'Màn hình', value: screen },
  { label: 'Chip', value: chip },
  { label: 'RAM', value: ram },
  { label: 'Camera sau', value: camera },
  { label: 'Pin', value: battery },
  { label: 'Hệ điều hành', value: os },
]

export const phones: Phone[] = [
  {
    id: 'iphone-duo', brand: 'Apple', name: 'iPhone Duo', storage: '256GB', price: 52990000, tag: 'Mới',
    colors: [
      { name: 'Trời Đêm', hex: '#1e2436' },
      { name: 'Trắng Ánh Sao', hex: '#f4f1e8' },
    ],
    specs: spec(
      'OLED gập 7.6" 120Hz (màn phụ 5.4")',
      'Apple A20 Pro',
      '12GB',
      '48MP Dual Fusion',
      '4.883 mAh',
      'iOS 27',
    ),
  },
  {
    id: 'iphone-18-pro-max', brand: 'Apple', name: 'iPhone 18 Pro Max', storage: '256GB', price: 36990000, tag: 'Hot',
    colors: [
      { name: 'Đen', hex: '#242424' },
      { name: 'Bạc', hex: '#d8d8d6' },
      { name: 'Băng Thanh', hex: '#b9d7dc' },
      { name: 'Đỏ Burgundy', hex: '#722f37' },
    ],
    specs: spec(
      '6.9" Super Retina XDR 120Hz',
      'Apple A20 Pro (2nm)',
      '12GB',
      '48MP x3 (camera chính khẩu độ cơ học)',
      '~5.391 mAh',
      'iOS 27',
    ),
  },
  {
    id: 'iphone-17-pro-max', brand: 'Apple', name: 'iPhone 17 Pro Max', storage: '256GB', price: 32990000, tag: 'Mới',
    colors: [
      { name: 'Cam Vũ Trụ', hex: '#f28c42' },
      { name: 'Xanh Đậm', hex: '#294664' },
      { name: 'Bạc', hex: '#d8d8d6' },
    ],
    specs: spec(
      '6.9" Super Retina XDR 120Hz',
      'Apple A19 Pro',
      '12GB',
      '48MP Pro Fusion (zoom quang 8x)',
      '5.088 mAh',
      'iOS 26',
    ),
  },
  {
    id: 'iphone-air', brand: 'Apple', name: 'iPhone Air', storage: '256GB', price: 27990000, tag: 'Mới',
    colors: [
      { name: 'Xanh Da Trời', hex: '#8fb9d7' },
      { name: 'Vàng Nhạt', hex: '#f1dea9' },
      { name: 'Trắng Mây', hex: '#f4f3ef' },
      { name: 'Đen Không Gian', hex: '#343436' },
    ],
    specs: spec(
      '6.5" OLED 120Hz (siêu mỏng 5.6mm, khung Titan)',
      'Apple A19 Pro',
      '12GB',
      '48MP Fusion',
      'Khoảng 3.149 mAh',
      'iOS 26',
    ),
  },
  {
    id: 'iphone-16-pro-max', brand: 'Apple', name: 'iPhone 16 Pro Max', storage: '256GB', price: 29990000, tag: 'Hot',
    model3d: '/models/iphone-16-pro-max.glb',
    colors: [{ name: 'Titan sa mạc', hex: '#b9a58f' }, { name: 'Titan đen', hex: '#3a3a3f' }],
    specs: spec('6.9" OLED 120Hz', 'Apple A18 Pro', '8GB', '48MP + 48MP + 12MP', '4.685 mAh', 'iOS 18'),
  },
  {
    id: 'iphone-15', brand: 'Apple', name: 'iPhone 15', storage: '128GB', price: 16490000, tag: 'Like New',
    model3d: '/models/iphone-15.glb',
    colors: [{ name: 'Hồng', hex: '#e8b4bc' }, { name: 'Xanh', hex: '#8fb3c9' }],
    specs: spec('6.1" OLED 60Hz', 'Apple A16 Bionic', '6GB', '48MP + 12MP', '3.349 mAh', 'iOS 17'),
  },
  {
    id: 'iphone-14-pro-max', brand: 'Apple', name: 'iPhone 14 Pro Max', storage: '256GB', price: 25990000, tag: 'Like New',
    colors: [
      { name: 'Tím đậm', hex: '#5d5568' }, { name: 'Vàng', hex: '#f1e1c4' },
      { name: 'Bạc', hex: '#d9d9d7' }, { name: 'Đen không gian', hex: '#343436' },
    ],
    specs: spec('6.7" OLED 120Hz', 'Apple A16 Bionic', '6GB', '48MP + 12MP + 12MP', '4.323 mAh', 'iOS 16'),
  },
  {
    id: 'iphone-13-pro-max', brand: 'Apple', name: 'iPhone 13 Pro Max', storage: '256GB', price: 21990000, tag: 'Like New',
    model3d: '/models/iphone-13-pro-max.glb',
    colors: [
      { name: 'Xanh Alpine', hex: '#8fa6a1' }, { name: 'Xanh Sierra', hex: '#9bb8d1' },
      { name: 'Graphite', hex: '#505050' }, { name: 'Vàng', hex: '#f0e3c6' },
      { name: 'Bạc', hex: '#d9d9d7' },
    ],
    specs: spec('6.7" OLED 120Hz', 'Apple A15 Bionic', '6GB', '12MP + 12MP + 12MP', '4.352 mAh', 'iOS 15'),
  },
  {
    id: 'iphone-12-pro-max', brand: 'Apple', name: 'iPhone 12 Pro Max', storage: '256GB', price: 18990000, tag: 'Like New',
    model3d: '/models/iphone-12-pro-max.glb',
    colors: [
      { name: 'Xanh Thái Bình Dương', hex: '#4c5b64' }, { name: 'Graphite', hex: '#505050' },
      { name: 'Vàng', hex: '#f0e3c6' }, { name: 'Bạc', hex: '#d9d9d7' },
    ],
    specs: spec('6.7" OLED 60Hz', 'Apple A14 Bionic', '6GB', '12MP + 12MP + 12MP', '3.687 mAh', 'iOS 14'),
  },
  {
    id: 'iphone-11-pro-max', brand: 'Apple', name: 'iPhone 11 Pro Max', storage: '256GB', price: 14990000, tag: 'Like New',
    colors: [
      { name: 'Xanh nửa đêm', hex: '#4c5b50' }, { name: 'Bạc', hex: '#d9d9d7' },
      { name: 'Xám không gian', hex: '#525252' }, { name: 'Vàng', hex: '#f0e3c6' },
    ],
    specs: spec('6.5" OLED 60Hz', 'Apple A13 Bionic', '4GB', '12MP + 12MP + 12MP', '3.969 mAh', 'iOS 13'),
  },
  {
    id: 'iphone-xs-max', brand: 'Apple', name: 'iPhone XS Max', storage: '256GB', price: 10990000, tag: 'Like New',
    colors: [
      { name: 'Vàng', hex: '#f0e3c6' }, { name: 'Bạc', hex: '#d9d9d7' },
      { name: 'Xám không gian', hex: '#525252' },
    ],
    specs: spec('6.5" OLED 60Hz', 'Apple A12 Bionic', '4GB', '12MP + 12MP', '3.174 mAh', 'iOS 12'),
  },

  {
    id: 'galaxy-s25-ultra', brand: 'Samsung', name: 'Galaxy S25 Ultra', storage: '256GB', price: 28990000, tag: 'Mới',
    colors: [
      { name: 'Xám titan', hex: '#7b7f87' }, { name: 'Xanh bạc', hex: '#a9c2d6' },
      { name: 'Đen titan', hex: '#292a2d' },
    ],
    specs: spec('6.9" Dynamic AMOLED 120Hz', 'Snapdragon 8 Elite', '12GB', '200MP + 50MP + 10MP + 50MP', '5.000 mAh', 'Android 15'),
  },
  {
    id: 'galaxy-s25-plus', brand: 'Samsung', name: 'Galaxy S25+', storage: '256GB', price: 24990000, tag: 'Mới',
    colors: [
      { name: 'Xanh bạc', hex: '#a9c2d6' }, { name: 'Xám bạc', hex: '#a9a8a5' },
      { name: 'Đen', hex: '#292a2d' },
    ],
    specs: spec('6.7" Dynamic AMOLED 120Hz', 'Snapdragon 8 Elite', '12GB', '50MP + 12MP + 10MP', '4.900 mAh', 'Android 15'),
  },
  {
    id: 'galaxy-s25', brand: 'Samsung', name: 'Galaxy S25', storage: '256GB', price: 21990000, tag: 'Mới',
    colors: [
      { name: 'Xanh bạc', hex: '#a9c2d6' }, { name: 'Xám bạc', hex: '#a9a8a5' },
      { name: 'Đen', hex: '#292a2d' },
    ],
    specs: spec('6.2" Dynamic AMOLED 120Hz', 'Snapdragon 8 Elite', '12GB', '50MP + 12MP + 10MP', '4.000 mAh', 'Android 15'),
  },
  {
    id: 'galaxy-s24-ultra', brand: 'Samsung', name: 'Galaxy S24 Ultra', storage: '256GB', price: 24990000, tag: 'Like New',
    colors: [
      { name: 'Xám titan', hex: '#7b7f87' }, { name: 'Đen titan', hex: '#292a2d' },
      { name: 'Tím titan', hex: '#9a91a8' },
    ],
    specs: spec('6.8" Dynamic AMOLED 120Hz', 'Snapdragon 8 Gen 3', '12GB', '200MP + 50MP + 12MP + 10MP', '5.000 mAh', 'Android 14'),
  },
  {
    id: 'galaxy-z-fold6', brand: 'Samsung', name: 'Galaxy Z Fold6', storage: '256GB', price: 34990000, tag: 'Mới',
    colors: [{ name: 'Xám bạc', hex: '#a9a8a5' }, { name: 'Xanh navy', hex: '#2f3a4a' }],
    specs: spec('7.6" Dynamic AMOLED gập 120Hz', 'Snapdragon 8 Gen 3', '12GB', '50MP + 12MP + 10MP', '4.400 mAh', 'Android 14'),
  },
  {
    id: 'galaxy-z-flip6', brand: 'Samsung', name: 'Galaxy Z Flip6', storage: '256GB', price: 15990000, tag: 'Like New',
    colors: [{ name: 'Xanh bạc hà', hex: '#9fd8c6' }, { name: 'Vàng', hex: '#e8c66a' }],
    specs: spec('6.7" AMOLED gập 120Hz', 'Snapdragon 8 Gen 3', '12GB', '50MP + 12MP', '4.000 mAh', 'Android 14'),
  },
  {
    id: 'galaxy-s24-fe', brand: 'Samsung', name: 'Galaxy S24 FE', storage: '256GB', price: 13990000, tag: 'Hot',
    colors: [
      { name: 'Xám', hex: '#8a8d99' }, { name: 'Xanh', hex: '#6a8fa3' },
      { name: 'Tím', hex: '#b6a6cc' },
    ],
    specs: spec('6.7" Dynamic AMOLED 120Hz', 'Exynos 2400e', '8GB', '50MP + 12MP + 8MP', '4.700 mAh', 'Android 14'),
  },
  {
    id: 'galaxy-a56', brand: 'Samsung', name: 'Galaxy A56 5G', storage: '128GB', price: 10490000, tag: 'Mới',
    colors: [{ name: 'Xám', hex: '#8a8d99' }, { name: 'Hồng', hex: '#e7a9c6' }],
    specs: spec('6.7" Super AMOLED 120Hz', 'Exynos 1580', '8GB', '50MP + 12MP + 5MP', '5.000 mAh', 'Android 15'),
  },
  {
    id: 'galaxy-a36', brand: 'Samsung', name: 'Galaxy A36 5G', storage: '256GB', price: 7990000, tag: 'Mới',
    colors: [
      { name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#6a8fa3' },
      { name: 'Tím', hex: '#a79ab7' },
    ],
    specs: spec('6.7" Super AMOLED 120Hz', 'Snapdragon 6 Gen 3', '8GB', '50MP + 8MP + 5MP', '5.000 mAh', 'Android 15'),
  },
  {
    id: 'galaxy-a16', brand: 'Samsung', name: 'Galaxy A16', storage: '128GB', price: 4490000, tag: 'Mới',
    colors: [{ name: 'Xám', hex: '#8a8d99' }, { name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#6a8fa3' }],
    specs: spec('6.7" Super AMOLED 90Hz', 'Exynos 1330', '8GB', '50MP + 5MP + 2MP', '5.000 mAh', 'Android 14'),
  },

  {
    id: 'xiaomi-15-ultra', brand: 'Xiaomi', name: 'Xiaomi 15 Ultra', storage: '512GB', price: 27990000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Trắng', hex: '#f5f5f0' }],
    specs: spec('6.73" LTPO AMOLED 120Hz', 'Snapdragon 8 Elite', '16GB', '200MP Leica x4', '5.541 mAh', 'HyperOS 2'),
  },
  {
    id: 'xiaomi-15', brand: 'Xiaomi', name: 'Xiaomi 15', storage: '256GB', price: 19990000, tag: 'Hot',
    colors: [{ name: 'Đen', hex: '#2f2f35' }, { name: 'Xanh lá', hex: '#7fb89a' }],
    specs: spec('6.36" AMOLED 120Hz', 'Snapdragon 8 Elite', '12GB', '50MP Leica x3', '5.240 mAh', 'HyperOS 2'),
  },
  {
    id: 'xiaomi-14t-pro', brand: 'Xiaomi', name: 'Xiaomi 14T Pro', storage: '256GB', price: 15990000, tag: 'Mới',
    colors: [{ name: 'Titan xám', hex: '#8a8d91' }, { name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#7e9aa9' }],
    specs: spec('6.67" AMOLED 144Hz', 'Dimensity 9300+', '12GB', '50MP Leica + 50MP + 12MP', '5.000 mAh', 'HyperOS'),
  },
  {
    id: 'xiaomi-14t', brand: 'Xiaomi', name: 'Xiaomi 14T', storage: '256GB', price: 11990000, tag: 'Mới',
    colors: [{ name: 'Xanh lá', hex: '#72968c' }, { name: 'Đen', hex: '#292a2d' }, { name: 'Bạc', hex: '#d9d9d7' }],
    specs: spec('6.67" AMOLED 144Hz', 'Dimensity 8300 Ultra', '12GB', '50MP Leica + 50MP + 12MP', '5.000 mAh', 'HyperOS'),
  },
  {
    id: 'redmi-note-14-pro-plus', brand: 'Xiaomi', name: 'Redmi Note 14 Pro+ 5G', storage: '256GB', price: 9990000, tag: 'Mới',
    colors: [{ name: 'Tím', hex: '#9a7fd6' }, { name: 'Đen', hex: '#2b2b33' }],
    specs: spec('6.67" AMOLED 120Hz', 'Snapdragon 7s Gen 3', '8GB', '200MP + 8MP + 2MP', '5.110 mAh', 'HyperOS'),
  },
  {
    id: 'redmi-note-14-pro', brand: 'Xiaomi', name: 'Redmi Note 14 Pro 5G', storage: '256GB', price: 8490000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#6e9bab' }, { name: 'Đen', hex: '#292a2d' }, { name: 'Tím', hex: '#9a7fd6' }],
    specs: spec('6.67" AMOLED 120Hz', 'Dimensity 7300 Ultra', '8GB', '200MP + 8MP + 2MP', '5.500 mAh', 'HyperOS'),
  },
  {
    id: 'redmi-note-14', brand: 'Xiaomi', name: 'Redmi Note 14 5G', storage: '256GB', price: 6490000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#6e9bab' }, { name: 'Tím', hex: '#9a7fd6' }],
    specs: spec('6.67" AMOLED 120Hz', 'Dimensity 7025 Ultra', '8GB', '108MP + 8MP + 2MP', '5.000 mAh', 'HyperOS'),
  },
  {
    id: 'poco-x7-pro', brand: 'Xiaomi', name: 'POCO X7 Pro', storage: '256GB', price: 8990000, tag: 'Hot',
    colors: [{ name: 'Xám', hex: '#8a8d91' }, { name: 'Vàng', hex: '#e8c66a' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.67" AMOLED 120Hz', 'Dimensity 8400 Ultra', '12GB', '50MP + 8MP + 2MP', '6.000 mAh', 'HyperOS'),
  },
  {
    id: 'poco-f6', brand: 'Xiaomi', name: 'POCO F6', storage: '256GB', price: 9490000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Trắng', hex: '#f5f5f0' }, { name: 'Xanh', hex: '#6e9bab' }],
    specs: spec('6.67" AMOLED 120Hz', 'Snapdragon 8s Gen 3', '12GB', '50MP + 8MP + 2MP', '5.000 mAh', 'HyperOS'),
  },
  {
    id: 'redmi-14c', brand: 'Xiaomi', name: 'Redmi 14C', storage: '128GB', price: 2990000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#6e9bab' }, { name: 'Hồng', hex: '#e8b4bc' }],
    specs: spec('6.88" IPS 120Hz', 'Helio G81 Ultra', '6GB', '50MP + 2MP', '5.200 mAh', 'HyperOS'),
  },

  {
    id: 'vivo-x200-pro', brand: 'Vivo', name: 'Vivo X200 Pro', storage: '512GB', price: 24990000, tag: 'Mới',
    colors: [{ name: 'Titan xám', hex: '#8a8d91' }, { name: 'Xanh', hex: '#7898a8' }],
    specs: spec('6.78" AMOLED 120Hz', 'Dimensity 9400', '16GB', '200MP ZEISS + 50MP + 50MP', '6.000 mAh', 'Funtouch OS 15'),
  },
  {
    id: 'vivo-x200', brand: 'Vivo', name: 'Vivo X200', storage: '256GB', price: 19990000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.67" AMOLED 120Hz', 'Dimensity 9400', '12GB', '50MP ZEISS x3', '5.800 mAh', 'Funtouch OS 15'),
  },
  {
    id: 'vivo-x100-pro', brand: 'Vivo', name: 'Vivo X100 Pro', storage: '512GB', price: 21990000, tag: 'Like New',
    colors: [{ name: 'Xám', hex: '#8a8d91' }, { name: 'Trắng', hex: '#f5f5f0' }],
    specs: spec('6.78" AMOLED 120Hz', 'Dimensity 9300', '16GB', '50MP ZEISS x3', '5.540 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-v40', brand: 'Vivo', name: 'Vivo V40', storage: '256GB', price: 12990000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Tím', hex: '#9a7fd6' }],
    specs: spec('6.78" AMOLED 120Hz', 'Snapdragon 7 Gen 3', '12GB', '50MP ZEISS + 50MP', '5.500 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-v40-lite', brand: 'Vivo', name: 'Vivo V40 Lite', storage: '256GB', price: 8490000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }, { name: 'Hồng', hex: '#e8b4bc' }],
    specs: spec('6.67" AMOLED 120Hz', 'Snapdragon 4 Gen 2', '8GB', '50MP + 8MP + 2MP', '5.000 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-v30e', brand: 'Vivo', name: 'Vivo V30e', storage: '256GB', price: 7990000, tag: 'Hot',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.78" AMOLED 120Hz', 'Snapdragon 6 Gen 1', '8GB', '50MP + 8MP', '5.500 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-y100', brand: 'Vivo', name: 'Vivo Y100', storage: '128GB', price: 5490000, tag: 'Hot',
    colors: [{ name: 'Tím', hex: '#9a7fd6' }, { name: 'Xanh', hex: '#7898a8' }],
    specs: spec('6.67" AMOLED 120Hz', 'Snapdragon 4 Gen 2', '8GB', '50MP + 2MP', '5.000 mAh', 'Funtouch OS 13'),
  },
  {
    id: 'vivo-y28', brand: 'Vivo', name: 'Vivo Y28', storage: '128GB', price: 4490000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.68" IPS 90Hz', 'Helio G85', '8GB', '50MP + 2MP', '6.000 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-y18', brand: 'Vivo', name: 'Vivo Y18', storage: '128GB', price: 3490000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.56" IPS 90Hz', 'Helio G85', '4GB', '50MP + 0.08MP', '5.000 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'vivo-y03', brand: 'Vivo', name: 'Vivo Y03', storage: '64GB', price: 2990000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#7898a8' }],
    specs: spec('6.56" IPS 90Hz', 'Helio G85', '4GB', '13MP + 0.08MP', '5.000 mAh', 'Funtouch OS 14'),
  },
  {
    id: 'oppo-find-x8-pro', brand: 'OPPO', name: 'OPPO Find X8 Pro', storage: '512GB', price: 24990000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Trắng', hex: '#f5f5f0' }],
    specs: spec('6.78" AMOLED 120Hz', 'Dimensity 9400', '16GB', '50MP Hasselblad x4', '5.910 mAh', 'ColorOS 15'),
  },
  {
    id: 'oppo-find-x8', brand: 'OPPO', name: 'OPPO Find X8', storage: '256GB', price: 19990000, tag: 'Mới',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Xanh', hex: '#7898a8' }],
    specs: spec('6.59" AMOLED 120Hz', 'Dimensity 9400', '12GB', '50MP Hasselblad x3', '5.630 mAh', 'ColorOS 15'),
  },
  {
    id: 'oppo-find-n3', brand: 'OPPO', name: 'OPPO Find N3', storage: '512GB', price: 34990000, tag: 'Like New',
    colors: [{ name: 'Đen', hex: '#292a2d' }, { name: 'Vàng', hex: '#d7c4a4' }],
    specs: spec('7.82" AMOLED gập 120Hz', 'Snapdragon 8 Gen 2', '16GB', '48MP Hasselblad x3', '4.805 mAh', 'ColorOS 13'),
  },
  {
    id: 'oppo-reno13-pro', brand: 'OPPO', name: 'OPPO Reno13 Pro', storage: '512GB', price: 16990000, tag: 'Mới',
    colors: [{ name: 'Xám', hex: '#8a8d91' }, { name: 'Xanh', hex: '#7898a8' }],
    specs: spec('6.83" AMOLED 120Hz', 'Dimensity 8350', '12GB', '50MP + 50MP + 8MP', '5.580 mAh', 'ColorOS 15'),
  },
  {
    id: 'oppo-reno13', brand: 'OPPO', name: 'OPPO Reno13', storage: '256GB', price: 12990000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Xám', hex: '#8a8d91' }],
    specs: spec('6.59" AMOLED 120Hz', 'Dimensity 8350', '12GB', '50MP + 8MP + 2MP', '5.560 mAh', 'ColorOS 15'),
  },
  {
    id: 'oppo-reno12-pro', brand: 'OPPO', name: 'OPPO Reno12 Pro', storage: '512GB', price: 15990000, tag: 'Mới',
    colors: [{ name: 'Xám', hex: '#8a8d91' }, { name: 'Vàng', hex: '#d7c4a4' }],
    specs: spec('6.7" AMOLED 120Hz', 'Dimensity 7300-Energy', '12GB', '50MP + 50MP + 8MP', '5.000 mAh', 'ColorOS 14'),
  },
  {
    id: 'oppo-reno12-f', brand: 'OPPO', name: 'OPPO Reno12 F', storage: '256GB', price: 8990000, tag: 'Hot',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Cam', hex: '#d99062' }],
    specs: spec('6.67" AMOLED 120Hz', 'Snapdragon 6s 4G Gen 1', '8GB', '50MP + 8MP + 2MP', '5.000 mAh', 'ColorOS 14'),
  },
  {
    id: 'oppo-a79', brand: 'OPPO', name: 'OPPO A79', storage: '256GB', price: 6490000, tag: 'Hot',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.72" IPS 90Hz', 'Dimensity 6020', '8GB', '50MP + 2MP', '5.000 mAh', 'ColorOS 13'),
  },
  {
    id: 'oppo-a60', brand: 'OPPO', name: 'OPPO A60', storage: '256GB', price: 5490000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Tím', hex: '#9a7fd6' }],
    specs: spec('6.67" IPS 90Hz', 'Snapdragon 680', '8GB', '50MP + 2MP', '5.000 mAh', 'ColorOS 14'),
  },
  {
    id: 'oppo-a3x', brand: 'OPPO', name: 'OPPO A3x', storage: '128GB', price: 3990000, tag: 'Mới',
    colors: [{ name: 'Xanh', hex: '#7898a8' }, { name: 'Đen', hex: '#292a2d' }],
    specs: spec('6.67" IPS 90Hz', 'Snapdragon 6s 4G Gen 1', '4GB', '8MP', '5.100 mAh', 'ColorOS 14'),
  },
]
