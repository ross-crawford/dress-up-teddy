import Script from 'next/script';

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<Script src="/home.js" /></>;
}
