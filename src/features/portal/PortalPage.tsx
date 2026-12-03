import { useOutletContext, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import type { User } from "../../shared/types";
import { api } from "../../shared/api/client";
import {
  Card,
  formatDate,
  Loading,
  LoadError,
  PageTitle,
  Pagination,
  Table,
} from "../../shared/ui/components";

const titles = {
  loans: "Active loans",
  history: "Borrowing history",
  fines: "Recorded fines",
};
interface Loan {
  book: { title: string };
  borrowed_at: string;
  due_at: string;
  returned_at: string | null;
  status: string;
  fine: string | null;
  recorded_fine?: {
    amount: string;
    status: string;
    reason: string | null;
    paid_at: string | null;
  } | null;
}

export const PortalPage = ({ view }: { view: keyof typeof titles }) => {
  const { user } = useOutletContext<{ user: User }>();
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page")) || 1;
  const { data, error, isLoading } = useQuery({
    queryKey: ["member-portal", user.id, user.member_id, view, page],
    queryFn: () =>
      api.get<{
        data: Loan[];
        current_page: number;
        last_page: number;
        prev_page_url: string | null;
        next_page_url: string | null;
      }>(`/portal/${view}?page=${page}`),
  });
  if (isLoading) return <Loading />;
  if (error || !data) return <LoadError error={error} />;
  const headers =
    view === "fines"
      ? ["Book", "Amount (PHP)", "Payment status", "Reason", "Paid on"]
      : [
          "Book",
          "Borrowed",
          "Due date",
          "Status",
          ...(view === "history" ? ["Returned"] : []),
        ];
  return (
    <>
      <PageTitle title={titles[view]} />
      <Card>
        <Table
          headers={headers}
          rows={data.data.map((loan) => {
            if (view === "fines") {
              const fine = loan.recorded_fine;
              return [
                loan.book.title,
                fine?.amount ?? loan.fine,
                fine?.status ?? "Not recorded",
                fine?.reason,
                formatDate(fine?.paid_at),
              ];
            }
            return [
              loan.book.title,
              formatDate(loan.borrowed_at),
              formatDate(loan.due_at),
              loan.status,
              ...(view === "history" ? [formatDate(loan.returned_at)] : []),
            ];
          })}
        />
        <Pagination
          paginator={data}
          onPage={(next) => setParams({ page: String(next) })}
        />
      </Card>
    </>
  );
};
