import Link from "next/link";

const CARDS = [
  {
    icon: "/images/icons/lifebuoy.svg",
    title: "How to get started",
    body: "Whether you need to find prices, place a booking, submit documents, or track your cargo, our step-by-step guides will help you find your way around.",
    linkText: "Get started",
    href: "/support/get-started",
  },
  {
    icon: "/images/icons/user-plus-circle.svg",
    title: "Ready to book?",
    body: "Sign up to book, manage and pay your shipments online, and access a suite of products and services designed to simplify your supply chain.",
    linkText: "Register now",
    href: "/portaluser/register/",
  },
  {
    icon: "/images/icons/medal.svg",
    title: "Become a logistics expert",
    body: "Discover insights, introductory videos, explanatory articles and gain the confidence you need to optimise your supply chain.",
    linkText: "View all explainers",
    href: "/logistics-explained",
  },
];

export function ActionCards() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 pb-9">
      <div className="flex flex-col md:flex-row gap-4">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="flex-1 rounded-lg border border-[#dbdbdb] bg-white p-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.icon} alt="" width={48} height={48} className="h-12 w-12" />
            <h3 className="mt-3 text-xl text-[#141414]">{card.title}</h3>
            <p className="mt-2 text-base text-[#141414]">{card.body}</p>
            <Link
              href={card.href}
              className="mt-4 inline-block rounded-[5px] bg-[#141414] px-4 py-[7px] text-base text-white hover:bg-[#2a2a2a]"
            >
              {card.linkText}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
