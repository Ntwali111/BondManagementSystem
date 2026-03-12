import { useEffect, useState } from "react";
import { getTrainings, deleteTraining } from "../api/training";
import type { Training } from "../types/trainings";

import TrainingForm from "../components/training/TrainingForm";
import TrainingsTable from "../components/training/TrainingTable";

export default function TrainingsPage() {
  const [trainings, setTrainings] = useState<Training[]>([]);

  const fetchTrainings = async () => {
    const data = await getTrainings();
    setTrainings(data);
  };

  useEffect(() => {
    fetchTrainings();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this training?")) return;

    await deleteTraining(id);
    fetchTrainings();
  };

  return (
    <div>
      <TrainingForm onCreated={fetchTrainings} />

      <TrainingsTable
        trainings={trainings}
        onDelete={handleDelete}
      />
    </div>
  );
}
