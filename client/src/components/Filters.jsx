const Filters = ({ filters, onChange }) => {
  return (
    <div className="grid gap-4 rounded-xl border bg-white p-4 md:grid-cols-4">
      <div>
        <label className="text-xs font-semibold text-slate-600">City</label>
        <select
          className="mt-2 w-full rounded-md border px-3 py-2 text-sm"
          value={filters.city}
          onChange={(e) => onChange({ ...filters, city: e.target.value })}
        >
          <option value="">All</option>
          <option value="Sydney">Sydney</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-600">Keyword</label>
        <input
          className="mt-2 w-full rounded-md border px-3 py-2 text-sm"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="music, art, tech..."
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-600">Start</label>
        <input
          type="date"
          className="mt-2 w-full rounded-md border px-3 py-2 text-sm"
          value={filters.startDate}
          onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-600">End</label>
        <input
          type="date"
          className="mt-2 w-full rounded-md border px-3 py-2 text-sm"
          value={filters.endDate}
          onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
        />
      </div>
    </div>
  );
};

export default Filters;
