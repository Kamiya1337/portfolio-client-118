import { FolderTree, Search, MessageSquare, Users, PenTool, ShieldCheck } from 'lucide-react';

export const portfolioData = {
  student: {
    name: "Trần Thị Lê Na",
    id: "K59",
    major: "Ngôn ngữ và Văn hóa Anh",
    university: "Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội (ULIS - VNU)",
    bio: "Portfolio học tập ghi lại quá trình ứng dụng công nghệ số và AI trong việc tổ chức tài liệu, tìm kiếm thông tin, trình bày sản phẩm học thuật và khám phá văn hóa Anh.",
    skills: ["English Language", "English Culture", "Digital Literacy", "AI-assisted Learning", "Academic Research", "Intercultural Communication"],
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
      shortDesc: "Thực hiện thành thạo các thao tác cơ bản đối với tệp tin và thư mục, tổ chức dữ liệu học tập khoa học và vận dụng quy tắc đặt tên tệp thống nhất.",
      skills: ["File Explorer", "Recycle Bin", "Phím tắt hệ thống", "Tổ chức dữ liệu"],
      report: "/docs/bai-1.pdf",
      status: "Hoàn thành",
      targets: [
        "Thực hiện thành thạo các thao tác cơ bản đối với tệp tin và thư mục, bao gồm: Tạo mới, đổi tên, sao chép và di chuyển; Xóa, khôi phục và sao lưu dữ liệu.",
        "Hình thành thói quen tổ chức dữ liệu học tập theo cấu trúc khoa học, rõ ràng và có hệ thống.",
        "Vận dụng quy tắc đặt tên tệp thống nhất nhằm: Hỗ trợ quá trình tìm kiếm và truy xuất tài liệu; Hạn chế nhầm lẫn giữa các phiên bản; Giảm nguy cơ thất lạc hoặc mất dữ liệu."
      ],
      summarySections: [
        {
          title: "Công cụ sử dụng",
          content: [
            "File Explorer.",
            "Recycle Bin.",
            "Các tổ hợp phím tắt thông dụng trên bàn phím.",
            "Hệ thống ổ đĩa và không gian lưu trữ trên máy tính."
          ]
        },
        {
          title: "Quá trình thực hiện",
          content: [
            "Truy cập File Explorer và xác định vị trí của các ổ đĩa trong hệ thống.",
            "Tạo thư mục, thư mục con và tệp tin theo yêu cầu của bài tập.",
            "Thực hiện lần lượt các thao tác: Đổi tên tệp và thư mục; Sao chép dữ liệu; Di chuyển dữ liệu đến vị trí mới; Xóa và khôi phục tệp từ Recycle Bin.",
            "Sử dụng các phím tắt phù hợp để nâng cao tốc độ và hiệu quả thao tác.",
            "Ghi lại từng bước bằng ảnh chụp màn hình để làm minh chứng cho quá trình thực hành."
          ]
        },
        {
          title: "Kết quả và kết luận",
          content: [
            "Phân biệt được chức năng và mục đích của các thao tác sao chép, di chuyển, xóa và khôi phục.",
            "Hiểu được vai trò của việc xây dựng cấu trúc thư mục hợp lý và đặt tên tệp khoa học.",
            "Nhận thức rõ đây là kỹ năng nền tảng giúp sinh viên quản lý tài liệu hiệu quả, tiết kiệm thời gian và hạn chế rủi ro mất dữ liệu."
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Tìm kiếm và đánh giá thông tin học thuật",
      chapter: "Chương 2",
      shortDesc: "Phát triển kỹ năng tìm kiếm tài liệu học thuật tin cậy về Ảnh hưởng của trí tuệ nhân tạo đối với ngôn ngữ học, đánh giá theo mô hình CRAAP và lập trích dẫn Harvard.",
      skills: ["Google Scholar", "Mô hình CRAAP", "Trích dẫn Harvard", "Đánh giá thông tin"],
      report: "/docs/bai-2.pdf",
      status: "Hoàn thành",
      targets: [
        "Phát triển kỹ năng tìm kiếm tài liệu học thuật từ các nguồn có độ tin cậy cao.",
        "Rèn luyện năng lực đánh giá chất lượng, mức độ phù hợp và giá trị sử dụng của thông tin.",
        "Hạn chế việc sử dụng: Nguồn không xác định rõ tác giả hoặc đơn vị xuất bản; Dữ liệu thiếu căn cứ và chưa được kiểm chứng; Tài liệu không phù hợp với chủ đề nghiên cứu.",
        "Nâng cao năng lực tổng hợp, trích dẫn và sử dụng tài liệu trong học tập chuyên ngành Ngôn ngữ Anh."
      ],
      summarySections: [
        {
          title: "Chủ đề và phạm vi tìm kiếm",
          content: [
            "Chủ đề lựa chọn: Ảnh hưởng của trí tuệ nhân tạo đối với ngôn ngữ học.",
            "Phạm vi nghiên cứu tập trung vào: Ứng dụng của AI trong nghiên cứu và giáo dục ngôn ngữ; Những tác động tích cực và hạn chế của AI đối với lĩnh vực ngôn ngữ học.",
            "Từ khóa tiếng Anh được sử dụng làm công cụ tìm kiếm chính, kết hợp với một số từ khóa tiếng Việt để mở rộng nguồn tham khảo."
          ]
        },
        {
          title: "Quá trình thực hiện",
          content: [
            "Thu thập 10 tài liệu từ bốn nhóm nguồn: Google Scholar, Tạp chí khoa học chuyên ngành, Sách chuyên khảo, Nguồn truy cập mở trên Internet.",
            "Đánh giá từng tài liệu theo mô hình CRAAP: Currency (tính cập nhật), Relevance (mức độ liên quan), Accuracy (độ chính xác), Authority (thẩm quyền học thuật), Purpose (mục đích công bố).",
            "Tổng hợp kết quả phân tích vào bảng đánh giá.",
            "Xếp hạng mức độ tin cậy của các nguồn theo thang điểm từ 1 đến 10."
          ]
        },
        {
          title: "Kết quả và kết luận",
          content: [
            "Xác định được những tiêu chí cơ bản của một nguồn thông tin học thuật đáng tin cậy.",
            "Phân biệt được tài liệu khoa học với các nguồn thông tin thiếu căn cứ hoặc không rõ xuất xứ.",
            "Hoàn thiện danh mục tài liệu tham khảo theo định dạng Harvard.",
            "Rút ra nguyên tắc lựa chọn tài liệu: nguồn tham khảo cần có tác giả rõ ràng, nội dung phù hợp, phương pháp minh bạch và thông tin có khả năng kiểm chứng."
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Xây dựng và tối ưu hóa Prompt",
      chapter: "Chương 3",
      shortDesc: "Phát triển kỹ năng xây dựng prompt rõ ràng, có cấu trúc và đầy đủ ngữ cảnh, vận dụng các kỹ thuật prompting từ cơ bản đến nâng cao trên ChatGPT.",
      skills: ["Prompt Engineering", "ChatGPT", "Tư duy phân tích", "Tối ưu ngữ cảnh"],
      report: "/docs/bai-3.pdf",
      status: "Hoàn thành",
      targets: [
        "Phát triển kỹ năng xây dựng prompt rõ ràng, có cấu trúc và đầy đủ ngữ cảnh.",
        "Vận dụng các kỹ thuật prompting từ cơ bản đến nâng cao.",
        "Khai thác hiệu quả công cụ AI trong các hoạt động học tập: Tóm tắt tài liệu; Giải thích khái niệm; Xây dựng câu hỏi ôn tập.",
        "Đánh giá mối liên hệ giữa chất lượng prompt và chất lượng đầu ra của AI."
      ],
      summarySections: [
        {
          title: "Các tác vụ được lựa chọn",
          content: [
            "Tóm tắt bài đọc học thuật về Critical Period Hypothesis in SLA.",
            "Phân biệt hai khái niệm Semantics và Pragmatics.",
            "Xây dựng bộ câu hỏi ôn tập về Communicative Language Teaching – CLT."
          ]
        },
        {
          title: "Xây dựng hệ thống prompt",
          content: [
            "Prompt cơ bản: trình bày ngắn gọn yêu cầu chính.",
            "Prompt cải tiến: bổ sung mục tiêu, cấu trúc và định dạng đầu ra.",
            "Prompt nâng cao: xác định rõ vai trò của AI, đối tượng tiếp nhận, ngữ cảnh và ví dụ minh họa."
          ]
        },
        {
          title: "Thử nghiệm và so sánh",
          content: [
            "Thực hiện từng prompt trên ChatGPT.",
            "Ghi lại kết quả đầu ra tương ứng với ba cấp độ.",
            "Lập bảng đối chiếu theo các tiêu chí: Độ chính xác, Mức độ đầy đủ, Tính rõ ràng, Khả năng đáp ứng yêu cầu.",
            "Phân tích ưu điểm và hạn chế của từng loại prompt."
          ]
        },
        {
          title: "Kết quả và kết luận",
          content: [
            "Ba nguyên tắc cốt lõi để xây dựng prompt hiệu quả gồm: Đưa ra chỉ dẫn rõ ràng và cụ thể; Cung cấp đầy đủ ngữ cảnh cần thiết; Xác định rõ vai trò của AI và đối tượng tiếp nhận.",
            "Kết quả thử nghiệm cho thấy prompt càng cụ thể, có cấu trúc và định hướng rõ ràng thì đầu ra càng chính xác, phù hợp và có giá trị sử dụng cao."
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Hợp tác và quản lý dự án trực tuyến",
      chapter: "Chương 4",
      shortDesc: "Phát triển năng lực phối hợp và làm việc nhóm 3 thành viên trong môi trường số cho dự án hoàn thiện Reading Package học phần Viết luận đại học.",
      skills: ["Trello (Kanban)", "Google Workspace", "Làm việc nhóm", "Quản lý tiến độ"],
      report: "/docs/bai-4.pdf",
      status: "Hoàn thành",
      targets: [
        "Phát triển năng lực phối hợp và làm việc nhóm trong môi trường số.",
        "Rèn luyện kỹ năng phân công nhiệm vụ, theo dõi tiến độ và quản lý tài liệu dùng chung.",
        "Lựa chọn và sử dụng công cụ trực tuyến phù hợp với từng hoạt động của dự án.",
        "Nâng cao kỹ năng giao tiếp, điều phối và giải quyết vấn đề trong quá trình làm việc nhóm."
      ],
      summarySections: [
        {
          title: "Dự án và công cụ sử dụng",
          content: [
            "Dự án: Hoàn thiện Reading Package cho học phần Viết luận đại học.",
            "Quy mô nhóm: 3 thành viên.",
            "Công cụ hỗ trợ: Trello (phân công nhiệm vụ và theo dõi tiến độ), Google Docs (soạn thảo và chỉnh sửa nội dung cộng tác), Google Drive (lưu trữ và chia sẻ tài liệu), Messenger và Google Meet (trao đổi, tổ chức họp và thống nhất công việc)."
          ]
        },
        {
          title: "Quá trình làm việc nhóm",
          content: [
            "Xác định mục tiêu chung và phân chia trách nhiệm cho từng thành viên.",
            "Thiết lập bảng Trello để theo dõi trạng thái và thời hạn hoàn thành công việc.",
            "Cộng tác trực tiếp trên Google Docs nhằm bảo đảm tính thống nhất của nội dung.",
            "Tổ chức tài liệu theo cấu trúc chung trên Google Drive.",
            "Trao đổi thường xuyên qua Messenger và tổ chức họp trực tuyến bằng Google Meet.",
            "Đính kèm ảnh minh chứng có hiển thị hoạt động và tài khoản cá nhân để thể hiện quá trình hợp tác thực tế."
          ]
        },
        {
          title: "Thách thức và giải pháp",
          content: [
            "Khó khăn trong việc theo dõi tiến độ → Sử dụng Trello để cập nhật nhiệm vụ và thời hạn cụ thể.",
            "Nội dung có nguy cơ trùng lặp hoặc thiếu thống nhất → Sử dụng Google Docs để cùng chỉnh sửa trên một tài liệu chung.",
            "Giao tiếp trực tuyến có thể dẫn đến hiểu sai yêu cầu → Tổ chức họp Google Meet để trao đổi trực tiếp và thống nhất phương án thực hiện."
          ]
        },
        {
          title: "Kết quả và kết luận",
          content: [
            "Dự án được triển khai theo quy trình rõ ràng và có sự phân công cụ thể.",
            "Các thành viên phối hợp hiệu quả, hạn chế trùng lặp và chậm tiến độ.",
            "Việc lựa chọn đúng công cụ góp phần nâng cao chất lượng sản phẩm và hiệu quả làm việc nhóm."
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Ứng dụng AI trong sáng tạo nội dung số",
      chapter: "Chương 5",
      shortDesc: "Sử dụng công cụ AI tạo sinh hỗ trợ tạo Infographic và bài thuyết trình ngắn về chủ đề Ứng dụng AI trong việc nâng cao kỹ năng nói tiếng Anh của sinh viên đại học.",
      skills: ["Canva AI", "ChatGPT / Gemini", "Adobe Firefly", "Sáng tạo nội dung"],
      report: "/docs/bai-5.pdf",
      status: "Hoàn thành",
      targets: [
        "Sử dụng công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.",
        "Nhận diện vai trò, điểm mạnh và hạn chế của từng công cụ AI.",
        "Bảo đảm tính minh bạch, đạo đức và dấu ấn cá nhân trong sản phẩm.",
        "Phát triển năng lực kiểm tra, biên tập và hoàn thiện nội dung do AI hỗ trợ."
      ],
      summarySections: [
        {
          title: "Dự án và công cụ",
          content: [
            "Sản phẩm thực hiện: Infographic; Bài thuyết trình ngắn.",
            "Chủ đề: Ứng dụng AI trong việc nâng cao kỹ năng nói tiếng Anh của sinh viên đại học.",
            "Công cụ sử dụng: ChatGPT, Google Gemini, Adobe Firefly, Canva AI."
          ]
        },
        {
          title: "Quá trình thực hiện",
          content: [
            "Xác định chủ đề, mục tiêu và đối tượng của sản phẩm.",
            "Sử dụng AI để gợi ý ý tưởng và xây dựng nội dung ban đầu.",
            "Tạo hình ảnh minh họa bằng công cụ AI.",
            "Tích hợp nội dung, hình ảnh và bố cục trên Canva.",
            "Lưu lại đầy đủ: Prompt đã sử dụng; Kết quả đầu ra của AI; Các bước chỉnh sửa và chọn lọc cá nhân; Sản phẩm hoàn thiện."
          ]
        },
        {
          title: "So sánh và đánh giá công cụ",
          content: [
            "Phân tích điểm mạnh, hạn chế và cách sử dụng phù hợp của từng công cụ.",
            "AI hỗ trợ hiệu quả trong: Gợi ý ý tưởng; Xây dựng bản nháp; Tạo phương án thiết kế ban đầu; So sánh nhiều cách trình bày.",
            "AI còn hạn chế trong: Kiểm chứng độ chính xác của thông tin; Hiểu đầy đủ sắc thái của bối cảnh thực tế; Tạo ra sản phẩm có tính độc đáo và cá nhân hóa cao."
          ]
        },
        {
          title: "Đạo đức AI và kết luận",
          content: [
            "Công khai việc sử dụng AI trong quá trình sáng tạo.",
            "Không sử dụng nội dung AI chưa được kiểm chứng làm bằng chứng học thuật.",
            "Không sao chép nguyên văn toàn bộ đầu ra của AI.",
            "Sản phẩm cuối cùng cần thể hiện rõ quá trình lựa chọn, biên tập, điều chỉnh và đóng góp cá nhân."
          ]
        }
      ]
    },
    {
      id: 6,
      title: "Đạo đức AI và liêm chính học thuật",
      chapter: "Chương 6",
      shortDesc: "Hiểu rõ các giới hạn đạo đức khi sử dụng AI, phân biệt hỗ trợ hợp lý với gian lận học thuật, thực hành chuẩn bị thuyết trình Tiếng Anh và xây dựng Infographic 7 nguyên tắc.",
      skills: ["Liêm chính học thuật", "Đạo đức AI", "7 Nguyên tắc AI", "Tư duy phản biện"],
      report: "/docs/bai-6.pdf",
      status: "Hoàn thành",
      targets: [
        "Hiểu rõ các giới hạn đạo đức khi sử dụng AI trong học tập và nghiên cứu.",
        "Phân biệt giữa việc sử dụng AI để hỗ trợ hợp lý và hành vi gian lận học thuật.",
        "Vận dụng AI theo nguyên tắc minh bạch, có kiểm chứng và có trách nhiệm.",
        "Xây dựng bộ nguyên tắc cá nhân nhằm bảo đảm liêm chính học thuật."
      ],
      summarySections: [
        {
          title: "Nghiên cứu chính sách",
          content: [
            "Tìm hiểu định hướng của ĐHQGHN về việc sử dụng AI trong học tập và nghiên cứu.",
            "Xác định rằng AI không bị cấm tuyệt đối, nhưng người học cần: Sử dụng công cụ một cách minh bạch; Tuân thủ các nguyên tắc đạo đức số; Thực hiện đúng yêu cầu của giảng viên và học phần; Chịu trách nhiệm đối với nội dung và sản phẩm cuối cùng."
          ]
        },
        {
          title: "Nhiệm vụ thực hành",
          content: [
            "Chủ đề thuyết trình: The role of English podcasts and short videos in improving students’ listening and speaking confidence.",
            "Công cụ sử dụng: ChatGPT, Google Gemini, Canva AI.",
            "AI được sử dụng để: Gợi ý dàn ý; Hỗ trợ diễn đạt; Phản biện luận điểm; Đề xuất bố cục trình bày.",
            "Người học trực tiếp thực hiện: Kiểm tra độ chính xác của thông tin; Chỉnh sửa nội dung; Bổ sung ví dụ cá nhân; Hoàn thiện sản phẩm theo yêu cầu của học phần."
          ]
        },
        {
          title: "Các vấn đề đạo đức được phân tích",
          content: [
            "Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật.",
            "Quyền sở hữu trí tuệ và trách nhiệm trích dẫn.",
            "Ảnh hưởng của việc lạm dụng AI đối với quá trình học tập và phát triển kỹ năng."
          ]
        },
        {
          title: "Bảy nguyên tắc sử dụng AI có trách nhiệm",
          content: [
            "1. Chỉ sử dụng AI khi đề bài cho phép hoặc không có quy định cấm.",
            "2. Công khai công cụ, mục đích và phạm vi sử dụng AI.",
            "3. Không nộp nguyên văn nội dung do AI tạo ra.",
            "4. Không cung cấp dữ liệu cá nhân hoặc tài liệu riêng tư cho công cụ AI.",
            "5. Không sử dụng nguồn giả hoặc trích dẫn giả do AI tạo ra.",
            "6. Kiểm chứng thông tin bằng nguồn chính thức và tài liệu học thuật.",
            "7. Sử dụng AI để hỗ trợ tư duy, không thay thế quá trình học tập và rèn luyện cá nhân."
          ]
        },
        {
          title: "Kết quả và kết luận",
          content: [
            "Hoàn thiện infographic về bảy nguyên tắc sử dụng AI có trách nhiệm.",
            "Nhận thức rõ AI chỉ đóng vai trò hỗ trợ, không thay thế trách nhiệm và năng lực của người học.",
            "Việc sử dụng AI hiệu quả cần bảo đảm ba yếu tố: Minh bạch, Kiểm chứng, Có đóng góp cá nhân rõ ràng."
          ]
        }
      ]
    }
  ],
  rubric: [
    { criteria: "Thiết kế và cấu trúc Portfolio", excellent: "Chuyên nghiệp, sáng tạo, điều hướng tốt, UI/UX hiện đại.", status: "Hoàn thành", action: "Đã hoàn thiện thiết kế và bố cục" },
    { criteria: "Bài 1: Quản lý tệp/thư mục", excellent: "Thao tác thành thạo File Explorer, cấu trúc thư mục khoa học, quy tắc đặt tên rõ ràng.", status: "Hoàn thành", action: "Đã cập nhật báo cáo" },
    { criteria: "Bài 2: Tìm kiếm & Đánh giá", excellent: "Đánh giá 10 nguồn thông tin theo mô hình CRAAP chi tiết, trích dẫn chuẩn Harvard.", status: "Hoàn thành", action: "Đã đính kèm báo cáo CRAAP" },
    { criteria: "Bài 3: Tối ưu hóa Prompt", excellent: "Thử nghiệm 3 cấp độ prompt cho 3 tác vụ học thuật trên ChatGPT, phân tích so sánh sâu sắc.", status: "Hoàn thành", action: "Đã cập nhật báo cáo Prompt" },
    { criteria: "Bài 4: Hợp tác trực tuyến", excellent: "Quản lý tiến độ nhóm 3 người qua Trello, cộng tác Google Docs/Drive hiệu quả.", status: "Hoàn thành", action: "Đã cập nhật báo cáo làm việc nhóm" },
    { criteria: "Bài 5: Sáng tạo nội dung với AI", excellent: "Thiết kế Infographic & Presentation bằng Canva AI, minh bạch dấu ấn cá nhân.", status: "Hoàn thành", action: "Đã cập nhật sản phẩm trong báo cáo" },
    { criteria: "Bài 6: AI có trách nhiệm", excellent: "Phân tích đạo đức học thuật ĐHQGHN, hoàn thiện Infographic 7 nguyên tắc cá nhân.", status: "Hoàn thành", action: "Đã hoàn thiện bộ nguyên tắc cá nhân" },
  ]
};
