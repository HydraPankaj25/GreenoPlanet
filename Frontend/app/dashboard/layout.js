export const metadata = {
  title: 'Dashboard — Green Trust Platform',
  description: 'Green Trust Platform admin dashboard',
};

export default function DashboardLayout({ children }) {
  // Dashboard pages do NOT use the public Navbar/Footer
  return <>{children}</>;
}
