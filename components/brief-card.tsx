import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent, formatRupees } from "@/lib/format";
import type { Flag, StockBrief } from "@/redux/slices/briefSlice";

const FLAG_COLORS: Record<Flag["level"], string> = {
  critical: "bg-red-100 text-red-800 border-red-300",
  caution: "bg-amber-100 text-amber-800 border-amber-300",
  info: "bg-blue-100 text-blue-800 border-blue-300",
};

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

export function BriefCard({ brief }: { brief: StockBrief }) {
  const hasFacts = brief.status === "ok";
  const change = brief.dayChangePct ?? 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-baseline justify-between gap-2">
          <span>{brief.symbol}</span>
          <span className="text-sm font-normal text-muted-foreground">
            {brief.name} · {brief.sector}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {brief.status === "not_enough_history" && (
          <p className="font-medium text-muted-foreground">Not enough history</p>
        )}

        {hasFacts && (
          <>
            <div className="flex flex-wrap gap-2">
              {brief.flags.length === 0 && <span className="text-sm text-muted-foreground">No flags</span>}
              {brief.flags.map((flag) => (
                <span
                  key={flag.name}
                  className={`rounded-full border px-2 py-0.5 text-xs font-medium ${FLAG_COLORS[flag.level]}`}
                >
                  {flag.name}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <Fact label="Close" value={formatRupees(brief.close!)} />
              <div>
                <p className="text-xs text-muted-foreground">Day change</p>
                <p className={`font-medium ${change > 0 ? "text-green-700" : change < 0 ? "text-red-700" : ""}`}>
                  {formatPercent(change)}
                </p>
              </div>
              <Fact label="Volume ratio" value={`${brief.volumeRatio!.toFixed(1)}x`} />
              <Fact label="20-day high" value={formatRupees(brief.high20!)} />
              <Fact label="20-day low" value={formatRupees(brief.low20!)} />
            </div>
          </>
        )}

        <p className="text-sm">{brief.sentence}</p>
      </CardContent>
    </Card>
  );
}
