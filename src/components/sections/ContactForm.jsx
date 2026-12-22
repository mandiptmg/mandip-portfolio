import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Button from "@/components/common/Button";
import { cn, todayISO } from "@/utils/helpers";
import contact from "@/data/contact.json";
import pricing from "@/data/pricing.json";
import services from "@/data/services.json";
import siteConfig from "@/data/siteConfig.json";

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailJsConfigured = Boolean(
  EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey,
);

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number"),
  propertyType: z
    .string()
    .min(1, "Select a property type")
    .refine((v) => contact.propertyTypes.includes(v), "Select a property type"),
  location: z.string().trim().min(2, "Enter the property location"),
  date: z
    .string()
    .min(1, "Choose a preferred booking date")
    .refine((v) => v >= todayISO(), "Choose today or a future date"),
  message: z
    .string()
    .trim()
    .min(10, "Please add a few details (at least 10 characters)")
    .max(1500, "Please keep your message under 1,500 characters"),
});

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/70 dark:text-white/60"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("idle"); // idle | sending | success | fallback | error

  // Prefill the message when arriving from a service or pricing CTA.
  const pkg = pricing.packages.find((p) => p.id === params.get("package"));
  const service = services.items.find((s) => s.id === params.get("service"));
  const defaultMessage = pkg
    ? `I'd like to book the ${pkg.name} package.`
    : service
      ? `I'm interested in ${service.title}.`
      : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      propertyType: "",
      location: "",
      date: "",
      message: defaultMessage,
    },
  });

  const L = contact.labels;
  const P = contact.placeholders;

  const fieldProps = (name) => ({
    id: name,
    "aria-invalid": errors[name] ? "true" : "false",
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: cn("field", errors[name] && "field-error"),
    ...register(name),
  });

  const onSubmit = async (values) => {
    setStatus("sending");
    try {
      if (emailJsConfigured) {
        const { default: emailjs } = await import("@emailjs/browser");
        await emailjs.send(
          EMAILJS.serviceId,
          EMAILJS.templateId,
          {
            from_name: values.name,
            reply_to: values.email,
            phone: values.phone,
            property_type: values.propertyType,
            property_location: values.location,
            preferred_date: values.date,
            message: values.message,
            to_email: siteConfig.contact.email,
          },
          { publicKey: EMAILJS.publicKey },
        );
        setStatus("success");
        reset({
          ...values,
          name: "",
          email: "",
          phone: "",
          propertyType: "",
          location: "",
          date: "",
          message: "",
        });
      } else {
        // No EmailJS keys configured: hand the enquiry to the visitor's email app instead.
        const body = [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Phone: ${values.phone}`,
          `Property type: ${values.propertyType}`,
          `Location: ${values.location}`,
          `Preferred date: ${values.date}`,
          "",
          values.message,
        ].join("\n");
        window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
          `Booking enquiry: ${values.propertyType} in ${values.location}`,
        )}&body=${encodeURIComponent(body)}`;
        setStatus("fallback");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
      aria-label="Booking enquiry form"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label={L.name} error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder={P.name}
            {...fieldProps("name")}
          />
        </Field>
        <Field id="email" label={L.email} error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder={P.email}
            {...fieldProps("email")}
          />
        </Field>
        <Field id="phone" label={L.phone} error={errors.phone?.message}>
          <input
            type="tel"
            autoComplete="tel"
            placeholder={P.phone}
            {...fieldProps("phone")}
          />
        </Field>
        <Field
          id="propertyType"
          label={L.propertyType}
          error={errors.propertyType?.message}
        >
          <select {...fieldProps("propertyType")}>
            <option value="">{P.propertyType}</option>
            {contact.propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="location"
          label={L.location}
          error={errors.location?.message}
        >
          <input
            type="text"
            placeholder={P.location}
            {...fieldProps("location")}
          />
        </Field>
        <Field id="date" label={L.date} error={errors.date?.message}>
          <input type="date" min={todayISO()} {...fieldProps("date")} />
        </Field>
      </div>

      <Field id="message" label={L.message} error={errors.message?.message}>
        <textarea rows={5} placeholder={P.message} {...fieldProps("message")} />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          variant="dark"
          size="lg"
          disabled={status === "sending"}
          className="disabled:opacity-60"
        >
          {status === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />{" "}
              {L.sending}
            </>
          ) : (
            <>
              {L.submit} <Send size={15} aria-hidden="true" />
            </>
          )}
        </Button>

        <div aria-live="polite" className="text-sm">
          {status === "success" && (
            <p className="flex items-start gap-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />{" "}
              {contact.successMessage}
            </p>
          )}
          {status === "fallback" && (
            <p className="flex items-start gap-2 text-ink dark:text-white/80">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-accent-dark dark:text-accent"
                aria-hidden="true"
              />{" "}
              {contact.fallbackMessage}
            </p>
          )}
          {status === "error" && (
            <p
              role="alert"
              className="flex items-start gap-2 text-red-600 dark:text-red-400"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />{" "}
              Something went wrong sending your enquiry. Please try again or
              contact me on WhatsApp.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
