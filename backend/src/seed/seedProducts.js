require('dotenv').config({ path: require('path').join(__dirname, '../../.env') })
const mongoose = require('mongoose')
const connectDB = require('../config/db')
const User = require('../models/User')
const Category = require('../models/Category')
const Product = require('../models/Product')

// ── Dữ liệu danh mục ─────────────────────────────────────────────────────────
const categoriesData = [
  { name: 'Giày nam', slug: 'nam', description: 'Giày thể thao dành cho nam', image: 'https://picsum.photos/seed/cat-nam/400/300' },
  { name: 'Giày nữ', slug: 'nu', description: 'Giày thể thao dành cho nữ', image: 'https://picsum.photos/seed/cat-nu/400/300' },
  { name: 'Giày trẻ em', slug: 'tre-em', description: 'Giày cho trẻ em', image: 'https://picsum.photos/seed/cat-treem/400/300' },
  { name: 'Giày bóng đá', slug: 'bong-da', description: 'Giày bóng đá sân cỏ nhân tạo và sân cỏ tự nhiên', image: 'https://picsum.photos/seed/cat-bongda/400/300' },
  { name: 'Giày chạy bộ', slug: 'chay-bo', description: 'Giày chạy bộ, tập gym', image: 'https://picsum.photos/seed/cat-chaybo/400/300' },
  { name: 'Sneaker', slug: 'sneaker', description: 'Giày sneaker thời trang', image: 'https://picsum.photos/seed/cat-sneaker/400/300' },
  { name: 'Hàng sale', slug: 'sale', description: 'Sản phẩm đang giảm giá', image: 'https://picsum.photos/seed/cat-sale/400/300' },
]

