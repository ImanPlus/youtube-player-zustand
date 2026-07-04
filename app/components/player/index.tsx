import Display from "./display";
import PlayerButtons from "./player-buttons";
import { Seek } from "./seek";

export default function PlayerPage() {
  return (
    <div className="container mx-auto w-[60%] flex flex-col justify-center items-center border border-gray-600 m-10 p-5 gap-5">
      <Display />
      <Seek />
      <PlayerButtons />
    </div>
  );
}
