const STATS = [
  { value: "12+", label: "Năm kinh nghiệm" },
  { value: "4.2", label: "Chuyên sâu Class DG" },
  { value: "100+", label: "Cont than củi / tháng" },
];

export function AboutSection() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-9">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            Hơn 12 năm kinh nghiệm giao nhận vận tải quốc tế
          </h2>
          <p className="mt-4 max-w-[500px] text-base text-[#141414]">
            Đội ngũ APS được đào tạo chuyên sâu về quy định hàng nguy hiểm và hải quan, hiện đang xử
            lý hàng trăm cont than củi xuất khẩu quốc tế mỗi tháng.
          </p>
          <div className="mt-6 flex flex-wrap gap-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <b className="block font-heading text-3xl font-light text-[#141414]">{stat.value}</b>
                <span className="text-sm text-[#6b6b6b]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/than-cui-landing/about-1.jpg"
              alt="Đóng gói than củi xuất khẩu tại xưởng"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/than-cui-landing/about-2.jpg"
              alt="Than củi thành phẩm chuẩn bị xuất khẩu"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
