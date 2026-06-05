import { connectDB } from "@/lib/db";
import User from "@/models/user.model";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { validateSignUpData } from "@/utils/validation";
import { generateUserId } from "@/utils/generateUserId";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    validateSignUpData(body);
    const {
      firstName,
      lastName,
      emailId,
      password,
    } = body;

    const email = emailId.toLowerCase().trim();

    const existingUser = await User.findOne({
      emailId: email,
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }
     
    const userId = await generateUserId();
    const hashedPassword = await bcrypt.hash( password, 10 );

    const newUser = await User.create({
      userId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      emailId: email,
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        user: {
          id: newUser._id,
          userId : newUser.userId,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          emailId: newUser.emailId,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    if (err.code === 11000) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        error:
          err.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}