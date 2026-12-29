export function Screen({ save, open }) {
  return (
    <main style={{ paddingTop: 13, '--local': 'red', color: 'var(--foreground)' }}>
      <button onClick={() => save(1 > 0)} className="bg-purple-600 p-[13px] text-foreground">Save</button>
      <div onClick={() => open()}>Open</div>
      <Button className="h-[var(--radix-height)]">Fine</Button>
      <p className="text-[#ff0000]">Red</p> {/* ds-check-ignore */}
      <p style={{ color: 'var(--foregroud)' }}>Typo</p>
      <button className={cn(buttonVariants(), "w-[200px] -mt-[3px]")}>Styled by the system</button>
    </main>
  );
}
