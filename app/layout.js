import "./globals.css";

export const metadata = {
  title: "Talent-BridgeX — AI-Powered Learning & Opportunity Platform",
  description: "Discover your skills, receive AI career guidance, learn relevant skills, and connect with real-world opportunities like internships, freelance work, and research projects.",
  keywords: "AI learning, career guidance, internships, skill assessment, student platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
