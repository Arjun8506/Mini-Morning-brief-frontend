"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  addToWatchlist,
  getInstruments,
  getWatchlist,
  removeFromWatchlist,
} from "@/redux/slices/stockSlice";
import type { AppDispatch, RootState } from "@/redux/store";

export default function WatchlistPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { instruments, watchlist } = useSelector((state: RootState) => state.stocks);
  const watched = new Set(watchlist.map((stock) => stock.symbol));

  useEffect(() => {
    dispatch(getInstruments());
    dispatch(getWatchlist());
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Your watchlist</h1>
        <p className="text-sm text-muted-foreground">
          Pick the stocks you follow, then{" "}
          <Link href="/brief" className="underline">
            see your brief
          </Link>
          .
        </p>
      </div>

      <div className="space-y-2">
        {instruments.map((stock) => (
          <Card key={stock.symbol}>
            <CardContent className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{stock.name}</p>
                <p className="text-sm text-muted-foreground">
                  {stock.symbol} · {stock.sector}
                </p>
              </div>
              {watched.has(stock.symbol) ? (
                <Button variant="outline" size="sm" onClick={() => dispatch(removeFromWatchlist(stock.symbol))}>
                  Remove
                </Button>
              ) : (
                <Button size="sm" onClick={() => dispatch(addToWatchlist(stock.symbol))}>
                  Add
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