// ── Hàm tạo sản phẩm ─────────────────────────────────────────────────────────
const buildProducts = (catMap) => [
  // 1. Giày bóng đá sân cỏ nhân tạo (1)
  {
    name: 'Giày Bóng Đá Sân Cỏ Nhân Tạo ProFast X1',
    slug: 'giay-bong-da-profast-x1',
    shortDescription: 'Đinh cao su, đế bám chắc, phù hợp sân futsal và cỏ nhân tạo.',
    description: 'Giày bóng đá ProFast X1 được thiết kế tối ưu cho sân cỏ nhân tạo. Đinh cao su bố trí đều giúp bám sân tốt, hạn chế trơn trượt. Mũi giày rộng tạo cảm giác thoải mái khi sút bóng.',
    category: catMap['bong-da'],
    gender: 'nam',
    price: 199000,
    oldPrice: 350000,
    images: ['https://picsum.photos/seed/p-bongda1/400/500', 'https://picsum.photos/seed/p-bongda1b/400/500'],
    sizes: [38, 39, 40, 41, 42, 43],
    stock: 45,
    sold: 234,
    tags: ['ban-chay'],
    brand: 'ProFast',
    color: 'Đen / Đỏ',
    material: 'Da tổng hợp, đế cao su',
    isFeatured: true,
  },
  // 2. Giày bóng đá sân cỏ nhân tạo (2)
  {
    name: 'Giày Bóng Đá Futsal SpeedKick Pro',
    slug: 'giay-bong-da-speedkick-pro',
    shortDescription: 'Nhẹ, ôm chân, phản lực tốt cho sân futsal.',
    description: 'SpeedKick Pro - lựa chọn của các cầu thủ futsal. Trọng lượng siêu nhẹ, đế phẳng chuyên dụng, lớp da bọc mũi giày giúp kiểm soát bóng chính xác.',
    category: catMap['bong-da'],
    gender: 'nam',
    price: 229000,
    oldPrice: 389000,
    images: ['https://picsum.photos/seed/p-bongda2/400/500'],
    sizes: [39, 40, 41, 42, 43, 44],
    stock: 30,
    sold: 156,
    tags: ['ban-chay'],
    brand: 'SpeedKick',
    color: 'Xanh / Trắng',
    material: 'Microfiber, đế EVA',
    isFeatured: false,
  },
  // 3. Sneaker trắng basic
  {
    name: 'Sneaker Trắng Basic Unisex ST-01',
    slug: 'sneaker-trang-basic-st01',
    shortDescription: 'Trắng tinh khôi, dễ phối đồ, phù hợp cả nam và nữ.',
    description: 'Sneaker trắng basic ST-01 - item tủ không bao giờ lỗi mốt. Phù hợp với mọi outfit từ casual đến streetwear. Đế EVA êm ái, thân giày breathable.',
    category: catMap['sneaker'],
    gender: 'unisex',
    price: 259000,
    oldPrice: 420000,
    images: ['https://picsum.photos/seed/p-sneaker-white/400/500', 'https://picsum.photos/seed/p-sneaker-white2/400/500'],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    stock: 60,
    sold: 412,
    tags: ['ban-chay'],
    brand: 'BasicLine',
    color: 'Trắng',
    material: 'Canvas, đế EVA',
    isFeatured: true,
  },
  // 4. Sneaker đen basic
  {
    name: 'Sneaker Đen Basic AllBlack Pro',
    slug: 'sneaker-den-basic-allblack',
    shortDescription: 'All-black cực kỳ dễ phối, phong cách tối giản sang trọng.',
    description: 'AllBlack Pro - sneaker đen toàn thân cho người yêu thích phong cách minimalism. Chất liệu da nhân tạo cao cấp, dễ lau chùi, bền màu.',
    category: catMap['sneaker'],
    gender: 'unisex',
    price: 269000,
    oldPrice: 430000,
    images: ['https://picsum.photos/seed/p-sneaker-black/400/500'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    stock: 40,
    sold: 298,
    tags: ['sale'],
    brand: 'BasicLine',
    color: 'Đen',
    material: 'Da nhân tạo, đế rubber',
    isFeatured: false,
  },
  // 5. Giày chạy bộ nam
  {
    name: 'Giày Chạy Bộ Nam TrailRun Pro',
    slug: 'giay-chay-bo-nam-trailrun-pro',
    shortDescription: 'Đế dày êm, hỗ trợ vòm bàn chân, thoáng khí cho tập luyện.',
    description: 'TrailRun Pro với công nghệ đế Air Cushion giảm chấn hiệu quả, phù hợp chạy bộ mỗi sáng hoặc tập gym. Lớp lưới thoáng khí giữ chân luôn mát.',
    category: catMap['chay-bo'],
    gender: 'nam',
    price: 329000,
    oldPrice: 520000,
    images: ['https://picsum.photos/seed/p-run-nam/400/500'],
    sizes: [40, 41, 42, 43, 44],
    stock: 25,
    sold: 178,
    tags: ['moi'],
    brand: 'TrailRun',
    color: 'Xám / Cam',
    material: 'Mesh lưới, đế Air Cushion',
    isFeatured: true,
  },
  // 6. Giày chạy bộ nữ
  {
    name: 'Giày Chạy Bộ Nữ FlexRun Lady',
    slug: 'giay-chay-bo-nu-flexrun-lady',
    shortDescription: 'Slim design, nhẹ nhàng, phù hợp chạy sáng và yoga.',
    description: 'FlexRun Lady - đôi giày lý tưởng cho chị em yêu thể thao. Thiết kế nữ tính, nhẹ chỉ 180g, đế co giãn tự nhiên theo chuyển động của bàn chân.',
    category: catMap['chay-bo'],
    gender: 'nu',
    price: 299000,
    oldPrice: 480000,
    images: ['https://picsum.photos/seed/p-run-nu/400/500'],
    sizes: [35, 36, 37, 38, 39, 40],
    stock: 35,
    sold: 201,
    tags: ['ban-chay'],
    brand: 'FlexRun',
    color: 'Hồng / Trắng',
    material: 'Knit mesh, đế Phylon',
    isFeatured: false,
  },
  // 7. Giày thể thao nữ
  {
    name: 'Giày Thể Thao Nữ FlexFit Lady',
    slug: 'giay-the-thao-nu-flexfit-lady',
    shortDescription: 'Thiết kế slim, màu sắc trẻ trung, êm chân khi vận động.',
    description: 'FlexFit Lady kết hợp phong cách và hiệu năng. Phù hợp đi học, đi chơi, hoặc tập thể dục nhẹ. Có nhiều màu để lựa chọn.',
    category: catMap['nu'],
    gender: 'nu',
    price: 279000,
    oldPrice: 450000,
    images: ['https://picsum.photos/seed/p-tt-nu/400/500', 'https://picsum.photos/seed/p-tt-nu2/400/500'],
    sizes: [35, 36, 37, 38, 39, 40],
    stock: 50,
    sold: 389,
    tags: ['ban-chay'],
    brand: 'FlexFit',
    color: 'Tím / Trắng',
    material: 'Vải lưới, đế EVA',
    isFeatured: true,
  },
  // 8. Giày thể thao nam
  {
    name: 'Giày Thể Thao Nam SportMax Pro',
    slug: 'giay-the-thao-nam-sportmax-pro',
    shortDescription: 'Thiết kế năng động, đế bám tốt, phù hợp nhiều môn thể thao.',
    description: 'SportMax Pro - giày đa năng cho nam. Phù hợp cầu lông, bóng chuyền, tập gym nhẹ. Đế rubber bền bỉ, lót giày kháng khuẩn.',
    category: catMap['nam'],
    gender: 'nam',
    price: 315000,
    oldPrice: 499000,
    images: ['https://picsum.photos/seed/p-tt-nam/400/500'],
    sizes: [39, 40, 41, 42, 43, 44],
    stock: 28,
    sold: 145,
    tags: ['moi'],
    brand: 'SportMax',
    color: 'Đen / Xanh',
    material: 'Da tổng hợp, đế rubber',
    isFeatured: false,
  },
  // 9. Giày học sinh
  {
    name: 'Giày Học Sinh Năng Động SchoolPro',
    slug: 'giay-hoc-sinh-schoolpro',
    shortDescription: 'Bền đẹp, đế chống trơn, dễ vệ sinh, phù hợp đồng phục trường.',
    description: 'SchoolPro - lựa chọn của hàng nghìn phụ huynh. Đế chống trơn đặc biệt an toàn cho học sinh, chất liệu bền màu, dễ vệ sinh chỉ với khăn ướt.',
    category: catMap['tre-em'],
    gender: 'unisex',
    price: 159000,
    oldPrice: 250000,
    images: ['https://picsum.photos/seed/p-hocsinh/400/500'],
    sizes: [33, 34, 35, 36, 37, 38],
    stock: 80,
    sold: 567,
    tags: ['ban-chay'],
    brand: 'SchoolPro',
    color: 'Trắng / Đen',
    material: 'Da PU, đế cao su chống trơn',
    isFeatured: true,
  },
  // 10. Giày trẻ em nhỏ
  {
    name: 'Giày Trẻ Em KidStar Mini',
    slug: 'giay-tre-em-kidstar-mini',
    shortDescription: 'Nhỏ nhắn dễ thương, đế mềm, dán quai tiện lợi.',
    description: 'KidStar Mini được thiết kế đặc biệt cho bé từ 2-6 tuổi. Đế mềm bảo vệ bàn chân đang phát triển, quai dán Velcro dễ tự mang giày.',
    category: catMap['tre-em'],
    gender: 'unisex',
    price: 139000,
    oldPrice: 220000,
    images: ['https://picsum.photos/seed/p-kidstar/400/500'],
    sizes: [22, 23, 24, 25, 26, 27, 28, 29, 30],
    stock: 55,
    sold: 203,
    tags: ['moi'],
    brand: 'KidStar',
    color: 'Xanh / Vàng',
    material: 'Vải canvas, đế cao su mềm',
    isFeatured: false,
  },
  // 11. Giày đá bóng trẻ em
  {
    name: 'Giày Đá Bóng Trẻ Em Junior Kick',
    slug: 'giay-da-bong-tre-em-junior-kick',
    shortDescription: 'Đinh cao su mềm, bảo vệ mắt cá chân, bền màu đẹp.',
    description: 'Junior Kick giúp bé tự tin trên sân bóng. Đinh được bo tròn an toàn, không gây đau khi va chạm. Phù hợp sân cỏ nhân tạo và sân đất.',
    category: catMap['bong-da'],
    gender: 'unisex',
    price: 149000,
    oldPrice: 249000,
    images: ['https://picsum.photos/seed/p-junior-kick/400/500'],
    sizes: [30, 31, 32, 33, 34, 35, 36],
    stock: 40,
    sold: 312,
    tags: ['ban-chay'],
    brand: 'Junior Kick',
    color: 'Đỏ / Đen',
    material: 'Da tổng hợp, đinh cao su',
    isFeatured: false,
  },
  // 12. Giày cổ thấp đi chơi
  {
    name: 'Giày Cổ Thấp Đi Chơi UrbanStep X',
    slug: 'giay-co-thap-di-choi-urbanstep-x',
    shortDescription: 'Phong cách đường phố, da nhân tạo bền, dễ phối outfit.',
    description: 'UrbanStep X - sneaker lifestyle cho người yêu thích street style. Thiết kế cổ thấp gọn nhẹ, phù hợp đi cafe, đi chơi cuối tuần hoặc đi học.',
    category: catMap['sneaker'],
    gender: 'unisex',
    price: 299000,
    oldPrice: 480000,
    images: ['https://picsum.photos/seed/p-urban/400/500'],
    sizes: [37, 38, 39, 40, 41, 42, 43],
    stock: 35,
    sold: 291,
    tags: ['ban-chay'],
    brand: 'UrbanStep',
    color: 'Trắng / Be',
    material: 'Da PU, đế EVA',
    isFeatured: true,
  },
  // 13. Giày đế êm đi làm
  {
    name: 'Giày Đế Êm Đi Làm ComfortWalk',
    slug: 'giay-de-em-di-lam-comfortwalk',
    shortDescription: 'Memory foam cực êm, phong cách lịch sự, đi cả ngày không mỏi.',
    description: 'ComfortWalk với lót giày Memory Foam ôm trọn bàn chân, giảm mệt mỏi cho người đứng/đi nhiều. Thiết kế lịch sự phù hợp văn phòng.',
    category: catMap['nam'],
    gender: 'unisex',
    price: 349000,
    oldPrice: 550000,
    images: ['https://picsum.photos/seed/p-comfort/400/500'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    stock: 20,
    sold: 145,
    tags: ['moi'],
    brand: 'ComfortWalk',
    color: 'Đen / Nâu',
    material: 'Da thật, lót Memory Foam',
    isFeatured: false,
  },
  // 14. Giày sale cuối tuần
  {
    name: 'Giày Sale Cuối Tuần WeekendDeal',
    slug: 'giay-sale-cuoi-tuan-weekenddeal',
    shortDescription: 'Sale số lượng có hạn – nhanh tay kẻo hết! Đủ size, đủ màu.',
    description: 'Cơ hội vàng để sở hữu đôi sneaker chất lượng với giá cực shock. Hàng thanh lý cuối mùa, số lượng rất giới hạn. Mỗi người mua tối đa 2 đôi.',
    category: catMap['sale'],
    gender: 'unisex',
    price: 99000,
    oldPrice: 299000,
    images: ['https://picsum.photos/seed/p-sale/400/500', 'https://picsum.photos/seed/p-sale2/400/500'],
    sizes: [37, 38, 39, 40, 41, 42],
    stock: 15,
    sold: 678,
    tags: ['sale'],
    brand: 'Mixed',
    color: 'Nhiều màu',
    material: 'Tổng hợp',
    isFeatured: true,
  },
  // 15. Giày thể thao couple
  {
    name: 'Giày Thể Thao Couple MatchPair',
    slug: 'giay-the-thao-couple-matchpair',
    shortDescription: 'Thiết kế đôi matching, nhiều màu sắc, cực kỳ bắt mắt.',
    description: 'MatchPair - bộ sưu tập giày đôi cho cặp đôi. Thiết kế đồng điệu nhưng có sự khác biệt tinh tế giữa phiên bản nam và nữ.',
    category: catMap['sneaker'],
    gender: 'unisex',
    price: 319000,
    oldPrice: 520000,
    images: ['https://picsum.photos/seed/p-couple/400/500'],
    sizes: [35, 36, 37, 38, 39, 40, 41, 42, 43],
    stock: 22,
    sold: 234,
    tags: ['moi'],
    brand: 'MatchPair',
    color: 'Trắng / Hồng',
    material: 'Canvas cao cấp',
    isFeatured: false,
  },
  // 16. Giày đi học nữ
  {
    name: 'Giày Đi Học Nữ SchoolGirl Plus',
    slug: 'giay-di-hoc-nu-schoolgirl-plus',
    shortDescription: 'Trắng tinh, êm chân, phù hợp đồng phục học sinh nữ.',
    description: 'SchoolGirl Plus - đôi giày được các bạn nữ học sinh tin chọn. Chất liệu da PU trắng dễ vệ sinh, đế chống trơn tốt, thiết kế thanh lịch.',
    category: catMap['nu'],
    gender: 'nu',
    price: 169000,
    oldPrice: 270000,
    images: ['https://picsum.photos/seed/p-schoolgirl/400/500'],
    sizes: [34, 35, 36, 37, 38],
    stock: 45,
    sold: 345,
    tags: ['ban-chay'],
    brand: 'SchoolGirl',
    color: 'Trắng',
    material: 'Da PU, đế cao su',
    isFeatured: false,
  },
  // 17. Giày bóng đá sân cỏ tự nhiên
  {
    name: 'Giày Bóng Đá Sân Cỏ Tự Nhiên NaturalGrip',
    slug: 'giay-bong-da-san-co-tu-nhien-naturalgrip',
    shortDescription: 'Đinh đinh dài, bám cỏ tự nhiên, phù hợp sân cỏ thật.',
    description: 'NaturalGrip với hệ thống 13 đinh cứng được phân bố tối ưu, cho lực bám tuyệt vời trên sân cỏ tự nhiên. Phù hợp cho cầu thủ nghiệp dư đến bán chuyên.',
    category: catMap['bong-da'],
    gender: 'nam',
    price: 289000,
    oldPrice: 460000,
    images: ['https://picsum.photos/seed/p-naturalgrip/400/500'],
    sizes: [39, 40, 41, 42, 43, 44],
    stock: 18,
    sold: 89,
    tags: ['moi'],
    brand: 'NaturalGrip',
    color: 'Xanh lá / Đen',
    material: 'Da kangaroo nhân tạo, đinh cứng',
    isFeatured: false,
  },
  // 18. Sneaker cổ cao
  {
    name: 'Sneaker Cổ Cao HighTop Street',
    slug: 'sneaker-co-cao-hightop-street',
    shortDescription: 'Cổ cao hỗ trợ mắt cá, phong cách hip-hop đường phố.',
    description: 'HighTop Street - biểu tượng của văn hóa đường phố. Cổ cao bảo vệ mắt cá chân, lòng giày êm, dây buộc dệt chắc chắn.',
    category: catMap['sneaker'],
    gender: 'unisex',
    price: 339000,
    oldPrice: 539000,
    images: ['https://picsum.photos/seed/p-hightop/400/500'],
    sizes: [37, 38, 39, 40, 41, 42, 43],
    stock: 25,
    sold: 167,
    tags: ['ban-chay'],
    brand: 'HighTop',
    color: 'Đen / Trắng',
    material: 'Canvas + da lộn, đế vulcanized',
    isFeatured: false,
  },
  // 19. Giày thể thao trẻ em
  {
    name: 'Giày Thể Thao Trẻ Em KidSport Active',
    slug: 'giay-the-thao-tre-em-kidsport-active',
    shortDescription: 'Nhẹ, thoáng khí, bền bỉ cho bé năng động.',
    description: 'KidSport Active phù hợp cho bé từ 6-12 tuổi yêu thích vận động. Chất liệu mesh thoáng khí, đế chống trơn, dây buộc đặc biệt dễ tháo lắp.',
    category: catMap['tre-em'],
    gender: 'unisex',
    price: 189000,
    oldPrice: 310000,
    images: ['https://picsum.photos/seed/p-kidsport/400/500'],
    sizes: [31, 32, 33, 34, 35, 36, 37],
    stock: 38,
    sold: 276,
    tags: ['ban-chay'],
    brand: 'KidSport',
    color: 'Xanh / Vàng',
    material: 'Mesh lưới, đế cao su nhẹ',
    isFeatured: true,
  },
  // 20. Giày sandal thể thao
  {
    name: 'Sandal Thể Thao SummerWalk Active',
    slug: 'sandal-the-thao-summerwalk-active',
    shortDescription: 'Thoáng mát, chống nước, phù hợp đi biển và dạo phố.',
    description: 'SummerWalk Active - sandal thể thao đa năng cho mùa hè. Quai điều chỉnh được, đế chống trơn, chất liệu chống nước hoàn toàn.',
    category: catMap['nam'],
    gender: 'unisex',
    price: 129000,
    oldPrice: 210000,
    images: ['https://picsum.photos/seed/p-sandal/400/500'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    stock: 60,
    sold: 198,
    tags: ['sale'],
    brand: 'SummerWalk',
    color: 'Đen / Xám',
    material: 'EVA, đế rubber chống trơn',
    isFeatured: false,
  },
]

// ── Hàm seed chính ───────────────────────────────────────────────────────────
const seed = async () => {
  await connectDB()
  console.log('\n🌱 Bắt đầu seed dữ liệu...\n')

  // Xóa dữ liệu cũ
  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Product.deleteMany(),
  ])
  console.log('🗑️  Đã xóa dữ liệu cũ')

  // Tạo admin
  const admin = await User.create({
    name: process.env.ADMIN_NAME || 'Super Admin',
    email: process.env.ADMIN_EMAIL || 'admin@giaygiaremienbac.vn',
    password: process.env.ADMIN_PASSWORD || 'Admin@123456',
    role: 'admin',
  })
  console.log(`👤 Admin tạo: ${admin.email}`)

  // Tạo danh mục
  const categories = await Category.insertMany(categoriesData)
  console.log(`📁 Danh mục: ${categories.length} danh mục`)

  // Map slug → id
  const catMap = {}
  categories.forEach((c) => { catMap[c.slug] = c._id })

  // Tạo sản phẩm
  const products = await Product.insertMany(buildProducts(catMap))
  console.log(`👟 Sản phẩm: ${products.length} sản phẩm`)

  console.log('\n✅ Seed thành công!\n')
  console.log('─────────────────────────────────────────')
  console.log(`📧 Email admin : ${admin.email}`)
  console.log(`🔑 Password    : ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`)
  console.log(`🌐 API URL     : http://localhost:${process.env.PORT || 5001}`)
  console.log('─────────────────────────────────────────\n')

  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed thất bại:', err.message)
  process.exit(1)
})
