import { TaskDetailClient } from "../_components/TaskDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-gray-50 py-12 dark:bg-zinc-950">
      <TaskDetailClient id={id} />
    </main>
  );
}
