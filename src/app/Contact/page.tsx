"use client"
import React, { useState } from 'react'

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })
      if (res.ok) {
        setStatus("sent")
        setName("")
        setEmail("")
        setMessage("")
      } else {
        setStatus("error")
      }
    } catch (err) {
      setStatus("error")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-xl bg-white dark:bg-zinc-900 rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold mb-4 text-black dark:text-white">Contact Us</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-6">Have questions? Send us a message and we'll get back to you.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} required className="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">Message</label>
            <textarea value={message} onChange={e=>setMessage(e.target.value)} required rows={5} className="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>

          <div className="flex items-center space-x-4">
            <button type="submit" disabled={status==="sending"} className="px-4 py-2 bg-black text-white rounded-md">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            {status === "sent" && <span className="text-green-600">Message sent — thank you!</span>}
            {status === "error" && <span className="text-red-600">Failed to send. Try again.</span>}
          </div>
        </form>
      </div>
    </div>
  )
}
