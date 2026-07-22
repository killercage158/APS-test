import { CircleCheck, Clock, ShieldCheck } from "lucide-react";

const ITEMS = [
  { icon: CircleCheck, label: "Không tính phí tư vấn ban đầu" },
  { icon: Clock, label: "Phản hồi trong 24 giờ làm việc" },
  { icon: ShieldCheck, label: "Không cần cam kết gì" },
];

export function ReassuranceStrip() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-6">
      <div className="flex flex-col items-center justify-center gap-x-10 gap-y-3 border-t border-[#e5e5e5] pt-6 sm:flex-row">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <item.icon className="h-4 w-4 text-[#141414]" strokeWidth={1.5} />
            <p className="text-sm text-[#141414]">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
