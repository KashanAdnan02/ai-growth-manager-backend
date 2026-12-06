function DataTable({ columns, rows, rowKey = "id" }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-surface">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-[11.5px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, idx) => (
            <tr key={row[rowKey] ?? idx} className="hover:bg-surface/60">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3.5 text-[13.5px] text-slate-700">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
