/**
 * DỮ LIỆU BỘ TEST MBTI
 * 
 * NGUỒN BỘ CÂU HỎI:
 * Bộ câu hỏi được biên soạn dựa trên phương pháp luận của:
 * - Open Extended Jungian Type Scales (OEJTS) v1.2 - Jorgenson, E. (2014)
 *   Nguồn: Open Psychometrics Project (https://openpsychometrics.org/tests/OEJTS/)
 *   Đây là bộ thang đo nguồn mở, được công bố và sử dụng trong nhiều nghiên cứu học thuật.
 * - Lý thuyết bốn lưỡng phân (dichotomies) của Carl Jung trong "Psychological Types" (1921)
 *   và mô hình MBTI được phát triển bởi Katharine Cook Briggs và Isabel Briggs Myers.
 * 
 * Bộ câu hỏi gồm 60 câu (15 câu/lưỡng phân), trả lời theo thang Likert 5 mức.
 * Mỗi câu được gán với một trong 4 lưỡng phân và một cực (pole) để chấm điểm.
 */

const QUESTIONS = [
  // ===== EXTRAVERSION (E) vs INTROVERSION (I) =====
  { id: 1, text: "Tôi cảm thấy tràn đầy năng lượng khi được ở trong một nhóm đông người.", dim: "EI", pole: "E" },
  { id: 2, text: "Tôi thường suy nghĩ thật kỹ trước khi nói ra điều gì đó.", dim: "EI", pole: "I" },
  { id: 3, text: "Tôi thích bắt chuyện với người lạ trong các sự kiện xã hội.", dim: "EI", pole: "E" },
  { id: 4, text: "Sau một ngày dài giao tiếp, tôi cần thời gian một mình để hồi phục năng lượng.", dim: "EI", pole: "I" },
  { id: 5, text: "Tôi thường là người chủ động khởi xướng các cuộc trò chuyện.", dim: "EI", pole: "E" },
  { id: 6, text: "Tôi thích những buổi tụ tập nhỏ với vài người bạn thân hơn là tiệc lớn.", dim: "EI", pole: "I" },
  { id: 7, text: "Tôi cảm thấy thoải mái khi trở thành tâm điểm chú ý.", dim: "EI", pole: "E" },
  { id: 8, text: "Tôi cần suy nghĩ kỹ và viết ra trước khi diễn đạt quan điểm phức tạp.", dim: "EI", pole: "I" },
  { id: 9, text: "Tôi thích làm việc trong môi trường năng động, có nhiều tương tác.", dim: "EI", pole: "E" },
  { id: 10, text: "Tôi thường được mô tả là người trầm tính, kín đáo.", dim: "EI", pole: "I" },
  { id: 11, text: "Tôi dễ dàng kết bạn mới và mở rộng các mối quan hệ.", dim: "EI", pole: "E" },
  { id: 12, text: "Tôi thích những hoạt động yên tĩnh như đọc sách, viết lách hơn các hoạt động đông người.", dim: "EI", pole: "I" },
  { id: 13, text: "Tôi thường suy nghĩ tốt nhất khi nói chuyện và thảo luận với người khác.", dim: "EI", pole: "E" },
  { id: 14, text: "Tôi cần một không gian riêng tư và yên tĩnh để có thể tập trung làm việc.", dim: "EI", pole: "I" },
  { id: 15, text: "Tôi thường chia sẻ cảm xúc và suy nghĩ một cách cởi mở với người khác.", dim: "EI", pole: "E" },

  // ===== SENSING (S) vs INTUITION (N) =====
  { id: 16, text: "Tôi chú ý đến các chi tiết cụ thể hơn là bức tranh tổng thể.", dim: "SN", pole: "S" },
  { id: 17, text: "Tôi thường suy nghĩ về những khả năng và viễn cảnh trong tương lai.", dim: "SN", pole: "N" },
  { id: 18, text: "Tôi tin tưởng vào kinh nghiệm thực tế hơn là lý thuyết trừu tượng.", dim: "SN", pole: "S" },
  { id: 19, text: "Tôi thường nhìn ra các mẫu hình (pattern) và mối liên hệ ẩn giữa các sự việc.", dim: "SN", pole: "N" },
  { id: 20, text: "Tôi thích những hướng dẫn rõ ràng, từng bước cụ thể.", dim: "SN", pole: "S" },
  { id: 21, text: "Tôi thường nảy ra ý tưởng sáng tạo, độc đáo mà người khác chưa nghĩ tới.", dim: "SN", pole: "N" },
  { id: 22, text: "Tôi tập trung vào những gì đang diễn ra ở hiện tại hơn là suy nghĩ xa xôi.", dim: "SN", pole: "S" },
  { id: 23, text: "Tôi thích khám phá các khái niệm trừu tượng và lý thuyết phức tạp.", dim: "SN", pole: "N" },
  { id: 24, text: "Tôi thực tế và thường đánh giá mọi việc dựa trên dữ kiện cụ thể.", dim: "SN", pole: "S" },
  { id: 25, text: "Tôi thường mơ mộng và để trí tưởng tượng bay xa.", dim: "SN", pole: "N" },
  { id: 26, text: "Tôi tin vào những gì có thể quan sát, đo lường và kiểm chứng được.", dim: "SN", pole: "S" },
  { id: 27, text: "Tôi thường hỏi 'tại sao' và quan tâm đến ý nghĩa sâu xa của vấn đề.", dim: "SN", pole: "N" },
  { id: 28, text: "Tôi thường nhớ chi tiết cụ thể như số liệu, ngày tháng, sự kiện chính xác.", dim: "SN", pole: "S" },
  { id: 29, text: "Tôi thích thay đổi và đổi mới hơn là làm theo cách cũ đã quen thuộc.", dim: "SN", pole: "N" },
  { id: 30, text: "Tôi tin rằng truyền thống và kinh nghiệm tích lũy có giá trị quan trọng.", dim: "SN", pole: "S" },

  // ===== THINKING (T) vs FEELING (F) =====
  { id: 31, text: "Khi ra quyết định, tôi ưu tiên logic và tính khách quan hơn là cảm xúc.", dim: "TF", pole: "T" },
  { id: 32, text: "Tôi rất quan tâm đến cảm xúc của người khác khi đưa ra quyết định.", dim: "TF", pole: "F" },
  { id: 33, text: "Tôi thường phân tích vấn đề một cách lạnh lùng, khách quan.", dim: "TF", pole: "T" },
  { id: 34, text: "Tôi dễ dàng đồng cảm và hiểu được cảm xúc của người khác.", dim: "TF", pole: "F" },
  { id: 35, text: "Tôi tin rằng sự công bằng và đúng đắn quan trọng hơn việc làm hài lòng mọi người.", dim: "TF", pole: "T" },
  { id: 36, text: "Tôi thường ưu tiên duy trì sự hòa thuận trong các mối quan hệ.", dim: "TF", pole: "F" },
  { id: 37, text: "Tôi thấy việc tranh luận và phản biện là cách hiệu quả để tìm ra chân lý.", dim: "TF", pole: "T" },
  { id: 38, text: "Tôi cảm thấy khó chịu khi chứng kiến xung đột hoặc bất hòa.", dim: "TF", pole: "F" },
  { id: 39, text: "Tôi đánh giá ý tưởng dựa trên tính nhất quán logic hơn là tác động cảm xúc.", dim: "TF", pole: "T" },
  { id: 40, text: "Tôi thường đặt mình vào vị trí của người khác để hiểu họ.", dim: "TF", pole: "F" },
  { id: 41, text: "Tôi có xu hướng nghi ngờ và phân tích phê phán thông tin mới.", dim: "TF", pole: "T" },
  { id: 42, text: "Tôi tin rằng giá trị nhân văn và đạo đức quan trọng hơn quy tắc cứng nhắc.", dim: "TF", pole: "F" },
  { id: 43, text: "Tôi sẵn sàng đưa ra những phán xét thẳng thắn, dù có thể làm tổn thương cảm xúc người khác.", dim: "TF", pole: "T" },
  { id: 44, text: "Tôi thường được mọi người tìm đến để chia sẻ tâm sự, lắng nghe.", dim: "TF", pole: "F" },
  { id: 45, text: "Khi đánh giá người khác, tôi nhìn vào năng lực và thành tích hơn là tính cách.", dim: "TF", pole: "T" },

  // ===== JUDGING (J) vs PERCEIVING (P) =====
  { id: 46, text: "Tôi thích lập kế hoạch chi tiết và làm theo lịch trình rõ ràng.", dim: "JP", pole: "J" },
  { id: 47, text: "Tôi thoải mái khi mọi thứ diễn ra một cách ngẫu hứng, không theo kế hoạch.", dim: "JP", pole: "P" },
  { id: 48, text: "Tôi cảm thấy bất an khi không gian xung quanh bừa bộn, thiếu trật tự.", dim: "JP", pole: "J" },
  { id: 49, text: "Tôi thích giữ nhiều lựa chọn mở thay vì quyết định sớm.", dim: "JP", pole: "P" },
  { id: 50, text: "Tôi thường hoàn thành công việc sớm hơn thời hạn được giao.", dim: "JP", pole: "J" },
  { id: 51, text: "Tôi thường làm việc tốt nhất khi có áp lực sát thời hạn (deadline).", dim: "JP", pole: "P" },
  { id: 52, text: "Tôi thích danh sách việc cần làm (to-do list) và đánh dấu khi hoàn thành.", dim: "JP", pole: "J" },
  { id: 53, text: "Tôi linh hoạt và dễ dàng thích nghi khi kế hoạch thay đổi đột ngột.", dim: "JP", pole: "P" },
  { id: 54, text: "Tôi thích đưa ra quyết định nhanh chóng và dứt khoát.", dim: "JP", pole: "J" },
  { id: 55, text: "Tôi thường khám phá nhiều khả năng trước khi đưa ra quyết định cuối cùng.", dim: "JP", pole: "P" },
  { id: 56, text: "Tôi tổ chức công việc và cuộc sống theo một hệ thống có trật tự.", dim: "JP", pole: "J" },
  { id: 57, text: "Tôi thích sự đa dạng và thay đổi trong công việc hơn là làm những việc quen thuộc.", dim: "JP", pole: "P" },
  { id: 58, text: "Tôi thường có cảm giác hài lòng khi hoàn thành xong một dự án.", dim: "JP", pole: "J" },
  { id: 59, text: "Tôi thoải mái khi nhiều dự án đang dang dở cùng lúc.", dim: "JP", pole: "P" },
  { id: 60, text: "Tôi tin rằng kỷ luật và nguyên tắc là chìa khóa của thành công.", dim: "JP", pole: "J" }
];

