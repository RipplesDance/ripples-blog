import SliderBar from "../components/playlist/SliderBar";
import Songlist from "../components/playlist/Songlist";
import Playlist from "../components/playlist/Playlist";
import PlayInfo from "../components/playlist/PlayInfo";
import PlayButton from "../components/playlist/PlayButton";

export default function PlaylistPage() {
  return (
    <section>
      <div className="bg-white shadow-sm items-start">
        <PlayInfo></PlayInfo>
        <PlayButton></PlayButton>
        <SliderBar />
        <Playlist></Playlist>
        <Songlist></Songlist>
      </div>
    </section>
  );
}
