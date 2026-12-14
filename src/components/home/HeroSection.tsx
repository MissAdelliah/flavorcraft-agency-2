import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-[500px] md:h-[700px]">
      <Image
        src="/hero_img_resized.webp"
        alt="Sandwich with ham, mozzarella, avocado, cherry tomatoes, egg and a drizzle of balsamico on a plate"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-scale-x-100 object-cover"
      ></Image>
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-black/30 md:bg-black/70 md:bg-none"></div>
      <div className="relative z-10 flex h-full flex-col items-center justify-end gap-4 p-6 pb-20 text-center md:items-start md:gap-9 md:p-20 md:pl-[111px] md:text-left">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          The art of <span className="text-primary">cooking</span>
        </h1>
        <p className="max-w-md text-white md:max-w-[545px]">
          Find your next favorite dish, explore new flavors and make the most of
          every ingredient.
        </p>
      </div>
    </section>
  );
}
