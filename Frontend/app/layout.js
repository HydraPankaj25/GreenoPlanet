import './globals.css';

export const metadata = {
  title: 'Green Trust Platform — Plant a Tree, Track Its Growth',
  description:
    'GreenOPlanet connects donors, volunteers, and communities to plant and track trees across India. Donate, monitor your tree via GPS, and create real environmental impact.',
  keywords: 'tree plantation india, donate trees, green initiative, tree tracking gps, environmental sustainability',
  openGraph: {
    title: 'GreenOPlanet — Plant a Tree, Change the World',
    description: 'Plant a tree. Track it. Change India.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&family=Outfit:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050e08" />
      </head>
      <body style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
