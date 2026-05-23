"use client";

import { useMemo, useState } from "react";

import { AgendaList } from "@/components/dashboard/agenda-list";
import { DayDetail } from "@/components/dashboard/day-detail";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { MonthCalendar } from "@/components/dashboard/month-calendar";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { Badge } from "@/components/ui/badge";
import { scheduleMonth, schedules } from "@/lib/schedule-data";
import {
  filterSchedules,
  getCalendarDays,
  getDepartments,
  getScheduleStats,
  groupSchedulesByDate,
  type ScheduleFilters,
} from "@/lib/schedule-utils";

export function ScheduleDashboard() {
  const [selectedDate, setSelectedDate] = useState("2025-12-01");
  const [filters, setFilters] = useState<ScheduleFilters>({
    search: "",
    department: "all",
    category: "all",
    allDayOnly: false,
  });

  const calendarDays = useMemo(
    () => getCalendarDays(scheduleMonth.year, scheduleMonth.month),
    [],
  );
  const schedulesByDate = useMemo(() => groupSchedulesByDate(schedules), []);
  const stats = useMemo(() => getScheduleStats(schedules), []);
  const departments = useMemo(() => getDepartments(schedules), []);
  const filteredSchedules = useMemo(
    () => filterSchedules(schedules, filters),
    [filters],
  );
  const selectedSchedules = schedulesByDate[selectedDate] ?? [];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_32rem),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm shadow-slate-200/70 backdrop-blur md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-slate-200 bg-slate-50 text-slate-600">
                  Google Sheets seed
                </Badge>
                <Badge className="border-indigo-200 bg-indigo-50 text-indigo-700">
                  일정 대시보드
                </Badge>
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                {scheduleMonth.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                월간 흐름을 먼저 보고, 날짜를 선택해 상세를 확인하고,
                검색과 필터로 필요한 일정을 빠르게 좁힐 수 있게 구성했습니다.
              </p>
            </div>
            <a
              className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              href={scheduleMonth.sourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              원본 스프레드시트 열기
            </a>
          </div>
        </header>

        <SummaryCards
          allDay={stats.allDay}
          busiestDepartment={stats.busiestDepartment}
          busiestDepartmentCount={stats.busiestDepartmentCount}
          holiday={stats.holiday}
          total={stats.total}
          work={stats.work}
        />

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(360px,0.9fr)]">
          <MonthCalendar
            days={calendarDays}
            onSelectDate={setSelectedDate}
            schedulesByDate={schedulesByDate}
            selectedDate={selectedDate}
          />
          <DayDetail
            schedules={selectedSchedules}
            selectedDate={selectedDate}
          />
        </section>

        <InsightPanel
          departmentCounts={stats.departmentCounts}
          schedules={schedules}
        />

        <AgendaList
          departments={departments}
          filters={filters}
          onFiltersChange={setFilters}
          onSelectDate={setSelectedDate}
          schedules={filteredSchedules}
        />
      </div>
    </main>
  );
}
