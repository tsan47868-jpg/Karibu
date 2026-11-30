import { Suspense } from "react";
import ClerkSignIn from "@/components/ClerkSignIn";

export function generateStaticParams() {
  return [{ "sign-in": [] }];
}

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense>
        <ClerkSignIn />
      </Suspense>
    </div>
  );
}
