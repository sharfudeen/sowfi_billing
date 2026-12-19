export const ROUTES = {
  "ClientDashboard": "/clientarea",
  "ClientAccountDetails": "/clientarea/account-details",
  "ClientServices": "/clientarea/services",
  "ClientDomains": "/clientarea/domains",
  "SupportTickets": "/clientarea/support-tickets",
  "ClientInvoices": "/clientarea/invoices",
  "AffiliateProgram": "/clientarea/affiliate-program",
  "Announcements": "/clientarea/announcements",
  "ClientEmails": "/clientarea/emails",
  "ClientUserManagement": "/clientarea/user-management",
  "ClientPaymentMethods": "/clientarea/payments",
  "ClientContacts": "/clientarea/contacts",
  "ClientAccountSecurity": "/clientarea/account-security",
  "Cart": "/cart",
  "Checkout": "/checkout",
  "OrderConfirmed": "/thank-you"
} as const;

export const ROUTE_TITLES: Record<string, string> =
  Object.fromEntries(
    Object.entries(ROUTES).map(([key, value]) => [value, key])
  );

export type RouteName = keyof typeof ROUTES;