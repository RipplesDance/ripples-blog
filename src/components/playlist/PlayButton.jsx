import { ListMusic, SkipBack, Play, SkipForward, Volume2 } from "lucide-react";

export default function PlayButton() {
  const buttonCSS =
    " h-10 w-10 flex items-center justify-center border border-neutral-200 rounded-full text-neutral-800 bg-neutral-100 cursor-pointer hover:shadow-xl hover:scale-105 hover:text-(--light-pink) hover:border-(--light-pink) transition-all duration-200";

  return (
    <div className="flex justify-between">
      <div className="flex items-center justify-center gap-4 my-4 mx-4 ">
        <button className={buttonCSS}>
          <ListMusic className="h-4 w-4" />
        </button>
        <button className={buttonCSS}>
          <SkipBack className="h-4 w-4" />
        </button>
        <button className={buttonCSS}>
          <Play className="h-5 w-5 fill-current text-(--pink)" />
        </button>
        <button className={buttonCSS}>
          <SkipForward className="h-4 w-4" />
        </button>
      </div>
      <button className={`my-4 mx-4  ${buttonCSS}`}>
        <Volume2 />
      </button>
    </div>
  );
}
