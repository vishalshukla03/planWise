import { connectDB } from "@/lib/db";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req: NextRequest) {

    try {
        await connectDB();
        const token =
            req.cookies.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                {
                    error: "Unauthorized",
                    message: "Token not found"
                },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as {
            userId: string;
        };

        const user = await User.findOne({
            userId: decoded.userId,
        }).select("firstName lastName emailId userId");

        if (!user) {

            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(user);

    } catch (error: any) {
        return NextResponse.json(
            error.message ||
            "Unauthorized"
        );

    }
}