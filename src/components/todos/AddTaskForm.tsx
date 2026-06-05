"use client";

import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "@/utils/constants";

interface AddTaskFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddTaskForm({ onClose, onSuccess }: AddTaskFormProps) {
  const [title, setTitle]             = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate]         = useState("");
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState("");
  const [toast, setToast]             = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await axios.post(
        `${BASE_URL}/api/auth/tasks`,
        { title, description, dueDate },
        { withCredentials: true }
      );
      
     
      setToast(true);
      
      setTimeout(() => {
        setToast(false);
        onSuccess();
        onClose();
        setLoading(false);
      }, 2000);

    } catch (err: any) {
      setError(err?.response?.data?.error || "Failed to add task");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

      {toast && (
        <div className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg text-xs md:text-sm font-medium z-50 animate-bounce">
          ✅ Task added successfully
        </div>
      )}
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-4 md:p-6">

        <div className="flex items-center justify-between mb-4 md:mb-5">
          <h3 className="text-xl md:text-2xl font-semibold">Create New Task</h3>
          <button onClick={onClose} className="text-red-500 font-medium text-sm md:text-base">
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">

          <div>
            <label className="block mb-2 font-medium text-sm md:text-base">Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-black text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-sm md:text-base">Description</label>
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-black text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-sm md:text-base">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-black text-sm md:text-base"
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs md:text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 md:py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 text-sm md:text-base"
          >
            {loading ? "Saving..." : "Save Task"}
          </button>

        </form>
      </div>
    </div>
  );
}