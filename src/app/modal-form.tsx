
"use client";

import { useState } from "react";
import "./playbook-modal.css";

export default function Modalform() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // PDF Download Function
  function downloadPlaybook() {
    const link = document.createElement("a");

    link.href =
      "/Digital_Kangaroos_2027_Digital_Transformation_Playbook_Refined.pdf";

    link.download = "2027-Digital-Transformation-Playbook.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Iske neeche tumhara validateForm() function rahega

  // Form Validation
  function validateForm(formData: FormData) {
    const newErrors: Record<string, string> = {};

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const designation = String(formData.get("designation") || "").trim();

    if (!name) {
      newErrors.name = "Please enter your full name.";
    }

    if (!email) {
      newErrors.email = "Please enter your business email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!company) {
      newErrors.company = "Please enter your company name.";
    }

    if (!designation) {
      newErrors.designation = "Please select your designation.";
    }

    return newErrors;
  }

  // Submit Form
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setIsError(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Validate all fields
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const designation = String(formData.get("designation") || "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "contact",
          fullName: name,
          companyName: company,
          email: email,
          designation: designation,
        }),  
       
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          "Something went wrong. Please try again."
        );
      }

      // API successful - Download PDF
      downloadPlaybook();

      setIsError(false);
      setMessage(
        "Thank you! Your Playbook is downloading."
      );

      // Reset form
      form.reset();

      setErrors({});

    } catch (error: unknown) {
      setIsError(true);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  // Clear errors on input change
  function handleChange(name: string) {
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  }

  return (
    <div className="pbm-content">

      {/* Badge */}
      <div className="pbm-pill-wrap">
        <span className="pbm-pill">
          FREE DOWNLOAD
        </span>
      </div>

      {/* Heading */}
      <h3 className="pbm-title">
        Get Your Copy of the 2027 Digital <br className="pbm-desktop-break" /> Transformation Playbook
      </h3>

      <p className="pbm-subtitle">
        Enter your details to receive the complete guide.
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="pbm-form"
      >

        <div className="pbm-grid">

          {/* Full Name */}
          <div className="pbm-field">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className={`pbm-input ${
                errors.name ? "pbm-input-error" : ""
              }`}
              onChange={() => handleChange("name")}
            />

            {errors.name && (
              <span className="pbm-error">
                {errors.name}
              </span>
            )}
          </div>

          {/* Business Email */}
          <div className="pbm-field">
            <input
              type="email"
              name="email"
              placeholder="Business Email"
              className={`pbm-input ${
                errors.email ? "pbm-input-error" : ""
              }`}
              onChange={() => handleChange("email")}
            />

            {errors.email && (
              <span className="pbm-error">
                {errors.email}
              </span>
            )}
          </div>

          {/* Company Name */}
          <div className="pbm-field">
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              className={`pbm-input ${
                errors.company ? "pbm-input-error" : ""
              }`}
              onChange={() => handleChange("company")}
            />

            {errors.company && (
              <span className="pbm-error">
                {errors.company}
              </span>
            )}
          </div>

          {/* Designation */}
          <div className="pbm-field">
            <div className="pbm-select-wrap">

              <select
                name="designation"
                defaultValue=""
                className={`pbm-input pbm-select ${
                  errors.designation ? "pbm-input-error" : ""
                }`}
                onChange={() => handleChange("designation")}
              >
                <option value="" disabled>
                  Your Designation
                </option>

                <option value="CEO / Founder">
                  CEO / Founder
                </option>

                <option value="CTO / Technology Head">
                  CTO / Technology Head
                </option>

                <option value="Manager">
                  Manager
                </option>

                <option value="Developer">
                  Developer
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              <span className="pbm-select-arrow">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </span>

            </div>

            {errors.designation && (
              <span className="pbm-error">
                {errors.designation}
              </span>
            )}
          </div>

        </div>

        {/* Submit Button */}
        <div className="pbm-submit-wrap">
          <button
            type="submit"
            disabled={loading}
            className="pbm-submit"
          >
            <span className="pbm-submit-inner">
              {loading
                ? "SUBMITTING..."
                : "GET YOUR FREE COPY"}
            </span>
          </button>
        </div>

        {/* Success / Error Message */}
        {message && (
          <p
            className="pbm-message"
            style={{
              color: isError ? "#d93025" : "#188038",
            }}
          >
            {message}
          </p>
        )}

        {/* Privacy */}
        <p className="pbm-privacy">
          We respect your privacy. Your details will be used to deliver
          the resource and, with your consent, share relevant business insights.
        </p>

      </form>
    </div>
  );
}
