import type { Bond } from "../../types/bonds";

interface Props {
  bonds: Bond[];
}

function getBondStatus(expiryDate: string) {
  const today = new Date();
  const expiry = new Date(expiryDate);

  const diffDays =
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) {
    return { label: "Expired", color: "bg-gray-200 text-gray-700" };
  }

  if (diffDays <= 7) {
    return { label: "Urgent", color: "bg-red-100 text-red-700" };
  }

  if (diffDays <= 30) {
    return { label: "Expiring Soon", color: "bg-yellow-100 text-yellow-700" };
  }

  return { label: "Active", color: "bg-green-100 text-green-700" };
}

export default function BondsTable({ bonds }: Props) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-6 py-3">Employee</th>
            <th className="px-6 py-3">Training</th>
            <th className="px-6 py-3">Bond Value</th>
            <th className="px-6 py-3">Duration</th>
            <th className="px-6 py-3">Start Date</th>
            <th className="px-6 py-3">Expiry</th>
            <th className="px-6 py-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {bonds.map((bond) => {
            const status = getBondStatus(bond.expiryDate);

            return (
              <tr
                key={bond.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">
                  {bond.employee
                    ? `${bond.employee.firstName} ${bond.employee.lastName}`
                    : "N/A"}
                </td>

                <td className="px-6 py-4">
                  {bond.training?.title || "N/A"}
                </td>

                <td className="px-6 py-4">
                  {Number(bond.bondValue).toLocaleString()} RWF
                </td>

                <td className="px-6 py-4">
                  {bond.bondDurationMonths} months
                </td>

                <td className="px-6 py-4">
                  {new Date(bond.startDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">
                  {new Date(bond.expiryDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${status.color}`}
                  >
                    {status.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
