"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Upload, ImageIcon, Sparkles, Copy, X, Lock } from "lucide-react"
import Image from "next/image"

export function EditorSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState("banana")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleGenerate = async () => {
    if (!prompt || !uploadedImage) return
    setIsGenerating(true)
    setGeneratedImage(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          image: uploadedImage,
        }),
      })

      if (!response.ok) {
        console.error("Failed to generate image")
        return
      }

      const data = await response.json()
      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsGenerating(false)
    }
  }

  const clearImage = () => {
    setUploadedImage(null)
  }

  return (
    <section id="editor" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">Get Started</h2>
          <h3 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Try The AI Editor</h3>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Experience the power of natural language image editing. Transform any photo with simple text commands
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {/* Input Panel */}
          <Card className="border-yellow-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                Prompt Engine
              </CardTitle>
              <CardDescription>Transform your image with AI-powered editing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Model Selection */}
              <div className="space-y-2">
                <Label>AI Model Selection</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="banana">🍌 Banana Editor</SelectItem>
                    <SelectItem value="banana-pro">🍌 Banana Editor Pro</SelectItem>
                    <SelectItem value="seedream">SeeDream 4</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Different models offer unique characteristics and styles
                </p>
              </div>

              {/* Batch Processing Toggle */}
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-4">
                <div className="flex items-center gap-3">
                  <Switch disabled />
                  <div>
                    <Label className="text-sm">Batch Processing</Label>
                    <span className="ml-2 rounded bg-yellow-100 px-1.5 py-0.5 text-xs font-medium text-yellow-700">
                      Pro
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs bg-transparent">
                  <Lock className="h-3 w-3" />
                  Upgrade
                </Button>
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Reference Image</Label>
                  <span className="text-xs text-muted-foreground">0/9</span>
                </div>
                <div
                  className="relative flex min-h-[160px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-yellow-300 bg-yellow-50/50 transition-colors hover:border-yellow-400 hover:bg-yellow-50"
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                >
                  {uploadedImage ? (
                    <div className="relative h-full w-full p-4">
                      <Image
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        width={200}
                        height={200}
                        className="mx-auto max-h-[140px] w-auto rounded-md object-contain"
                      />
                      <button
                        onClick={clearImage}
                        className="absolute right-2 top-2 rounded-full bg-foreground/80 p-1 text-background transition-colors hover:bg-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center gap-2 p-6">
                      <div className="rounded-full bg-yellow-100 p-3">
                        <Upload className="h-6 w-6 text-yellow-600" />
                      </div>
                      <span className="text-sm font-medium text-foreground">Add Image</span>
                      <span className="text-xs text-muted-foreground">Max 10MB</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                    </label>
                  )}
                </div>
              </div>

              {/* Prompt Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Main Prompt</Label>
                  <button className="text-muted-foreground transition-colors hover:text-foreground">
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
                <Textarea
                  placeholder="Describe how you want to transform your image..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button
                className="w-full bg-yellow-500 text-yellow-950 hover:bg-yellow-400"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                <div className="flex items-center justify-center gap-2">
                  {isGenerating ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-yellow-950 border-t-transparent" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>{isGenerating ? "Generating..." : "Generate Now"}</span>
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="border-yellow-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-yellow-500" />
                Output Gallery
              </CardTitle>
              <CardDescription>Your ultra-fast AI creations appear here instantly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[380px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30">
                {generatedImage ? (
                  <Image
                    src={generatedImage || "/placeholder.svg"}
                    alt="Generated"
                    width={400}
                    height={400}
                    className="max-h-[360px] w-auto rounded-md object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
                      <span className="text-3xl">🍌</span>
                    </div>
                    <p className="font-medium text-foreground">Ready for instant generation</p>
                    <p className="mt-1 text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
