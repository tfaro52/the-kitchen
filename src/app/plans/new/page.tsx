import Header from "@/components/Header";
import PlanForm from "@/components/PlanForm";

export default function NewPlanPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create Close Plan</h1>
        <PlanForm />
      </main>
    </>
  );
}
