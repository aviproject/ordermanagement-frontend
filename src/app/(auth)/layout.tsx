import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | OrderFlow',
  description: 'Sign in to your OrderFlow management account',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
