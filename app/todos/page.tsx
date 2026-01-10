import { TodoPageClient } from "./_components/TodoPageClient";

export const metadata = {
  title: "Todo App",
  description: "Manage your tasks",
};

export default function TodosPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 dark:bg-zinc-950">
      <TodoPageClient />
    </main>
  );
}
