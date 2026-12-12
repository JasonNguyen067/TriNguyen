import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

/**
 * Submits the password with fetch rather than a native form post, so a wrong
 * guess never reloads the page (which would restart the music). On success it
 * moves on with a client-side navigation for the same reason.
 */
export function usePasswordLogin(next: string) {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(false);

    const res = await fetch("/api/tracker/login", {
      method: "POST",
      body: new FormData(event.currentTarget),
    }).catch(() => null);

    setPending(false);
    if (res?.ok) {
      router.replace(next);
      return;
    }
    setError(true);
  }

  return { error, pending, handleSubmit };
}
