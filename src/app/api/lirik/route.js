import { NextResponse } from "next/server";
import { getConnection } from "../../../../lib/connect";

export async function GET(request) {
    const db = getConnection();
    try {
        const query = db.prepare("SELECT * FROM song").all();
    return new NextResponse(JSON.stringify(query), {
        status: 200,
        headers: {
            "Content-Type": "application/json",
        },
    });
    } catch (error) {
        return new NextResponse(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: {
                "Content-Type": "application/json",
            },
        });
    }
    
}