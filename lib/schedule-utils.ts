import type { ScheduleCategory, ScheduleItem } from "@/lib/schedule-data";

export type CalendarDay = {
  date: string;
  day: number;
  weekdayIndex: number;
  isCurrentMonth: boolean;
};

export type ScheduleFilters = {
  search: string;
  department: string;
  category: "all" | ScheduleCategory;
  allDayOnly: boolean;
};

export const categoryLabels: Record<ScheduleCategory, string> = {
  work: "업무",
  holiday: "공휴일",
  personal: "개인",
};

export const categoryBadgeClasses: Record<ScheduleCategory, string> = {
  work: "border-sky-200 bg-sky-50 text-sky-700",
  holiday: "border-rose-200 bg-rose-50 text-rose-700",
  personal: "border-amber-200 bg-amber-50 text-amber-800",
};

export function isAllDay(schedule: ScheduleItem) {
  return schedule.time === "종일";
}

export function getDateLabel(date: string) {
  const itemDate = new Date(`${date}T00:00:00`);
  const month = itemDate.getMonth() + 1;
  const day = itemDate.getDate();
  const weekday = ["일", "월", "화", "수", "목", "금", "토"][
    itemDate.getDay()
  ];

  return `${month}월 ${day}일 ${weekday}요일`;
}

export function getShortDateLabel(date: string) {
  const itemDate = new Date(`${date}T00:00:00`);
  return `${itemDate.getMonth() + 1}.${itemDate.getDate()}`;
}

export function groupSchedulesByDate(schedules: ScheduleItem[]) {
  return schedules.reduce<Record<string, ScheduleItem[]>>((acc, schedule) => {
    acc[schedule.date] = [...(acc[schedule.date] ?? []), schedule];
    return acc;
  }, {});
}

export function sortSchedules(schedules: ScheduleItem[]) {
  return [...schedules].sort((a, b) => {
    if (isAllDay(a) && !isAllDay(b)) return -1;
    if (!isAllDay(a) && isAllDay(b)) return 1;
    return toMinutes(a.time) - toMinutes(b.time);
  });
}

export function getDepartments(schedules: ScheduleItem[]) {
  return Array.from(
    new Set(
      schedules
        .map((schedule) => schedule.department)
        .filter((department) => department !== "-"),
    ),
  ).sort((a, b) => a.localeCompare(b, "ko"));
}

export function getScheduleStats(schedules: ScheduleItem[]) {
  const departmentCounts = schedules.reduce<Record<string, number>>(
    (acc, schedule) => {
      if (schedule.department === "-") return acc;
      acc[schedule.department] = (acc[schedule.department] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const busiestDepartment = Object.entries(departmentCounts).sort(
    (a, b) => b[1] - a[1],
  )[0];

  return {
    total: schedules.length,
    work: schedules.filter((schedule) => schedule.category === "work").length,
    holiday: schedules.filter((schedule) => schedule.category === "holiday")
      .length,
    allDay: schedules.filter(isAllDay).length,
    busiestDepartment: busiestDepartment?.[0] ?? "-",
    busiestDepartmentCount: busiestDepartment?.[1] ?? 0,
    departmentCounts,
  };
}

export function getCalendarDays(year: number, month: number): CalendarDay[] {
  const firstDate = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const leadingDays = (firstDate.getDay() + 6) % 7;
  const totalCells = Math.ceil((leadingDays + daysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    const dayOffset = index - leadingDays + 1;
    const date = new Date(year, month - 1, dayOffset);
    const normalizedMonth = date.getMonth() + 1;
    const normalizedDay = date.getDate();

    return {
      date: `${date.getFullYear()}-${String(normalizedMonth).padStart(
        2,
        "0",
      )}-${String(normalizedDay).padStart(2, "0")}`,
      day: normalizedDay,
      weekdayIndex: date.getDay(),
      isCurrentMonth: normalizedMonth === month,
    };
  });
}

export function filterSchedules(
  schedules: ScheduleItem[],
  filters: ScheduleFilters,
) {
  const query = filters.search.trim().toLocaleLowerCase("ko");

  return sortSchedules(
    schedules.filter((schedule) => {
      const matchesQuery =
        query.length === 0 ||
        [schedule.title, schedule.department, schedule.note, schedule.time]
          .join(" ")
          .toLocaleLowerCase("ko")
          .includes(query);
      const matchesDepartment =
        filters.department === "all" ||
        schedule.department === filters.department;
      const matchesCategory =
        filters.category === "all" || schedule.category === filters.category;
      const matchesAllDay = !filters.allDayOnly || isAllDay(schedule);

      return (
        matchesQuery &&
        matchesDepartment &&
        matchesCategory &&
        matchesAllDay
      );
    }),
  );
}

export function getWeeklyDensity(schedules: ScheduleItem[]) {
  const weeklyCounts = schedules.reduce<Record<string, number>>((acc, item) => {
    const day = Number(item.date.slice(-2));
    const week = `${Math.ceil(day / 7)}주차`;
    acc[week] = (acc[week] ?? 0) + 1;
    return acc;
  }, {});

  return ["1주차", "2주차", "3주차", "4주차", "5주차"].map((week) => ({
    week,
    count: weeklyCounts[week] ?? 0,
  }));
}

function toMinutes(time: string) {
  if (time === "종일") return -1;

  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
