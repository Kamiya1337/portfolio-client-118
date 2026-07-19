import { Quote } from 'lucide-react';

export default function Summary() {
  return (
    <div id="reflection" className="section-anchor relative space-y-10">
      <div className="bloom-orb -left-24 top-28 h-80 w-80 bg-academic-blush" aria-hidden="true" />
      <div className="max-w-4xl">
        <span className="section-kicker">Reflection & academic integrity</span>
        <h2 className="editorial-title mt-4 text-5xl text-academic-deep-rose md:text-[5rem]">Tổng kết & Suy ngẫm</h2>
        <div className="editorial-rule mt-7 w-32" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Main Reflection Card */}
        <article data-reveal className="reveal glass-card reflection-main relative overflow-hidden rounded-[36px] border border-white/70 bg-white/50 p-8 shadow-glass backdrop-blur-2xl md:p-10">
          <Quote className="absolute right-7 top-7 text-academic-blush/70 pointer-events-none" size={86} strokeWidth={1.2} />
          <h3 className="relative text-4xl font-semibold leading-tight text-academic-deep-rose">Kiến thức & Kỹ năng đạt được</h3>
          <div className="relative mt-8 rounded-[28px] border border-white/60 border-l-4 border-l-academic-deep-rose bg-white/40 p-6 backdrop-blur-md shadow-sm">
            <p className="font-serif text-xl italic leading-9 text-academic-muted">
              “Xây dựng E-Portfolio không chỉ dừng lại ở việc hệ thống hóa sản phẩm học tập, mà là một hành trình phản tư (reflective learning) sâu sắc về tư duy công nghệ, phương pháp nghiên cứu và đạo đức học thuật trong kỷ nguyên số.”
            </p>
          </div>
          <p className="relative mt-8 whitespace-pre-line text-justify text-base leading-8 text-academic-muted font-normal">
            {`Thông qua quá trình thực hiện học phần, em đã từng bước hoàn thiện tư duy quản trị dữ liệu học thuật—từ việc thiết lập cấu trúc lưu trữ hệ thống, quy chuẩn đặt tên tệp tin khoa học đến việc tối ưu hóa quy trình truy xuất tài liệu. Đặc biệt, việc tiếp cận phương pháp đánh giá nguồn tin CRAAP và kỹ thuật Prompt Engineering đã thay đổi căn bản cách thức tương tác với Trí tuệ nhân tạo (GenAI). Thay vì truy vấn thụ động, em đã biết cách cung cấp ngữ cảnh, thiết lập vai trò và định hình định dạng đầu ra để khai thác AI như một đối tác phản biện và hỗ trợ học tập hiệu quả.

Bên cạnh đó, việc trực tiếp thiết kế và triển khai E-Portfolio trên nền tảng web đã giúp em rèn luyện tư duy thiết kế trải nghiệm người dùng (UX/UI), tổ chức nội dung trực quan và xây dựng hồ sơ năng lực số mang tính chuyên nghiệp.`}
          </p>
        </article>

        {/* Sidebar Cards */}
        <aside className="space-y-8">
          <div data-reveal className="reveal glass-card rounded-[32px] border border-white/70 bg-white/50 p-8 shadow-soft backdrop-blur-xl">
            <span className="section-kicker">Thông tin hồ sơ</span>
            <div className="mt-6 h-px bg-academic-deep-rose/15" />
            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-bold text-academic-muted">Học kỳ:</dt>
                <dd className="font-extrabold text-academic-ink">2025 - 2026</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-bold text-academic-muted">Chuyên ngành:</dt>
                <dd className="text-right font-extrabold text-academic-ink">Ngôn ngữ & Năng lực Số</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-bold text-academic-muted">Trạng thái:</dt>
                <dd className="rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs font-extrabold uppercase text-emerald-700 shadow-2xs">Hoàn thành</dd>
              </div>
            </dl>
          </div>

          <article data-reveal className="reveal glass-card glass-pattern rounded-[32px] border border-white/70 bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all hover:-translate-y-1">
            <div className="relative z-10">
              <span className="section-kicker">Learning note</span>
              <p className="mt-12 font-serif text-2xl md:text-3xl italic leading-tight text-academic-deep-rose">
                “Tri thức là kết quả của quá trình phản tư liên tục; công nghệ chỉ phát huy giá trị khi gắn liền với tư duy độc lập và trách nhiệm học thuật.”
              </p>
              <div className="editorial-rule mt-8" />
              <p className="mt-6 text-sm leading-7 text-academic-muted font-normal">
                AI là công cụ hỗ trợ tư duy, không thay thế năng lực nhận thức cá nhân.
              </p>
            </div>
          </article>
        </aside>
      </div>

      {/* Challenges & Next Steps Cards */}
      <div className="grid gap-7 md:grid-cols-2">
        <article data-reveal className="reveal glass-card reflection-card relative overflow-hidden rounded-[32px] border border-white/70 border-l-4 border-l-amber-500 bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass">
          <span className="absolute right-5 top-4 text-4xl text-amber-500/20 pointer-events-none" aria-hidden="true">✦</span>
          <span className="section-kicker text-amber-800">Thử thách</span>
          <h3 className="mt-4 text-3xl font-semibold text-academic-ink">Thách thức & Giải pháp</h3>
          <p className="mt-5 text-justify text-sm leading-8 text-academic-muted font-normal">
            Thách thức lớn nhất trong quá trình xây dựng Portfolio là việc kết nối các học phần riêng lẻ thành một chỉnh thể kiến thức logic và đồng nhất. Quá trình chuyển đổi nội dung lên không gian số đòi hỏi sự cân bằng giữa tính thẩm mỹ, cấu trúc thông tin và trải nghiệm điều hướng. Trong quá trình phát triển web và biên tập nội dung, em đã chủ động ứng dụng GenAI để hỗ trợ tối ưu hóa mã nguồn và gợi ý giải pháp giao diện. Tuy nhiên, việc áp dụng luôn đi kèm quá trình kiểm chứng, tinh chỉnh thủ công và loại bỏ các yếu tố suy đoán của AI để bảo đảm tính chính xác và chân thực của minh chứng học tập.
          </p>
        </article>

        <article data-reveal className="reveal glass-card reflection-card relative overflow-hidden rounded-[32px] border border-white/70 border-l-4 border-l-academic-deep-rose bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass">
          <span className="absolute right-5 top-4 text-4xl text-academic-deep-rose/20 pointer-events-none" aria-hidden="true">✦</span>
          <span className="section-kicker">Next steps</span>
          <h3 className="mt-4 text-3xl font-semibold text-academic-ink">Kế hoạch hoàn thiện</h3>
          <p className="mt-5 text-justify text-sm leading-8 text-academic-muted font-normal">
            Trong giai đoạn tiếp theo, em tiến hành rà soát toàn bộ hệ thống liên kết tài liệu báo cáo PDF, đảm bảo tính sẵn sàng và tính toàn vẹn của dữ liệu minh chứng. Các sản phẩm học tập được đối chiếu chặt chẽ với tiêu chí đánh giá (Rubric) nhằm phản ánh trung thực kết quả đạt được. Đồng thời, em sẽ tiếp tục tối ưu hóa định dạng xuất bản và khả năng hiển thị đáp ứng (Responsive) trên đa nền tảng, chuẩn bị tốt nhất cho công tác đánh giá học phần.
          </p>
        </article>
      </div>

      {/* Academic Integrity Commitment */}
      <article data-reveal className="reveal glass-card outcome-glow feature-panel rounded-[36px] border border-white/70 bg-white/50 p-8 text-center shadow-glass backdrop-blur-2xl md:p-12">
        <div className="editorial-rule mx-auto mb-10 max-w-3xl" />
        <h3 className="text-4xl font-semibold text-academic-deep-rose">Cam kết Liêm chính Học thuật</h3>
        <p className="mx-auto mt-6 max-w-3xl whitespace-pre-line text-sm italic leading-8 text-academic-muted font-normal">
          {`Tôi—Trần Thị Lê Na, xin cam đoan toàn bộ báo cáo, minh chứng và sản phẩm được trình bày trong E-Portfolio này đều là kết quả của quá trình học tập, nghiên cứu và thực hành nghiêm túc của bản thân.

Mọi hoạt động ứng dụng công nghệ Trí tuệ nhân tạo (GenAI) đều được thực hiện theo nguyên tắc minh bạch, đóng vai trò công cụ hỗ trợ tư duy và tối ưu quy trình. Tôi hoàn toàn tuân thủ các chuẩn mực về liêm chính học thuật: không khởi tạo dữ liệu giả mạo, không sao chép nguyên văn sản phẩm tạo sinh và luôn bảo tồn tính độc lập trong tư duy và sáng tạo cá nhân.`}
        </p>
      </article>
    </div>
  );
}
