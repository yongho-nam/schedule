import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ScheduleItem } from "@/lib/schedule-data";
import {
  categoryBadgeClasses,
  categoryLabels,
  type CalendarDay,
} from "@/lib/schedule-utils";
import { cn } from "@/lib/utils";

const weekDays = ["월", "화", "수", "목", "금", "토", "일"];

type MonthCalendarProps = {
  days: CalendarDay[];
  schedulesByDate: Record<string, ScheduleItem[]>;
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

export function MonthCalendar({
  days,
  schedulesByDate,
  selectedDate,
  onSelectDate,
}: MonthCalendarProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-slate-100">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">월간 보기</p>
            <CardTitle className="mt-1 text-2xl">2025년 12월</CardTitle>
          </div>
          <Badge className="border-slate-200 bg-slate-50 text-slate-600">
            월요일 시작
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70">
          {weekDays.map((day) => (
            <div
              className="px-2 py-3 text-center text-xs font-semibold text-slate-500"
              key={day}
            >
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((day) => {
            const daySchedules = schedulesByDate[day.date] ?? [];
            const isSelected = selectedDate === day.date;
            const hasHoliday = daySchedules.some(
              (schedule) => schedule.category === "holiday",
            );

            return (
              <button
                className={cn(
                  "min-h-28 border-b border-r border-slate-100 p-2 text-left transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400",
                  !day.isCurrentMonth && "bg-slate-50/70 text-slate-300",
                  isSelected && "bg-slate-950 text-white hover:bg-slate-900",
                  hasHoliday && !isSelected && "bg-rose-50/70",
                )}
                key={day.date}
                onClick={() => day.isCurrentMonth && onSelectDate(day.date)}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "text-sm font-semibold",
                      !day.isCurrentMonth && "text-slate-300",
                    )}
                  >
                    {day.day}
                  </span>
                  {daySchedules.length > 0 ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-slate-900 text-white",
                      )}
                    >
                      {daySchedules.length}
                    </span>
                  ) : null}
                </div>
                <div className="mt-2 flex flex-col gap-1">
                  {daySchedules.slice(0, 2).map((schedule) => (
                    <span
                      className={cn(
                        "truncate rounded-full border px-2 py-1 text-[11px] font-medium",
                        isSelected
                          ? "border-white/20 bg-white/10 text-white"
                          : categoryBadgeClasses[schedule.category],
                      )}
                      key={schedule.id}
                      title={schedule.title}
                    >
                      {schedule.time} · {categoryLabels[schedule.category]}
                    </span>
                  ))}
                  {daySchedules.length > 2 ? (
                    <span
                      className={cn(
                        "px-2 text-[11px] font-medium",
                        isSelected ? "text-white/70" : "text-slate-400",
                      )}
                    >
                      +{daySchedules.length - 2}건 더보기
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
