import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Task from "@/models/task.model";
import { validateDueDate } from "@/lib/validateDueDate";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
    try {
        await connectDB();

        const user = await getCurrentUser();

        const tasks = await Task.find({
            userId: user.userId,
        }).select("-createdAt -updatedAt -__v");

        return NextResponse.json({
            tasks,
        });
    } catch (error: any) {
        return NextResponse.json(
            {
                error:
                    error.message === "Unauthorized" ? "Unauthorized" : "Failed to fetch tasks",
            },
            {
                status:
                    error.message === "Unauthorized" ? 401 : 500,
            }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();
        const user = await getCurrentUser();

        const result = validateDueDate(body.dueDate);

        if (!result.valid) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        const {
            title, description, completed, dueDate,
        } = body;

        if (!title?.trim()) {
            return NextResponse.json(
                { error: "Title is required" },
                { status: 400 }
            );
        }

        const newTask = await Task.create({
            title,
            description,
            completed: completed ?? false,
            dueDate,
            userId: user.userId,
        });

        return NextResponse.json(
            {
                task: newTask,
            },
            {
                status: 201,
            }
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                error: error.message === "Unauthorized" ? "Unauthorized" : error.message,
            },
            {
                status: error.message === "Unauthorized" ? 401 : 500,
            }
        );
    }
}

export async function PATCH(req: NextRequest) {
    try {
        await connectDB();

        const user = await getCurrentUser();

        const { taskId, completed } =
            await req.json();

        const updatedTask =
            await Task.findOneAndUpdate(
                {
                    _id: taskId,
                    userId: user.userId,
                },
                {
                    completed,
                },
                {
                    new: true,
                }
            );

        if (!updatedTask) {
            return NextResponse.json(
                { error: "Task not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(updatedTask);
    } catch (error: any) {
        return NextResponse.json(
            {
                error: error.message === "Unauthorized" ? "Unauthorized" : error.message,
            },
            {
                status: error.message === "Unauthorized" ? 401 : 500,
            }
        );
    }
}


export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const user = await getCurrentUser();

    const { searchParams } = new URL(req.url);
    const taskId = searchParams.get("taskId");

    if (!taskId) {
      return NextResponse.json(
        { error: "taskId parameter is required" },
        { status: 400 }
      );
    }

    const deleted = await Task.findOneAndDelete({
      _id: taskId,
      userId: user.userId,
    });

    if (!deleted) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, taskId: deleted._id });
  } catch (error: any) {
    const isUnauthorized = error.message === "Unauthorized";
    return NextResponse.json(
      { error: isUnauthorized ? "Unauthorized" : "Internal Server Error" },
      { status: isUnauthorized ? 401 : 500 }
    );
  }
}
