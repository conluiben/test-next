import localFont from "next/font/local";
import "@/app/globals.css";
import Navbar from "@/components/header/Navbar";
import Footer from "@/components/footer/Footer";

const calibriFont = localFont({
  src: "../../assets/fonts/CalibriRegular.ttf",
});

export const metadata = {
  title: {
    template: "%s | CoreData Research",
    default: "CoreData Research",
  },
  description: "Turning Data into Insights and Insights into Action",
  openGraph: {
    title: "%s",
    type: "article",
    images: [
      {
        url: "https://assets.coredataresearch.com/panelos/panelos.client/assets/images/poe/panel-of-experts-web-banner-int.png",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    // <html lang="en" className={calibriFont.className}>
    <html lang="en">
      <body>
        <div className="min-h-[100vh] flex flex-col">
          <Navbar />
          <div className="flex-grow">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
