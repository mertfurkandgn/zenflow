export default async function WorkflowPage({
  params,
}: PageProps<"/workflows/[workflowId]">) {
  const { workflowId } = await params;

  return (
    <div className="space-y-1">
      <h1 className="text-2xl font-semibold">Workflow</h1>
      <p className="text-muted-foreground">ID: {workflowId}</p>
    </div>
  );
}
