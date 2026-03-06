import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
});

export const metadata: Metadata = {
  title: '投資スタイル診断 | あなたに最適な投資方法を見つけよう',
  description:
    '7つの質問に答えるだけで、あなたの性格や状況に合った投資スタイルを診断します。株式投資、FX、投資信託など8種類の投資手法からベストマッチを提案。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
