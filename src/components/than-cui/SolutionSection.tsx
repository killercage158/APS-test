import Link from "next/link";
import { ShieldCheck, CalendarCheck, PackageCheck } from "lucide-react";

const CARDS = [
  {
    icon: ShieldCheck,
    title: "Kiểm tra kỹ thuật trước khi ra cảng",
    body: "Rà soát cách đóng hàng theo đúng quy định riêng của từng hãng tàu, không để hàng bị giữ vì lỗi có thể tránh trước.",
    linkText: "Kiểm tra lô hàng của tôi",
  },
  {
    icon: CalendarCheck,
    title: "Đảm bảo booking hàng nguy hiểm ngay mùa cao điểm",
    body: "Nhờ quan hệ hợp tác trực tiếp với các hãng tàu có quy định nghiêm ngặt nhất với than củi.",
    linkText: "Đặt lịch tư vấn",
  },
  {
    icon: PackageCheck,
    title: "Xử lý hàng trăm lô than củi xuất khẩu mỗi tháng",
    body: "Không phát sinh sự cố giữ hàng, đúng lịch xuất sang Nhật, Hàn, Trung Đông.",
    linkText: "Xem quy trình",
  },
];

export function SolutionSection() {
  return (
    <div id="giai-phap" className="mx-auto max-w-[1440px] px-6 md:px-8 py-9">
      <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
        APS xử lý đúng vấn đề này như thế nào
      </h2>
      <div className="mt-6 flex flex-col md:flex-row gap-4">
        {CARDS.map((card) => (
          <div key={card.title} className="flex-1 rounded-lg border border-[#dbdbdb] bg-white p-6">
            <card.icon className="h-12 w-12 text-[#141414]" strokeWidth={1.5} />
            <h3 className="mt-3 text-xl text-[#141414]">{card.title}</h3>
            <p className="mt-2 text-base text-[#141414]">{card.body}</p>
            <Link
              href="#"
              className="mt-4 inline-block rounded-[5px] bg-[#18488B] px-4 py-[7px] text-base text-white hover:bg-[#2E5EA1]"
            >
              {card.linkText}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
