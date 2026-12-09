
export interface CampusBuilding {
  id: string;
  name: string;
  category: string;
  description: string;
  departments: string[];
  floors: number | null;
  facilities: string[];
}
