import LogOut from "@/features/auth/components/logout";
import TaskCreate from "@/features/auth/components/taskCreate";
import { requireAuth } from "@/lib/auth-utils";

export default async function Home() {
  await requireAuth();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <LogOut></LogOut>
      <TaskCreate></TaskCreate>
    </div>
  );
}
