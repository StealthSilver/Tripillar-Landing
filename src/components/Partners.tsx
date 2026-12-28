import { SITE, partners } from "@/lib/site";

export function Partners() {
  return (
    <section id="partners" className="bg-sky py-20 lg:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display max-w-[14ch]">Colleges we train with</h2>
          <a href={`${SITE}/gallery`} className="link">
            See all academic partners
          </a>
        </div>
        <ul className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-12 sm:gap-x-8">
          {partners.map((name) => (
            <li
              key={name}
              className="flex items-center border-b border-line pt-4 pb-3 text-[1.375rem] leading-tight font-medium tracking-tight text-balance lg:min-h-24 lg:text-2xl lg:leading-tight"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
