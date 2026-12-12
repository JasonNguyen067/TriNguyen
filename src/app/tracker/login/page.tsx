import LoginForm from "@/components/sections/LoginForm";
import { safeNext } from "@/lib/safeNext";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function TrackerLoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <LoginForm next={safeNext(next)} />
    </main>
  );
}
