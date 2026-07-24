import Steve from "./Steve";

// Fixed foreground: a grass+dirt floor spanning the viewport bottom, the
// controllable Steve, and a small control hint. The floor is pointer-events
// none so it never blocks scrolling or clicks; Steve is keyboard-driven.
export default function Overworld() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 select-none">
      {/* control hint */}
      <div className="mx-auto mb-2 flex max-w-4xl justify-center px-6">
        <span className="mc-sign px-3 py-1 font-body text-base">
          ◄ ► or A/D to walk · Space to jump
        </span>
      </div>

      {/* Steve stands on the grass */}
      <div className="relative h-0">
        <Steve />
      </div>

      {/* Grass block floor */}
      <div className="relative">
        {/* grass top */}
        <div
          className="h-3 w-full"
          style={{
            backgroundColor: "#6aab3d",
            backgroundImage:
              "repeating-linear-gradient(90deg,#6aab3d 0 8px,#5f9e34 8px 16px)",
            boxShadow: "inset 0 4px 0 0 #83c452",
          }}
        />
        {/* dirt body */}
        <div
          className="h-[52px] w-full"
          style={{
            backgroundColor: "#7c5a3c",
            backgroundImage:
              "repeating-linear-gradient(90deg,#7c5a3c 0 16px,#6f5033 16px 32px),repeating-linear-gradient(180deg,#7c5a3c 0 16px,#734f30 16px 17px)",
          }}
        />
      </div>
    </div>
  );
}
