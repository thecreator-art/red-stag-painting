import HomeChrome from '@/components/home/HomeChrome';

export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <HomeChrome>{children}</HomeChrome>;
}
