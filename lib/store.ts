export type CitizenStatus = "active" | "pending" | "inactive";
export type PermitType = "business" | "construction" | "event" | "other";
export type PermitStatus = "pending" | "approved" | "rejected";

export interface Citizen {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  status: CitizenStatus;
  registeredAt: string;
}

export interface Permit {
  id: string;
  citizenId: string;
  type: PermitType;
  description: string;
  status: PermitStatus;
  submittedAt: string;
  reviewedAt?: string;
}

const citizens: Citizen[] = [
  { id: "ct1", fullName: "Abebe Kebede", phone: "+251911223344", address: "Bole, Addis Ababa", status: "active", registeredAt: "2024-01-10" },
  { id: "ct2", fullName: "Fatima Ahmed", phone: "+251922334455", address: "Arada, Addis Ababa", status: "active", registeredAt: "2024-01-15" },
  { id: "ct3", fullName: "Dawit Tadesse", phone: "+251933445566", address: "Kombolcha, Amhara", status: "pending", registeredAt: "2024-02-01" },
  { id: "ct4", fullName: "Hana Gebremedhin", phone: "+251944556677", address: "Kombolcha, Amhara", status: "active", registeredAt: "2024-02-10" },
  { id: "ct5", fullName: "Yusuf Hassan", phone: "+251955667788", address: "Dire Dawa", status: "inactive", registeredAt: "2024-03-01" },
  { id: "ct6", fullName: "Ruth Getachew", phone: "+251966778899", address: "Kombolcha, Amhara", status: "active", registeredAt: "2024-03-15" },
  { id: "ct7", fullName: "Samuel Belay", phone: "+251977889900", address: "Bahirdar, Amhara", status: "pending", registeredAt: "2024-04-01" },
];

const permits: Permit[] = [
  { id: "p1", citizenId: "ct1", type: "business", description: "Retail shop license for Bole area", status: "approved", submittedAt: "2024-01-20", reviewedAt: "2024-01-25" },
  { id: "p2", citizenId: "ct2", type: "construction", description: "Residential building extension permit", status: "pending", submittedAt: "2024-02-05" },
  { id: "p3", citizenId: "ct3", type: "event", description: "Community cultural event permit", status: "pending", submittedAt: "2024-02-15" },
  { id: "p4", citizenId: "ct4", type: "business", description: "Restaurant operating license", status: "approved", submittedAt: "2024-02-20", reviewedAt: "2024-02-25" },
  { id: "p5", citizenId: "ct1", type: "construction", description: "Commercial building permit", status: "approved", submittedAt: "2024-03-01", reviewedAt: "2024-03-05" },
  { id: "p6", citizenId: "ct5", type: "other", description: "Street vendor registration", status: "rejected", submittedAt: "2024-03-10", reviewedAt: "2024-03-15" },
  { id: "p7", citizenId: "ct6", type: "business", description: "Online business registration", status: "pending", submittedAt: "2024-03-20" },
  { id: "p8", citizenId: "ct3", type: "construction", description: "Warehouse construction permit", status: "approved", submittedAt: "2024-04-01", reviewedAt: "2024-04-05" },
  { id: "p9", citizenId: "ct7", type: "event", description: "Religious festival gathering permit", status: "pending", submittedAt: "2024-04-10" },
  { id: "p10", citizenId: "ct2", type: "business", description: "Food processing license", status: "pending", submittedAt: "2024-04-15" },
];

export function getCitizens(): Citizen[] { return citizens; }
export function getCitizen(id: string): Citizen | undefined { return citizens.find(c => c.id === id); }
export function createCitizen(data: Omit<Citizen, "id" | "status" | "registeredAt">): Citizen {
  const citizen: Citizen = { ...data, id: "ct" + (citizens.length + 1), status: "pending", registeredAt: new Date().toISOString().split("T")[0] };
  citizens.push(citizen);
  return citizen;
}
export function getPermits(status?: PermitStatus): Permit[] {
  return status ? permits.filter(p => p.status === status) : permits;
}
export function getPermit(id: string): Permit | undefined { return permits.find(p => p.id === id); }
export function getPermitsByCitizen(citizenId: string): Permit[] { return permits.filter(p => p.citizenId === citizenId); }
export function createPermit(data: Omit<Permit, "id" | "status" | "submittedAt">): Permit {
  const permit: Permit = { ...data, id: "p" + (permits.length + 1), status: "pending", submittedAt: new Date().toISOString().split("T")[0] };
  permits.push(permit);
  return permit;
}
export function updatePermitStatus(id: string, status: PermitStatus): Permit | undefined {
  const permit = permits.find(p => p.id === id);
  if (permit) { permit.status = status; permit.reviewedAt = new Date().toISOString().split("T")[0]; }
  return permit;
}
