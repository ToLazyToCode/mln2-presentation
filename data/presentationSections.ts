export type SectionId =
  | 'hero'
  | 'introduction'
  | 'objectives'
  | 'methodology'
  | 'findings'
  | 'insights'
  | 'recommendations'
  | 'conclusion'

export interface PresentationSectionMeta {
  id: SectionId
  label: string
  chapter: string
  title: string
  image: string
  watermark: string
}

export const presentationSections: PresentationSectionMeta[] = [
  {
    id: 'hero',
    label: 'Giới thiệu',
    chapter: 'Chương mở đầu',
    title: 'Lợi ích kinh tế - động lực phát triển hay nguồn gốc của mâu thuẫn xã hội?',
    image: '/slide-01-hero-economic-conflict.jpg',
    watermark: '01',
  },
  {
    id: 'introduction',
    label: 'Khái niệm',
    chapter: 'Chương 1',
    title: 'Khái niệm và bản chất',
    image: '/slide-02-economic-concept-realistic.jpg',
    watermark: '02',
  },
  {
    id: 'objectives',
    label: 'Quan hệ lợi ích',
    chapter: 'Chương 3',
    title: 'Các quan hệ lợi ích kinh tế',
    image: '/slide-03-economic-actors-realistic.jpg',
    watermark: '03',
  },
  {
    id: 'methodology',
    label: 'Biện chứng',
    chapter: 'Chương 4',
    title: 'Quan hệ biện chứng giữa các lợi ích',
    image: '/slide-04-dialectical-relationship-realistic.jpg',
    watermark: '04',
  },
  {
    id: 'findings',
    label: 'Vai trò Nhà nước',
    chapter: 'Chương 5',
    title: 'Vai trò điều tiết của Nhà nước',
    image: '/slide-05-state-regulation-realistic.jpg',
    watermark: '05',
  },
  {
    id: 'insights',
    label: 'Thực tiễn VN',
    chapter: 'Chương 6',
    title: 'Thực tiễn Việt Nam: tăng trưởng và yêu cầu điều tiết',
    image: '/slide-06-vietnam-economic-reality.jpg',
    watermark: '06',
  },
  {
    id: 'recommendations',
    label: 'Giải pháp',
    chapter: 'Chương 7',
    title: 'Giải pháp',
    image: '/slide-07-solutions-policy-action.jpg',
    watermark: '07',
  },
  {
    id: 'conclusion',
    label: 'Kết luận',
    chapter: 'Chương 8',
    title: 'Kết luận',
    image: '/slide-08-sustainable-future-realistic.jpg',
    watermark: '08',
  },
]

export const heroIntro =
  'Trong tiến trình phát triển, lợi ích kinh tế là động lực mạnh mẽ thúc đẩy tăng trưởng và đổi mới. Tuy nhiên, khi lợi ích phân bổ thiếu hài hòa, nó có thể trở thành nguyên nhân sâu xa của bất công, tham nhũng và xung đột xã hội.'

export const heroQuestion =
  'Vậy làm sao để lợi ích kinh tế thật sự trở thành động lực phát triển chung, thay vì chỉ vận động theo lợi ích cục bộ của một nhóm?'

export const conceptBullets = [
  'Lợi ích kinh tế là hình thức biểu hiện của quan hệ sản xuất.',
  'Là mục tiêu mà các chủ thể hướng tới trong hoạt động kinh tế.',
  'Là động lực trực tiếp thúc đẩy sản xuất, phân phối, trao đổi và tiêu dùng.',
  'Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa, lợi ích kinh tế tồn tại khách quan và đa dạng.',
]

export const conceptNodes = [
  {
    label: 'Mục tiêu',
    description: 'Định hướng hành vi của chủ thể tới kết quả kinh tế cụ thể.',
  },
  {
    label: 'Động lực',
    description: 'Kích hoạt sáng tạo, hiệu suất và năng lực cạnh tranh.',
  },
  {
    label: 'Quan hệ sản xuất',
    description: 'Không gian hình thành, phân bổ và điều chỉnh lợi ích.',
  },
]

