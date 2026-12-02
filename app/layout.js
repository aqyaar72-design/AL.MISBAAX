import "./globals.css";

export const metadata = {
  title: {
    default: "Machadka Al-Misbaax | معهد المصباح",
    template: "%s | Machadka Al-Misbaax"
  },
  description: "Machadka Al-Misbaax: barashada qiraa’aatka, tajwiidka, tasxiixka, xifdinta kutubta iyo culuumta Qur’aanka Kariimka.",
  keywords: ["Machadka Al-Misbaax", "معهد المصباح", "barashada qiraa’aatka", "culuumta Qur’aanka", "tajwiidka", "tasxiixka", "Ash-Shaatibiyyah", "Ijaazah", "Somali Quran institute"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: { canonical: "/" },
  openGraph: { title: "Machadka Al-Misbaax | معهد المصباح", description: "Barashada qiraa’aatka iyo culuumta Qur’aanka Kariimka.", siteName: "Machadka Al-Misbaax", locale: "so_SO", type: "website", images: ["/books/ash-shatibiyyah.jpg"] },
  twitter: { card: "summary_large_image", title: "Machadka Al-Misbaax", description: "Barashada qiraa’aatka iyo culuumta Qur’aanka Kariimka." }
};

export default function RootLayout({ children }) {
  return (
    <html lang="so">
      <body>{children}</body>
    </html>
  );
}
