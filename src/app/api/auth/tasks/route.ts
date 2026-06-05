import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Task from "@/models/task.model";
import { validateDueDate } from "@/lib/validateDueDate";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function GET() {
    try {
        await connectDB();

        const token = (await cookies()).get("token")?.value;

        if (!token) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as { userId: string };

        const tasks = await Task.find({
            userId: decoded.userId,
        }).select(" -createdAt -updatedAt -__v");

        return NextResponse.json(tasks);

    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch tasks" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();

        const result = validateDueDate(body.dueDate);
        if (!result.valid) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        const token = (await cookies()).get("token")?.value;
        if (!token) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as { userId: string };

        const { title, description, completed, dueDate } = body;

        const newTask = await Task.create({
            title,
            description,
            completed,
            dueDate,
            userId: decoded.userId,
        });

        return NextResponse.json({
            title: newTask.title,
            description: newTask.description,
            completed: newTask.completed,
            dueDate: newTask.dueDate
        });

    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

export async function PATCH(req: NextRequest) {
  try {
    await connectDB();

    const { taskId, completed } =
      await req.json();

    const updatedTask =
      await Task.findByIdAndUpdate(
        taskId,
        { completed },
        { new: true }
      );

    return NextResponse.json(updatedTask);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
