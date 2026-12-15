import Image from 'next/image';

export default function StoryOfFlavorcraft() {
  return (
    <section className="bg-black px-[24px] pt-[28px] pb-[34px] md:px-6 md:py-[120px]">
      <div className="mx-auto grid max-w-[1257px] grid-cols-1 md:grid-cols-2 md:items-center md:gap-x-[49px]">
        <div className="pb-4 text-center md:col-start-1 md:row-start-1 md:self-end md:text-left">
          <p className="text-primary">ABOUT US</p>
          <h2 className="text-4xl text-white">Story of FlavorCraft</h2>
        </div>
        <Image
          src="/about_us_img_resized.webp"
          alt="Bowls of Indian food on a table"
          width={600}
          height={450}
          className="h-auto w-full md:col-start-2 md:row-span-2 md:row-start-1"
        />
        <div className="text-about space-y-6 py-4 md:col-start-1 md:row-start-2 md:self-start md:pt-0">
          <p>
            At FlavorCraft, we believe cooking should be{' '}
            <span className="text-primary">enjoyable</span> and{' '}
            <span className="text-primary">accessible</span> to everyone.
            Whether you're a passionate home cook or simply looking for
            inspiration for tonight's dinner, we're here to make everyday
            cooking easier.
          </p>
          <p>
            Discover new flavours, find recipes that suit your lifestyle and
            make the most of the ingredients you already have. Our mission is to{' '}
            <span className="text-primary">reduce waste</span>!{' '}
          </p>
          <p>
            From quick weekday meals to something special for the weekend,
            FlavorCraft helps you spend less time searching and{' '}
            <span className="text-primary">more time enjoying good food</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
