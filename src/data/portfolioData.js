import { FolderTree, Search, MessageSquare, Users, PenTool, ShieldCheck } from 'lucide-react';

export const portfolioData = {
  student: {
    name: "Bùi Minh Thư",
    id: "K59",
    major: "Ngôn ngữ và Văn hóa Nhật Bản",
    university: "Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội (ULIS - VNU)",
    bio: "Portfolio học tập ghi lại quá trình ứng dụng công nghệ số và AI trong việc tổ chức tài liệu, tìm kiếm thông tin, trình bày sản phẩm học thuật và khám phá văn hóa Nhật Bản.",
    skills: ["Japanese Language", "Japanese Culture", "Digital Literacy", "AI-assisted Learning", "Academic Research", "Intercultural Communication"],
    about: "Mình là sinh viên ngành Ngôn ngữ với niềm yêu thích dành cho ngôn ngữ, văn học và văn hóa. Trong quá trình học tập, mình đã rèn luyện khả năng sử dụng ngôn ngữ, kỹ năng viết và giao tiếp, đồng thời luôn chú trọng đến sự cẩn thận và chỉn chu trong công việc. Với tinh thần trách nhiệm cao, khả năng học hỏi và gu thẩm mỹ tốt, mình không ngừng trau dồi kiến thức chuyên môn, cập nhật các công cụ công nghệ số và trí tuệ nhân tạo để hỗ trợ học tập cũng như nâng cao hiệu quả công việc. Mình mong muốn tiếp tục phát triển bản thân và tích lũy kinh nghiệm để chuẩn bị cho môi trường làm việc chuyên nghiệp trong tương lai."
  },
  overview: [
    { id: 1, title: "Quản lý dữ liệu", desc: "Máy tính, tệp và thư mục", icon: FolderTree },
    { id: 2, title: "Khai thác thông tin", desc: "Tìm kiếm & đánh giá dữ liệu", icon: Search },
    { id: 3, title: "Tư duy AI", desc: "Prompt engineering hiệu quả", icon: MessageSquare },
    { id: 4, title: "Hợp tác trực tuyến", desc: "Làm việc nhóm trong môi trường số", icon: Users },
    { id: 5, title: "Sáng tạo nội dung", desc: "Tạo sản phẩm số với AI", icon: PenTool },
    { id: 6, title: "Liêm chính học thuật", desc: "An toàn số & AI có trách nhiệm", icon: ShieldCheck },
  ],
  projects: [
    {
      id: 1,
      title: "Thao tác cơ bản với tệp tin và thư mục",
      chapter: "Chương 1",
      shortDesc: "Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập.",
      skills: ["Quản lý hệ điều hành", "Tổ chức dữ liệu", "Lưu trữ đám mây"],
      target: "Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập.",
      process: "Phân tích nhu cầu lưu trữ học tập, thiết lập cây thư mục theo môn học/kỳ học. Áp dụng quy tắc đặt tên file không dấu, dùng gạch dưới để dễ dàng tìm kiếm.",
      report: "/docs/bai-1.pdf",
      status: "Hoàn thành"
    },
    {
      id: 2,
      title: "Tìm kiếm và đánh giá thông tin học thuật",
      chapter: "Chương 2",
      shortDesc: "Trình bày kết quả tìm kiếm học thuật bằng các toán tử nâng cao và bảng đánh giá nguồn tin đã thực hiện.",
      skills: ["Toán tử tìm kiếm", "Đánh giá CRAAP", "Phân tích tin giả"],
      target: "Trình bày kết quả tìm kiếm học thuật bằng các toán tử nâng cao và bảng đánh giá nguồn tin đã thực hiện.",
      process: "Sử dụng Google Scholar kết hợp các toán tử (AND, OR, filetype:pdf) để tìm tài liệu về thiết kế vi mạch. Lọc và đánh giá 3 nguồn tài liệu dựa trên 5 tiêu chí CRAAP (Độ mới, Mức độ phù hợp, Thẩm quyền, Độ chính xác, Mục đích).",
      report: "/docs/bai-2.pdf",
      status: "Hoàn thành"
    },
    {
      id: 3,
      title: "Viết Prompt hiệu quả cho các tác vụ học tập",
      chapter: "Chương 3",
      shortDesc: "Trình bày sự so sánh giữa Prompt ban đầu và Prompt cải tiến cùng kết quả đầu ra từ AI.",
      skills: ["Prompt Engineering", "Tư duy phân tích", "Sử dụng GenAI"],
      target: "Trình bày sự so sánh giữa Prompt ban đầu và Prompt cải tiến cùng kết quả đầu ra từ AI.",
      process: "Thiết lập cấu trúc prompt bao gồm: Vai trò (Role), Ngữ cảnh (Context), Nhiệm vụ (Task) và Định dạng đầu ra (Format). Thử nghiệm nhờ AI giải thích một khái niệm vật lý bán dẫn và so sánh kết quả trước/sau khi tối ưu prompt.",
      report: "/docs/bai-3.pdf",
      status: "Hoàn thành"
    },
    {
      id: 4,
      title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
      chapter: "Chương 4",
      shortDesc: "Trình bày báo cáo về việc sử dụng công cụ quản lý dự án nhóm và cách thức phối hợp trực tuyến.",
      skills: ["Quản lý dự án", "Giao tiếp số", "Công cụ hợp tác (Google Workspace/Notion)"],
      target: "Trình bày báo cáo về việc sử dụng công cụ quản lý dự án nhóm và cách thức phối hợp trực tuyến.",
      process: "Thiết lập không gian làm việc chung. Phân chia task rõ ràng, đặt deadline và theo dõi tiến độ qua bảng Kanban. Tổ chức họp nhóm qua Google Meet và ghi biên bản họp trực tuyến.",
      report: "/docs/bai-4.pdf",
      status: "Hoàn thành"
    },
    {
      id: 5,
      title: "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
      chapter: "Chương 5",
      shortDesc: "Trưng bày sản phẩm nội dung số hoàn thiện được trình bày trong báo cáo và hỗ trợ bởi AI.",
      skills: ["Thiết kế số", "Tạo sinh hình ảnh/văn bản", "Công cụ thiết kế AI"],
      target: "Trưng bày sản phẩm nội dung số hoàn thiện được trình bày trong báo cáo và hỗ trợ bởi AI.",
      process: "Lên ý tưởng kịch bản bằng Gemini Pro. Sử dụng các công cụ tạo sinh (Midjourney/D-ALL E hoặc Canva AI) để thiết kế hình ảnh minh họa cho một bài thuyết trình về công nghệ. Tinh chỉnh thiết kế thủ công để đạt độ hoàn thiện cao.",
      report: "/docs/bai-5.pdf",
      status: "Hoàn thành"
    },
    {
      id: 6,
      title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
      chapter: "Chương 6",
      shortDesc: "Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu đã thực hiện.",
      skills: ["Bảo mật thông tin", "Trích dẫn tài liệu", "Đạo đức AI"],
      target: "Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu đã thực hiện.",
      process: "Nghiên cứu các quy định về đạo văn và liêm chính. Đúc kết bộ 5 nguyên tắc cá nhân: Luôn kiểm chứng thông tin do AI tạo ra, minh bạch công cụ sử dụng, không dùng AI để thi hộ/làm hộ 100%, bảo vệ dữ liệu cá nhân khi chat với AI, và tôn trọng bản quyền.",
      report: "/docs/bai-6.pdf",
      status: "Hoàn thành"
    }
  ],
  rubric: [
    { criteria: "Thiết kế và cấu trúc Portfolio", excellent: "Chuyên nghiệp, sáng tạo, điều hướng tốt, UI/UX hiện đại.", status: "Hoàn thành", action: "Đã hoàn thiện thiết kế và bố cục" },
    { criteria: "Bài 1: Quản lý tệp/thư mục", excellent: "Cấu trúc tối ưu, quy tắc đặt tên rõ ràng, minh chứng chuẩn.", status: "Hoàn thành", action: "Đã cập nhật báo cáo" },
    { criteria: "Bài 2: Tìm kiếm & Đánh giá", excellent: "Bảng đánh giá CRAAP chi tiết, dùng toán tử nâng cao hiệu quả.", status: "Hoàn thành", action: "Đã đính kèm báo cáo CRAAP" },
    { criteria: "Bài 3: Viết Prompt hiệu quả", excellent: "So sánh rõ ràng trước/sau, phân tích lỗi và cải tiến sâu sắc.", status: "Hoàn thành", action: "Đã cập nhật báo cáo Prompt" },
    { criteria: "Bài 4: Hợp tác trực tuyến", excellent: "Minh chứng rõ việc chia task, họp nhóm và quản lý tiến độ.", status: "Hoàn thành", action: "Đã cập nhật báo cáo làm việc nhóm" },
    { criteria: "Bài 5: Sáng tạo nội dung với AI", excellent: "Sản phẩm đẹp, sáng tạo, trích dẫn rõ phần nào dùng AI.", status: "Hoàn thành", action: "Đã cập nhật sản phẩm trong báo cáo" },
    { criteria: "Bài 6: AI có trách nhiệm", excellent: "Bộ nguyên tắc cá nhân chặt chẽ, tư duy phản biện cao.", status: "Hoàn thành", action: "Đã hoàn thiện bộ nguyên tắc cá nhân" },
  ]
};
