import type { Employee } from "./employees";
import type { Training } from "./trainings";

export interface Bond {
  id: string;
  bondValue: string;
  bondDurationMonths: number;
  startDate: string;
  expiryDate: string;
  status: string;
  documentUrl: string;
  createdAt: string;
  employee?: Employee;
  training?: Training;
}
