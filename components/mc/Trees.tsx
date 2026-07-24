import PixelTree from "./PixelTree";

// Trees flanking the content in the side gutters. Hidden on narrow screens
// where there is no room outside the content column.
export default function Trees() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 hidden xl:block">
      <div className="mx-auto max-w-[1600px]">
        <div className="absolute bottom-[72px] left-6">
          <PixelTree width={200} />
        </div>
        <div className="absolute bottom-[72px] left-40 opacity-90">
          <PixelTree width={130} />
        </div>
        <div className="absolute bottom-[72px] right-6 -scale-x-100">
          <PixelTree width={200} />
        </div>
        <div className="absolute bottom-[72px] right-40 opacity-90 -scale-x-100">
          <PixelTree width={130} />
        </div>
      </div>
    </div>
  );
}
