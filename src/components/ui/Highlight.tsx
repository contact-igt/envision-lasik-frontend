export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-[800] text-[#c8e830] text-sm md:text-[1.2rem] bg-[#3b7dba] px-3.5 py-1.5 md:px-5 md:py-2.5 rounded-lg inline-block my-2 align-middle shadow-sm">
      {children}
    </span>
  );
}
