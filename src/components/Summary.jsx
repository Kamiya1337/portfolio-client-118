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
          <h3 className="relative text-4xl font-semibold leading-tight text-academic-deep-rose">Kiến thức & Kỹ năng đã đạt được</h3>
          <div className="relative mt-8 rounded-[28px] border border-white/60 border-l-4 border-l-academic-deep-rose bg-white/40 p-6 backdrop-blur-md shadow-sm">
            <p className="font-serif text-xl italic leading-9 text-academic-muted">
              “Ban đầu em nghĩ portfolio chỉ là gom các bài đã làm rồi đưa lên một trang web. Nhưng khi bắt tay vào làm, em mới thấy nếu chỉ đưa file lên thì sản phẩm sẽ khá rời rạc và không thể hiện được quá trình học.”
            </p>
          </div>
          <p className="relative mt-8 whitespace-pre-line text-justify text-base leading-8 text-academic-muted font-normal">
            {`Qua học phần này, em học được cách tổ chức tài liệu rõ ràng hơn, biết đặt tên file dễ hiểu hơn và lưu trữ theo từng môn, từng bài. Em cũng hiểu hơn về cách tìm kiếm thông tin, đánh giá nguồn và sử dụng AI trong học tập. Trước đây em thường hỏi AI khá bản năng, nhưng sau bài về prompt, em nhận ra nếu đưa rõ bối cảnh, yêu cầu và định dạng mong muốn thì kết quả sẽ tốt hơn nhiều.

Việc làm portfolio bằng web cũng giúp em luyện thêm kỹ năng trình bày sản phẩm số: sắp xếp bố cục, chia nội dung, gắn link báo cáo và làm sao để người xem dễ theo dõi.`}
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
                <dd className="text-right font-extrabold text-academic-ink">Công nghệ Số & AI</dd>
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
              <p className="mt-12 font-serif text-3xl italic leading-tight text-academic-deep-rose">
                “Học hỏi là một hành trình không bao giờ dừng lại.”
              </p>
              <div className="editorial-rule mt-8" />
              <p className="mt-6 text-sm leading-7 text-academic-muted font-normal">
                AI chỉ nên hỗ trợ, không thể thay thế hoàn toàn việc học.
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
          <h3 className="mt-4 text-3xl font-semibold text-academic-ink">Khó khăn gặp phải</h3>
          <p className="mt-5 text-justify text-sm leading-8 text-academic-muted font-normal">
            Khó nhất với em không phải là viết từng báo cáo, mà là gom tất cả lại thành một sản phẩm hoàn chỉnh. Khi đưa lên web, em phải chỉnh lại bố cục, màu sắc, phần minh chứng, bảng rubric và cả trang in PDF. Trong quá trình làm, em có dùng AI để hỗ trợ viết code, gợi ý giao diện và sửa nội dung. Tuy nhiên, em không dùng nguyên mọi thứ AI tạo ra. Em vẫn phải chạy thử, kiểm tra, chỉnh lại phần sai và thay các nội dung chung chung bằng thông tin thực tế của mình.
          </p>
        </article>

        <article data-reveal className="reveal glass-card reflection-card relative overflow-hidden rounded-[32px] border border-white/70 border-l-4 border-l-academic-deep-rose bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass">
          <span className="absolute right-5 top-4 text-4xl text-academic-deep-rose/20 pointer-events-none" aria-hidden="true">✦</span>
          <span className="section-kicker">Next steps</span>
          <h3 className="mt-4 text-3xl font-semibold text-academic-ink">Kế hoạch hoàn thiện</h3>
          <p className="mt-5 text-justify text-sm leading-8 text-academic-muted font-normal">
            Sau khi hoàn thành web, em sẽ kiểm tra lại toàn bộ link báo cáo PDF để chắc chắn các file mở được đúng bài. Với những bài không có sản phẩm riêng, em sẽ ghi rõ rằng sản phẩm và minh chứng đã được trình bày trong báo cáo, không tạo thêm link hoặc nội dung không có thật. Em cũng sẽ kiểm tra bản PDF xuất từ portfolio để đảm bảo nội dung không bị thiếu khi nộp lên hệ thống.
          </p>
        </article>
      </div>

      {/* Academic Integrity Commitment */}
      <article data-reveal className="reveal glass-card outcome-glow feature-panel rounded-[36px] border border-white/70 bg-white/50 p-8 text-center shadow-glass backdrop-blur-2xl md:p-12">
        <div className="editorial-rule mx-auto mb-10 max-w-3xl" />
        <h3 className="text-4xl font-semibold text-academic-deep-rose">Cam kết Liêm chính Học thuật</h3>
        <p className="mx-auto mt-6 max-w-3xl whitespace-pre-line text-sm italic leading-8 text-academic-muted font-normal">
          {`Em, Bùi Minh Thư, cam kết các báo cáo và nội dung trong portfolio này phản ánh quá trình học tập và thực hành của bản thân. Em có sử dụng AI như một công cụ hỗ trợ, chủ yếu để gợi ý cách trình bày, sửa code và kiểm tra nội dung.

AI chỉ nên hỗ trợ, không thể thay thế hoàn toàn việc học. Em không tạo minh chứng giả, không ghi sản phẩm không có thật và không cố tình trình bày sai quá trình làm bài của mình!

Em cảm ơn thầy cô đã dành thời gian đọc những dòng này!`}
        </p>
      </article>
    </div>
  );
}
