import {
  AminoAcidProperty,
  BiologyTopic,
  CodonMeta,
  DnaSample,
  FlashcardItem,
  QuizQuestion,
} from '../types/biology';

export const BIOLOGY_TOPICS: BiologyTopic[] = [
  {
    id: 'cell-biology',
    number: '01',
    title: 'Sinh học Tế bào & Hóa sinh',
    subtitle: 'Chuyển hóa năng lượng, màng & chu kì tế bào',
    summary:
      'Thế nước, vận chuyển qua màng, hô hấp tế bào (30–32 ATP), quang hợp C3/C4/CAM và cơ chế kiểm soát chu kì tế bào.',
    image: '/src/assets/images/topic_cell_biology_1798182136011.jpg',
    imageAlt: 'Minh họa cấu tạo cắt lớp tế bào thực vật và động vật',
    imageClassName: 'object-cover object-[center_72%] scale-[1.12]',
    keyFormula: 'Ψ = Ψs + Ψp  ·  C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 30–32 ATP',
    sections: [
      {
        id: 'membrane-transport',
        title: 'Màng sinh chất & Thế nước',
        items: [
          {
            heading: 'Cấu trúc khảm động & Độ lỏng màng',
            text: 'Lớp kép photpholipit quyết định tính kỵ nước. Cholesteron (ở động vật) đóng vai trò “đệm nhiệt”: giữ màng ổn định ở nhiệt độ cao và ngăn màng đông cứng ở nhiệt độ thấp. Đuôi axit béo không no (liên kết đôi dạng cis) làm tăng tính lỏng của màng.',
          },
          {
            heading: 'Thế nước (Water Potential)',
            text: 'Nước luôn dịch chuyển thụ động từ nơi có thế nước cao hơn sang nơi có thế nước thấp hơn. Thế chất tan (Ψs) luôn ≤ 0; thế áp suất (Ψp) ở tế bào thực vật trương nước có giá trị dương.',
            formula: 'Ψ = Ψs + Ψp   |   Ψs = -iCRT',
          },
          {
            heading: 'Vận chuyển chủ động & Đồng vận chuyển',
            text: 'Bơm Na⁺/K⁺-ATPase đẩy 3 Na⁺ ra ngoài và đưa 2 K⁺ vào trong bằng cách thủy phân 1 ATP, tạo điện thế màng và gradien Na⁺ làm động lực cho quá trình đồng vận chuyển (ví dụ kênh SGLT1 hấp thu glucôzơ ở ruột non).',
          },
        ],
      },
      {
        id: 'cellular-respiration',
        title: 'Hô hấp tế bào hiếu khí',
        items: [
          {
            heading: 'Đường phân (Tế bào chất)',
            text: '1 phân tử glucôzơ (6C) bị oxi hóa thành 2 axit piruvic (3C), thu được 2 ATP (thực lãi), 2 NADH và 2 H₂O. Không cần sự có mặt trực tiếp của O₂. Enzyme điều hòa then chốt: Photphofructokinaza (PFK) bị ức chế dị lập thể bởi ATP và citrat.',
          },
          {
            heading: 'Oxi hóa piruvat & Chu trình Krebs (Chất nền ty thể)',
            text: '2 piruvat tạo 2 Acetyl-CoA + 2 CO₂ + 2 NADH. Mỗi vòng chu trình Krebs (tính cho 1 Acetyl-CoA) tạo 1 GTP (≈ 1 ATP), 3 NADH, 1 FADH₂ và 2 CO₂.',
          },
          {
            heading: 'Chuỗi chuyền electron & Hóa thẩm (Màng trong ty thể)',
            text: 'O₂ là chất nhận electron cuối cùng tạo H₂O. Theo hệ số P/O hiện đại: 1 NADH ≈ 2,5 ATP; 1 FADH₂ ≈ 1,5 ATP. Tổng cộng 1 glucôzơ tạo khoảng 30–32 ATP (tùy hệ thống con thoi malat-aspartat hay glixerol-3-photphat).',
          },
        ],
      },
      {
        id: 'photosynthesis',
        title: 'Quang hợp: C3, C4 và CAM',
        items: [
          {
            heading: 'Pha sáng (Màng tilacôit)',
            text: 'Quang phân li nước tại PSII tạo O₂, e⁻ và H⁺. Dòng electron không vòng tạo ATP và NADPH theo sơ đồ Z. Dòng electron vòng (chỉ qua PSI) bổ sung thêm ATP khi tỉ lệ ATP/NADPH trong chất nền stroma giảm thấp.',
          },
          {
            heading: 'Hô hấp sáng & Enzyme Rubisco',
            text: 'Khi nhiệt độ cao và khí khổng đóng, tỉ lệ [O₂]/[CO₂] trong lá tăng làm Rubisco gắn O₂ vào RuBP thay vì CO₂, gây tiêu tốn ATP và giải phóng CO₂ ở thực vật C3 mà không tạo sản phẩm dự trữ.',
          },
          {
            heading: 'Chu trình Calvin & Các pha cố định phụ',
            text: 'Để tổng hợp 1 phân tử glucôzơ (6C) ở chu trình Calvin cần 6 CO₂, 18 ATP và 12 NADPH. Thực vật C4 và CAM dùng enzyme PEP-carboxylase (ái lực rất cao với HCO₃⁻, không bị ức chế bởi O₂) để bơm CO₂ giàu lên cho Rubisco.',
          },
        ],
      },
      {
        id: 'cell-cycle',
        title: 'Chu kì tế bào & Điểm kiểm soát',
        items: [
          {
            heading: 'Điều hòa bởi phức hệ Cyclin – CDK',
            text: 'Nồng độ CDK ổn định trong chu kì tế bào, nhưng nồng độ Cyclin biến thiên theo pha. Khi phức hệ Cyclin B–CDK1 (MPF) đạt ngưỡng, tế bào vượt qua điểm kiểm soát G2/M để tiến vào nguyên phân.',
          },
          {
            heading: 'Điểm kiểm soát G1 (Điểm R) & Gen p53',
            text: 'Nếu ADN bị hư hại, protein p53 được hoạt hóa sẽ kích thích tổng hợp chất ức chế CDK (p21) để dừng tế bào ở G1 chờ sửa chữa, hoặc khởi phát quá trình chết theo chương trình (Apoptosis) nếu tổn thương quá nặng.',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'So sánh quang hợp ở thực vật C3, C4 và CAM',
      headers: ['Tiêu chí', 'Thực vật C3', 'Thực vật C4', 'Thực vật CAM'],
      rows: [
        ['Chất nhận CO₂ đầu tiên', 'RuBP (5C)', 'PEP (3C)', 'PEP (3C)'],
        ['Enzyme cố định CO₂ đầu', 'Rubisco', 'PEP-carboxylase', 'PEP-carboxylase'],
        ['Sản phẩm ổn định đầu tiên', '3-PGA (3C)', 'OAA (4C)', 'OAA (4C)'],
        ['Phân tách 2 lần cố định', 'Không', 'Theo không gian (mô giậu / bao bó mạch)', 'Theo thời gian (đêm / ngày)'],
        ['Hô hấp sáng', 'Mạnh khi nóng khô', 'Hầu như không có', 'Rất thấp'],
        ['Chi phí ATP / 1 Glucôzơ', '18 ATP', '30 ATP', '30 ATP'],
      ],
    },
    olympiadTips: [
      'Khi gặp bài toán ATP hô hấp ở đề thi HSG, luôn kiểm tra đề quy ước 1 NADH = 3 ATP (36–38 ATP, SGK cũ) hay 2,5 ATP (30–32 ATP, Campbell).',
      'Thế nước ở trạng thái héo ban đầu (tế bào bắt đầu co nguyên sinh): Ψp = 0, khi đó Ψ = Ψs.',
      'Ở thực vật CAM, axit malic tích lũy trong không bào vào ban đêm làm pH dịch bào giảm mạnh.',
    ],
  },
  {
    id: 'molecular-genetics',
    number: '02',
    title: 'Di truyền học Phân tử',
    subtitle: 'Nhân đôi, phiên mã, điều hòa gen & đột biến',
    summary:
      'Cơ chế sao chép bán bảo toàn, xử lý mARN ở nhân thực, điều hòa âm/dương Operon Lac và phân loại đột biến điểm.',
    image: '/src/assets/images/topic_molecular_genetics_1798182136665.jpg',
    imageAlt: 'Minh họa chuỗi xoắn kép ADN đang phiên mã sang mARN và ribôxôm',
    imageClassName: 'object-cover object-center',
    keyFormula: 'N = 2L/3,4  ·  H = 2A + 3G  ·  LacO / CAP-cAMP',
    sections: [
      {
        id: 'replication',
        title: 'Nhân đôi ADN ở sinh vật nhân sơ',
        items: [
          {
            heading: 'Tổ hợp enzyme tại chạc chữ Y',
            text: 'Topoisomerase (gyrase) giải tỏa ứng suất xoắn phía trước chạc ba. Helicase cắt liên kết hiđrô tách hai mạch. Protein SSB bám mạch đơn ngăn tái bắt cặp. Primase tổng hợp đoạn mồi ARN (3′-OH tự do).',
          },
          {
            heading: 'Mạch liên tục & Mạch gián đoạn (Okazaki)',
            text: 'ADN polymerase III chỉ kéo dài theo chiều 5′→3′ nên trên mạch khuôn 3′→5′ tổng hợp liên tục, còn trên mạch khuôn 5′→3′ tổng hợp ngắt quãng từng đoạn Okazaki. ADN pol I cắt bỏ mồi ARN và thay bằng nu ADN; Ligase nối các mối photphodieste cuối cùng.',
          },
          {
            heading: 'Vấn đề đầu mút nhiễm sắc thể (Telomere)',
            text: 'Ở sinh vật nhân thực, sau mỗi lần nhân đôi, mạch ra chậm bị ngắn lại tại đầu 5′ do thiếu mồi. Enzyme Telomerase (là một ribônuclêôprôtêin mang khuôn ARN) kéo dài đoạn lặp telomere ở tế bào mầm sinh dục và tế bào gốc.',
          },
        ],
      },
      {
        id: 'transcription-processing',
        title: 'Phiên mã & Hoàn thiện mARN ở nhân thực',
        items: [
          {
            heading: 'Sự khác biệt giữa nhân sơ và nhân thực',
            text: 'Nhân sơ chỉ có 1 loại ARN pol lõi (gắn yếu tố σ khi khởi đầu), phiên mã và dịch mã diễn ra đồng thời. Nhân thực có 3 loại ARN pol (I tạo rARN, II tạo mARN, III tạo tARN/5S rARN) cần các yếu tố phiên mã chung TFII.',
          },
          {
            heading: 'Hoàn thiện tiền-mARN (Pre-mRNA)',
            text: 'Gắn mũ 7-metylguanozin ở đầu 5′, gắn đuôi poly-A ở đầu 3′ (chống phân giải và giúp xuất khỏi nhân), cắt intron và nối exon nhờ phức hệ Spliceosome. Splicing thay thế giúp 1 gen tạo ra nhiều loại protein khác nhau.',
          },
        ],
      },
      {
        id: 'operon-lac',
        title: 'Điều hòa biểu hiện gen: Operon Lac',
        items: [
          {
            heading: 'Điều hòa âm (Protein ức chế LacI)',
            text: 'Khi không có lactôzơ, LacI bám vùng vận hành O chặn ARN polymerase trượt qua. Khi có lactôzơ, đồng phân allolactôzơ gắn vào LacI gây biến đổi cấu hình, làm LacI rời khỏi vùng O.',
          },
          {
            heading: 'Điều hòa dương (Phức hệ CAP–cAMP)',
            text: 'Khi glucôzơ cạn kiệt, nồng độ cAMP nội bào tăng cao và gắn vào protein CAP. Phức hệ CAP–cAMP bám vị trí promoter làm tăng ái lực với ARN polymerase, kích thích phiên mã mạnh gấp nhiều lần.',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Trạng thái biểu hiện của Operon Lac ở vi khuẩn E. coli',
      headers: ['Glucôzơ', 'Lactôzơ', 'Mức cAMP / CAP', 'Protein LacI', 'Mức phiên mã Z, Y, A'],
      rows: [
        ['Có', 'Không', 'Thấp / Không bám', 'Bám vùng O', 'Tắt (không phiên mã)'],
        ['Có', 'Có', 'Thấp / Không bám', 'Rời vùng O', 'Rất yếu (mức nền)'],
        ['Không', 'Không', 'Cao / Bám Promoter', 'Bám vùng O', 'Tắt (bị LacI chặn)'],
        ['Không', 'Có', 'Cao / Bám Promoter', 'Rời vùng O', 'Mạnh tối đa'],
      ],
    },
    olympiadTips: [
      'Đột biến ở gen điều hòa LacI làm mất khả năng bám O sẽ khiến operon biểu hiện liên tục (constitutive), và có tính lặn trong tế bào lưỡng bội một phần (I⁺/I⁻ → vẫn bình thường).',
      'Đột biến ở vùng vận hành Oᶜ (không gắn được LacI) có tác động cis-acting: chỉ ảnh hưởng đến các gen cấu trúc nằm liền kề trên cùng phân tử ADN đó.',
      'Hãy dùng tab “Công cụ ADN” để thử nghiệm đột biến thay thế, mất hoặc thêm 1 nu và quan sát hiệu ứng dịch khung trực tiếp!',
    ],
  },
  {
    id: 'evolution',
    number: '03',
    title: 'Tiến hóa & Di truyền Quần thể',
    subtitle: 'Hardy–Weinberg, nhân tố tiến hóa & hình thành loài',
    summary:
      'Cấu trúc di truyền quần thể ngẫu phối, kiểm định Chi-bình phương (χ²), các kiểu chọn lọc và cơ chế hình thành loài.',
    image: '/src/assets/images/topic_evolution_1798182139736.jpg',
    imageAlt: 'Minh họa cây phát sinh chủng loại, hóa thạch cúc đá, lá dương xỉ và chim sẻ',
    imageClassName: 'object-cover object-center',
    keyFormula: 'p² + 2pq + q² = 1  ·  χ² = Σ (O - E)² / E',
    sections: [
      {
        id: 'hw-equilibrium',
        title: 'Định luật Hardy–Weinberg & Quần thể tự phối',
        items: [
          {
            heading: '5 điều kiện nghiệm đúng cân bằng',
            text: 'Kích thước quần thể rất lớn; giao phối hoàn toàn ngẫu nhiên; không có đột biến; không có di – nhập gen (dòng gen); không có chọn lọc tự nhiên tác động lên locut đang xét.',
          },
          {
            heading: 'Di truyền quần thể tự phối / giao phối gần',
            text: 'Tự thụ phấn qua n thế hệ KHÔNG làm thay đổi tần số alen p, q nhưng làm giảm tỉ lệ kiểu gen dị hợp theo cấp số nhân và tăng tỉ lệ đồng hợp.',
            formula: 'Aa(n) = H₀ × (1/2)ⁿ   |   AA(n) = AA₀ + H₀ × (1 - 1/2ⁿ)/2',
          },
          {
            heading: 'Gen nằm trên NST giới tính X (không tương đồng Y)',
            text: 'Ở giới dị giao tử (XY), tần số kiểu gen bằng đúng tần số alen (p, q). Nếu quần thể chưa cân bằng về tần số alen giữa hai giới, sau 1 thế hệ ngẫu phối chênh lệch giảm đi một nửa và đổi dấu.',
          },
        ],
      },
      {
        id: 'natural-selection',
        title: 'Các dạng chọn lọc tự nhiên & Cơ chế tiến hóa',
        items: [
          {
            heading: 'Chọn lọc ổn định, vận động và phân hóa',
            text: 'Ổn định giữ nguyên giá trị trung bình và thu hẹp phương sai. Vận động dịch chuyển phân bố tính trạng về một cực (ví dụ sâu bệnh kháng thuốc). Phân hóa giữ lại hai cực biên và loại bỏ dạng trung gian, có thể dẫn đến hình thành loài cùng khu.',
          },
          {
            heading: 'Chọn lọc chống alen trội vs lặn',
            text: 'Chọn lọc chống alen trội loại bỏ nhanh chóng alen khỏi quần thể (trong 1 thế hệ nếu hệ số chọn lọc s = 1). Chọn lọc chống alen lặn giảm dần tốc độ khi q nhỏ vì phần lớn alen lặn ẩn náu trong thể dị hợp Aa.',
          },
          {
            heading: 'Phiêu bạt di truyền (Genetic Drift)',
            text: 'Gồm hiệu ứng cổ chai (sau thảm họa) và hiệu ứng kẻ sáng lập (nhóm nhỏ tách ra định cư mới). Tác động ngẫu nhiên mạnh nhất khi kích thước quần thể hiệu dụng (Nₑ) nhỏ.',
          },
        ],
      },
      {
        id: 'speciation',
        title: 'Hình thành loài & Cơ chế cách li',
        items: [
          {
            heading: 'Cách li trước hợp tử & sau hợp tử',
            text: 'Trước hợp tử: nơi sống, thời gian, tập tính, cơ học, giao tử. Sau hợp tử: con lai chết phôi, con lai bất thụ (ví dụ la), suy thoái con lai F2.',
          },
          {
            heading: 'Thuyết tiến hóa trung tính (Kimura)',
            text: 'Đa số các đột biến thay thế axit amin ở mức phân tử mang tính trung tính và được cố định trong quần thể nhờ phiêu bạt di truyền với tốc độ bằng tốc độ đột biến (k = μ), làm cơ sở cho “đồng hồ phân tử”.',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Tác động của 5 nhân tố tiến hóa lên quần thể',
      headers: ['Nhân tố tiến hóa', 'Đổi tần số alen?', 'Có hướng?', 'Ảnh hưởng đa dạng di truyền'],
      rows: [
        ['Đột biến', 'Có (chậm)', 'Không', 'Tạo alen mới (tăng)'],
        ['Di – nhập gen', 'Có', 'Không', 'Tăng hoặc giảm tùy hướng'],
        ['Chọn lọc tự nhiên', 'Có', 'Có hướng', 'Thường giảm (trừ ưu thế lai)'],
        ['Phiêu bạt di truyền', 'Có (mạnh khi N nhỏ)', 'Không', 'Giảm nhanh'],
        ['Giao phối không ngẫu nhiên', 'Không', 'Không', 'Giảm tỉ lệ dị hợp'],
      ],
    },
    olympiadTips: [
      'Với gen có 2 alen và ưu thế dị hợp (w_Aa > w_AA, w_aa), tần số cân bằng đa hình bền vững là p = t / (s + t) và q = s / (s + t).',
      'Khi kiểm định Hardy-Weinberg cho 1 locut 2 alen (3 kiểu gen AA, Aa, aa), bậc tự do df = 3 - 1 - 1 = 1 (vì ta đã ước lượng 1 tham số p từ mẫu).',
      'Chuyển sang tab “Tính toán Di truyền” để chạy trực tiếp bài toán Hardy-Weinberg và Chi-bình phương χ²!',
    ],
  },
  {
    id: 'ecology',
    number: '04',
    title: 'Sinh thái học & Động học Quần thể',
    subtitle: 'Tăng trưởng logistic, hiệu suất sinh thái & diễn thế',
    summary:
      'Mô hình tăng trưởng dN/dt, chiến lược r/K, cân bằng năng lượng bậc dinh dưỡng, chu trình Nitơ và các quy luật tương tác.',
    image: '/src/assets/images/topic_ecology_1798182139390.jpg',
    imageAlt: 'Minh họa cắt lớp hệ sinh thái rừng, suối nước ngọt và tầng đất',
    imageClassName: 'object-cover object-center',
    keyFormula: 'dN/dt = rN(1 - N/K)  ·  Hiệu suất H = Cᵢ / Cᵢ₋₁ × 100%',
    sections: [
      {
        id: 'population-dynamics',
        title: 'Động học quần thể & Chiến lược sống',
        items: [
          {
            heading: 'Tăng trưởng hàm mũ vs Tăng trưởng Logistic',
            text: 'Khi nguồn sống dồi dào: dN/dt = r_max × N (đường cong chữ J). Khi có sức chứa môi trường K: dN/dt = r_max × N × (K - N)/K (đường cong chữ S). Tốc độ tăng trưởng tuyệt đối dN/dt đạt cực đại tại N = K/2.',
            formula: 'dN/dt max khi N = K / 2',
          },
          {
            heading: 'Phân biệt chọn lọc r và chọn lọc K',
            text: 'Quần thể chọn lọc r sống ở môi trường biến động, tuổi thọ ngắn, đẻ nhiều, ít chăm sóc con non (đường cong sống sót kiểu III). Quần thể chọn lọc K sống gần K, cạnh tranh mạnh, sinh ít con và chăm sóc kỹ (kiểu I).',
          },
        ],
      },
      {
        id: 'ecosystem-energy',
        title: 'Dòng năng lượng & Chu trình Nitơ',
        items: [
          {
            heading: 'Năng suất sơ cấp gộp (GPP) & Tinh (NPP)',
            text: 'NPP = GPP - R_a (trong đó R_a là năng lượng hô hấp của thực vật). Chỉ phần NPP mới sẵn sàng chuyển lên bậc dinh dưỡng tiếp theo.',
            formula: 'NPP = GPP - R',
          },
          {
            heading: 'Các nhóm vi khuẩn chủ chốt trong chu trình Nitơ',
            text: 'Cố định đạm (Rhizobium, Azotobacter, Anabaena chuyển N₂ → NH₃ bằng nitrogenase). Nitrat hóa (Nitrosomonas: NH₄⁺ → NO₂⁻; Nitrobacter: NO₂⁻ → NO₃⁻). Phản nitrat hóa (Pseudomonas kỵ khí: NO₃⁻ → N₂ trả lại khí quyển).',
          },
        ],
      },
      {
        id: 'community-interactions',
        title: 'Quan hệ quần xã & Diễn thế sinh thái',
        items: [
          {
            heading: 'Nguyên lý loại trừ cạnh tranh (Gause)',
            text: 'Hai loài có ổ sinh thái hoàn toàn trùng nhau không thể cùng tồn tại lâu dài trong một môi trường ổn định với nguồn sống hạn chế. Hệ quả tiến hóa: phân li ổ sinh thái hoặc dịch chuyển tính trạng (character displacement).',
          },
          {
            heading: 'Loài chủ chốt (Keystone species) & Loài ưu thế',
            text: 'Loài ưu thế có sinh khối lớn nhất trong quần xã. Loài chủ chốt có thể có sinh khối nhỏ nhưng giữ vai trò kiểm soát cấu trúc cả quần xã (ví dụ sao biển Pisaster, rái cá biển).',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'So sánh đặc trưng diễn thế nguyên sinh và diễn thế thứ sinh',
      headers: ['Tiêu chí', 'Diễn thế nguyên sinh', 'Diễn thế thứ sinh'],
      rows: [
        ['Môi trường khởi đầu', 'Chưa có sinh vật & đất mùn (đá trọc, đảo núi lửa)', 'Đã từng có quần xã, đất mùn còn tồn tại'],
        ['Quần xã tiên phong', 'Địa y, rêu', 'Cỏ, cây bụi ưa sáng'],
        ['Tốc độ diễn thế', 'Rất chậm (hàng trăm đến nghìn năm)', 'Nhanh hơn nhiều (vài chục đến trăm năm)'],
        ['Kết quả điển hình', 'Quần xã đỉnh cực (Climax)', 'Phục hồi đỉnh cực hoặc suy thoái'],
      ],
    },
    olympiadTips: [
      'Tháp năng lượng luôn có dạng chuẩn (đáy rộng, đỉnh hẹp) do định luật II nhiệt động lực học. Tháp sinh khối có thể bị đảo ngược ở hệ sinh thái thủy sinh (thực vật phù du sinh sản rất nhanh).',
      'Khi khai thác thủy sản bền vững, nên duy trì mật độ quần thể ở mức N ≈ K/2 để tốc độ sinh sản bổ sung dN/dt đạt cao nhất.',
    ],
  },
];

export const DNA_SAMPLES: DnaSample[] = [
  {
    id: 'basic',
    label: 'Mẫu 1 (Cơ bản)',
    sequence: 'TACGCATTGGCATAAATT',
    note: '18 nu · 6 bộ ba',
  },
  {
    id: 'insulin-fragment',
    label: 'Mẫu 2 (Chuỗi dài)',
    sequence: 'TACCGGATTACAGTACGTCTGACT',
    note: '24 nu · 8 bộ ba',
  },
  {
    id: 'frameshift-demo',
    label: 'Mẫu 3 (Gồm STOP sớm)',
    sequence: 'TACAAATTTATTCCCGGGACT',
    note: '21 nu · chứa UAA',
  },
  {
    id: 'gc-rich',
    label: 'Mẫu 4 (Giàu G–C)',
    sequence: 'TACGGCGCGCCGGCGCCCATC',
    note: '21 nu · GC cao',
  },
];

export const AMINO_PROPERTY_LABELS: Record<AminoAcidProperty, string> = {
  start: 'Mở đầu',
  stop: 'Kết thúc',
  nonpolar: 'Không phân cực',
  polar: 'Phân cực',
  acidic: 'Axit (-)',
  basic: 'Bazơ (+)',
};

export const CODON_TABLE: Record<string, CodonMeta> = {
  AUG: { code: 'Met', fullName: 'Mêtiônin (Mở đầu)', type: 'start', property: 'start' },
  UUU: { code: 'Phe', fullName: 'Phêninalanin', type: 'standard', property: 'nonpolar' },
  UUC: { code: 'Phe', fullName: 'Phêninalanin', type: 'standard', property: 'nonpolar' },
  UUA: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  UUG: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  CUU: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  CUC: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  CUA: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  CUG: { code: 'Leu', fullName: 'Lơxin', type: 'standard', property: 'nonpolar' },
  AUU: { code: 'Ile', fullName: 'Izôlơxin', type: 'standard', property: 'nonpolar' },
  AUC: { code: 'Ile', fullName: 'Izôlơxin', type: 'standard', property: 'nonpolar' },
  AUA: { code: 'Ile', fullName: 'Izôlơxin', type: 'standard', property: 'nonpolar' },
  GUU: { code: 'Val', fullName: 'Valin', type: 'standard', property: 'nonpolar' },
  GUC: { code: 'Val', fullName: 'Valin', type: 'standard', property: 'nonpolar' },
  GUA: { code: 'Val', fullName: 'Valin', type: 'standard', property: 'nonpolar' },
  GUG: { code: 'Val', fullName: 'Valin', type: 'standard', property: 'nonpolar' },
  UCU: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  UCC: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  UCA: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  UCG: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  CCU: { code: 'Pro', fullName: 'Prôlin', type: 'standard', property: 'nonpolar' },
  CCC: { code: 'Pro', fullName: 'Prôlin', type: 'standard', property: 'nonpolar' },
  CCA: { code: 'Pro', fullName: 'Prôlin', type: 'standard', property: 'nonpolar' },
  CCG: { code: 'Pro', fullName: 'Prôlin', type: 'standard', property: 'nonpolar' },
  ACU: { code: 'Thr', fullName: 'Thrêônin', type: 'standard', property: 'polar' },
  ACC: { code: 'Thr', fullName: 'Thrêônin', type: 'standard', property: 'polar' },
  ACA: { code: 'Thr', fullName: 'Thrêônin', type: 'standard', property: 'polar' },
  ACG: { code: 'Thr', fullName: 'Thrêônin', type: 'standard', property: 'polar' },
  GCU: { code: 'Ala', fullName: 'Alanin', type: 'standard', property: 'nonpolar' },
  GCC: { code: 'Ala', fullName: 'Alanin', type: 'standard', property: 'nonpolar' },
  GCA: { code: 'Ala', fullName: 'Alanin', type: 'standard', property: 'nonpolar' },
  GCG: { code: 'Ala', fullName: 'Alanin', type: 'standard', property: 'nonpolar' },
  UAU: { code: 'Tyr', fullName: 'Tirôzin', type: 'standard', property: 'polar' },
  UAC: { code: 'Tyr', fullName: 'Tirôzin', type: 'standard', property: 'polar' },
  CAU: { code: 'His', fullName: 'Histiđin', type: 'standard', property: 'basic' },
  CAC: { code: 'His', fullName: 'Histiđin', type: 'standard', property: 'basic' },
  CAA: { code: 'Gln', fullName: 'Glutamin', type: 'standard', property: 'polar' },
  CAG: { code: 'Gln', fullName: 'Glutamin', type: 'standard', property: 'polar' },
  AAU: { code: 'Asn', fullName: 'Asparagin', type: 'standard', property: 'polar' },
  AAC: { code: 'Asn', fullName: 'Asparagin', type: 'standard', property: 'polar' },
  AAA: { code: 'Lys', fullName: 'Lizin', type: 'standard', property: 'basic' },
  AAG: { code: 'Lys', fullName: 'Lizin', type: 'standard', property: 'basic' },
  GAU: { code: 'Asp', fullName: 'Axit aspactic', type: 'standard', property: 'acidic' },
  GAC: { code: 'Asp', fullName: 'Axit aspactic', type: 'standard', property: 'acidic' },
  GAA: { code: 'Glu', fullName: 'Axit glutamic', type: 'standard', property: 'acidic' },
  GAG: { code: 'Glu', fullName: 'Axit glutamic', type: 'standard', property: 'acidic' },
  UGU: { code: 'Cys', fullName: 'Xistêin', type: 'standard', property: 'polar' },
  UGC: { code: 'Cys', fullName: 'Xistêin', type: 'standard', property: 'polar' },
  UGG: { code: 'Trp', fullName: 'Triptôphan', type: 'standard', property: 'nonpolar' },
  CGU: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  CGC: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  CGA: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  CGG: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  AGU: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  AGC: { code: 'Ser', fullName: 'Xêrin', type: 'standard', property: 'polar' },
  AGA: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  AGG: { code: 'Arg', fullName: 'Acginin', type: 'standard', property: 'basic' },
  GGU: { code: 'Gly', fullName: 'Glixin', type: 'standard', property: 'nonpolar' },
  GGC: { code: 'Gly', fullName: 'Glixin', type: 'standard', property: 'nonpolar' },
  GGA: { code: 'Gly', fullName: 'Glixin', type: 'standard', property: 'nonpolar' },
  GGG: { code: 'Gly', fullName: 'Glixin', type: 'standard', property: 'nonpolar' },
  UAA: { code: 'STOP', fullName: 'Bộ ba kết thúc', type: 'stop', property: 'stop' },
  UAG: { code: 'STOP', fullName: 'Bộ ba kết thúc', type: 'stop', property: 'stop' },
  UGA: { code: 'STOP', fullName: 'Bộ ba kết thúc', type: 'stop', property: 'stop' },
};

export const CODON_REFERENCE_GROUPS: {
  aminoAcid: string;
  codons: string[];
  type: 'start' | 'stop' | 'standard';
  property: AminoAcidProperty;
}[] = [
  { aminoAcid: 'Met (Mêtiônin)', codons: ['AUG'], type: 'start', property: 'start' },
  { aminoAcid: 'Gly (Glixin)', codons: ['GGU', 'GGC', 'GGA', 'GGG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Ala (Alanin)', codons: ['GCU', 'GCC', 'GCA', 'GCG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Val (Valin)', codons: ['GUU', 'GUC', 'GUA', 'GUG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Leu (Lơxin)', codons: ['UUA', 'UUG', 'CUU', 'CUC', 'CUA', 'CUG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Ile (Izôlơxin)', codons: ['AUU', 'AUC', 'AUA'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Pro (Prôlin)', codons: ['CCU', 'CCC', 'CCA', 'CCG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Phe (Phêninalanin)', codons: ['UUU', 'UUC'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Trp (Triptôphan)', codons: ['UGG'], type: 'standard', property: 'nonpolar' },
  { aminoAcid: 'Ser (Xêrin)', codons: ['UCU', 'UCC', 'UCA', 'UCG', 'AGU', 'AGC'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Thr (Thrêônin)', codons: ['ACU', 'ACC', 'ACA', 'ACG'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Cys (Xistêin)', codons: ['UGU', 'UGC'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Tyr (Tirôzin)', codons: ['UAU', 'UAC'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Asn (Asparagin)', codons: ['AAU', 'AAC'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Gln (Glutamin)', codons: ['CAA', 'CAG'], type: 'standard', property: 'polar' },
  { aminoAcid: 'Asp (Aspactic)', codons: ['GAU', 'GAC'], type: 'standard', property: 'acidic' },
  { aminoAcid: 'Glu (Glutamic)', codons: ['GAA', 'GAG'], type: 'standard', property: 'acidic' },
  { aminoAcid: 'Lys (Lizin)', codons: ['AAA', 'AAG'], type: 'standard', property: 'basic' },
  { aminoAcid: 'Arg (Acginin)', codons: ['CGU', 'CGC', 'CGA', 'CGG', 'AGA', 'AGG'], type: 'standard', property: 'basic' },
  { aminoAcid: 'His (Histiđin)', codons: ['CAU', 'CAC'], type: 'standard', property: 'basic' },
  { aminoAcid: 'STOP (Kết thúc)', codons: ['UAA', 'UAG', 'UGA'], type: 'stop', property: 'stop' },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'water-potential',
    term: 'Thế nước (Ψ)',
    definition:
      'Đại lượng biểu thị năng lượng tự do của nước (Ψ = Ψs + Ψp). Nước luôn thẩm thấu từ nơi có thế nước cao về nơi có thế nước thấp.',
    category: 'Tế bào & Hóa sinh',
    note: 'Ψs = -iCRT luôn âm; Ψp dương khi tế bào trương nước.',
  },
  {
    id: 'ribosome',
    term: 'Ribôxôm (Vị trí A, P, E)',
    definition:
      'Bào quan không có màng bao bọc thực hiện dịch mã. Gồm 3 vị trí chức năng: A (gắn aminoacyl-tARN), P (giữ peptidyl-tARN) và E (tARN thoát ra).',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'pfk',
    term: 'Phosphofructokinase (PFK)',
    definition:
      'Enzyme điều hòa chủ chốt của đường phân (chuyển Fructose-6-P thành Fructose-1,6-BP), bị ức chế dị lập thể bởi ATP và citrat, hoạt hóa bởi AMP.',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'rubisco',
    term: 'Enzyme Rubisco',
    definition:
      'Ribulose-1,5-bisphosphate carboxylase/oxygenase — enzyme dồi dào nhất sinh quyển. Gắn CO₂ (chu trình Calvin) hoặc O₂ (gây hô hấp sáng).',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'pep-carboxylase',
    term: 'PEP-carboxylase',
    definition:
      'Enzyme cố định CO₂ đầu tiên ở thực vật C4 và CAM; không có hoạt tính oxygenase nên giúp hạn chế tối đa hô hấp sáng.',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'cyclin-cdk',
    term: 'Phức hệ Cyclin – CDK',
    definition:
      'Bộ điều khiển trung tâm các điểm kiểm soát chu kì tế bào (G1, G2/M). CDK hoạt động khi liên kết với Cyclin đặc hiệu tương ứng.',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'atp',
    term: 'ATP & Hóa thẩm',
    definition:
      'ATP synthase tổng hợp ATP nhờ năng lượng của dòng proton H⁺ khuếch tán qua màng trong ty thể hoặc màng tilacôit theo gradien điện hóa.',
    category: 'Tế bào & Hóa sinh',
  },
  {
    id: 'okazaki',
    term: 'Đoạn Okazaki',
    definition:
      'Các đoạn ADN ngắn tổng hợp gián đoạn theo chiều 5′→3′ trên mạch ra chậm (khuôn 5′→3′), sau đó được ADN ligase nối liền.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'telomerase',
    term: 'Enzyme Telomerase',
    definition:
      'Enzyme mang khuôn ARN nội tại giúp kéo dài vùng đầu mút telomere (trình tự lặp giàu G) ở tế bào gốc, tế bào sinh dục và đa số tế bào ung thư.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'splicing',
    term: 'Cắt nối thay thế (Alternative Splicing)',
    definition:
      'Quá trình chọn lọc các tổ hợp exon khác nhau từ cùng một tiền-mARN ở sinh vật nhân thực để tạo ra nhiều dạng protein khác nhau.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'operon-lac',
    term: 'Phức hệ CAP–cAMP',
    definition:
      'Yếu tố điều hòa dương của Operon Lac ở E. coli. Hoạt hóa mạnh khi nồng độ glucôzơ thấp (cAMP cao), giúp tăng ái lực của ARN pol với promoter.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'cis-acting',
    term: 'Đột biến tác động cis (Oᶜ)',
    definition:
      'Đột biến trên trình tự điều hòa (như vùng vận hành O của Operon Lac) chỉ ảnh hưởng đến biểu hiện của các gen cấu trúc nằm liền kề trên cùng phân tử ADN.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'complementarity',
    term: 'Quy tắc Chargaff',
    definition:
      'Trên phân tử ADN mạch kép tự nhiên: số lượng A = T và G = C, suy ra (A + G) = (T + C) = 50% tổng số nuclêôtit.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'nonsense-mutation',
    term: 'Đột biến vô nghĩa (Nonsense)',
    definition:
      'Đột biến thay thế nu làm xuất hiện bộ ba kết thúc (UAA, UAG, UGA) sớm giữa khung đọc, khiến chuỗi polipeptit bị cắt ngắn mất chức năng.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'frameshift',
    term: 'Đột biến dịch khung (Frameshift)',
    definition:
      'Mất hoặc thêm số nuclêôtit không chia hết cho 3, làm thay đổi toàn bộ các bộ ba đọc mã từ vị trí đột biến trở về sau.',
    category: 'Di truyền học Phân tử',
  },
  {
    id: 'hw-law',
    term: 'Định luật Hardy–Weinberg',
    definition:
      'Trong quần thể ngẫu phối kích thước lớn, không có nhân tố tiến hóa: tần số alen p, q không đổi và cấu trúc di truyền đạt cân bằng p²AA : 2pqAa : q²aa.',
    category: 'Di truyền Quần thể & Tiến hóa',
  },
  {
    id: 'genetic-drift',
    term: 'Phiêu bạt di truyền (Genetic Drift)',
    definition:
      'Sự thay đổi ngẫu nhiên tần số alen qua các thế hệ, đặc biệt mạnh khi kích thước quần thể hiệu dụng (Nₑ) nhỏ (hiệu ứng cổ chai, kẻ sáng lập).',
    category: 'Di truyền Quần thể & Tiến hóa',
  },
  {
    id: 'kimura',
    term: 'Thuyết tiến hóa trung tính (Kimura)',
    definition:
      'Cho rằng đa số đột biến ở cấp độ phân tử mang tính trung tính, tốc độ thay thế alen được cố định bằng tốc độ đột biến (k = μ), cơ sở của đồng hồ phân tử.',
    category: 'Di truyền Quần thể & Tiến hóa',
  },
  {
    id: 'overdominance',
    term: 'Chọn lọc cân bằng (Ưu thế dị hợp)',
    definition:
      'Khi kiểu gen dị hợp Aa có giá trị thích nghi cao hơn cả AA và aa (ví dụ gen HbS chống sốt rét), quần thể duy trì cả hai alen ở mức cân bằng bền vững.',
    category: 'Di truyền Quần thể & Tiến hóa',
  },
  {
    id: 'npp-gpp',
    term: 'Năng suất sơ cấp tinh (NPP)',
    definition:
      'Phần năng lượng hóa học tích lũy còn lại trong sinh vật sản xuất sau khi trừ chi phí hô hấp: NPP = GPP - R_a.',
    category: 'Sinh thái học',
  },
  {
    id: 'logistic-growth',
    term: 'Điểm uốn N = K/2',
    definition:
      'Trong mô hình tăng trưởng logistic dN/dt = rN(1 - N/K), tốc độ gia tăng số lượng cá thể dN/dt đạt giá trị cực đại khi kích thước quần thể bằng một nửa sức chứa K.',
    category: 'Sinh thái học',
  },
  {
    id: 'keystone',
    term: 'Loài chủ chốt (Keystone Species)',
    definition:
      'Loài có sinh khối không nhất thiết lớn nhưng đóng vai trò kiểm soát then chốt cấu trúc và độ đa dạng loài của toàn bộ quần xã.',
    category: 'Sinh thái học',
  },
  {
    id: 'gause',
    term: 'Nguyên lý loại trừ cạnh tranh (Gause)',
    definition:
      'Hai loài cạnh tranh hoàn toàn cùng một ổ sinh thái không thể cùng tồn tại bền vững trong môi trường tài nguyên giới hạn.',
    category: 'Sinh thái học',
  },
  {
    id: 'denitrification',
    term: 'Vi khuẩn phản nitrat hóa',
    definition:
      'Các vi khuẩn kỵ khí (như Pseudomonas) khử NO₃⁻ thành N₂ bay trả về khí quyển, làm giảm lượng đạm hòa tan trong đất ngập úng.',
    category: 'Sinh thái học',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Di truyền học Phân tử',
    difficulty: 'Cơ bản',
    question: 'Bộ ba mở đầu trên phân tử mARN mã hóa Mêtiônin ở sinh vật nhân thực là gì?',
    options: ['UAA', 'AUG', 'UAG', 'UGA'],
    correctIndex: 1,
    explanation:
      'AUG là mã mở đầu trên mARN (5′→3′), đối mã trên tARN tương ứng là 3′-UAC-5′.',
  },
  {
    id: 'q2',
    category: 'Sinh học Tế bào & Hóa sinh',
    difficulty: 'Cơ bản',
    question: 'Enzyme nào trực tiếp xúc tác phản ứng cố định CO₂ đầu tiên ở thực vật C4?',
    options: ['Rubisco', 'PEP-carboxylase', 'ATP synthase', 'Catalase'],
    correctIndex: 1,
    explanation:
      'Ở tế bào mô giậu của thực vật C4, PEP-carboxylase xúc tác gắn HCO₃⁻ vào PEP (3C) tạo OAA (4C).',
  },
  {
    id: 'q3',
    category: 'Di truyền học Phân tử',
    difficulty: 'Cơ bản',
    question:
      'Trên mạch khuôn ADN có chiều 3′→5′, nếu trình tự là 3′-TAC-GGC-5′ thì trình tự đối mã (anticodon) trên tARN ứng với bộ ba thứ hai là:',
    options: ['5′-GCC-3′', '3′-GGC-5′', '5′-CCG-3′', '3′-CCG-5′'],
    correctIndex: 1,
    explanation:
      'Mạch khuôn 3′-GGC-5′ phiên mã thành codon 5′-CCG-3′ trên mARN. Đối mã trên tARN bổ sung đối song song nên có trình tự 3′-GGC-5′ (giống hệt mạch khuôn, thay T bằng U nếu có).',
  },
  {
    id: 'q4',
    category: 'Di truyền học Phân tử',
    difficulty: 'Nâng cao',
    question:
      'Một gen dài 4080 Å có số nuclêôtit loại A chiếm 20% tổng số nu của gen. Số liên kết hiđrô của gen đó là:',
    options: ['2880', '3120', '2400', '3200'],
    correctIndex: 1,
    explanation:
      'Tổng số nu N = 2L / 3,4 = 2 × 4080 / 3,4 = 2400 nu. Vì A = 20% nên A = T = 480; G = C = 30% = 720. Suy ra H = 2A + 3G = 2(480) + 3(720) = 960 + 2160 = 3120 liên kết hiđrô.',
  },
  {
    id: 'q5',
    category: 'Di truyền học Phân tử',
    difficulty: 'Chuyên sâu',
    question:
      'Ở vi khuẩn E. coli mang kiểu gen đột biến LacOᶜ (vùng vận hành không gắn được LacI) nhưng LacI⁺ bình thường, trong môi trường có glucôzơ và KHÔNG có lactôzơ, operon Lac sẽ hoạt động thế nào?',
    options: [
      'Bị tắt hoàn toàn vì có glucôzơ',
      'Phiên mã ở mức mạnh tối đa',
      'Phiên mã ở mức yếu (mức nền) liên tục',
      'Chỉ phiên mã gen lacZ, không phiên mã lacY, lacA',
    ],
    correctIndex: 2,
    explanation:
      'Do LacOᶜ không gắn được protein ức chế LacI nên operon không bị khóa (điều hòa âm mất tác dụng). Tuy nhiên vì môi trường giàu glucôzơ nên nồng độ cAMP thấp, CAP không bám promoter, dẫn tới ARN pol chỉ phiên mã ở mức rất yếu (mức nền).',
  },
  {
    id: 'q6',
    category: 'Di truyền học Phân tử',
    difficulty: 'Nâng cao',
    question:
      'Mất 1 cặp nuclêôtit ngay ở giữa vùng mã hóa (trừ gần bộ ba kết thúc) thường gây hậu quả nghiêm trọng hơn thay thế 1 cặp nuclêôtit vì:',
    options: [
      'Luôn làm giảm số liên kết hiđrô của ADN',
      'Gây dịch khung đọc từ vị trí đột biến đến hết chuỗi polipeptit',
      'Luôn tạo đột biến đồng nghĩa không đổi axit amin',
      'Ngăn cản quá trình nhân đôi của toàn bộ NST',
    ],
    correctIndex: 1,
    explanation:
      'Mất 1 cặp nu (không chia hết cho 3) làm lệch toàn bộ khung đọc bộ ba (frameshift) từ vị trí đó trở đi, thường làm biến đổi hàng loạt axit amin và dễ xuất hiện codon kết thúc sớm.',
  },
  {
    id: 'q7',
    category: 'Sinh học Tế bào & Hóa sinh',
    difficulty: 'Chuyên sâu',
    question:
      'Nếu cho chất 2,4-Dinitrophenol (chất giải cặp — làm màng trong ty thể thấm proton H⁺ tự do) vào tế bào đang hô hấp hiếu khí, điều gì xảy ra?',
    options: [
      'Tổng hợp ATP tăng nhanh, tiêu thụ O₂ giảm',
      'Cả tiêu thụ O₂ lẫn tổng hợp ATP đều dừng hoàn toàn',
      'Tiêu thụ O₂ tăng (tỏa nhiều nhiệt), nhưng tổng hợp ATP giảm mạnh',
      'Đường phân bị ức chế hoàn toàn do ATP tích tụ',
    ],
    correctIndex: 2,
    explanation:
      'Chất giải cặp phá vỡ gradien H⁺ nên ATP synthase không tạo ATP được (tỏa năng lượng thành nhiệt). Do thiếu ATP nên enzyme PFK được hoạt hóa mạnh, chuỗi chuyền electron chạy tối đa và tiêu thụ O₂ tăng vọt.',
  },
  {
    id: 'q8',
    category: 'Sinh học Tế bào & Hóa sinh',
    difficulty: 'Nâng cao',
    question:
      'Một tế bào thực vật có thế chất tan Ψs = -0,7 MPa được đặt vào dung dịch ngoài có Ψs = -0,3 MPa. Khi đạt cân bằng thẩm thấu, thế áp suất Ψp của tế bào là:',
    options: ['+0,3 MPa', '+0,4 MPa', '+0,7 MPa', '-0,4 MPa'],
    correctIndex: 1,
    explanation:
      'Dung dịch hở có Ψ_ngoài = Ψs_ngoài = -0,3 MPa. Khi cân bằng thẩm thấu, Ψ_tế_bào = Ψ_ngoài = -0,3 MPa. Áp dụng Ψ = Ψs + Ψp ⇒ -0,3 = -0,7 + Ψp ⇒ Ψp = +0,4 MPa.',
  },
  {
    id: 'q9',
    category: 'Sinh học Tế bào & Hóa sinh',
    difficulty: 'Nâng cao',
    question:
      'Để tổng hợp 1 phân tử glucôzơ (C₆H₁₂O₆) thông qua chu trình Calvin, thực vật C3 cần tiêu tốn tối thiểu bao nhiêu ATP và NADPH?',
    options: [
      '12 ATP và 12 NADPH',
      '18 ATP và 12 NADPH',
      '30 ATP và 12 NADPH',
      '18 ATP và 18 NADPH',
    ],
    correctIndex: 1,
    explanation:
      'Chu trình Calvin cố định 6 CO₂ thành 1 glucôzơ: giai đoạn khử tốn 12 ATP + 12 NADPH, giai đoạn tái sinh chất nhận RuBP tốn thêm 6 ATP. Tổng cộng là 18 ATP và 12 NADPH.',
  },
  {
    id: 'q10',
    category: 'Di truyền Quần thể & Tiến hóa',
    difficulty: 'Cơ bản',
    question:
      'Nhân tố tiến hóa nào KHÔNG làm thay đổi tần số alen của quần thể qua các thế hệ nhưng làm biến đổi thành phần kiểu gen?',
    options: [
      'Phiêu bạt di truyền',
      'Chọn lọc tự nhiên',
      'Giao phối không ngẫu nhiên',
      'Di – nhập gen',
    ],
    correctIndex: 2,
    explanation:
      'Giao phối không ngẫu nhiên (tự phối, giao phối gần, giao phối có chọn lọc) giữ nguyên tần số alen nhưng làm tăng tỉ lệ đồng hợp và giảm tỉ lệ dị hợp.',
  },
  {
    id: 'q11',
    category: 'Di truyền Quần thể & Tiến hóa',
    difficulty: 'Nâng cao',
    question:
      'Một quần thể cân bằng Hardy–Weinberg có 4% cá thể mang kiểu hình lặn (aa). Tần số người mang kiểu gen dị hợp (Aa) trong quần thể là:',
    options: ['16%', '32%', '64%', '48%'],
    correctIndex: 1,
    explanation:
      'q² = 0,04 ⇒ q = 0,2 ⇒ p = 1 - 0,2 = 0,8. Tần số kiểu gen dị hợp Aa = 2pq = 2 × 0,8 × 0,2 = 0,32 = 32%.',
  },
  {
    id: 'q12',
    category: 'Di truyền Quần thể & Tiến hóa',
    difficulty: 'Chuyên sâu',
    question:
      'Trong một quần thể bướm tự nhiên cân bằng có giá trị thích nghi w(AA) = 0,8; w(Aa) = 1,0; w(aa) = 0,4. Tần số alen A khi đạt trạng thái cân bằng đa hình bền vững là:',
    options: ['0,25', '0,50', '0,75', '0,60'],
    correctIndex: 2,
    explanation:
      'Hệ số chọn lọc s = 1 - w(AA) = 0,2 và t = 1 - w(aa) = 0,6. Tần số alen A ở cân bằng đa hình do ưu thế dị hợp: p = t / (s + t) = 0,6 / (0,2 + 0,6) = 0,75.',
  },
  {
    id: 'q13',
    category: 'Di truyền Quần thể & Tiến hóa',
    difficulty: 'Chuyên sâu',
    question:
      'Ở người, gen quy định bệnh mù màu nằm trên NST X không có alen trên Y. Nếu quần thể cân bằng có 8% nam giới bị bệnh, tỉ lệ nữ giới bị bệnh mù màu là:',
    options: ['8%', '16%', '0,64%', '14,72%'],
    correctIndex: 2,
    explanation:
      'Ở nam giới (XY), tỉ lệ mắc bệnh bằng đúng tần số alen lặn q = 0,08. Ở nữ giới (XX), tỉ lệ mắc bệnh là q² = (0,08)² = 0,0064 = 0,64%.',
  },
  {
    id: 'q14',
    category: 'Sinh thái học',
    difficulty: 'Nâng cao',
    question:
      'Một quần thể cá tuân theo mô hình tăng trưởng logistic với r_max = 0,4/năm và sức chứa K = 1000 cá thể. Tốc độ tăng trưởng tuyệt đối dN/dt lớn nhất có thể đạt là:',
    options: ['40 cá thể/năm', '100 cá thể/năm', '200 cá thể/năm', '400 cá thể/năm'],
    correctIndex: 1,
    explanation:
      'dN/dt đạt cực đại tại N = K/2 = 500. Khi đó (dN/dt)_max = r_max × (K/4) = 0,4 × (1000 / 4) = 100 cá thể/năm.',
  },
  {
    id: 'q15',
    category: 'Sinh thái học',
    difficulty: 'Cơ bản',
    question:
      'Trong chu trình Nitơ, nhóm vi khuẩn nào thực hiện phản ứng chuyển NH₄⁺ thành NO₂⁻ và NO₃⁻?',
    options: [
      'Vi khuẩn cố định đạm (Rhizobium)',
      'Vi khuẩn nitrat hóa (Nitrosomonas, Nitrobacter)',
      'Vi khuẩn phản nitrat hóa (Pseudomonas)',
      'Vi khuẩn amôn hóa',
    ],
    correctIndex: 1,
    explanation:
      'Nitrosomonas oxi hóa NH₄⁺ → NO₂⁻; sau đó Nitrobacter tiếp tục oxi hóa NO₂⁻ → NO₃⁻, dạng đạm thực vật dễ hấp thu.',
  },
  {
    id: 'q16',
    category: 'Sinh thái học',
    difficulty: 'Nâng cao',
    question:
      'Trong một hệ sinh thái biển, sinh khối của sinh vật tiêu thụ bậc 1 (động vật phù du) đôi khi lớn hơn sinh vật sản xuất (thực vật phù du) vì:',
    options: [
      'Vi phạm định luật bảo toàn năng lượng',
      'Thực vật phù du có chu kì sống ngắn và tốc độ sinh sản rất nhanh',
      'Động vật phù du tự quang hợp được',
      'Hiệu suất sinh thái ở biển luôn lớn hơn 100%',
    ],
    correctIndex: 1,
    explanation:
      'Sinh khối (biomass) là khối lượng đo tại một thời điểm. Thực vật phù du sinh sản cực nhanh và bị ăn ngay lập tức nên sinh khối tức thời nhỏ dù tổng năng lượng tạo ra trong năm rất lớn (tháp năng lượng vẫn luôn chuẩn).',
  },
];
