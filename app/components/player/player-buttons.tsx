import { Button } from "../ui/button";
import {
  StepForwardIcon,
  StepBackIcon,
  Volume2Icon,
  MaximizeIcon,
  SettingsIcon,
  VolumeXIcon,
  ShrinkIcon,
} from "lucide-react";
import { Slider } from "../ui/slider";
import { usePlayerContext } from "~/stores/player";

export default function PlayerButtons() {
  const volume = usePlayerContext((state) => state.volume);
  const setVolume = usePlayerContext((state) => state.setVolume);
  const previous = usePlayerContext((state) => state.previous);
  const setPrevious = usePlayerContext((state) => state.setPrevious);
  const next = usePlayerContext((state) => state.next);
  const setNext = usePlayerContext((state) => state.setNext);
  const mute = usePlayerContext((state) => state.mute);
  const setMute = usePlayerContext((state) => state.setMute);
  const fullScreen = usePlayerContext((state) => state.fullScreen);
  const setFullScreen = usePlayerContext((state) => state.setFullScreen);

  console.log("Current Mute Status:", mute);

  return (
    <div className="flex justify-between items-center w-full">
      <div className="space-x-2">
        <Button className="bg-gray-900 text-white" variant="outline" size="lg">
          <StepBackIcon />
        </Button>

        <Button className="bg-gray-900 text-white" variant="outline" size="lg">
          <StepForwardIcon />
        </Button>
      </div>
      <div className="flex justify-between items-center w-[60%] lg:w-1/3 gap-9 ">
        {/* Volume */}
        <div className="flex justify-between items-center w-1/2 gap-1 ">
          <Button
            className="bg-gray-900 text-white"
            variant="outline"
            size="lg"
            onClick={() => setMute(!mute)}
          >
            {mute ? <VolumeXIcon /> : <Volume2Icon />}
          </Button>
          <Slider
            value={[volume]}
            onValueChange={(value) => {
              setVolume((value as number[])[0]);
            }}
            max={100}
            step={1}
            className="w-[70%]"
          />
        </div>

        <div className="inline-flex space-x-2">
          <Button
            className="bg-gray-900 text-white"
            variant="outline"
            size="lg"
            onClick={() => setFullScreen(!fullScreen)}
          >
            {fullScreen ? <ShrinkIcon /> : <MaximizeIcon />}
          </Button>
          <Button
            className="bg-gray-900 text-white"
            variant="outline"
            size="lg"
          >
            <SettingsIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
