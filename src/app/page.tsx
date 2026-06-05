"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "@/utils/constants";
import AddTaskForm from "@/components/todos/AddTaskForm";
import ChatBot from "@/components/chat/page";

interface User {
  firstName: string;
  lastName: string;
}

interface Task {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
}

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/auth/profile`, {
        withCredentials: true,
      })
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/auth/tasks`,
        {
          withCredentials: true,
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);

      setErrorMessage("Failed to fetch tasks");
      setShowError(true);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskComplete = async (
    taskId: string,
    completed: boolean
  ) => {
    try {
      await axios.patch(
        `${BASE_URL}/api/auth/tasks`,
        {
          taskId,
          completed,
        },
        { withCredentials: true, }
      );

      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);

      setErrorMessage("Failed to update task");
      setShowError(true);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  };

  const todaysTasks = tasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);

    return (
      taskDate.getTime() ===
      getTodayDate().getTime()
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 pt-20">
      {/* Welcome Card */}
      <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 mb-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
          Welcome back, {user?.firstName || "User"} 👋
        </h2>

        <p className="text-gray-500 mt-2 text-sm md:text-base">
          You have{" "}
          <span className="font-semibold text-black">
            {todaysTasks.length}
          </span>{" "}
          tasks for today.
        </p>

        <button
          onClick={() => setShowTaskForm(true)}
          className="mt-5 bg-black text-white px-4 md:px-5 py-2 md:py-3 rounded-xl hover:bg-gray-800 transition text-sm md:text-base"
        >
          + Add Task
        </button>
      </div>

      {/* Error Message */}
      {showError && errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-6 flex justify-between items-center text-sm md:text-base">
          <span>{errorMessage}</span>

          <button
            onClick={() => setShowError(false)}
            className="font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Add Task Modal */}
      {showTaskForm && (
        <AddTaskForm
          onClose={() => setShowTaskForm(false)}
          onSuccess={() => {
            fetchTasks();
            setShowTaskForm(false);
          }}
        />
      )}

      {/* Today's Tasks */}
      <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-4">
          Today's Tasks
        </h3>

        <div className="space-y-3">
          {todaysTasks.length === 0 ? (
            <p className="text-gray-400 text-sm md:text-base">
              No tasks for today. Great job! 🎉
            </p>
          ) : (
            todaysTasks.map((task) => (
              <div
                key={task._id}
                className="bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-semibold text-base md:text-lg ${task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                        }`}
                    >
                      {task.title}
                    </h4>

                    {task.description && (
                      <p className="text-gray-600 mt-1 text-xs md:text-sm">
                        {task.description}
                      </p>
                    )}

                    <p className="text-xs text-gray-500 mt-2">
                      Due:{" "}
                      {new Date(
                        task.dueDate
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={(e) =>
                      handleTaskComplete(
                        task._id,
                        e.target.checked
                      )
                    }
                    className="w-5 h-5 cursor-pointer shrink-0 mt-1"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* All Tasks */}
      <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 mb-20">
        <h3 className="text-xl md:text-2xl font-semibold mb-4">
          All Tasks ({tasks.length})
        </h3>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <p className="text-gray-400 text-sm md:text-base">
              No tasks yet. Create one to get started!
            </p>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className="bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-medium text-sm md:text-base ${task.completed
                        ? "line-through text-gray-400"
                        : ""
                        }`}
                    >
                      {task.title}
                    </h4>

                    {task.description && (
                      <p className="text-gray-500 text-xs md:text-sm mt-1">
                        {task.description}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 shrink-0">
                    {new Date(
                      task.dueDate
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <button
        onClick={() => setShowChatBot((prev) => !prev)}
        className="fixed bottom-4 right-4  sm:bottom-6 sm:right-6 h-14  w-14 rounded-full bg-black  text-white  shadow-xl  hover:bg-zinc-800  z-40  "
      >
        💬
      </button>

      {showChatBot && (
        <div
          className="fixed inset-0 z-50 sm:inset-auto sm:bottom-24 sm:right-6 "
        >
          <div
            className="h-ful w-full sm:h-96 sm:w-80 md:h-[650px] md:w-[420px] lg:h-[600px lg:w-[450px] overflow-hidden bg-zinc-950 sm:rounded-3xl shadow-2xl "          >
            <ChatBot
              onClose={() => setShowChatBot(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}