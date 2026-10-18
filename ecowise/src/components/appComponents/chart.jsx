import { TrendingUp } from "lucide-react";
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

export const description = "A bar chart";

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
 {month:"April" , desktop:200}
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#22c55e",
  },
};

// Eco-friendly green gradient scale, low -> high savings
const BAR_COLORS = [
  "#86efac",
  "#6ee7b7",
  "#4ade80",
  "#34d399",
  "#22c55e",
  "#10b981",
  "#16a34a",
  "#059669",
  "#15803d",
  "#047857",
  "#166534",
  "#065f46",
];

export default function ChartBar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[0.9rem] text-black sm:text-xl xl:text-2xl">Monthly Carbon Savings & Footprint</CardTitle>
        <CardDescription className="text-[0.6rem] sm:text-sm xl:text-xm ">
          Net CO2 emissions avoided vs. average consumption baseline
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <defs>
              <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                <stop offset="100%" stopColor="#059669" stopOpacity={0.85} />
              </linearGradient>
            </defs>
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
              tickFormatter={(value) => value.slice(0, 3)}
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
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="desktop" fill="url(#barFill)" radius={8}>
              {chartData.map((entry, index) => (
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
        <div className="flex gap-2 leading-none font-medium text-emerald-600 text-[0.7rem] sm:text-xl" >
          +16.4% higher conservation vs. previous half-year{" "}
          <TrendingUp className="h-4 w-4" />
        </div>
        {/* <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>*/}
      </CardFooter>
    </Card>
  );
}
