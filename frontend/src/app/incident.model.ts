export type IncidentPriority = 'LOW' | 'MEDIUM' | 'HIGH';
export type IncidentStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
export type StatusFilter = 'ALL' | IncidentStatus;

export interface Incident {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  priority: IncidentPriority;
  status: IncidentStatus;
  createdAt: string;
}

export type IncidentPayload = Omit<Incident, 'id' | 'createdAt'>;