import './globals.css';

export const metadata = {
  title: 'Besafe Academy Pvt. Ltd. | Fire & Safety Courses | 100% Placement',
  description:
    'Besafe Academy Pvt. Ltd. - Government Recognized Fire & Safety Courses. NEBOSH, IOSH, OSHA, Diploma, Adv. Diploma, PG Diploma, B.Sc, MBA, ANM, GNM, Lead Auditor. Branches in Ballia & Chapra.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
