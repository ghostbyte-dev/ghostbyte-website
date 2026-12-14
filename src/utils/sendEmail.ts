import { toast } from "react-toastify";
import type { FormData } from "../components/ContactSection";

export async function sendEmail(data: FormData): Promise<boolean> {
  const apiEndpoint = "/api/email";

  try {
    const res = await fetch(apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const response = await res.json();

    if (!res.ok) {
      throw new Error(response.error || "Failed to send email");
    }

    toast.success("Thank you for your email");
    return true;
  } catch (err) {
    console.error(err);
    toast.error("Failed to send email");
    return false;
  }
}
