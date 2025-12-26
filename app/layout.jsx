import "./globals.css";

export const metadata = {
  title: "Quiz Application",
  description: "Hackathon Quiz App built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="app-container">
          {children}
        </main>
      </body>
    </html>
  );
}
