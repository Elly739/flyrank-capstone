import { useState, useCallback } from "react";

export type Theme = "light" | "dark" | "system";

export interface SettingsFormValues {
  fullName: string;
  email: string;
  theme: Theme;
  notifications: boolean;
}

export interface SettingsFormProps {
  initialValues?: Partial<SettingsFormValues>;
  onSubmit?: (values: SettingsFormValues) => void | Promise<void>;
  submitLabel?: string;
}

interface Errors {
  fullName?: string;
  email?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: SettingsFormValues): Errors {
  const errors: Errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export default function SettingsForm({
  initialValues,
  onSubmit,
  submitLabel = "Save Settings",
}: SettingsFormProps) {
  const [values, setValues] = useState<SettingsFormValues>({
    fullName: initialValues?.fullName ?? "",
    email: initialValues?.email ?? "",
    theme: initialValues?.theme ?? "system",
    notifications: initialValues?.notifications ?? true,
  });

  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleCheckbox = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, checked } = e.target;
      setValues((prev) => ({ ...prev, [name]: checked }));
    },
    []
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const fieldErrors = validate({ ...values, [name]: values[name as keyof SettingsFormValues] });
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name as keyof Errors] }));
    },
    [values]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setTouched({ fullName: true, email: true, theme: true, notifications: true });

      const allErrors = validate(values);
      setErrors(allErrors);

      if (Object.keys(allErrors).length > 0) {
        return;
      }

      setSubmitting(true);
      try {
        await onSubmit?.(values);
      } finally {
        setSubmitting(false);
      }
    },
    [values, onSubmit]
  );

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
    boxSizing: "border-box",
  };

  const errorStyle: React.CSSProperties = {
    color: "#dc2626",
    fontSize: 14,
    marginTop: 4,
    textAlign: "left",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontWeight: 500,
    color: "var(--text-h)",
    marginBottom: 6,
    textAlign: "left",
  };

  const fieldStyle: React.CSSProperties = {
    marginBottom: 20,
    textAlign: "left",
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div style={fieldStyle}>
        <label htmlFor="fullName" style={labelStyle}>
          Full Name <span style={{ color: "#dc2626" }}>*</span>
        </label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          style={inputStyle}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        {touched.fullName && errors.fullName && (
          <p id="fullName-error" style={errorStyle} role="alert">
            {errors.fullName}
          </p>
        )}
      </div>

      <div style={fieldStyle}>
        <label htmlFor="email" style={labelStyle}>
          Email <span style={{ color: "#dc2626" }}>*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          style={inputStyle}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {touched.email && errors.email && (
          <p id="email-error" style={errorStyle} role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div style={fieldStyle}>
        <label htmlFor="theme" style={labelStyle}>
          Theme
        </label>
        <select
          id="theme"
          name="theme"
          value={values.theme}
          onChange={handleChange}
          onBlur={handleBlur}
          style={inputStyle}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
      </div>

      <div style={fieldStyle}>
        <label htmlFor="notifications" style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <input
            id="notifications"
            type="checkbox"
            name="notifications"
            checked={values.notifications}
            onChange={handleCheckbox}
            onBlur={handleBlur}
            style={{ width: 18, height: 18, cursor: "pointer" }}
          />
          <span>Enable notifications</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "12px 16px",
          fontSize: 16,
          fontWeight: 600,
          border: "none",
          borderRadius: 8,
          background: "var(--accent)",
          color: "#fff",
          cursor: submitting ? "not-allowed" : "pointer",
          opacity: submitting ? 0.7 : 1,
          marginTop: 8,
        }}
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
