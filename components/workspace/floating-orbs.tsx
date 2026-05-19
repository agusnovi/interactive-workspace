export function FloatingOrbs() {
  return (
    <>
      <div
        className="
          absolute
          left-[-250px]
          top-[-250px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-cyan-500/20
          blur-[140px]
        "
      />

      <div
        className="
          absolute
          bottom-[-250px]
          right-[-250px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-blue-500/20
          blur-[140px]
        "
      />
    </>
  );
}
