import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SessionProvider } from '@/components/SessionProvider';

export const metadata: Metadata = {
  title: '鉴宝阁 - 专业古董鉴定交流平台',
  description: '专业的古董鉴定、交易、交流平台，汇聚权威鉴定专家，为藏友提供藏品鉴定、拍卖交易、知识学习等一站式服务。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col pattern-bg">
        <SessionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
