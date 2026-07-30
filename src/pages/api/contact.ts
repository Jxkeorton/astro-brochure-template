import type { APIRoute } from "astro";
import { Resend } from "resend";
import { site } from "../../data/site.js";

export const prerender = false;

const MAX_NAME_LEN = 120;
const MAX_MESSAGE_LEN = 3000;

const safeText = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : "";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const hasRequiredConfig = () =>
  Boolean(
    import.meta.env.RESEND_API_KEY &&
    import.meta.env.RESEND_FROM_EMAIL &&
    import.meta.env.CONTACT_TO_EMAIL,
  );

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();

  // Honeypot for simple bots.
  const website = safeText(form.get("website"));
  if (website) {
    return redirect("/?sent=1#contact", 303);
  }

  const name = safeText(form.get("name"));
  const email = safeText(form.get("email"));
  const message = safeText(form.get("message"));

  if (!name || !email || !message) {
    return redirect("/?sent=0#contact", 303);
  }

  if (
    name.length > MAX_NAME_LEN ||
    message.length > MAX_MESSAGE_LEN ||
    !isEmail(email)
  ) {
    return redirect("/?sent=0#contact", 303);
  }

  if (!hasRequiredConfig()) {
    console.error("Missing email environment variables for contact form.");
    return redirect("/?sent=0#contact", 303);
  }

  try {
    const resend = new Resend(import.meta.env.RESEND_API_KEY);

    await resend.emails.send({
      from: import.meta.env.RESEND_FROM_EMAIL,
      to: import.meta.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New ${site.name} enquiry from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join(
        "\n",
      ),
    });

    return redirect("/?sent=1#contact", 303);
  } catch (error) {
    console.error("Failed to send contact enquiry via Resend.", error);
    return redirect("/?sent=0#contact", 303);
  }
};