export const interestCards = [
  {
    title: 'Lợi ích cá nhân',
    items: ['Người lao động', 'Hộ gia đình', 'Chủ doanh nghiệp'],
  },
  {
    title: 'Lợi ích tập thể',
    items: ['Doanh nghiệp', 'Hợp tác xã', 'Tổ chức kinh tế'],
  },
  {
    title: 'Lợi ích xã hội',
    items: ['Nhà nước', 'Cộng đồng', 'Toàn bộ nền kinh tế'],
  },
]

export const interestRelations = [
  'Giữa người lao động và người sử dụng lao động',
  'Giữa doanh nghiệp và Nhà nước',
  'Giữa các doanh nghiệp với nhau',
  'Giữa lợi ích trước mắt và lợi ích lâu dài',
]

export const unityPoints = [
  'Cá nhân có động lực thì mới lao động hiệu quả.',
  'Tập thể phát triển thì mới tạo việc làm và giá trị.',
  'Xã hội ổn định thì cá nhân và tập thể mới phát triển lâu dài.',
]

export const contradictionPoints = [
  'Lợi ích cá nhân có thể đối lập với lợi ích tập thể.',
  'Lợi ích doanh nghiệp có thể xung đột với lợi ích cộng đồng.',
  'Lợi ích cục bộ có thể đi ngược lợi ích quốc gia.',
]

export const methodologyTakeaways = [
  'Không phủ nhận lợi ích cá nhân.',
  'Đặt lợi ích cá nhân trong quan hệ với lợi ích tập thể và xã hội.',
  'Hài hòa lợi ích là điều kiện của phát triển bền vững.',
]

export const governanceRoles = [
  {
    title: 'Thể chế và pháp luật',
    details: ['Tạo khuôn khổ hoạt động cho các chủ thể', 'Bảo vệ quyền và nghĩa vụ của các bên'],
  },
  {
    title: 'Điều tiết phân phối',
    details: ['Chính sách thuế', 'Chính sách tiền lương', 'An sinh xã hội'],
  },
  {
    title: 'Kiểm tra, giám sát',
    details: ['Chống độc quyền', 'Chống cạnh tranh không lành mạnh', 'Ngăn chặn lợi ích nhóm'],
  },
  {
    title: 'Điều hòa tăng trưởng và công bằng',
    details: ['Cân bằng phát triển kinh tế', 'Giảm bất ổn xã hội'],
  },
]

export const growthDrivers = [
  'Kinh tế tư nhân được khẳng định là một động lực quan trọng của nền kinh tế.',
  'Khu vực tư nhân mở rộng đầu tư, tạo việc làm và thúc đẩy đổi mới sáng tạo.',
]

export const regulationChallenges = [
  'Tranh chấp lao động, chênh lệch lợi ích và cạnh tranh không lành mạnh vẫn hiện hữu.',
  'Nguy cơ lợi ích nhóm và méo mó chính sách đòi hỏi cơ chế điều tiết hiệu quả hơn.',
]

export const qualitativeChips = ['Đầu tư', 'Việc làm', 'Đổi mới', 'Lợi ích nhóm', 'Méo mó chính sách']

export const solutions = [
  'Hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa.',
  'Nâng cao hiệu lực thực thi pháp luật và kỷ cương chính sách.',
  'Bảo vệ quyền lợi chính đáng của người lao động.',
  'Kiểm soát lợi ích nhóm, tham nhũng và méo mó chính sách.',
  'Kết hợp tăng trưởng kinh tế với tiến bộ và công bằng xã hội.',
]

export const solutionsTakeaway =
  'Trọng tâm triển khai: đồng bộ thể chế, thực thi nghiêm và giữ cân bằng lợi ích giữa tăng trưởng kinh tế với công bằng xã hội.'

export const conclusionSummary =
  'Lợi ích kinh tế là động lực trực tiếp của phát triển, nhưng cũng có thể trở thành nguồn gốc của mâu thuẫn xã hội nếu vận động lệch khỏi lợi ích chung. Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam, điều cốt lõi là thừa nhận tính khách quan của lợi ích và điều tiết bằng Nhà nước pháp quyền.'

export const conclusionQuote =
  '“Chỉ khi lợi ích riêng vận động trong khuôn khổ lợi ích chung, phát triển mới bền vững và có ý nghĩa xã hội.”'

export const harmonyChips = ['Hài hòa', 'Điều tiết', 'Bền vững']
