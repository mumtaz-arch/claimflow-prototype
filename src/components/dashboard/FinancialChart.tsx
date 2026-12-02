"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatIDR, formatIDRCompact } from "@/lib/formatters";

interface FinancialChartProps {
  submitted: number;
  approved: number;
  paid: number;
  unpaid: number;
}

export function FinancialChart({
  submitted,
  approved,
  paid,
  unpaid,
}: FinancialChartProps) {
  const data = [
    { name: "Diajukan", value: submitted, color: "#13263E" },
    { name: "Disetujui", value: approved, color: "#1E4E79" },
    { name: "Sudah Dibayar", value: paid, color: "#15803D" },
    { name: "Belum Dibayar", value: unpaid, color: "#B45309" },
  ];

  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 12, right: 12, left: 4, bottom: 4 }}
          barSize={44}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E7EE" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: "#526071" }}
            axisLine={{ stroke: "#E2E7EE" }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatIDRCompact(Number(v))}
            tick={{ fontSize: 11, fill: "#526071" }}
            axisLine={false}
            tickLine={false}
            width={78}
          />
          <Tooltip
            cursor={{ fill: "#F1F5F9" }}
            formatter={(value: number) => [formatIDR(value), "Nominal"]}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E7EE",
              borderRadius: "6px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
