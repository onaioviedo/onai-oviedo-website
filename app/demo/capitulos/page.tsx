import Chapters from "./Chapters";
import DemoBar from "../DemoBar";

export default function Page() {
  return (
    <>
      <DemoBar current="capitulos" dark />
      <Chapters />
    </>
  );
}
