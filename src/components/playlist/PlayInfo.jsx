export default function PlayInfo() {
  return (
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
  );
}
