import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sterling & Associates | Criminal Defense Attorneys",
  description: "Elite criminal defense representation. Over 1,200 cases won. Sterling & Associates fights for your freedom with decades of courtroom experience.",
  keywords: "criminal defense attorney, criminal lawyer, defense attorney, Sterling Associates",
  openGraph: {
    title: "Sterling & Associates | Criminal Defense Attorneys",
    description: "Elite criminal defense representation. Over 1,200 cases won.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Source+Sans+3:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
