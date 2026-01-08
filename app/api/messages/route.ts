import { type NextRequest, NextResponse } from "next/server"

const messages: Array<{
  id: string
  senderName: string
  senderEmail: string
  senderPhone: string
  contactMethod: string
  message: string
  itemId: string
  itemTitle: string
  finderName: string
  createdAt: string
}> = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { senderName, senderEmail, senderPhone, contactMethod, message, itemId, itemTitle, finderName } = body

   
    if (!senderName || !senderEmail || !message || !itemId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(senderEmail)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

   
    const newMessage = {
      id: `msg_${Date.now()}`,
      senderName,
      senderEmail,
      senderPhone,
      contactMethod,
      message,
      itemId,
      itemTitle,
      finderName,
      createdAt: new Date().toISOString(),
    }

    messages.push(newMessage)

    console.log("[v0] Message stored:", newMessage.id)

    return NextResponse.json(
      {
        success: true,
        messageId: newMessage.id,
        message: "Message sent successfully",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error processing message:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}

export async function GET() {
  
  return NextResponse.json(messages)
}
