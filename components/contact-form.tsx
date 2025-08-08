"use client"

import { useEffect } from "react"
import { useFormState } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { submitContact } from "@/app/actions/submit-contact"

export default function ContactForm() {
  const [state, formAction] = useFormState(submitContact, { ok: false, message: "" })

  useEffect(() => {
    if (state?.ok) {
      // Optionally reset form or show a toast
    }
  }, [state])

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-white">Full name</Label>
        <Input id="name" name="name" placeholder="First Last" required className="bg-white/80" />
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email" className="text-white">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required className="bg-white/80" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone" className="text-white">Phone</Label>
          <Input id="phone" name="phone" type="tel" placeholder="(619) 787-7150" required className="bg-white/80" />
        </div>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="vehicle" className="text-white">Vehicle type</Label>
          <Input id="vehicle" name="vehicle" placeholder="Sedan, SUV, RV, etc." className="bg-white/80" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="service" className="text-white">Service</Label>
          <Select name="service">
            <SelectTrigger id="service" className="bg-white/80">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Bronze Detail">Bronze Detail</SelectItem>
              <SelectItem value="Silver Detail">Silver Detail</SelectItem>
              <SelectItem value="Gold Detail">Gold Detail</SelectItem>
              <SelectItem value="Diamond Detail">Diamond Detail</SelectItem>
              <SelectItem value="Ceramic Coating">Ceramic Coating</SelectItem>
              <SelectItem value="Other / Custom">Other / Custom</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message" className="text-white">Tell us about your vehicle</Label>
        <Textarea id="message" name="message" rows={5} className="bg-white/80" placeholder="Year, make, model, condition, location, preferred date..." />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 shadow-md">
          Send request
        </Button>
        <Button asChild variant="outline" className="bg-white/20 text-white border-white/30">
          <a href="tel:16197877150">Or call (619) 787-7150</a>
        </Button>
      </div>
      {state?.message ? (
        <div role="status" className="rounded-md border border-white/30 bg-white/20 text-white p-4 text-sm">
          {state.message}
        </div>
      ) : null}
    </form>
  )
}
