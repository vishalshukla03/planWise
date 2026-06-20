"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Loader from "@/components/Loader";

interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: string;
  completed?: boolean;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("/api/auth/tasks");

      setTasks(res.data.tasks || res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsComplete = async (
    taskId: string,
  ) => {
    try {
      await axios.patch(
        `/api/auth/tasks`,
        {
          taskId,
          completed: true,
        }
      );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId
            ? {
              ...task,
              completed: true,
            }
            : task
        )
      );

      setSelectedTask((prev) =>
        prev
          ? {
            ...prev,
            completed: true,
          }
          : null
      );
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [tasks, search]);

  const completedTasks =
    filteredTasks.filter(
      (task) => task.completed
    ).length;

  const pendingTasks =
    filteredTasks.filter(
      (task) => !task.completed
    ).length;

  const todayTasks = filteredTasks.filter(
    (task) => {
      if (!task.dueDate) return false;

      return (
        new Date(task.dueDate)
          .toISOString()
          .split("T")[0] ===
        new Date()
          .toISOString()
          .split("T")[0]
      );
    }
  ).length;

  const selectedTasks =
    filteredTasks.filter((task) => {
      if (!task.dueDate) return false;

      return (
        new Date(task.dueDate)
          .toISOString()
          .split("T")[0] ===
        selectedDate
      );
    });

  const calendarEvents = useMemo(() => {
    return filteredTasks
      .filter((task) => task.dueDate)
      .map((task) => ({
        id: task._id,
        title: task.title,
        start:
          task.dueDate?.split("T")[0],
        allDay: true,
        backgroundColor:
          task.completed
            ? "#22c55e"
            : "#111827",
        borderColor: "transparent",
      }));
  }, [filteredTasks]);

  const formattedDate =
    new Intl.DateTimeFormat(
      "en-IN",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    ).format(new Date(selectedDate));

  const deleteTask = async (taskId: string) => {
    try {
      await axios.delete(`/api/auth/tasks?taskId=${taskId}`);

      setTasks((prev) => prev.filter((task) => task._id !== taskId));
      setSelectedTask(null);
    } catch (error: any) {
      console.error("Failed to delete task:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              Tasks
            </h1>

            <p className="mt-2 text-gray-500">
              Organize, track and complete your work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="bg-white border rounded-2xl px-5 py-4 shadow-sm min-w-[120px]">
              <p className="text-xs text-gray-500">Total</p>

              {loading ? (
                <Loader className="mt-2" />
              ) : (
                <h3 className="text-2xl font-bold">
                  {filteredTasks.length}
                </h3>
              )}
            </div>
            <div className="bg-green-50 rounded-2xl px-5 py-4 min-w-[120px]">
              <p className="text-xs text-green-600">
                Completed
              </p>
              {loading ? (
                <Loader className="mt-2" />
              ) : (
                <h3 className="text-2xl font-bold text-green-700">
                  {completedTasks}
                </h3>
              )}
            </div>
            <div className="bg-yellow-50 rounded-2xl px-5 py-4 min-w-[120px]">
              <p className="text-xs text-yellow-600">
                Pending
              </p>
              {loading ? (
                <Loader className="mt-2" />
              ) : (
                <h3 className="text-2xl font-bold text-yellow-700">
                  {pendingTasks}
                </h3>
              )}
            </div>
            <div className="bg-blue-50 rounded-2xl px-5 py-4 min-w-[120px]">
              <p className="text-xs text-blue-600">
                Today
              </p>
              {loading ? (
                <Loader className="mt-2" />
              ) : (
                <h3 className="text-2xl font-bold text-blue-700">
                  {todayTasks}
                </h3>
              )}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className=" w-full md:w-80  bg-white border  border-gray-200rounded-xl px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2  focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">

          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
            <FullCalendar
              plugins={[
                dayGridPlugin,
                interactionPlugin,
              ]}
              initialView="dayGridMonth"
              height="750px"
              selectable
              fixedWeekCount={false}
              dayMaxEvents={2}
              events={calendarEvents}
              dateClick={(info) =>
                setSelectedDate(info.dateStr)
              }
              headerToolbar={{
                left: "prev,next",
                center: "title",
                right: "",
              }}
            />
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              {formattedDate}
            </h2>

            <p className="text-sm text-gray-500 mb-6">
              Tasks scheduled for this day
            </p>

            {loading ? (
              <p className="text-gray-500">
                Loading...
              </p>
            ) : selectedTasks.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                No tasks scheduled.
              </div>
            ) : (
              <div className="space-y-3 max-h-[650px] overflow-y-auto pr-2">
                {selectedTasks.map((task) => (
                  <div
                    key={task._id}
                    onClick={() =>
                      setSelectedTask(task)
                    }
                    className=" bg-white border  border-gray-100 rounded-2xl p-4 cursor-pointer
                    hover:shadow-md  hover:border-gray-200 transition-all "
                  >
                    <div className="flex justify-between gap-3">
                      <div>
                        <h3
                          className={`font-medium ${task.completed
                            ? "line-through text-gray-400"
                            : "text-gray-900"
                            }`}
                        >
                          {task.title}
                        </h3>

                        {task.description && (
                          <p className="text-sm text-gray-500 mt-1">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <span
                        className={`text-xs px-2 py-1 rounded-md whitespace-nowrap ${task.completed
                          ? "bg-green-50 text-green-600"
                          : "bg-yellow-50 text-yellow-700"
                          }`}
                      >
                        {task.completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {selectedTask && (
          <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
            onClick={() =>
              setSelectedTask(null)
            }
          >
            <div
              className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl"
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-semibold">
                  {selectedTask.title}
                </h2>

                <button
                  onClick={() => setSelectedTask(null)}
                  className="text-gray-400 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              {selectedTask.description && (
                <p className="mt-4 text-gray-600">
                  {selectedTask.description}
                </p>
              )}

              {selectedTask.dueDate && (
                <div className="mt-4 bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500">
                    Due Date
                  </p>

                  <p className="font-medium">
                    {new Date(
                      selectedTask.dueDate
                    ).toLocaleDateString(
                      "en-IN",
                      {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                {!selectedTask.completed ? (
                  <button
                    onClick={() =>
                      markAsComplete(
                        selectedTask._id,

                      )
                    }
                    className=" flex-1 bg-green-600 text-white  py-3 rounded-xl hover:bg-green-700"
                  >
                    ✓ Mark Complete
                  </button>
                ) : (
                  <div className="flex-1 bg-green-50 text-green-700 py-3 rounded-xl text-center font-medium">
                    ✓ Completed
                  </div>
                )}

                <button
                  onClick={() =>
                    selectedTask &&
                    deleteTask(selectedTask._id)
                  }
                  className="px-4 py-3 rounded-xl bg-red-600 text-white font-medium  hover:bg-red-700 transition "
                >
                  Delete Task
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}