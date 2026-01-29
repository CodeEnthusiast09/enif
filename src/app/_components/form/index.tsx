"use client";

import { useState } from "react";
import { Input } from "@/components/input";
import { Textarea } from "@/components/textarea";
import { Select } from "@/components/select";
import { Button } from "@/components/button";
import { SearchableSelect } from "@/components/select/searchable-select";
import { COUNTRIES, HOW_DID_YOU_HEAR } from "@/lib/constants";
import { PhoneInput } from "@/components/input/phone-input";

interface FormData {
  firstName: string;
  lastName: string;
  jobTitle: string;
  companyName: string;
  email: string;
  country: string;
  phoneNumber: string;
  companyWebsite: string;
  processingVolume: string;
  howDidYouHear: string;
  description: string;
}

export const Form = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    jobTitle: "",
    companyName: "",
    email: "",
    country: "",
    phoneNumber: "",
    companyWebsite: "",
    processingVolume: "",
    howDidYouHear: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCountryChange = (values: any[]) => {
    // SearchableSelect returns an array, get the first value
    const selectedCountry = values && values.length > 0 ? values[0].value : "";
    setFormData((prev) => ({
      ...prev,
      country: selectedCountry,
    }));
  };

  const handlePhoneChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      phoneNumber: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <section className="w-full px-4 xl:px-20 pt-16 pb-[150px]">
      <div className="max-w-[600px] mx-auto">
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleChange}
            />
            <Input
              name="lastName"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <Input
            name="jobTitle"
            placeholder="Job Title"
            value={formData.jobTitle}
            onChange={handleChange}
          />

          <Input
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
          />

          <Input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <SearchableSelect
            name="country"
            placeholder="Country"
            options={COUNTRIES}
            onChange={handleCountryChange}
            radius="rounded-xl"
          />

          <PhoneInput name="phoneNumber" onChange={handlePhoneChange} />

          <Input
            name="companyWebsite"
            type="url"
            placeholder="Company Website"
            value={formData.companyWebsite}
            onChange={handleChange}
          />

          <Input
            name="processingVolume"
            placeholder="Current Monthly Processing Volume (USD)"
            value={formData.processingVolume}
            onChange={handleChange}
          />

          <Select
            name="howDidYouHear"
            placeholder="How did you hear about Enif"
            options={HOW_DID_YOU_HEAR}
            value={formData.howDidYouHear}
            onChange={handleChange}
          />

          {/* Description */}
          <Textarea
            name="description"
            placeholder="Description"
            rows={6}
            value={formData.description}
            onChange={handleChange}
          />

          {/* Submit Button */}
          <div className="pt-8">
            <Button
              type="submit"
              variant="primary"
              className="w-full h-14 text-xl font-semibold rounded-full"
            >
              Request Demo
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
