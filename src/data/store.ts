// Thông tin cửa hàng - chỉnh tại đây.
export const store = {
  name: 'Quang Tâm',
  slogan: 'Gần 30 năm uy tín – Đồng hành cùng người dùng công nghệ tại Hương Khê.',
  intro: 'Khởi nguồn và phát triển gần 3 thập kỷ trên nền tảng uy tín và lòng tin của khách hàng, Điện Thoại Quang Tâm hiện có 3 cơ sở hoạt động tại Hương Khê. Chúng tôi chuyên cung cấp điện thoại chính hãng, iPhone, laptop và dịch vụ sửa chữa chuyên sâu với đội ngũ nhân viên chu đáo, nhiệt tình, thân thiện cùng các kỹ thuật viên giàu kinh nghiệm.',
  hotline: '0857999689',
  facebook: 'https://www.facebook.com/kh.linhdienthoai689?locale=vi_VN',
  address: '135. Phan Đình Phùng',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=135+Phan+Dinh+Phung',
  hours: [
    { days: 'Thứ 2 - Thứ 7', time: '07:00 - 22:00' },
    { days: 'Chủ nhật', time: '07:30 - 21:30' },
  ],
  commitments: [
    { icon: 'genuine', title: 'Hàng chính hãng', desc: 'Nguồn gốc rõ ràng, kiểm tra kỹ lưỡng trước khi giao máy.' },
    { icon: 'repair', title: 'Thợ sửa giàu kinh nghiệm', desc: 'Bắt đúng bệnh, xử lý chuẩn xác từ điện thoại đến laptop.' },
    { icon: 'service', title: 'Phục vụ tận tâm', desc: 'Nhân viên nhiệt tình, thân thiện, tư vấn đúng nhu cầu.' },
    { icon: 'warranty', title: 'Bảo hành & hậu mãi uy tín', desc: 'Hỗ trợ trực tiếp tại cả 3 cơ sở ở Hương Khê.' },
    { icon: 'trade', title: 'Thu cũ đổi mới', desc: 'Định giá nhanh, minh bạch, trợ giá tốt khi lên đời.' },
    { icon: 'parts', title: 'Linh kiện & phụ kiện chuẩn', desc: 'Thay thế rõ ràng, giá niêm yết công khai.' },
  ],
} as const

export const telHref = `tel:${store.hotline.replace(/\s/g, '')}`
