import Link from "next/link";

interface PromoProps {
  id?: string;
  title: string;
  body: string;
  linkText: string;
  href: string;
  image: string;
  imageAlt: string;
}

export function Promo({ id, title, body, linkText, href, image, imageAlt }: PromoProps) {
  return (
    <div id={id} className="mx-auto max-w-[1440px] px-6 md:px-8 py-9">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            {title}
          </h2>
          <p className="mt-4 max-w-[500px] text-base text-[#141414]">{body}</p>
          <Link
            href={href}
            className="mt-6 inline-block rounded-[5px] bg-[#18488B] px-4 py-[7px] text-base text-white hover:bg-[#2E5EA1]"
          >
            {linkText}
          </Link>
        </div>
        <div className="flex-1 w-full aspect-[4/3] overflow-hidden rounded-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
