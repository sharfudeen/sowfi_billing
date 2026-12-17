export const ROUTES = {
  "ClientDashboard": "/clientarea",
  "My Account": "/clientarea/account-details",
  "Products & Services": "/clientarea/services",
  "My Domains": "/clientarea/domains",
  "Support Tickets": "/clientarea/support-tickets",
  "My Invoices": "/clientarea/invoices",
  "Affiliate Program": "/clientarea/affiliate-program",
  "Announcements": "/clientarea/announcements",
  "Email History": "/clientarea/emails",
  "User Management": "/clientarea/user-management",
  "Payment Methods": "/clientarea/payments",
  "Contacts": "/clientarea/contacts",
  "Account Security": "/clientarea/account-security",
  "Your Cart": "/cart",
  "Checkout": "/checkout",
  "Order Confirmed": "/thank-you"
} as const;

export const ROUTE_TITLES: Record<string, string> =
  Object.fromEntries(
    Object.entries(ROUTES).map(([key, value]) => [value, key])
  );

export type RouteName = keyof typeof ROUTES;