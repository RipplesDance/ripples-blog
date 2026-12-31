import { ListMusic, SkipBack, Play, SkipForward, Volume2 } from "lucide-react";
import SliderBar from "../components/playlist/SliderBar";

export default function PlaylistPage() {
  const buttonCSS =
    " h-10 w-10 flex items-center justify-center border border-neutral-200 rounded-full text-neutral-800 bg-neutral-100 cursor-pointer hover:shadow-xl hover:scale-105 hover:text-(--light-pink) hover:border-(--light-pink) transition-all duration-200";
  return (
    <section>
      <div className="bg-white shadow-sm items-start">
        <div className="py-2 px-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden aspect-square shrink-0 w-full rounded-lg">
              <img
                src="public/images/home/avatar-forest.jpg"
                alt="cover alt"
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex-1">
              <h2>歌名</h2>
              <h3>作曲</h3>
              <h3>歌词</h3>
            </div>
          </div>
        </div>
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
        <SliderBar />
        <div className="w-full flex gap-5 px-4 py-4 overflow-auto">
          <button className="px-4 py-2 rounded-full bg-(--light-pink)/10 text-(--pink)">
            歌单
          </button>
          <button>歌单</button>
          <button>歌单</button>
          <button>歌单</button>
        </div>
        <div className="flex flex-col items-start">
          <button className="w-full">
            <span>1</span>
            <span className="flex-1">歌1</span>
            <span className="max-w-30">作家</span>
          </button>
          <button>歌2</button>
          <button>歌3</button>
          <button>歌4</button>
          <button>歌5</button>
          <button>歌6</button>
        </div>
      </div>
    </section>
  );
}
