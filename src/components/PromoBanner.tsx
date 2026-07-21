import Link from "next/link";

interface PromoBannerProps {
  title: string;
  body: string;
  linkText: string;
  href: string;
  image: string;
  imageAlt: string;
}

export function PromoBanner({ title, body, linkText, href, image, imageAlt }: PromoBannerProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-9">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            {title}
          </h2>
          <p className="mt-4 max-w-[500px] text-base text-[#141414]">{body}</p>
          <Link
            href={href}
            className="mt-6 inline-block rounded-[5px] bg-[#141414] px-4 py-[7px] text-base text-white hover:bg-[#2a2a2a]"
          >
            {linkText}
          </Link>
        </div>
        <div className="flex-1 w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={imageAlt} className="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  );
}
