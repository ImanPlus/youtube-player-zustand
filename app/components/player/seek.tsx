import { usePlayerContext } from "~/stores/player";
import { Slider } from "../ui/slider";

export function Seek() {
const seek = usePlayerContext((state) => state.seek);
const setSeek = usePlayerContext((state) => state.setSeek);

  return (
    <Slider
      defaultValue={[75]}
      max={100}
      step={1}
      className="mx-auto w-full"
    />
  );
}
