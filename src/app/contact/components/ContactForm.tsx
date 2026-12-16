"use client";
import React, { FC, useState } from "react";
import { Formik, Form, useFormikContext } from "formik";
import { object, string } from "yup";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useSendEmail } from "@/hooks/contact";

const topics = ["Website", "Web app", "E-commerce", "WordPress", "AI feature", "Something else"];

type FormValues = {
  name: string;
  email: string;
  message: string;
};

const validationSchema = object({
  name: string().required("Name is required"),
  email: string().email("Invalid email").required("Email is required"),
  message: string().required("Message is required"),
});

type ControlProps = {
  name: keyof FormValues;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  rows?: number;
};

const Control: FC<ControlProps> = ({ name, label, rows, type = "text", ...rest }) => {
  const { values, errors, touched, handleChange, handleBlur } = useFormikContext<FormValues>();
  const id = `contact-${name}`;
  const error = touched[name] ? errors[name] : undefined;
  const shared = {
    ...rest,
    id,
    name,
    className: "field",
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div className="contact-control">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea {...shared} rows={rows} /> : <input {...shared} type={type} />}
      {error && (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
};

const SubmitButton: FC = () => {
  const { isSubmitting } = useFormikContext<FormValues>();

  return (
    <button type="submit" className="pill pill-d" disabled={isSubmitting}>
      {isSubmitting ? "Sending…" : "Send message"}
    </button>
  );
};

const ContactFormFields: FC = () => {
  const { mutateAsync: sendMessage } = useSendEmail();
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("Web app");
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    const response = await sendMessage({
      ...values,
      message: `Project type: ${topic}\n\n${values.message}`,
    });
    if (response.success) {
      setSent(true);
    } else {
      setServerError([response.errors ?? "Something went wrong. Please try again."].flat().join(", "));
    }
  };

  if (sent) {
    return (
      <div className="contact-form contact-sent" role="status">
        <span className="mark mark-round" aria-hidden="true">✓</span>
        <h2 className="d3">Message sent.</h2>
        <p className="copy">Thanks for reaching out. I&apos;ll get back to you within a day.</p>
        <button type="button" onClick={() => setSent(false)} className="pill pill-o">
          Send another
        </button>
      </div>
    );
  }

  return (
    <Formik
      initialValues={{ name: "", email: "", message: "" }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className="contact-form zoom" noValidate>
        <h2 className="d3">Tell me about your project.</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
          <Control name="name" label="Your name" placeholder="Jane Doe" autoComplete="name" />
          <Control name="email" label="Email" placeholder="jane@company.com" type="email" autoComplete="email" />
        </div>
        <fieldset>
          <legend>What are we building?</legend>
          <div className="chips">
            {topics.map((label) => (
              <button
                key={label}
                type="button"
                className={label === topic ? "chip on" : "chip"}
                aria-pressed={label === topic}
                onClick={() => setTopic(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <Control name="message" label="Message" placeholder="Stack, problem, timeline, anything that helps." rows={6} />
        {serverError && (
          <span className="field-error" role="alert">
            {serverError}
          </span>
        )}
        <div className="contact-end">
          <span>NDA on request · Reply within a day</span>
          <SubmitButton />
        </div>
      </Form>
    </Formik>
  );
};

const queryClient = new QueryClient();

export const ContactForm: FC = () => (
  <QueryClientProvider client={queryClient}>
    <ContactFormFields />
  </QueryClientProvider>
);
