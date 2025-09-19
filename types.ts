export interface Activity {
  date: string;
  description: string;
  type: 'payment' | 'maintenance' | 'announcement';
}

export interface Property {
  id: string;
  address: string;
  rentAmount: number;
  tenantName: string | null;
  leaseEndDate: string;
  rentStatus: 'Paid' | 'Due' | 'Vacant';
  recentActivity: Activity[];
}

export interface MaintenanceRequest {
  id: string;
  propertyAddress: string;
  tenantName: string;
  description: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

export type UserRole = 'tenant' | 'owner' | 'manager';

interface BaseUser {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
}

export interface TenantUser extends BaseUser {
  role: 'tenant';
  propertyAddress: string;
  rentAmount: number;
  rentDueDate: string;
  leaseEndDate: string;
  recentActivity: Activity[];
}

export interface OwnerUser extends BaseUser {
  role: 'owner';
  properties: Property[];
}

export interface ManagerUser extends BaseUser {
  role: 'manager';
  maintenanceRequests: MaintenanceRequest[];
}

export type User = TenantUser | OwnerUser | ManagerUser;