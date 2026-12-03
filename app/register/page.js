"use client";

import { use, useState } from "react";
import { FormContainer } from "./components/FormContainer";
import Link from "next/link";

const INITIAL_INFO = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
  city: "",
  goal: "",
};
const validate = (step, personalInfo) => {
  const errors = {};
  if (step === 1) {
    if (!personalInfo.firstName.trim()) errors.firstName = "Нэрээ зөв оруулнуу";
    if (!personalInfo.lastName.trim()) errors.lastName = "Нэрээ зөв оруулнуу";
    if (!personalInfo.email.includes("@"))
      errors.email = "email-ээ зөв оруулнуу";
    if (!/^[0-9]{8}$/.test(personalInfo.phone.trim() || ""))
      errors.phone = "Утасны дугаараа зөв оруулна уу";
  }
  if (step === 2) {
    if (Number(personalInfo.age) <= 0) errors.age = "Насаа зөв оруулнуу";
    if (!personalInfo.city.trim()) errors.city = "Улсаа зөв оруулнуу";
    if (!personalInfo.goal) errors.goal = "Зорилгоо сонгонуу";
  }
  return errors;
};
export default function Register() {
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);
  const [step, setStep] = useState(1);
  const [isFinished, setIsFinished] = useState(false);
  const [errors, setErrors] = useState({});
  const handleOnChange = (event) => {
    const { value, name } = event.target;
    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate(step, personalInfo);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (step === 3) {
      setIsFinished(true);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  return (
    <main className="min-h-screen bg-[#f1f5f9] py-10 px-4 text-black">
      <div className="max-w-[1000px] mx-auto flex flex-col gap-3 mb-8">
        <Link href="./">🏠 Home</Link>
        <h1 className="text-4xl font-bold text-slate-800">
          🌲 Pinecone-д бүртгүүлэх
        </h1>

        <p className="text-xl text-slate-400">3 алхам 2 минут</p>
      </div>

      <div className="bg-white max-w-[1000px] mx-auto p-5 rounded-xl">
        <form onSubmit={handleSubmit}>
          {!isFinished ? (
            <FormContainer
              step={step}
              handleOnChange={handleOnChange}
              personalInfo={personalInfo}
              errors={errors}
            />
          ) : (
            <div className="text-center py-10">
              <h1 className="text-3xl font-bold text-emerald-600">
                🎉 Бүртгэл амжилттай!
              </h1>
              <p className="text-slate-500 mt-3">
                Pinecone-д тавтай морилно уу.
              </p>
            </div>
          )}

          {!isFinished && (
            <div className="flex justify-between mt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  ← Өмнөх
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
              >
                {step === 3 ? "Бүртгүүлэх ✓" : "Дараах →"}
              </button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
