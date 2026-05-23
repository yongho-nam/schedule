import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ScheduleItem } from "@/lib/schedule-data";
import {
  categoryBadgeClasses,
  categoryLabels,
  getDateLabel,
  isAllDay,
  sortSchedules,
} from "@/lib/schedule-utils";
import { cn } from "@/lib/utils";

type DayDetailProps = {
  selectedDate: string;
  schedules: ScheduleItem[];
};

export function DayDetail({ selectedDate, schedules }: DayDetailProps) {
  const sortedSchedules = sortSchedules(schedules);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardDescription>선택 날짜</CardDescription>
            <CardTitle className="mt-1 text-2xl">
              {getDateLabel(selectedDate)}
            </CardTitle>
          </div>
          <Badge className="border-slate-200 bg-slate-50 text-slate-600">
            {sortedSchedules.length}건
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {sortedSchedules.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            등록된 일정이 없습니다. 달력에서 일정이 있는 날짜를 선택해 보세요.
          </div>
        ) : (
          <div className="space-y-3">
            {sortedSchedules.map((schedule) => (
              <article
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                key={schedule.id}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    className={cn(
                      "font-semibold",
                      categoryBadgeClasses[schedule.category],
                    )}
                  >
                    {categoryLabels[schedule.category]}
                  </Badge>
                  <Badge className="border-slate-200 bg-slate-50 text-slate-600">
                    {isAllDay(schedule) ? "종일" : schedule.time}
                  </Badge>
                  <span className="text-xs font-medium text-slate-400">
                    {schedule.department}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold leading-6 text-slate-950">
                  {schedule.title}
                </h4>
                {schedule.note ? (
                  <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
                    {schedule.note}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
