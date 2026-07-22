import Link from "next/link";
import { TriangleAlert } from "lucide-react";

function ClearanceDiagram() {
  return (
    <svg viewBox="0 0 210 230" className="h-[220px] w-auto md:h-[260px]">
      {/* container outline */}
      <rect x="40" y="10" width="140" height="200" rx="4" fill="none" stroke="#d4d4d4" strokeWidth="2" />
      {/* required-gap zone, tinted */}
      <rect x="40" y="10" width="140" height="60" fill="#FDEEEE" />
      <line x1="40" y1="70" x2="180" y2="70" stroke="#d4d4d4" strokeWidth="2" strokeDasharray="4 4" />
      {/* cargo boxes below the gap */}
      {[0, 1, 2, 3].map((row) => (
        <rect key={row} x="50" y={80 + row * 30} width="120" height="24" fill="#f5f5f5" stroke="#d4d4d4" />
      ))}
      {/* ruler scale on the left of the gap */}
      <line x1="24" y1="10" x2="24" y2="70" stroke="#D92429" strokeWidth="1.5" />
      <line x1="19" y1="10" x2="29" y2="10" stroke="#D92429" strokeWidth="1.5" />
      <line x1="19" y1="40" x2="29" y2="40" stroke="#D92429" strokeWidth="1.5" />
      <line x1="19" y1="70" x2="29" y2="70" stroke="#D92429" strokeWidth="1.5" />
      <text x="15" y="14" fontSize="11" fill="#6b6b6b" textAnchor="end">30</text>
      <text x="15" y="44" fontSize="11" fill="#6b6b6b" textAnchor="end">15</text>
      <text x="15" y="74" fontSize="11" fill="#6b6b6b" textAnchor="end">0</text>
      {/* big callout */}
      <text x="110" y="38" fontSize="26" fontWeight="700" fill="#D92429" textAnchor="middle" fontFamily="var(--font-heading)">
        30cm
      </text>
      <text x="110" y="56" fontSize="11" fill="#B31E22" textAnchor="middle">
        khoảng cách tối thiểu
      </text>
    </svg>
  );
}

export function WarningNotice() {
  return (
    <div id="quy-dinh" className="mx-auto max-w-[1440px] px-6 md:px-8 py-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-start gap-3">
          <TriangleAlert className="h-6 w-6 shrink-0 text-[#D92429]" />
          <div>
            <h3 className="text-base font-medium text-[#141414]">
              Quy định kỹ thuật: khoảng cách tối thiểu 30cm
            </h3>
            <p className="mt-1 max-w-[700px] text-base text-[#141414]">
              Phải duy trì khoảng cách tối thiểu 30cm giữa đỉnh hàng hóa và trần container. Than củi
              là hàng nguy hiểm Class 4.2 (UN1361), nhóm chất có khả năng tự bốc cháy, nên tiếp xúc
              nhiệt cao ở nóc container trong hành trình biển là rủi ro thật, không phải yêu cầu hình
              thức.
            </p>
            <Link
              href="#giai-phap"
              className="mt-4 inline-block rounded-[5px] bg-[#18488B] px-4 py-[7px] text-base text-white hover:bg-[#2E5EA1]"
            >
              Xem giải pháp
            </Link>
          </div>
        </div>
        <div className="shrink-0">
          <ClearanceDiagram />
        </div>
      </div>
    </div>
  );
}
