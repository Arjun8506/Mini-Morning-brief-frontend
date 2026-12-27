"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BriefCard } from "@/components/brief-card";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/format";
import { getBrief } from "@/redux/slices/briefSlice";
import type { AppDispatch, RootState } from "@/redux/store";

export default function BriefPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { date, briefs, isLoading } = useSelector((state: RootState) => state.brief);

  useEffect(() => {
    dispatch(getBrief()); // no date = latest day in the data
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Morning brief</h1>
          {date && <p className="text-sm text-muted-foreground">Data as of {formatDate(date)}</p>}
        </div>
        <Input
          type="date"
          aria-label="Brief date"
          className="w-auto"
          value={date ?? ""}
          onChange={(event) => dispatch(getBrief(event.target.value || undefined))}
        />
      </div>

      {isLoading && <p className="text-muted-foreground">Loading...</p>}

      {!isLoading && date && briefs.length === 0 && (
        <p className="text-muted-foreground">
          Your watchlist is empty.{" "}
          <Link href="/watchlist" className="underline">
            Add some stocks
          </Link>{" "}
          to see their brief.
        </p>
      )}

      <div className="grid gap-4">
        {briefs.map((brief) => (
          <BriefCard key={brief.symbol} brief={brief} />
        ))}
      </div>
    </div>
  );
}
