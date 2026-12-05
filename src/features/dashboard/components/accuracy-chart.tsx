"use client"
import Link from "next/link"
import {
  Pie,
  PieChart,
  Cell,
} from "recharts"

import {
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart"

interface AccuracyChartProps {
  right: number
  wrong: number
  skipped: number
}

const chartConfig = {
  right: {
    label: "Right",
    color: "#22C55E",
  },
  wrong: {
    label: "Wrong",
    color: "#EF4444",
  },
  skipped: {
    label: "Skipped",
    color: "#F59E0B",
  },
} satisfies ChartConfig

export function AccuracyChart({
  right,
  wrong,
  skipped,
}: AccuracyChartProps) {

  const accuracy =
    right + wrong > 0
      ? Math.round((right / (right + wrong)) * 100)
      : 0

  const chartData = [
    { name: "right", value: right, fill: "#22C55E" },
    { name: "wrong", value: wrong, fill: "#EF4444" },
    { name: "skipped", value: skipped, fill: "#F59E0B" },
  ]

  return (
    <div>
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-40"
      >
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={48}
            outerRadius={68}
            paddingAngle={3}
            cornerRadius={6}
            strokeWidth={0}
            isAnimationActive
          >
            {chartData.map((item) => (
              <Cell
                key={item.name}
                fill={item.fill}
              />
            ))}
          </Pie>

          <text
            x="50%"
            y="47%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground"
            fontSize={26}
            fontWeight={700}
          >
            {accuracy}%
          </text>

          <text
            x="50%"
            y="59%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-muted-foreground"
            fontSize={10}
          >
            Accuracy
          </text>
        </PieChart>
      </ChartContainer>

      <div className="mt-2 flex items-center justify-center gap-5 md:gap-3 text-xs text-muted-foreground">
        {
          chartData.map((item) => (
            <div key={item.name} className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
              {item.value} {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </div>
          ))
        }
       </div>
        <Link href="/mock-test" className="mt-2 block text-center text-xs font-medium text-primary hover:underline">
      Practice more...
      </Link>

    </div>
  )
}
