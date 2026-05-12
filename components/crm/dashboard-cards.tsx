const cards = [
  { label: "Offene Anfragen", value: "26", delta: "+4 diese Woche" },
  { label: "Angebote in Arbeit", value: "9", delta: "2 heute fällig" },
  { label: "Gewonnene Deals", value: "5", delta: "+12% zum Vormonat" },
  { label: "Kritische Follow-ups", value: "3", delta: "Sofort prüfen" },
];

export function DashboardCards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">{card.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{card.value}</p>
          <p className="mt-1 text-xs text-slate-500">{card.delta}</p>
        </article>
      ))}
    </section>
  );
}
