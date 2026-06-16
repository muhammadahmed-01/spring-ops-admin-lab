import { FormEvent, useState } from "react";
import type { OrderFilters, PerfMode } from "../types";

interface FilterFormProps {
  filters: OrderFilters;
  onApply: (filters: OrderFilters) => void;
  loading: boolean;
}

const STATUS_OPTIONS = ["", "PLACED", "SHIPPED", "CANCELLED"];

export default function FilterForm({ filters, onApply, loading }: FilterFormProps) {
  const [draft, setDraft] = useState(filters);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onApply(draft);
  }

  return (
    <form className="panel filter-form" onSubmit={handleSubmit}>
      <h2>Filters</h2>
      <div className="filter-grid">
        <label>
          Query path
          <select
            value={draft.mode}
            onChange={(event) =>
              setDraft({ ...draft, mode: event.target.value as PerfMode })
            }
          >
            <option value="fixed">Fixed (JOIN FETCH)</option>
            <option value="buggy">Buggy (N+1)</option>
          </select>
        </label>
        <label>
          Customer search
          <input
            type="search"
            placeholder="Customer 3"
            value={draft.customer}
            onChange={(event) => setDraft({ ...draft, customer: event.target.value })}
          />
        </label>
        <label>
          Status
          <select
            value={draft.status}
            onChange={(event) => setDraft({ ...draft, status: event.target.value })}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status || "all"} value={status}>
                {status || "All statuses"}
              </option>
            ))}
          </select>
        </label>
        <label>
          From date
          <input
            type="date"
            value={draft.fromDate}
            onChange={(event) => setDraft({ ...draft, fromDate: event.target.value })}
          />
        </label>
        <label>
          To date
          <input
            type="date"
            value={draft.toDate}
            onChange={(event) => setDraft({ ...draft, toDate: event.target.value })}
          />
        </label>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Apply filters"}
      </button>
    </form>
  );
}
