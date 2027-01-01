export default function Songlist() {
  const mockSongs = [
    {
      id: 1,
      name: "歌1",
      artist: "作家",
    },
    {
      id: 2,
      name: "歌2",
      artist: "作家",
    },
    {
      id: 3,
      name: "歌3",
      artist: "作家",
    },
    {
      id: 4,
      name: "歌4",
      artist: "作家",
    },
    {
      id: 5,
      name: "歌5",
      artist: "作家",
    },
    {
      id: 6,
      name: "歌6",
      artist: "作家",
    },
  ];
  return (
    <div className="flex flex-col items-start">
      {mockSongs.map((song) => {
        return (
          <button className="flex w-full items-center gap-3 px-3 py-2 text-left cursor-pointer hover:bg-(--light-pink) hover:text-white">
            <span className="w-4">{song.id}</span>
            <span className="flex-1 shrink-0">{song.name}</span>
            <span className="max-w-30 shrink-0">{song.artist}</span>
          </button>
        );
      })}
    </div>
  );
}
