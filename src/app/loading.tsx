import { LoaderTower } from "@/components/Loader";

export default function Loading() {
  return (
    <main className="loading grid min-h-svh place-items-center">
      <LoaderTower className="text-[2.75rem]" />
      <p role="status" className="sr-only">
        Loading
      </p>
    </main>
  );
}
