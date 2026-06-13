export async function executeFunction(
  functionName: string,
  args: any,
  currentTasks: any[]
) {
  switch (functionName) {
    case "add_task":
      return {
        success: true,
        task: {
          title: args.title,
          description: args.description || "",
          dueDate: args.dueDate || "",
        },
      };

    case "get_tasks":
      return {
        success: true,
        tasks: currentTasks,
      };

    case "delete_task":
      return {
        success: true,
        taskId: args.taskId,
      };

    default:
      throw new Error(`Unknown function: ${functionName}`);
  }
}