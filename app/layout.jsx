import './globals.css';
// import CustomCursor from '@/components/CustomCursor';

export const metadata = {
  title: 'Truus - We make advertising for the new mainstream',
  description: 'To reach the new generation you need to know where they are. We are a true 360° agency, working the whole spectrum from TikTok content to TVC and from influencer collabs to out of home spectaculars.',
  icons: {
    icon: '/images/68381362603d6402ee03c00e_favicon.png',
    shortcut: '/images/68381362603d6402ee03c00e_favicon.png',
    apple: '/images/68381367763954eccb051194_webclip.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-brand-dark text-white antialiased selection:bg-brand-blue selection:text-black">
        {/* <CustomCursor /> */}
        {children}
      </body>
    </html>
  );
}
