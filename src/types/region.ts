export interface District {
  id: string;
  name: string;
}

export interface Regency {
  id: string;
  name: string;
  districts: District[];
}

export interface Province {
  id: string;
  name: string;
  regencies: Regency[];
}