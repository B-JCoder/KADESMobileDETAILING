"use server"

export type ContactFormState = { ok: boolean; message: string }

export async function submitContact(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    vehicle: formData.get("vehicle"),
    service: formData.get("service"),
    message: formData.get("message"),
  }
  // Replace with email/DB integration if desired
  console.log("New one-page inquiry:", payload)
  return {
    ok: true,
    message: "Thanks! We received your request and will reach out shortly.",
  }
}
