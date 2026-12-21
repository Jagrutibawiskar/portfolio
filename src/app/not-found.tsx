import { PillLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="text-display leading-none font-bold tracking-[-0.035em]">Nobody picked up.</h1>
      <p className="mt-6 max-w-md text-lg text-mist">This page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-8"><PillLink href="/">Back to home</PillLink></div>
    </div>
  );
}
