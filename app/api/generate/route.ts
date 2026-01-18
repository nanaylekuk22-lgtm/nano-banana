import { NextResponse } from "next/server"

type GenerateRequestBody = {
  prompt?: string
  image?: string
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequestBody
    const prompt = body.prompt?.trim()
    const image = body.image

    if (!prompt || !image) {
      return NextResponse.json({ error: "Missing prompt or image" }, { status: 400 })
    }

    const apiKey = process.env.OPENROUTER_API_KEY

    if (!apiKey) {
      return NextResponse.json({ error: "Missing OPENROUTER_API_KEY" }, { status: 500 })
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": "http://localhost:3001",
        "X-Title": "Nano Banana Demo",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              {
                type: "image_url",
                image_url: {
                  url: image,
                },
              },
            ],
          },
        ],
        modalities: ["image", "text"],
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        {
          error: "Failed to generate image",
          details: errorText,
        },
        { status: 500 },
      )
    }

    const data = await response.json()
    const message = data.choices?.[0]?.message
    const firstImage = message?.images?.[0]

    const imageUrl =
      firstImage?.image_url?.url ??
      firstImage?.imageUrl?.url ??
      null

    if (!imageUrl) {
      return NextResponse.json(
        {
          error: "No image returned from model",
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      imageUrl,
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Unexpected server error",
      },
      { status: 500 },
    )
  }
}