/**
 * THÔNG TIN CHI TIẾT 16 LOẠI TÍNH CÁCH MBTI
 * 
 * Mô tả được tổng hợp từ:
 * - Myers, I. B., & Myers, P. B. (1995). Gifts Differing: Understanding Personality Type.
 * - Keirsey, D. (1998). Please Understand Me II: Temperament, Character, Intelligence.
 * - Quenk, N. L. (2009). Essentials of Myers-Briggs Type Indicator Assessment.
 * - Tài liệu công khai từ Open Psychometrics Project và CPP/Myers-Briggs Foundation.
 */

const TYPES = {
  // ===== ANALYSTS (NT) =====
  INTJ: {
    code: "INTJ",
    nameVi: "Nhà Kiến Trúc Sư",
    nameEn: "The Architect",
    group: "Nhà Phân Tích",
    groupColor: "analyst",
    tagline: "Trí tưởng tượng chiến lược và quyết tâm sắt đá.",
    rarity: "≈ 2% dân số thế giới",
    description: "INTJ là những người có tư duy độc lập, tầm nhìn xa và năng lực phân tích sâu sắc. Họ nhìn thế giới qua lăng kính của các hệ thống và mẫu hình, luôn tìm cách tối ưu hóa mọi thứ. Với khả năng kết hợp giữa trực giác mạnh mẽ và tư duy logic, INTJ thường có những ý tưởng đột phá mà người khác chưa nghĩ tới. Họ tin tưởng vào năng lực của bản thân, có ý chí kiên định và sẵn sàng theo đuổi mục tiêu dài hạn dù có gặp khó khăn.",
    cognitive: "Ni - Te - Fi - Se",
    strengths: [
      "Tư duy chiến lược và tầm nhìn dài hạn xuất sắc",
      "Độc lập, tự tin và có ý chí mạnh mẽ",
      "Khả năng giải quyết vấn đề phức tạp ấn tượng",
      "Đam mê học hỏi và phát triển bản thân không ngừng",
      "Quyết tâm cao và kiên trì theo đuổi mục tiêu",
      "Có nguyên tắc rõ ràng và đáng tin cậy trong cam kết"
    ],
    weaknesses: [
      "Đôi khi quá kiêu ngạo và bác bỏ ý kiến của người khác",
      "Khó khăn trong việc thể hiện và đối phó với cảm xúc",
      "Có thể quá phê phán và đòi hỏi cao với bản thân và người khác",
      "Thiếu kiên nhẫn với những việc lặp đi lặp lại hoặc thiếu hiệu quả",
      "Khó kết nối sâu sắc trong các mối quan hệ xã hội"
    ],
    careers: [
      "Kiến trúc sư phần mềm / Software Architect",
      "Nhà khoa học nghiên cứu / Research Scientist",
      "Chiến lược gia kinh doanh / Business Strategist",
      "Luật sư doanh nghiệp / Corporate Lawyer",
      "Bác sĩ chuyên khoa / Specialist Physician",
      "Giáo sư đại học / University Professor",
      "Nhà phân tích đầu tư / Investment Analyst",
      "CEO / Quản lý cấp cao",
      "Kỹ sư hệ thống / Systems Engineer",
      "Nhà thiết kế đô thị / Urban Planner"
    ],
    lifeBalance: [
      "**Công việc**: Đặt ra ranh giới rõ ràng giữa thời gian làm việc và nghỉ ngơi. INTJ có xu hướng nghiện công việc và quên chăm sóc bản thân.",
      "**Mối quan hệ**: Học cách bày tỏ tình cảm bằng lời nói và hành động cụ thể. Đừng đợi đến khi 'có thời gian' mới quan tâm đến người thân.",
      "**Sức khỏe tinh thần**: Cho phép bản thân không hoàn hảo. Tập thiền chánh niệm để học cách sống ở hiện tại thay vì luôn lo nghĩ về tương lai.",
      "**Phát triển bản thân**: Rèn luyện trí tuệ cảm xúc (EQ) - đây là điểm yếu mà nếu cải thiện sẽ mở rộng tiềm năng của bạn rất nhiều.",
      "**Giao tiếp xã hội**: Đầu tư thời gian vào vài mối quan hệ chất lượng. Học cách lắng nghe mà không lập tức đưa ra giải pháp."
    ]
  },

  INTP: {
    code: "INTP",
    nameVi: "Nhà Tư Tưởng",
    nameEn: "The Thinker / Logician",
    group: "Nhà Phân Tích",
    groupColor: "analyst",
    tagline: "Nhà phát minh sáng tạo với niềm đam mê khám phá vô tận.",
    rarity: "≈ 3% dân số thế giới",
    description: "INTP là những nhà tư tưởng độc lập với trí tuệ sắc bén và sự tò mò không bao giờ tắt. Họ yêu thích lý thuyết, ý tưởng trừu tượng và liên tục đặt câu hỏi về bản chất của vạn vật. INTP có khả năng phân tích logic xuất sắc, có thể nhìn ra những thiếu sót, mâu thuẫn mà người khác bỏ qua. Tuy hướng nội và đôi khi mơ mộng, họ lại sở hữu một thế giới nội tâm vô cùng phong phú và phức tạp.",
    cognitive: "Ti - Ne - Si - Fe",
    strengths: [
      "Trí tuệ phân tích và tư duy logic xuất chúng",
      "Sáng tạo, có nhiều ý tưởng độc đáo và đột phá",
      "Khả năng tự học và nắm bắt kiến thức mới nhanh",
      "Cởi mở với những quan điểm và khả năng mới",
      "Khách quan và công bằng trong đánh giá",
      "Tư duy độc lập, không chạy theo đám đông"
    ],
    weaknesses: [
      "Thiếu kiên nhẫn với những việc thực tế, hành chính",
      "Đôi khi quá tách rời cảm xúc và khó kết nối với người khác",
      "Có xu hướng trì hoãn và bị cuốn vào suy nghĩ thay vì hành động",
      "Hay hoài nghi và đôi khi quá khắt khe với chính mình",
      "Khó tuân thủ deadline và lịch trình nghiêm ngặt"
    ],
    careers: [
      "Nhà khoa học (Vật lý, Toán học, Sinh học)",
      "Lập trình viên / Phát triển phần mềm",
      "Triết gia / Nhà nghiên cứu học thuật",
      "Nhà phân tích dữ liệu / Data Scientist",
      "Nhà kinh tế học",
      "Nhà văn / Tác giả khoa học",
      "Kỹ sư nghiên cứu R&D",
      "Nhà thiết kế hệ thống / Architect",
      "Nhà toán học / Thống kê",
      "UX Researcher"
    ],
    lifeBalance: [
      "**Công việc**: Tạo cho mình một lịch trình tối thiểu nhưng nhất quán. INTP cần cấu trúc bên ngoài để tránh sa đà vào quá nhiều ý tưởng cùng lúc.",
      "**Mối quan hệ**: Học cách thể hiện sự quan tâm bằng những hành động nhỏ thường xuyên. Cảm xúc cần được nuôi dưỡng, không chỉ phân tích.",
      "**Sức khỏe thể chất**: Đừng quên cơ thể! Lập thói quen vận động đều đặn vì INTP rất dễ quên ăn uống và tập thể dục khi đắm chìm trong suy nghĩ.",
      "**Phát triển bản thân**: Biến ý tưởng thành hành động. Thử quy tắc '70%': khi bạn nghĩ ý tưởng đã hoàn thiện 70%, hãy bắt tay thực hiện.",
      "**Tâm lý**: Học cách chấp nhận cảm xúc thay vì cố gắng phân tích chúng. Viết nhật ký có thể giúp xử lý cảm xúc theo cách hợp với INTP."
    ]
  },

  ENTJ: {
    code: "ENTJ",
    nameVi: "Nhà Chỉ Huy",
    nameEn: "The Commander",
    group: "Nhà Phân Tích",
    groupColor: "analyst",
    tagline: "Lãnh đạo bẩm sinh, quyết đoán và đầy tham vọng.",
    rarity: "≈ 3% dân số thế giới",
    description: "ENTJ là những nhà lãnh đạo bẩm sinh với tầm nhìn chiến lược và năng lực hành động phi thường. Họ kết hợp giữa tư duy phân tích sắc bén và khả năng truyền cảm hứng, dẫn dắt người khác đạt được mục tiêu lớn lao. ENTJ không sợ thử thách - họ tìm kiếm chúng. Với sự tự tin, quyết đoán và năng lượng dồi dào, họ thường vươn lên vị trí dẫn đầu trong bất cứ lĩnh vực nào họ tham gia.",
    cognitive: "Te - Ni - Se - Fi",
    strengths: [
      "Khả năng lãnh đạo và truyền cảm hứng xuất sắc",
      "Tư duy chiến lược dài hạn kết hợp hành động quyết liệt",
      "Tự tin, quyết đoán và không sợ đưa ra quyết định khó",
      "Hiệu quả cao trong việc tổ chức người và nguồn lực",
      "Tham vọng và không ngừng phát triển",
      "Giao tiếp rõ ràng, mạch lạc và thuyết phục"
    ],
    weaknesses: [
      "Đôi khi quá độc đoán và áp đặt ý kiến lên người khác",
      "Thiếu kiên nhẫn với những người chậm hoặc kém hiệu quả",
      "Khó thể hiện sự đồng cảm và lắng nghe cảm xúc",
      "Có thể trở nên cứng nhắc và không khoan nhượng",
      "Dễ bị kiệt sức do tham vọng và lịch trình dày đặc"
    ],
    careers: [
      "CEO / Giám đốc điều hành",
      "Nhà sáng lập startup / Entrepreneur",
      "Luật sư tranh tụng / Trial Lawyer",
      "Quản lý cấp cao / Executive",
      "Nhà đầu tư mạo hiểm / Venture Capitalist",
      "Cố vấn chiến lược / Management Consultant",
      "Chính trị gia / Lãnh đạo công",
      "Giám đốc dự án / Program Director",
      "Quản lý ngân hàng đầu tư",
      "Giám đốc marketing (CMO)"
    ],
    lifeBalance: [
      "**Sức khỏe**: Tham vọng của bạn cần một cơ thể khỏe mạnh để hỗ trợ. Đặt việc tập luyện và ngủ đủ giấc vào lịch như một cuộc họp quan trọng.",
      "**Mối quan hệ**: Đối xử với gia đình và người thân không phải như nhân viên cần quản lý. Họ cần sự ấm áp, không phải hiệu quả.",
      "**Lắng nghe**: Học cách lắng nghe mà không vội đưa ra giải pháp hay đánh giá. Đôi khi người khác chỉ cần được lắng nghe.",
      "**Sở thích cá nhân**: Phát triển sở thích không liên quan đến công việc/thành tích để có cảm giác niềm vui đơn thuần.",
      "**Cảm xúc**: Đừng coi cảm xúc là điểm yếu. Trí tuệ cảm xúc làm nên những nhà lãnh đạo vĩ đại nhất."
    ]
  },

  ENTP: {
    code: "ENTP",
    nameVi: "Nhà Tranh Luận",
    nameEn: "The Debater",
    group: "Nhà Phân Tích",
    groupColor: "analyst",
    tagline: "Nhà tư tưởng nhanh nhạy, không sợ thử thách bất kỳ ý tưởng nào.",
    rarity: "≈ 3% dân số thế giới",
    description: "ENTP là những người có trí óc linh hoạt và đầy năng lượng sáng tạo. Họ yêu thích thử thách ý tưởng, đặt câu hỏi về những quy ước và khám phá những góc nhìn mới. Với khả năng kết nối các ý tưởng dường như không liên quan, ENTP thường là những nhà đổi mới, nhà phát minh và doanh nhân tài năng. Họ vừa thông minh, vừa hài hước, có khả năng tranh luận sắc sảo và thu hút người khác bằng sự nhiệt huyết của mình.",
    cognitive: "Ne - Ti - Fe - Si",
    strengths: [
      "Sáng tạo phi thường và liên tục có ý tưởng mới",
      "Thông minh, học hỏi nhanh và đa năng",
      "Tự tin, lôi cuốn và có sức thuyết phục cao",
      "Linh hoạt và thích nghi tốt với thay đổi",
      "Khả năng nhìn ra cơ hội mà người khác không thấy",
      "Tinh thần dám nghĩ dám làm, không sợ rủi ro"
    ],
    weaknesses: [
      "Khó kiên trì với một dự án đến cùng",
      "Thích tranh luận đến mức có thể gây xung đột không cần thiết",
      "Khó tuân thủ quy tắc và thủ tục",
      "Thiếu chú ý đến chi tiết và công việc thường nhật",
      "Có thể quá ngạo mạn và xem thường người khác"
    ],
    careers: [
      "Doanh nhân / Founder startup",
      "Nhà tư vấn chiến lược / Strategy Consultant",
      "Luật sư / Tranh tụng",
      "Sáng tạo nội dung / Content Creator",
      "Nhà phát minh / Innovation Lead",
      "Đạo diễn / Nhà sản xuất",
      "Marketing Director",
      "Nhà báo điều tra / Investigative Journalist",
      "Diễn giả truyền cảm hứng",
      "Product Manager công nghệ"
    ],
    lifeBalance: [
      "**Hoàn thành**: Học nghệ thuật kết thúc dự án. Một ý tưởng được thực hiện đến cùng có giá trị hơn 10 ý tưởng dang dở.",
      "**Mối quan hệ**: Đừng tranh luận với người yêu/bạn bè chỉ vì vui. Học cách phân biệt khi nào cần tranh luận và khi nào cần đồng cảm.",
      "**Kỷ luật**: Tạo các hệ thống và thói quen đơn giản để không phải dùng ý chí cho những việc nhỏ. Năng lượng dành cho những điều quan trọng.",
      "**Lắng nghe cơ thể**: ENTP dễ quên ăn uống, ngủ nghỉ khi bị cuốn vào dự án mới. Đặt báo thức nhắc nhở chăm sóc bản thân.",
      "**Tập trung**: Thử quy tắc 'Một thứ duy nhất' - dành 90% năng lượng cho một mục tiêu chính trong 3-6 tháng thay vì rải rác."
    ]
  },

  // ===== DIPLOMATS (NF) =====
  INFJ: {
    code: "INFJ",
    nameVi: "Người Bảo Vệ",
    nameEn: "The Advocate",
    group: "Nhà Ngoại Giao",
    groupColor: "diplomat",
    tagline: "Tĩnh lặng nhưng đầy thấu hiểu, lý tưởng nhưng đầy quyết tâm.",
    rarity: "≈ 1-2% dân số (hiếm nhất)",
    description: "INFJ là loại tính cách hiếm nhất, mang trong mình sự kết hợp độc đáo giữa trực giác sâu sắc, lòng nhân ái và quyết tâm vững vàng. Họ nhìn thấu những động cơ và cảm xúc ẩn dưới bề mặt, hiểu người khác theo cách mà chính người đó cũng không hiểu nổi. INFJ sống với lý tưởng và mong muốn tạo ra sự thay đổi có ý nghĩa cho thế giới. Họ vừa là người mơ mộng, vừa là người hành động - một sự kết hợp hiếm có.",
    cognitive: "Ni - Fe - Ti - Se",
    strengths: [
      "Trực giác sâu sắc và khả năng thấu hiểu người khác",
      "Đầy lòng nhân ái và tận tâm với người mình quan tâm",
      "Có lý tưởng cao đẹp và quyết tâm theo đuổi",
      "Sáng tạo và có chiều sâu trong tư duy",
      "Đáng tin cậy và luôn giữ lời hứa",
      "Khả năng truyền cảm hứng và dẫn dắt người khác đến điều tốt đẹp"
    ],
    weaknesses: [
      "Quá nhạy cảm với chỉ trích và xung đột",
      "Có xu hướng cầu toàn quá mức",
      "Dễ bị kiệt sức do quan tâm quá nhiều đến người khác",
      "Khó mở lòng và để người khác thực sự hiểu mình",
      "Có thể quá lý tưởng đến mức không thực tế"
    ],
    careers: [
      "Tâm lý gia / Counselor / Therapist",
      "Nhà văn / Tác giả",
      "Giáo viên / Giáo dục",
      "Nhân viên xã hội / Hoạt động xã hội",
      "Bác sĩ / Y tá",
      "Cố vấn nghề nghiệp / Coach",
      "Nhà nghiên cứu nhân văn",
      "Mục sư / Linh hướng tinh thần",
      "Nhà thiết kế (UX, đồ họa)",
      "Nhà hoạt động vì nhân quyền"
    ],
    lifeBalance: [
      "**Tự chăm sóc**: INFJ cho đi quá nhiều và quên nhận lại. Hãy đặt việc tự chăm sóc bản thân là ưu tiên, không phải là điều xa xỉ.",
      "**Ranh giới**: Học cách nói 'không' mà không cảm thấy tội lỗi. Bạn không thể giúp người khác nếu chính mình đã kiệt sức.",
      "**Cô đơn**: INFJ cần thời gian một mình để tái tạo năng lượng. Đừng ép mình giao tiếp khi cần nghỉ ngơi.",
      "**Lý tưởng**: Chấp nhận rằng thế giới không hoàn hảo và bạn cũng vậy. Tiến bộ nhỏ vẫn là tiến bộ.",
      "**Cơ thể**: Trực giác mạnh khiến INFJ thường 'sống trong đầu'. Tập yoga, đi bộ trong thiên nhiên để kết nối lại với cơ thể."
    ]
  },

  INFP: {
    code: "INFP",
    nameVi: "Người Hòa Giải",
    nameEn: "The Mediator",
    group: "Nhà Ngoại Giao",
    groupColor: "diplomat",
    tagline: "Người mơ mộng đầy lý tưởng, với trái tim ấm áp và tâm hồn sâu sắc.",
    rarity: "≈ 4% dân số thế giới",
    description: "INFP là những tâm hồn nhạy cảm, giàu lòng nhân ái và đầy lý tưởng. Họ sống theo những giá trị cốt lõi của mình một cách nhất quán và sâu sắc. Với trí tưởng tượng phong phú và khả năng đồng cảm phi thường, INFP thường là những nghệ sĩ, nhà văn, nhà thơ tài năng. Họ tin vào tiềm năng tốt đẹp của con người và luôn tìm cách kết nối với ý nghĩa sâu xa của cuộc sống. INFP có vẻ ngoài tĩnh lặng nhưng bên trong là cả một vũ trụ phong phú.",
    cognitive: "Fi - Ne - Si - Te",
    strengths: [
      "Trí tưởng tượng sáng tạo phong phú",
      "Trung thành với giá trị và niềm tin cá nhân",
      "Đầy lòng nhân ái và đồng cảm sâu sắc",
      "Linh hoạt và cởi mở với quan điểm khác biệt",
      "Đam mê khám phá ý nghĩa và mục đích",
      "Có khả năng truyền đạt cảm xúc qua nghệ thuật và ngôn từ"
    ],
    weaknesses: [
      "Quá lý tưởng và đôi khi xa rời thực tế",
      "Nhạy cảm quá mức với chỉ trích",
      "Khó đưa ra quyết định cứng rắn, thực tế",
      "Có xu hướng tự cô lập khi căng thẳng",
      "Khó tập trung vào những việc không truyền cảm hứng"
    ],
    careers: [
      "Nhà văn / Nhà thơ / Tác giả",
      "Tâm lý trị liệu / Counselor",
      "Nghệ sĩ thị giác / Họa sĩ / Nhiếp ảnh gia",
      "Nhạc sĩ / Nghệ sĩ biểu diễn",
      "Giáo viên (Văn, Nghệ thuật)",
      "Nhân viên xã hội / Phi lợi nhuận",
      "Biên tập viên / Translator",
      "UX/UI Designer",
      "Cố vấn cuộc sống / Life Coach",
      "Bác sĩ thú y / Animal welfare"
    ],
    lifeBalance: [
      "**Thực hành**: Biến mơ mộng thành hành động. Mỗi tuần dành thời gian thực hiện ít nhất một bước nhỏ hướng tới giấc mơ.",
      "**Tài chính**: Học các kỹ năng thực tế như quản lý tài chính. Đừng để sự không thực tế cản trở cuộc sống vật chất ổn định.",
      "**Phê phán**: Phát triển 'lớp da' dày hơn với chỉ trích. Không phải mọi phản hồi đều là tấn công cá nhân.",
      "**Cộng đồng**: Tham gia cộng đồng cùng giá trị (sách, nghệ thuật, hoạt động xã hội) để vừa được kết nối vừa được nuôi dưỡng tâm hồn.",
      "**Sức khỏe**: INFP dễ rơi vào cảm xúc tiêu cực kéo dài. Cân nhắc trị liệu tâm lý, viết nhật ký, và vận động thể chất đều đặn."
    ]
  },

  ENFJ: {
    code: "ENFJ",
    nameVi: "Nhà Truyền Cảm Hứng",
    nameEn: "The Protagonist",
    group: "Nhà Ngoại Giao",
    groupColor: "diplomat",
    tagline: "Người lãnh đạo lôi cuốn, khơi dậy điều tốt đẹp nhất trong người khác.",
    rarity: "≈ 2-3% dân số thế giới",
    description: "ENFJ là những nhà lãnh đạo bẩm sinh dùng trái tim. Họ có sức cuốn hút tự nhiên và khả năng kết nối với người khác ở mức độ sâu sắc. ENFJ tin vào tiềm năng của con người và dành cuộc đời mình để giúp người khác phát triển. Với sự kết hợp giữa nhiệt huyết, đồng cảm và tầm nhìn, họ thường là những giáo viên, mentor, nhà lãnh đạo cộng đồng truyền cảm hứng cho hàng nghìn người. ENFJ vừa là nhà ngoại giao tài ba, vừa là người bạn ấm áp đáng tin cậy.",
    cognitive: "Fe - Ni - Se - Ti",
    strengths: [
      "Khả năng truyền cảm hứng và lôi cuốn xuất sắc",
      "Đồng cảm sâu sắc và hiểu được người khác",
      "Đáng tin cậy, vị tha và tận tâm",
      "Kỹ năng giao tiếp và lãnh đạo tự nhiên",
      "Lý tưởng và quyết tâm tạo ra sự thay đổi tích cực",
      "Có khả năng kết nối và xây dựng cộng đồng mạnh"
    ],
    weaknesses: [
      "Quá lý tưởng và có thể bị thất vọng nặng nề",
      "Có xu hướng hi sinh quá nhiều cho người khác",
      "Nhạy cảm với chỉ trích và xung đột",
      "Khó nói 'không' và có thể bị lợi dụng",
      "Đôi khi quá kiểm soát và áp đặt"
    ],
    careers: [
      "Giáo viên / Giáo sư truyền cảm hứng",
      "Diễn giả / Coach / Mentor",
      "Quản lý nhân sự (HR Director)",
      "Tâm lý trị liệu / Counselor",
      "Lãnh đạo phi lợi nhuận / NGO Director",
      "Chính trị gia / Lãnh đạo cộng đồng",
      "Nhà truyền giáo / Mục sư",
      "Marketing & Communications Director",
      "Đạo diễn / Nhà sản xuất",
      "Bác sĩ tâm thần / Pediatrician"
    ],
    lifeBalance: [
      "**Bản thân**: Đừng đánh mất chính mình trong việc chăm sóc người khác. Dành thời gian để xác định nhu cầu và ước mơ của riêng bạn.",
      "**Ranh giới**: Học cách từ chối yêu cầu một cách nhẹ nhàng nhưng kiên định. Bạn không phải là cứu tinh của mọi người.",
      "**Xung đột**: Chấp nhận rằng một số xung đột là cần thiết và lành mạnh. Tránh né không giải quyết được vấn đề.",
      "**Năng lượng**: Mặc dù hướng ngoại, ENFJ cũng cần thời gian phục hồi. Dành ít nhất một ngày/tuần cho bản thân.",
      "**Cảm xúc bản thân**: Bạn thường biết cảm xúc của người khác hơn là của chính mình. Tập thiền hoặc nhật ký để hiểu nội tâm."
    ]
  },

  ENFP: {
    code: "ENFP",
    nameVi: "Nhà Vận Động",
    nameEn: "The Campaigner",
    group: "Nhà Ngoại Giao",
    groupColor: "diplomat",
    tagline: "Tinh thần tự do, đầy nhiệt huyết và truyền cảm hứng cho mọi người.",
    rarity: "≈ 7% dân số thế giới",
    description: "ENFP là những tâm hồn tự do, đầy năng lượng và nhiệt huyết. Họ sống với sự háo hức và niềm vui, nhìn cuộc sống như một cuộc phiêu lưu vô tận với những khả năng mới. Với sự kết hợp giữa sáng tạo, đồng cảm và sự lôi cuốn tự nhiên, ENFP có thể truyền cảm hứng cho người khác chỉ bằng sự hiện diện của mình. Họ là những người tin vào tiềm năng vô hạn của con người và luôn tìm kiếm những kết nối sâu sắc, ý nghĩa.",
    cognitive: "Ne - Fi - Te - Si",
    strengths: [
      "Nhiệt huyết và năng lượng truyền cảm hứng",
      "Sáng tạo và có nhiều ý tưởng mới mẻ",
      "Đồng cảm và kết nối với người khác dễ dàng",
      "Linh hoạt và thích ứng nhanh với thay đổi",
      "Tự do, tò mò và yêu thích khám phá",
      "Lạc quan và truyền năng lượng tích cực"
    ],
    weaknesses: [
      "Khó tập trung và hoàn thành dự án dài hạn",
      "Dễ căng thẳng dưới áp lực và deadline",
      "Có thể quá nhạy cảm với chỉ trích",
      "Khó với những công việc đơn điệu, lặp lại",
      "Có xu hướng làm hài lòng mọi người và mất đi bản thân"
    ],
    careers: [
      "Sáng tạo nội dung / Content Creator",
      "Diễn viên / Nghệ sĩ biểu diễn",
      "Đạo diễn / Nhà sản xuất nội dung",
      "Nhà báo / Phóng viên",
      "Giáo viên / Giáo dục đổi mới",
      "Marketing / Brand Manager",
      "Tư vấn nghề nghiệp / Coach",
      "Tâm lý trị liệu",
      "Doanh nhân khởi nghiệp",
      "Du lịch / Travel Writer"
    ],
    lifeBalance: [
      "**Tập trung**: Sử dụng phương pháp Pomodoro hoặc time blocking để hoàn thành công việc cụ thể. Đặt mục tiêu nhỏ, có thể đo lường.",
      "**Tài chính**: ENFP dễ bốc đồng trong chi tiêu. Tự động hóa tiết kiệm và đầu tư để không phải đấu tranh với cám dỗ.",
      "**Sức khỏe**: Cơ thể bạn không vô hạn như tinh thần. Lập lịch ngủ, ăn uống đều đặn dù điều đó nghe có vẻ nhàm chán.",
      "**Mối quan hệ sâu**: Đầu tư vào vài mối quan hệ thực sự ý nghĩa thay vì 100 mối quan hệ hời hợt.",
      "**Một mình**: Học cách thoải mái với sự cô đơn. Đó là nơi bạn khám phá được những gì thực sự quan trọng với mình."
    ]
  },

  // ===== SENTINELS (SJ) =====
  ISTJ: {
    code: "ISTJ",
    nameVi: "Nhà Logic Học",
    nameEn: "The Logistician",
    group: "Nhà Bảo Hộ",
    groupColor: "sentinel",
    tagline: "Đáng tin cậy, có trách nhiệm và luôn giữ vững giá trị.",
    rarity: "≈ 12% dân số thế giới",
    description: "ISTJ là những người trụ cột của xã hội - đáng tin cậy, có trách nhiệm và làm việc chăm chỉ. Họ tôn trọng truyền thống, luật pháp và tin vào việc làm đúng mọi việc. Với tính cách thực tế, chú ý đến chi tiết và kỷ luật cao, ISTJ thường thành công trong những công việc đòi hỏi sự chính xác và đáng tin cậy. Họ có thể không phải là người sôi nổi nhất trong phòng, nhưng họ chính là người bạn có thể tin tưởng giao phó những việc quan trọng nhất.",
    cognitive: "Si - Te - Fi - Ne",
    strengths: [
      "Đáng tin cậy và có trách nhiệm cao",
      "Chú ý chi tiết và làm việc tỉ mỉ",
      "Có tổ chức và kỷ luật mạnh mẽ",
      "Trung thực, thẳng thắn và tôn trọng cam kết",
      "Bình tĩnh dưới áp lực",
      "Kiên trì hoàn thành mọi việc đến cùng"
    ],
    weaknesses: [
      "Cứng nhắc và khó thích nghi với thay đổi",
      "Có thể quá phê phán bản thân và người khác",
      "Khó thể hiện cảm xúc và đồng cảm",
      "Bảo thủ và không cởi mở với ý tưởng mới",
      "Có thể bỏ qua nhu cầu cảm xúc của mình"
    ],
    careers: [
      "Kế toán / Kiểm toán viên",
      "Luật sư / Thẩm phán",
      "Sĩ quan quân đội / Cảnh sát",
      "Quản lý dự án",
      "Nhân viên ngân hàng / Tài chính",
      "Quản trị viên hành chính",
      "Nha sĩ / Bác sĩ phẫu thuật",
      "Kỹ sư cơ khí / Civil Engineer",
      "Phân tích viên dữ liệu",
      "Quản lý chuỗi cung ứng"
    ],
    lifeBalance: [
      "**Linh hoạt**: Mở lòng với những cách làm mới. Đôi khi 'cách cũ' không phải là tốt nhất. Thử mỗi tháng một việc mới ngoài vùng an toàn.",
      "**Cảm xúc**: Cho phép bản thân cảm nhận và bày tỏ cảm xúc. Đè nén cảm xúc dẫn đến căng thẳng tích tụ và sức khỏe kém.",
      "**Nghỉ ngơi**: ISTJ có xu hướng làm việc quá nhiều. Nghỉ ngơi không phải lười biếng - đó là duy trì hiệu suất.",
      "**Quan hệ**: Bày tỏ tình cảm bằng lời nói, không chỉ qua trách nhiệm. Người thân cần biết bạn yêu thương họ.",
      "**Học cái mới**: Học một kỹ năng hoàn toàn khác mỗi năm (vẽ, nhạc cụ, ngôn ngữ) để giữ tâm trí linh hoạt."
    ]
  },

  ISFJ: {
    code: "ISFJ",
    nameVi: "Người Bảo Vệ",
    nameEn: "The Defender",
    group: "Nhà Bảo Hộ",
    groupColor: "sentinel",
    tagline: "Ấm áp, tận tâm và luôn sẵn sàng bảo vệ những người thân yêu.",
    rarity: "≈ 13% dân số thế giới",
    description: "ISFJ là những người chăm sóc và bảo vệ thầm lặng - ấm áp, tận tâm và đáng tin cậy. Họ có trí nhớ tuyệt vời cho các chi tiết về người thân và biết cách chăm sóc người khác bằng những hành động cụ thể, ý nghĩa. ISFJ sống với tinh thần phục vụ và trách nhiệm, thường đặt nhu cầu của người khác lên trên bản thân. Họ là cột trụ của gia đình, là người bạn luôn ở đó khi cần, là nhân viên mà mọi tổ chức đều mong muốn có.",
    cognitive: "Si - Fe - Ti - Ne",
    strengths: [
      "Ấm áp, chu đáo và quan tâm sâu sắc đến người khác",
      "Đáng tin cậy và tận tâm với trách nhiệm",
      "Trí nhớ tuyệt vời cho chi tiết và con người",
      "Khiêm tốn và không thích khoe khoang",
      "Kiên nhẫn và chăm chỉ làm việc tỉ mỉ",
      "Trung thành với gia đình, bạn bè và tổ chức"
    ],
    weaknesses: [
      "Khó nói 'không' và dễ bị lợi dụng",
      "Quá khắt khe với bản thân",
      "Tránh xung đột đến mức kìm nén cảm xúc",
      "Khó thích nghi với thay đổi đột ngột",
      "Có xu hướng bỏ qua nhu cầu của chính mình"
    ],
    careers: [
      "Y tá / Hộ lý / Chăm sóc sức khỏe",
      "Giáo viên mầm non / Tiểu học",
      "Nhân viên xã hội",
      "Trợ lý hành chính / Office Manager",
      "Bác sĩ gia đình / Đa khoa",
      "Tư vấn viên / Counselor",
      "Thủ thư / Archivist",
      "Quản trị nguồn nhân lực",
      "Đầu bếp / Chuyên gia ẩm thực",
      "Chuyên viên kế toán"
    ],
    lifeBalance: [
      "**Tự chăm sóc**: Bạn không thể rót từ một chiếc cốc trống. Tự chăm sóc bản thân không phải ích kỷ - đó là cần thiết.",
      "**Khẳng định bản thân**: Học cách nói ra nhu cầu, mong muốn của mình. Người khác không biết nếu bạn không nói.",
      "**Ranh giới**: Đặt giới hạn về thời gian, năng lượng cho người khác. Bạn xứng đáng được tôn trọng không gian riêng.",
      "**Theo đuổi đam mê**: Dành thời gian cho sở thích, đam mê cá nhân, không chỉ cho gia đình/công việc.",
      "**Chấp nhận thay đổi**: Cuộc sống luôn thay đổi. Học cách thích ứng từ từ thay vì cố giữ mọi thứ y nguyên."
    ]
  },

  ESTJ: {
    code: "ESTJ",
    nameVi: "Nhà Điều Hành",
    nameEn: "The Executive",
    group: "Nhà Bảo Hộ",
    groupColor: "sentinel",
    tagline: "Người quản lý xuất sắc, tổ chức người và việc một cách hiệu quả.",
    rarity: "≈ 9% dân số thế giới",
    description: "ESTJ là những nhà điều hành và tổ chức tài ba - những người đảm bảo mọi thứ vận hành trơn tru. Họ tin vào truyền thống, trật tự và làm việc chăm chỉ để đạt được kết quả. Với tính cách thẳng thắn, quyết đoán và có kỷ luật cao, ESTJ thường giữ những vị trí lãnh đạo và quản lý. Họ là những công dân gương mẫu, đề cao trách nhiệm và tin rằng mọi người nên đóng góp cho xã hội. ESTJ làm những gì họ nói và mong đợi điều tương tự từ người khác.",
    cognitive: "Te - Si - Ne - Fi",
    strengths: [
      "Tổ chức và quản lý xuất sắc",
      "Quyết đoán và có khả năng lãnh đạo mạnh mẽ",
      "Tận tâm với công việc và trách nhiệm",
      "Trung thực, thẳng thắn và đáng tin cậy",
      "Có khả năng tạo ra trật tự từ sự hỗn loạn",
      "Kiên trì và làm việc chăm chỉ"
    ],
    weaknesses: [
      "Có thể quá cứng nhắc và áp đặt",
      "Khó thể hiện sự đồng cảm và linh hoạt",
      "Bảo thủ và phản đối thay đổi",
      "Có xu hướng phán xét người khác quá nhanh",
      "Khó thư giãn và nghỉ ngơi"
    ],
    careers: [
      "Quản lý cấp cao / Executive",
      "Luật sư / Thẩm phán",
      "Sĩ quan quân đội / Cảnh sát",
      "Quản trị tài chính / CFO",
      "Quản lý dự án / Operations Manager",
      "Giám đốc bán hàng / Sales Director",
      "Doanh nhân / Chủ doanh nghiệp",
      "Giáo viên / Hiệu trưởng",
      "Quản lý chuỗi cung ứng",
      "Quản trị bệnh viện"
    ],
    lifeBalance: [
      "**Linh hoạt**: Không phải mọi thứ đều cần được tổ chức và kiểm soát. Học buông bỏ những việc nhỏ.",
      "**Cảm xúc**: Đầu tư vào trí tuệ cảm xúc. Người khác không phải là 'nhân viên' cần quản lý - họ cần sự ấm áp.",
      "**Lắng nghe**: Trước khi đưa ra giải pháp, hãy lắng nghe và đặt câu hỏi. Đôi khi người khác chỉ cần được hiểu.",
      "**Thư giãn**: Nghỉ ngơi là một phần của hiệu quả. Lập lịch cho việc thư giãn như một cuộc họp quan trọng.",
      "**Chấp nhận khác biệt**: Mọi người có cách làm việc khác nhau. Sự khác biệt có thể là sức mạnh, không phải vấn đề."
    ]
  },

  ESFJ: {
    code: "ESFJ",
    nameVi: "Nhà Tư Vấn",
    nameEn: "The Consul",
    group: "Nhà Bảo Hộ",
    groupColor: "sentinel",
    tagline: "Người chăm sóc nhiệt tình, xây dựng cộng đồng vững mạnh.",
    rarity: "≈ 12% dân số thế giới",
    description: "ESFJ là những người chăm sóc bẩm sinh - ấm áp, hào phóng và luôn sẵn sàng giúp đỡ. Họ có khả năng đặc biệt trong việc tạo ra môi trường hòa hợp và kết nối mọi người với nhau. ESFJ tin vào truyền thống, gia đình và cộng đồng. Họ thường là trung tâm của các sự kiện xã hội, là người tổ chức buổi tụ họp, là người nhớ sinh nhật của mọi người. Với khả năng đọc cảm xúc người khác xuất sắc, ESFJ luôn biết cách làm cho người xung quanh cảm thấy được quan tâm và yêu thương.",
    cognitive: "Fe - Si - Ne - Ti",
    strengths: [
      "Ấm áp, quan tâm và tận tâm với người khác",
      "Kỹ năng xã hội xuất sắc và xây dựng cộng đồng",
      "Đáng tin cậy và có trách nhiệm",
      "Tổ chức tốt các sự kiện và hoạt động",
      "Trung thành với gia đình và bạn bè",
      "Thực tế và biết cách hoàn thành công việc"
    ],
    weaknesses: [
      "Quá quan tâm đến ý kiến của người khác",
      "Khó chấp nhận chỉ trích",
      "Có thể quá kiểm soát người thân",
      "Tránh xung đột đến mức bỏ qua vấn đề",
      "Khó thoải mái với sự cô đơn"
    ],
    careers: [
      "Y tá / Bác sĩ gia đình",
      "Giáo viên / Giáo dục",
      "Quản lý nhân sự",
      "Tổ chức sự kiện / Event Planner",
      "Tư vấn viên / Counselor",
      "Bán hàng / Account Manager",
      "Quản lý dịch vụ khách hàng",
      "PR / Quan hệ công chúng",
      "Quản lý nhà hàng / Hospitality",
      "Hành chính / Administrative Manager"
    ],
    lifeBalance: [
      "**Bản thân**: Chấp nhận rằng bạn không thể làm hài lòng tất cả mọi người. Hãy chăm sóc bản thân trước tiên.",
      "**Chỉ trích**: Đừng coi mọi chỉ trích là tấn công cá nhân. Phản hồi là cơ hội để phát triển.",
      "**Buông bỏ**: Học cách để người thân tự đưa ra quyết định của họ, ngay cả khi bạn nghĩ khác.",
      "**Cô đơn**: Dành thời gian một mình mỗi tuần để suy ngẫm về nhu cầu, mong muốn của chính bạn.",
      "**Sở thích cá nhân**: Phát triển sở thích, đam mê không liên quan đến vai trò chăm sóc người khác."
    ]
  },

  // ===== EXPLORERS (SP) =====
  ISTP: {
    code: "ISTP",
    nameVi: "Nhà Thợ Khéo",
    nameEn: "The Virtuoso",
    group: "Nhà Thám Hiểm",
    groupColor: "explorer",
    tagline: "Tay khéo, óc nhạy bén, đầy năng lượng thực tế.",
    rarity: "≈ 5% dân số thế giới",
    description: "ISTP là những bậc thầy về việc làm. Họ có sự kết hợp độc đáo giữa tư duy logic và kỹ năng thực hành xuất sắc, có thể hiểu và sửa chữa hầu như mọi thứ. ISTP yêu thích khám phá cách mọi thứ hoạt động và thường xuyên tháo lắp đồ vật chỉ để hiểu nguyên lý của chúng. Họ độc lập, bình tĩnh dưới áp lực và thường tỏ ra điềm tĩnh ngay cả trong khủng hoảng. ISTP sống ở hiện tại, thích hành động hơn lý thuyết và luôn sẵn sàng cho cuộc phiêu lưu mới.",
    cognitive: "Ti - Se - Ni - Fe",
    strengths: [
      "Kỹ năng thực hành và giải quyết vấn đề xuất sắc",
      "Bình tĩnh và sáng suốt dưới áp lực",
      "Linh hoạt và thích nghi nhanh",
      "Độc lập và tự chủ",
      "Quan sát chi tiết tốt và phản ứng nhanh",
      "Khả năng học các kỹ năng mới nhanh chóng"
    ],
    weaknesses: [
      "Khó thể hiện cảm xúc",
      "Có thể trở nên xa cách trong các mối quan hệ",
      "Dễ chán với những việc lặp đi lặp lại",
      "Khó cam kết dài hạn",
      "Có thể quá thẳng thắn đến mức thô lỗ"
    ],
    careers: [
      "Kỹ sư cơ khí / Civil / Điện",
      "Lập trình viên / Developer",
      "Bác sĩ phẫu thuật / Phẫu thuật viên",
      "Phi công / Quân đội",
      "Cảnh sát / Thám tử",
      "Thợ máy / Thợ điện",
      "Đầu bếp",
      "Nhà thiết kế công nghiệp",
      "Vận động viên / Huấn luyện viên thể thao",
      "Người làm phim / Camera operator"
    ],
    lifeBalance: [
      "**Cảm xúc**: Học cách nhận diện và bày tỏ cảm xúc. Không phải tất cả vấn đề đều có thể được 'sửa' bằng logic.",
      "**Cam kết**: Khi bắt đầu một mối quan hệ hoặc dự án, hãy cam kết và thông báo dự định của bạn rõ ràng.",
      "**Lập kế hoạch dài hạn**: Mặc dù bạn giỏi xử lý tình huống, đầu tư vào kế hoạch dài hạn (tài chính, sự nghiệp) là cần thiết.",
      "**Kết nối**: Đầu tư có chủ đích vào vài mối quan hệ. Sự kết nối làm phong phú cuộc sống.",
      "**Sức khỏe tinh thần**: Đừng dùng hoạt động/phiêu lưu để trốn tránh cảm xúc. Đối mặt với chúng có thể không thoải mái nhưng cần thiết."
    ]
  },

  ISFP: {
    code: "ISFP",
    nameVi: "Nhà Nghệ Sĩ",
    nameEn: "The Adventurer",
    group: "Nhà Thám Hiểm",
    groupColor: "explorer",
    tagline: "Nghệ sĩ linh hoạt, sống chân thật với giá trị của mình.",
    rarity: "≈ 9% dân số thế giới",
    description: "ISFP là những tâm hồn nghệ sĩ sống với sự nhạy cảm và chân thật. Họ sống ở hiện tại, đắm chìm trong vẻ đẹp của thế giới xung quanh và thể hiện bản thân qua nghệ thuật, âm nhạc, ẩm thực hoặc cách họ tương tác với người khác. ISFP có giá trị sâu sắc và sống nhất quán với chúng, dù họ ít khi nói về chúng một cách trực tiếp. Họ khiêm tốn, ấm áp và linh hoạt, không thích bị áp đặt hay gò bó trong khuôn khổ. ISFP là những người bạn trung thành, lặng lẽ nhưng đáng quý.",
    cognitive: "Fi - Se - Ni - Te",
    strengths: [
      "Sáng tạo và có gu thẩm mỹ tinh tế",
      "Đồng cảm và nhạy cảm với người khác",
      "Linh hoạt và thích nghi tốt",
      "Trung thực với giá trị cá nhân",
      "Khả năng sống ở hiện tại và tận hưởng khoảnh khắc",
      "Khiêm tốn và không thích phô trương"
    ],
    weaknesses: [
      "Khó với lập kế hoạch dài hạn",
      "Tránh xung đột đến mức bỏ qua vấn đề",
      "Quá nhạy cảm với chỉ trích",
      "Dễ căng thẳng dưới áp lực",
      "Khó tự khẳng định và bảo vệ quyền lợi"
    ],
    careers: [
      "Nghệ sĩ / Họa sĩ / Nhà điêu khắc",
      "Nhạc sĩ / Nghệ sĩ biểu diễn",
      "Nhà thiết kế thời trang",
      "Đầu bếp / Pastry Chef",
      "Nhiếp ảnh gia",
      "Nhà thiết kế nội thất / Đồ họa",
      "Bác sĩ thú y / Animal trainer",
      "Y tá / Vật lý trị liệu",
      "Nhân viên xã hội",
      "Hướng dẫn viên du lịch"
    ],
    lifeBalance: [
      "**Tự khẳng định**: Học cách bày tỏ nhu cầu và mong muốn rõ ràng. Người khác không thể đọc được suy nghĩ của bạn.",
      "**Kế hoạch dài hạn**: Mặc dù bạn thích sống ở hiện tại, lập kế hoạch cho tài chính, sự nghiệp giúp bạn có tự do hơn sau này.",
      "**Đối mặt xung đột**: Tránh né xung đột chỉ làm vấn đề lớn hơn. Học cách trò chuyện khó khăn một cách nhẹ nhàng.",
      "**Phát triển kỹ năng**: Đầu tư vào những kỹ năng cứng (kinh doanh, marketing) để hỗ trợ đam mê nghệ thuật.",
      "**Tự tin**: Bạn có những món quà độc đáo. Đừng so sánh hành trình của bạn với người khác."
    ]
  },

  ESTP: {
    code: "ESTP",
    nameVi: "Nhà Doanh Nhân",
    nameEn: "The Entrepreneur",
    group: "Nhà Thám Hiểm",
    groupColor: "explorer",
    tagline: "Năng động, thông minh và luôn sẵn sàng cho hành động.",
    rarity: "≈ 4% dân số thế giới",
    description: "ESTP là những người sống động và đầy năng lượng - họ làm cho mọi nơi họ đến trở nên thú vị hơn. Với tính cách thực tế, quan sát nhạy bén và khả năng hành động nhanh chóng, ESTP thường thành công trong những lĩnh vực đòi hỏi phản ứng nhanh và sự dũng cảm. Họ yêu thích phiêu lưu, không sợ rủi ro và luôn tìm kiếm thử thách mới. ESTP có khả năng đọc người và tình huống xuất sắc, biết cách thuyết phục và truyền cảm hứng cho người khác hành động.",
    cognitive: "Se - Ti - Fe - Ni",
    strengths: [
      "Năng lượng dồi dào và thái độ tích cực",
      "Thực tế và giỏi giải quyết vấn đề trong thực tế",
      "Khả năng giao tiếp và thuyết phục mạnh",
      "Nhanh nhẹn và phản ứng nhanh trong khủng hoảng",
      "Quan sát chi tiết và đọc người tốt",
      "Dám nghĩ dám làm, không sợ rủi ro"
    ],
    weaknesses: [
      "Thiếu kiên nhẫn với kế hoạch dài hạn",
      "Có thể bốc đồng và mạo hiểm quá mức",
      "Khó thể hiện sự đồng cảm sâu sắc",
      "Dễ chán với những việc nhàm chán",
      "Có thể phớt lờ quy tắc và quy định"
    ],
    careers: [
      "Doanh nhân / Sales Director",
      "Marketing / Brand Manager",
      "Vận động viên chuyên nghiệp",
      "Quân đội / Cảnh sát đặc nhiệm",
      "Lính cứu hỏa / EMT",
      "Nhà đầu tư / Trader",
      "Tổ chức sự kiện",
      "Phi công / Pilot",
      "PR / Tiếp thị truyền thông",
      "Quản lý nhà hàng / Khách sạn"
    ],
    lifeBalance: [
      "**Lập kế hoạch**: Mặc dù bạn giỏi ứng biến, có một kế hoạch dài hạn cho tài chính và sự nghiệp tạo nền tảng vững chắc.",
      "**Suy nghĩ trước hành động**: Một số quyết định cần được suy nghĩ kỹ. Tập thói quen 'ngủ một đêm' trước khi đưa ra quyết định lớn.",
      "**Cảm xúc**: Học cách dừng lại và lắng nghe cảm xúc - của mình và của người khác. Không phải mọi thứ cần được hành động ngay.",
      "**Mối quan hệ sâu**: Đầu tư vào vài mối quan hệ thực sự sâu sắc, không chỉ những kết nối thoáng qua.",
      "**Kỷ luật**: Học một kỷ luật yêu cầu sự kiên trì (võ thuật, nhạc cụ, ngôn ngữ) để rèn luyện tâm trí."
    ]
  },

  ESFP: {
    code: "ESFP",
    nameVi: "Nhà Trình Diễn",
    nameEn: "The Entertainer",
    group: "Nhà Thám Hiểm",
    groupColor: "explorer",
    tagline: "Người mang niềm vui đến mọi nơi, sống động và đầy đam mê.",
    rarity: "≈ 9% dân số thế giới",
    description: "ESFP là những người mang đến niềm vui và sự sống động cho cuộc sống. Họ yêu thích con người, trải nghiệm và mọi điều thú vị mà cuộc đời mang lại. Với sự lôi cuốn tự nhiên, sự nhiệt huyết và khả năng kết nối, ESFP thường là trung tâm của bữa tiệc và là người làm cho mọi người xung quanh cảm thấy thoải mái. Họ thực tế, sống ở hiện tại và có khả năng thưởng thức vẻ đẹp của cuộc sống một cách trọn vẹn. ESFP cũng rất quan tâm đến cảm xúc của người khác và sẵn sàng giúp đỡ khi cần.",
    cognitive: "Se - Fi - Te - Ni",
    strengths: [
      "Năng lượng tích cực và mang niềm vui đến cho người khác",
      "Đồng cảm và quan tâm chân thành",
      "Linh hoạt và thích nghi tốt với mọi hoàn cảnh",
      "Quan sát chi tiết và sống ở hiện tại",
      "Kỹ năng xã hội xuất sắc",
      "Sáng tạo và có gu thẩm mỹ tốt"
    ],
    weaknesses: [
      "Khó với lập kế hoạch dài hạn",
      "Có thể bốc đồng trong chi tiêu và quyết định",
      "Nhạy cảm với chỉ trích",
      "Tránh né xung đột và vấn đề khó",
      "Dễ chán với những việc lý thuyết, học thuật"
    ],
    careers: [
      "Diễn viên / Nghệ sĩ biểu diễn",
      "Sáng tạo nội dung / Influencer",
      "Tổ chức sự kiện / Wedding Planner",
      "Marketing / Bán hàng",
      "Tour Guide / Du lịch",
      "Đầu bếp / Pastry Chef",
      "Nhà thiết kế thời trang / Stylist",
      "Y tá / Trợ lý y khoa",
      "Giáo viên mầm non",
      "PR / Truyền thông"
    ],
    lifeBalance: [
      "**Tài chính**: Tự động hóa tiết kiệm và đầu tư để không phải chống lại cám dỗ chi tiêu. Tương lai bạn sẽ cảm ơn bạn.",
      "**Kế hoạch**: Lập kế hoạch dài hạn cho sự nghiệp và sức khỏe. Tự do thực sự đến từ nền tảng vững chắc.",
      "**Đối mặt khó khăn**: Đừng dùng niềm vui và xã giao để trốn tránh vấn đề. Đối mặt với chúng giúp bạn trưởng thành.",
      "**Học tập**: Mặc dù không thích lý thuyết, đầu tư vào học tập sẽ mở ra nhiều cơ hội hơn cho lối sống bạn yêu thích.",
      "**Cô đơn**: Học cách thoải mái với sự cô đơn. Đó là nơi bạn khám phá bản thân sâu sắc hơn."
    ]
  }
};

/**
 * GỢI Ý CHUNG VỀ NHÓM TÍNH CÁCH
 */
const GROUPS = {
  analyst: {
    name: "Nhà Phân Tích",
    description: "Lý trí, sáng tạo, độc lập. Tìm kiếm chân lý và hiệu quả.",
    color: "var(--accent-clay)"
  },
  diplomat: {
    name: "Nhà Ngoại Giao",
    description: "Đồng cảm, lý tưởng, có tầm nhìn. Tìm kiếm ý nghĩa và kết nối con người.",
    color: "var(--accent-forest)"
  },
  sentinel: {
    name: "Nhà Bảo Hộ",
    description: "Tận tâm, có trách nhiệm, đáng tin cậy. Tìm kiếm sự ổn định và trật tự.",
    color: "var(--accent-gold)"
  },
  explorer: {
    name: "Nhà Thám Hiểm",
    description: "Linh hoạt, thực tế, năng động. Tìm kiếm trải nghiệm và tự do.",
    color: "var(--accent-azure)"
  }
};
