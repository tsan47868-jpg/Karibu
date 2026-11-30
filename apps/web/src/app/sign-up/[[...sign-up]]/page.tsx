import { Suspense } from "react";
import ClerkSignUp from "@/components/ClerkSignUp";

export function generateStaticParams() {
  return [{ "sign-up": [] }];
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense>
        <ClerkSignUp />
      </Suspense>
    </div>
  );
}
