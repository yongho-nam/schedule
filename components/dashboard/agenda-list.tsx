import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ScheduleCategory, ScheduleItem } from "@/lib/schedule-data";
import {
  categoryBadgeClasses,
  categoryLabels,
  getDateLabel,
  type ScheduleFilters,
} from "@/lib/schedule-utils";
import { cn } from "@/lib/utils";

type AgendaListProps = {
  departments: string[];
  filters: ScheduleFilters;
  schedules: ScheduleItem[];
  onFiltersChange: (filters: ScheduleFilters) => void;
  onSelectDate: (date: string) => void;
};

const categoryOptions: Array<{
  label: string;
  value: "all" | ScheduleCategory;
}> = [
  { label: "전체 유형", value: "all" },
  { label: "업무", value: "work" },
  { label: "공휴일", value: "holiday" },
  { label: "개인", value: "personal" },
];

export function AgendaList({
  departments,
  filters,
  schedules,
  onFiltersChange,
  onSelectDate,
}: AgendaListProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <CardDescription>전체 일정</CardDescription>
            <CardTitle className="mt-1 text-2xl">
              검색과 필터로 빠르게 찾기
            </CardTitle>
          </div>
          <Badge className="w-fit border-slate-200 bg-slate-50 text-slate-600">
            필터 결과 {schedules.length}건
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_160px_auto]">
          <Input
            aria-label="일정 검색"
            onChange={(event) =>
              onFiltersChange({ ...filters, search: event.target.value })
            }
            placeholder="일정명, 부서, 비고 검색"
            value={filters.search}
          />
          <Select
            aria-label="담당 부서 필터"
            onChange={(event) =>
              onFiltersChange({ ...filters, department: event.target.value })
            }
            value={filters.department}
          >
            <option value="all">전체 부서</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </Select>
          <Select
            aria-label="일정 유형 필터"
            onChange={(event) =>
              onFiltersChange({
                ...filters,
                category: event.target.value as ScheduleFilters["category"],
              })
            }
            value={filters.category}
          >
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button
            className={cn(
              "whitespace-nowrap",
              filters.allDayOnly && "bg-slate-950 text-white hover:bg-slate-800",
            )}
            onClick={() =>
              onFiltersChange({
                ...filters,
                allDayOnly: !filters.allDayOnly,
              })
            }
            variant={filters.allDayOnly ? "default" : "outline"}
          >
            종일만 보기
          </Button>
        </div>

        <div className="mt-5 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200">
          {schedules.length === 0 ? (
            <div className="bg-white p-6 text-center text-sm text-slate-500">
              조건에 맞는 일정이 없습니다.
            </div>
          ) : (
            schedules.map((schedule) => (
              <button
                className="grid w-full gap-3 bg-white p-4 text-left transition hover:bg-slate-50 md:grid-cols-[120px_1fr_150px]"
                key={schedule.id}
                onClick={() => onSelectDate(schedule.date)}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    {getDateLabel(schedule.date)}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {schedule.time}
                  </p>
                </div>
                <div>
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
                      {schedule.department}
                    </Badge>
                  </div>
                  <p className="mt-2 font-semibold text-slate-950">
                    {schedule.title}
                  </p>
                  {schedule.note ? (
                    <p className="mt-1 text-sm text-slate-500">
                      {schedule.note}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center justify-start md:justify-end">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    날짜 선택
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
