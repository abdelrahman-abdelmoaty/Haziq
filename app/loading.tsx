import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <LoaderCircle className="text-primary animate-spin w-16 h-16" />
    </div>
  );
}
