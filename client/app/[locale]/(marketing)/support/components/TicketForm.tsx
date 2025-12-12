"use client";

import { TicketFormProps } from "../types/types";
import { useTicketForm } from "../hooks/useTicketForm";
import { FILE_ACCEPT_TYPES } from "../const/const";

export default function TicketForm({ translations }: TicketFormProps) {
  const {
    formData,
    errors,
    isSubmitting,
    fileInputRef,
    handleInputChange,
    handleFileChange,
    handleFileRemove,
    handleUploadClick,
    handleSubmit,
  } = useTicketForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl h-auto min-h-[600px] md:min-h-[990px] rounded-3xl md:rounded-4xl border border-[rgba(0,0,0,0.12)] bg-[rgba(255,255,255,0.70)] py-8 md:py-[60px] px-4 md:px-[50px]"
      style={{
        boxShadow: "15px 26px 82px -8.958px rgba(0, 0, 0, 0.10)",
      }}
    >
      <h3 className="text-[#111827] text-center font-sf text-[24px] md:text-[32px] font-bold leading-9 md:leading-12 mb-6 md:mb-8">
        {translations.title}
      </h3>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-6 md:gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="fullName" className="text-[#111827] font-sf text-[14px] font-bold leading-5">
              {translations.fields.fullName.label}
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder={translations.fields.fullName.placeholder}
              className={`w-full md:max-w-[323px] h-14 px-4 rounded-2xl border bg-white text-[#1F2937] font-sf text-[16px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent ${
                errors.fullName ? "border-red-500" : "border-[#E5E7EB]"
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 font-sf text-[12px] leading-4">{errors.fullName}</p>
            )}
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="email" className="text-[#111827] font-sf text-[14px] font-bold leading-5">
              {translations.fields.email.label}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={translations.fields.email.placeholder}
              className={`w-full md:max-w-[323px] h-14 px-4 rounded-2xl border bg-white text-[#1F2937] font-sf text-[16px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent ${
                errors.email ? "border-red-500" : "border-[#E5E7EB]"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 font-sf text-[12px] leading-4">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-[#111827] font-sf text-[14px] font-bold leading-5">
            {translations.fields.phone.label}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder={translations.fields.phone.placeholder}
            className="w-full h-14 px-4 rounded-2xl border border-[#E5E7EB] bg-white text-[#1F2937] font-sf text-[16px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="text-[#111827] font-sf text-[14px] font-bold leading-5">
            {translations.fields.subject.label}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder={translations.fields.subject.placeholder}
            className={`w-full h-14 px-4 rounded-2xl border bg-white text-[#1F2937] font-sf text-[16px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent ${
              errors.subject ? "border-red-500" : "border-[#E5E7EB]"
            }`}
          />
          {errors.subject && (
            <p className="text-red-500 font-sf text-[12px] leading-4">{errors.subject}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-[#111827] font-sf text-[14px] font-bold leading-5">
            {translations.fields.message.label}
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder={translations.fields.message.placeholder}
            className={`w-full h-[150px] px-4 py-3 rounded-2xl border bg-white text-[#1F2937] font-sf text-[16px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none ${
              errors.message ? "border-red-500" : "border-[#E5E7EB]"
            }`}
          />
          {errors.message && (
            <p className="text-red-500 font-sf text-[12px] leading-4">{errors.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[#111827] font-sf text-[14px] font-bold leading-5">
            {translations.fields.attachments.label}
          </label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            className="hidden"
            accept={FILE_ACCEPT_TYPES}
          />
          <div
            onClick={handleUploadClick}
            className="w-full h-32 rounded-xl border-2 border-dashed border-[#D1D5DB] bg-[#F9FAFB] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#F3F4F6] transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#9CA3AF]">
              <path d="M7 18C4.23858 18 2 15.7614 2 13C2 10.2386 4.23858 8 7 8C7.54594 8 8.06687 8.10313 8.54562 8.29012C9.24811 6.56112 10.9497 5.33333 13 5.33333C15.7614 5.33333 18 7.57192 18 10.3333C18 10.7001 17.9569 11.0567 17.8767 11.3987C19.2073 12.1902 20.1667 13.6394 20.1667 15.3333C20.1667 17.9101 18.0768 20 15.5 20H7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 8V16M8 12L12 8L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[#6B7280] font-sf text-[14px] font-medium">
              {translations.fields.attachments.uploadText}
            </span>
          </div>
          {formData.files.length > 0 && (
            <div className="flex flex-col gap-2 mt-2">
              {formData.files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-[#F9FAFB] rounded-lg">
                  <span className="text-[#1F2937] font-sf text-[14px] font-medium truncate max-w-[200px]">
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleFileRemove(index)}
                    className="text-red-500 font-sf text-[14px] font-medium hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-center mt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full max-w-[221px] h-14 rounded-full text-black text-center font-sf text-[18px] font-bold leading-7 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(0deg, #F3D0FF 0%, #F3D0FF 100%), #C084FC",
              boxShadow: "0 7.336px 14.9px 0 rgba(52, 3, 44, 0.10), 0 -10px 22.4px 0 #FFF inset",
            }}
          >
            {isSubmitting ? "Submitting..." : translations.fields.submit}
          </button>
        </div>
      </div>
    </form>
  );
}

