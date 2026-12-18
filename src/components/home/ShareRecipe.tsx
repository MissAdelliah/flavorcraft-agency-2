export default function ShareRecipe() {
  return (
    <div className="bg-secondary flex flex-col items-center gap-4 px-4 py-8 text-center">
      <h2 className="text-primary text-3xl font-bold">Share your own recipe</h2>
      <p className="max-w-4xl text-[15px] text-black md:text-[20px]">
        Turn your kitchen creations into inspiration for others. Share your
        favourite recipes, discover new ideas and become part of the FlavorCraft
        community.
      </p>
      <button
        type="button"
        className="bg-primary focus-visible:outline-primary inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-3xl px-[18px] text-lg font-semibold text-black hover:bg-[#E85A14] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Share your recipe <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
