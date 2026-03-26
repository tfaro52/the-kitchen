import { Suspense } from "react";
import Header from "@/components/Header";
import PlanDetailPage from "@/components/PlanDetailPage";

type Params = Promise<{ id: string }>;

export default async function PlanPage({ params }: { params: Params }) {
  const { id } = await params;
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            </div>
          }
        >
          <PlanDetailPage planId={id} />
        </Suspense>
      </main>
    </>
  );
}
