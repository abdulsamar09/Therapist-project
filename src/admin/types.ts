export type UserStatus = 'Active' | 'Suspended';

export interface AdminUserPurchase {
  id: string;
  packageName: string;
  amount: number;
  date: string;
}

export interface AdminUser {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  email: string;
  registrationDate: string;
  status: UserStatus;
  freeDemoMinutes: number;
  availableMinutes: number;
  usedMinutes: number;
  purchasedMinutes: number;
  lastActivity: string;
  last7DaysUsage: number;
  last30DaysUsage: number;
  purchases: AdminUserPurchase[];
  internalNotes: { id: string; text: string; date: string }[];
}

export interface AdminPackage {
  id: string;
  name: string;
  minutes: number;
  price: number;
  currency: 'USD';
  bestValue: boolean;
  status: 'Active' | 'Inactive';
  displayOrder: number;
  totalSales: number;
}

export type PaymentStatus = 'Success' | 'Pending' | 'Failed' | 'Refunded';

export interface AdminTransaction {
  id: string;
  date: string;
  timestamp: string;
  customerName: string;
  customerEmail: string;
  packageName: string;
  minutes: number;
  amount: number;
  currency: 'USD';
  stripePaymentId: string;
  status: PaymentStatus;
  refundStatus: 'Not Refunded' | 'Refunded';
  verifiedByStripe: boolean;
  webhookProcessed: boolean;
}

export type AuditCategory =
  | 'Settings'
  | 'Minutes'
  | 'Users'
  | 'Packages'
  | 'Payments'
  | 'Security'
  | 'AI Service'
  | 'Emails';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  description: string;
  affectedRecord: string;
  category: AuditCategory;
  result: 'Success' | 'Failed';
  administrator: string;
  previousValue: string;
  newValue: string;
  reason?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  status: 'Active' | 'Draft';
  lastUpdated: string;
}

export interface NotificationToggles {
  welcomeEmail: boolean;
  purchaseConfirmation: boolean;
  paymentFailure: boolean;
  lowMinutesAlert: boolean;
  accountStatus: boolean;
}

export interface PlatformSettingsState {
  platformName: string;
  websiteUrl: string;
  supportEmail: string;
  defaultCurrency: string;
  freeDemoMinutes: number;
  enableFreeDemo: boolean;
  demoEligibilityRules: string;
  aiModel: string;
  chatServiceMode: string;
  voiceServiceMode: string;
  aiChatEnabled: boolean;
  aiVoiceEnabled: boolean;
  aiServiceEnabled: boolean;
  monthlyUsageLimit: number;
  stripeEnvironment: 'Test' | 'Live';
  stripeConnected: boolean;
  stripeWebhookConfigured: boolean;
  smtpHost: string;
  smtpPort: string;
  senderEmail: string;
  smtpConnected: boolean;
  autoLogout30Min: boolean;
  loginProtection: boolean;
  adminName: string;
  adminEmail: string;
  lastLogin: string;
  lastPasswordChange: string;
  activeSessions: number;
}

export interface SystemServiceStatus {
  id: string;
  name: string;
  status: 'Operational' | 'Degraded' | 'Offline';
  lastCheck: string;
  uptime: string;
}

export interface SystemAlert {
  id: string;
  message: string;
  timestamp: string;
  severity: 'Error' | 'Warning' | 'Info';
  acknowledged?: boolean;
}

export interface SecurityActivityItem {
  id: string;
  time: string;
  activity: string;
  details: string;
  tone: 'success' | 'info' | 'neutral' | 'error';
}

export interface AdminToast {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}
