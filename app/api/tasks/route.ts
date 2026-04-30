// import connectDB from "@/lib/db";
// import Task from "@/models/Task";
// import jwt from "jsonwebtoken";

// export async function GET(req: Request) {
//   await connectDB();
//   const token = req.headers.get("authorization")?.split(" ")[1];
//   if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });

//   const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
//   // Only find tasks belonging to this specific user
//   const tasks = await Task.find({ user: decoded.userId });
//   return Response.json(tasks);
// }

// export async function POST(req: Request) {
//   await connectDB();
//   const token = req.headers.get("authorization")?.split(" ")[1];
//   const decoded: any = jwt.verify(token!, process.env.JWT_SECRET!);

//   const { taskName, description } = await req.json();
//   const newTask = await Task.create({
//     taskName,
//     description,
//     user: decoded.userId,
//   });
//   return Response.json(newTask);
// }

import connectDB from "@/lib/db"; // Use @/libs/db if you didn't rename the folder
import Task from "@/models/Task";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

// 1. GET ALL TASKS (Only for the logged-in user)
export async function GET(req: Request) {
  try {
    await connectDB();

    // Get token from headers (Bearer <token>)
    const authHeader = req.headers.get("authorization");
    if (!authHeader)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // ONLY find tasks where the 'user' field matches the logged-in user's ID
    const tasks = await Task.find({ user: decoded.userId });

    return NextResponse.json(tasks, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }
}

// 2. CREATE A NEW TASK
export async function POST(req: Request) {
  try {
    await connectDB();
    const { taskName, description, status } = await req.json();

    const authHeader = req.headers.get("authorization");
    if (!authHeader)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // Create the task and link it to the user's ID from the token
    const newTask = await Task.create({
      taskName,
      description,
      status: status || "todo", // default to todo if not provided
      user: decoded.userId,
    });

    return NextResponse.json(newTask, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
// update the task
export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { taskId, taskName, description, status } = await req.json();

    // 1. Check Authentication
    const authHeader = req.headers.get("authorization");
    if (!authHeader)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // 2. Find and Update the task ONLY if it belongs to this user
    // This prevents User A from updating User B's task
    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, user: decoded.userId },
      {
        taskName,
        description,
        status, // This must be "todo", "inprogress", or "complete"
      },
      { new: true, runValidators: true }, // runValidators ensures the enum is checked
    );

    if (!updatedTask) {
      return NextResponse.json(
        { message: "Task not found or unauthorized" },
        { status: 404 },
      );
    }

    return NextResponse.json(updatedTask, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
/// delete the task
export async function DELETE(req: Request) {
  try {
    await connectDB();

    // We get the taskId from the URL query params, e.g., /api/tasks?taskId=123
    const { searchParams } = new URL(req.url);
    const taskId = searchParams.get("taskId");

    if (!taskId) {
      return NextResponse.json(
        { message: "Task ID is required" },
        { status: 400 },
      );
    }

    // Check Authentication
    const authHeader = req.headers.get("authorization");
    if (!authHeader)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // Find and delete ONLY if the task belongs to this user
    const deletedTask = await Task.findOneAndDelete({
      _id: taskId,
      user: decoded.userId,
    });

    if (!deletedTask) {
      return NextResponse.json(
        { message: "Task not found or unauthorized" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Task deleted successfully" },
      { status: 200 },
    );
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
