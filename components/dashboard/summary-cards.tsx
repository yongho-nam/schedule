import { Card, CardContent } from "@/components/ui/card";

type SummaryCardsProps = {
  total: number;
  work: number;
  holiday: number;
  allDay: number;
  busiestDepartment: string;
  busiestDepartmentCount: number;
};

export function SummaryCards({
  total,
  work,
  holiday,
  allDay,
  busiestDepartment,
  busiestDepartmentCount,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "전체 일정",
      value: `${total}건`,
      detail: "월간 등록 일정",
    },
    {
      label: "업무 일정",
      value: `${work}건`,
      detail: "회의, 교육, 점검 포함",
    },
    {
      label: "종일/휴무",
      value: `${allDay + holiday}건`,
      detail: `종일 ${allDay}건 · 공휴일 ${holiday}건`,
    },
    {
      label: "가장 바쁜 부서",
      value: busiestDepartment,
      detail: `${busiestDepartmentCount}건 담당`,
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              {card.value}
            </p>
            <p className="mt-2 text-sm text-slate-500">{card.detail}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
