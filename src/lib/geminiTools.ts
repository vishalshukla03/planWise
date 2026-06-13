export const tools = [
  {
    functionDeclarations: [
      {
        name: "add_task",
        description: "Add a new task",
        parameters: {
          type: "OBJECT",
          properties: {
            title: {
              type: "STRING",
              description: "Task title",
            },
            description: {
              type: "STRING",
              description: "Task description",
            },
            dueDate: {
              type: "STRING",
              description: "Due date",
            },
          },
          required: ["title"],
        },
      },

      {
        name: "get_tasks",
        description: "Get all tasks",
        parameters: {
          type: "OBJECT",
          properties: {},
        },
      },

      {
        name: "delete_task",
        description: "Delete task",
        parameters: {
          type: "OBJECT",
          properties: {
            taskId: {
              type: "STRING",
            },
          },
          required: ["taskId"],
        },
      },
    ],
  },
];