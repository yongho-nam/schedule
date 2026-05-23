import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ScheduleItem } from "@/lib/schedule-data";
import { getWeeklyDensity } from "@/lib/schedule-utils";

type InsightPanelProps = {
  schedules: ScheduleItem[];
  departmentCounts: Record<string, number>;
};

export function InsightPanel({
  schedules,
  departmentCounts,
}: InsightPanelProps) {
  const weeklyDensity = getWeeklyDensity(schedules);
  const maxWeeklyCount = Math.max(...weeklyDensity.map((item) => item.count));
  const topDepartments = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardDescription>월간 인사이트</CardDescription>
        <CardTitle className="mt-1 text-2xl">밀도와 담당 분포</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-950">
              주차별 일정 밀도
            </h3>
            <Badge className="border-slate-200 bg-slate-50 text-slate-600">
              최대 {maxWeeklyCount}건
            </Badge>
          </div>
          <div className="mt-4 space-y-3">
            {weeklyDensity.map((item) => (
              <div className="grid grid-cols-[56px_1fr_36px] items-center gap-3" key={item.week}>
                <span className="text-sm font-medium text-slate-500">
                  {item.week}
                </span>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-950"
                    style={{
                      width: `${Math.max(
                        (item.count / maxWeeklyCount) * 100,
                        item.count === 0 ? 0 : 8,
                      )}%`,
                    }}
                  />
                </div>
                <span className="text-right text-sm font-semibold text-slate-700">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-950">
              담당 부서 Top 5
            </h3>
            <Badge className="border-slate-200 bg-slate-50 text-slate-600">
              부서별
            </Badge>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {topDepartments.map(([department, count]) => (
              <span
                className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm"
                key={department}
              >
                {department}
                <span className="ml-2 text-slate-400">{count}건</span>
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
