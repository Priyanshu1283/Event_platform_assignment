const STATUS_STYLES = {
  new: "bg-blue-100 text-blue-700",
  updated: "bg-yellow-100 text-yellow-800",
  inactive: "bg-slate-200 text-slate-600",
  imported: "bg-green-100 text-green-700",
};

const StatusTag = ({ status }) => {
  const style = STATUS_STYLES[status] || "bg-slate-100 text-slate-600";
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {status}
    </span>
  );
};

export default StatusTag;
