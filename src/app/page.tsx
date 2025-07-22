"use client";

import { Formula } from "@/components/formula";
import { MatchDataTabs } from "@/components/match-data-tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { calculatePoints, MatchData } from "@/lib/points";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Twemoji from "react-twemoji";

const defaults: MatchData = {
  barriersRemoved: 0,
  bioUnits1: 0,
  botsHanging: 0,
  bioUnits2: 0,
  bioUnits3: 0,
  coopertitionBonus: 0,
  hangLevels: [0, 0, 0],
};

export default function Home() {
  const [matchData, setMatchData] = useState<MatchData>(defaults);
  const [points, setPoints] = useState<number>();

  useEffect(() => {
    console.log(matchData);
  }, [matchData]);

  return (
    <div className="min-h-screen w-full py-8 flex items-center flex-col gap-2">
      <div className="flex gap-8 mb-5 w-full justify-center">
        <Link href="https://first.global" target="_blank">
          <Image
            src="/first_global.png"
            height={800}
            width={800}
            className="size-32 invert brightness-10 hover:scale-110 transition-all"
            alt="First Global"
          />
        </Link>
      </div>
      <h1 className="text-4xl font-semibold mb-2 w-full text-center">
        Eco-Equilibrium Score Calculator
      </h1>
      <Accordion
        type="single"
        collapsible
        className="w-[600px] max-w-[96%] border px-5 mb-3"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Points Breakdown</AccordionTrigger>
          <AccordionContent>
            <b>Barrier Points</b> – 1 point for each large white BARRIER moved
            from an ECOSYSTEM into a MITIGATOR.
            <br />
            <br />
            <b>Biodiversity Points</b> – 1 point for each BIODIVERSITY UNIT
            placed in an ECOSYSTEM. These are multiplied by the{" "}
            <b>Distribution Factor</b>.
            <br />
            <br />
            <b>Distribution Factor</b> – Rewards even distribution across the
            three ECOSYSTEMS:
            <ul className="list-disc ml-5 mt-1">
              <li>
                <b>σ ≤ 1</b>: ×1.0
              </li>
              <li>
                <b>1 &lt; σ &lt; 10</b>: ×0.6
              </li>
              <li>
                <b>σ ≥ 10</b> or a BARRIER remains in any ECOSYSTEM: ×0.5
              </li>
            </ul>
            <br />
            <b>Protection Multiplier</b> – Applied to the total of Barrier +
            Biodiversity Points. Each robot earns based on how high it climbs:
            <ul className="list-disc ml-5 mt-1">
              <li>Level 0: 0.000 (no contact)</li>
              <li>Level 1: 0.125 (touching ROPE only)</li>
              <li>Level 2: 0.250 (hanging, not touching ground)</li>
              <li>Level 3: 0.375 (above lower strut – 44cm)</li>
              <li>Level 4: 0.500 (above upper strut – 88cm)</li>
            </ul>
            <br />
            <b>Coopertition Bonus</b> – +15 points if 5 robots hang; +30 points
            if all 6 robots hang.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className="w-full text-center">The formula is defined as follows:</p>
      <Formula />
      <MatchDataTabs matchData={matchData} setMatchData={setMatchData} />
      <div className="flex gap-5 w-full justify-center">
        <Button
          onClick={() => setPoints(calculatePoints(matchData))}
          className="mt-5"
        >
          Calculate
        </Button>
        <Button
          variant="secondary"
          className="mt-5"
          onClick={() => setMatchData(defaults)}
        >
          Reset
        </Button>
      </div>
      <h2 className="text-2xl mt-4 w-full text-center">
        <span className="border border-muted bg-gray-950 p-3 font-mono text-xl">
          {points !== undefined ? Math.round(points) : "N/A"}
        </span>{" "}
        Points
      </h2>
      <Twemoji
        options={{ className: "inline h-[1.5em] w-[1.5em] align-middle" }}
        noWrapper={true}
      >
        <p className="fixed bottom-2 right-2 text-gray-500">
          by M. Williams of Team Jamaica 🇯🇲
        </p>
      </Twemoji>
    </div>
  );
}
