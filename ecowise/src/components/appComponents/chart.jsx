import { TrendingDown, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../../../components/ui/chart";
import { formatKg, monthLabel } from "../../lib/impact";

const chartConfig = {
  carbonKg: {
    label: "CO2e (kg)",
    color: "#22c55e",
  },
};

// Eco-friendly green gradient scale, oldest -> newest month
const BAR_COLORS = [
  "#86efac",
  "#4ade80",
  "#34d399",
  "#22c55e",
  "#10b981",
  "#059669",
];

// Compares the current month with the previous one; lower footprint is better
function Trend({ monthly }) {
  const current = monthly.at(-1)?.carbonKg ?? 0;
  const previous = monthly.at(-2)?.carbonKg ?? 0;

  if (previous === 0) {
    return (
      <p className="text-slate-500 text-[0.7rem] sm:text-sm">
        {current > 0
          ? `${formatKg(current)} kg CO2e scanned this month.`
          : "Scan products to start tracking your monthly footprint."}
      </p>
    );
  }

  const change = ((current - previous) / previous) * 100;
  const isLower = change <= 0;
  const Icon = isLower ? TrendingDown : TrendingUp;

  return (
    <div
      className={`flex gap-2 leading-none font-medium text-[0.7rem] sm:text-xl ${isLower ? "text-emerald-600" : "text-red-600"}`}
    >
      {Math.abs(change).toFixed(1)}% {isLower ? "lower" : "higher"} than last
      month
      <Icon className="h-4 w-4" />
    </div>
  );
}

export default function ChartBar({ monthly = [] }) {
  return (
    <Card className="flex-1">
      <CardHeader>
        <CardTitle className="text-[0.9rem] text-black sm:text-xl xl:text-2xl">
          Monthly Carbon Footprint
        </CardTitle>
        <CardDescription className="text-[0.6rem] sm:text-sm xl:text-sm">
          Total CO2e of the products you scanned each month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={monthly}>
            <CartesianGrid
              vertical={false}
              stroke="#d1fae5"
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={monthLabel}
              stroke="#16a34a"
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              stroke="#16a34a"
              fontSize={12}
            />
            <ChartTooltip
              cursor={{ fill: "#bbf7d0", opacity: 0.3 }}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) =>
                    payload?.[0] ? monthLabel(payload[0].payload.month) : ""
                  }
                />
              }
            />
            <Bar dataKey="carbonKg" radius={8}>
              {monthly.map((entry, index) => (
                <Cell
                  key={entry.month}
                  fill={BAR_COLORS[index % BAR_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <Trend monthly={monthly} />
      </CardFooter>
    </Card>
  );
}
