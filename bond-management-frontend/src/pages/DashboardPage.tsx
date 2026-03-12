import { useEffect, useState } from "react";
import { getEmployees } from "../api/employees";
import { getTrainings } from "../api/training";
import { getBonds } from "../api/bond";

export default function DashboardPage() {
  const [employeesCount, setEmployeesCount] = useState(0);
  const [trainingsCount, setTrainingsCount] = useState(0);
  const [bonds, setBonds] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const employees = await getEmployees();
    const trainings = await getTrainings();
    const bondsData = await getBonds();

    setEmployeesCount(employees.length);
    setTrainingsCount(trainings.length);
    setBonds(bondsData);
  };

  const today = new Date();

  const expiringSoonBonds = bonds.filter((bond) => {
    const expiry = new Date(bond.expiryDate);
    const diffDays =
      (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    return diffDays <= 30 && diffDays > 0;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Employees</p>
          <p className="text-2xl font-bold">{employeesCount}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Trainings</p>
          <p className="text-2xl font-bold">{trainingsCount}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Total Bonds</p>
          <p className="text-2xl font-bold">{bonds.length}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Expiring Soon</p>
          <p className="text-2xl font-bold text-yellow-600">
            {expiringSoonBonds.length}
          </p>
        </div>
      </div>

      {/* Expiring Bonds Table */}
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
          Bonds Expiring Soon (30 Days)
        </h2>

        {expiringSoonBonds.length === 0 ? (
          <p className="text-gray-500">No bonds expiring soon.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Employee</th>
                <th className="p-3">Training</th>
                <th className="p-3">Expiry Date</th>
                <th className="p-3">Days Left</th>
              </tr>
            </thead>

            <tbody>
              {expiringSoonBonds.map((bond) => {
                const expiry = new Date(bond.expiryDate);
                const diffDays = Math.ceil(
                  (expiry.getTime() - today.getTime()) /
                    (1000 * 60 * 60 * 24)
                );

                return (
                  <tr key={bond.id} className="border-t">
                    <td className="p-3">
                      {bond.employee?.firstName} {bond.employee?.lastName}
                    </td>

                    <td className="p-3">{bond.training?.title}</td>

                    <td className="p-3">
                      {expiry.toLocaleDateString()}
                    </td>

                    <td className="p-3 text-yellow-600 font-semibold">
                      {diffDays} days
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
