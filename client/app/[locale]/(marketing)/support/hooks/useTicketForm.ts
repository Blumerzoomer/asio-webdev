import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { TicketFormData, FormErrors } from "../types/types";
import {
  EMAIL_REGEX,
  VALIDATION_ERRORS,
  INITIAL_FORM_DATA,
} from "../const/const";

export function useTicketForm() {
  const [formData, setFormData] = useState<TicketFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData((prev) => ({ ...prev, files: [...prev.files, ...filesArray] }));
    }
  };

  const handleFileRemove = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = VALIDATION_ERRORS.FULL_NAME_REQUIRED;
    }

    if (!formData.email.trim()) {
      newErrors.email = VALIDATION_ERRORS.EMAIL_REQUIRED;
    } else if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = VALIDATION_ERRORS.EMAIL_INVALID;
    }

    if (!formData.subject.trim()) {
      newErrors.subject = VALIDATION_ERRORS.SUBJECT_REQUIRED;
    }

    if (!formData.message.trim()) {
      newErrors.message = VALIDATION_ERRORS.MESSAGE_REQUIRED;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("fullName", formData.fullName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("subject", formData.subject);
      formDataToSend.append("message", formData.message);

      formData.files.forEach((file) => {
        formDataToSend.append("attachments", file);
      });

      console.log("Form submitted:", formData);

      setFormData(INITIAL_FORM_DATA);
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    fileInputRef,
    handleInputChange,
    handleFileChange,
    handleFileRemove,
    handleUploadClick,
    handleSubmit,
  };
}

