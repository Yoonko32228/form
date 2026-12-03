"use client";

import { useState } from "react";
import { FormContainer } from "./components/FormContainer";
import { TOURS } from "./components/tours";
import Link from "next/link";
const INITIAL_INFO = {
  tourId: "",
  date: "",
  fullName: "",
  phone: "",
  people: "",
};
const validate = (step, personalInfo) => {
  const errors = {};
  if (step === 1) {
    if (!personalInfo.tourId.trim()) errors.tourId = "Аялалаа сонгонуу";
    if (!personalInfo.date) errors.date = "Өдрөө сонгонуу";
  }
  if (step === 2) {
    if (!personalInfo.fullName.trim()) errors.fullName = "Нэрээ зөв оруулнуу";
    if (!/^[0-9]{8}$/.test(personalInfo.phone?.trim() || ""))
      errors.phone = "Утасны дугаараа зөв оруулна уу";
    if (!personalInfo.people || Number(personalInfo.people) <= 0)
      errors.people = "Хүний тоогоо зөв оруулна уу";
  }
  return errors;
};

export default function Register() {
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [lastName, firstName] = personalInfo.fullName.split(" ");
  const handleOnChange = (event) => {
    const { value, name } = event.target;
    setPersonalInfo({
      ...personalInfo,
      [name]: value,
    });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErros = validate(step, personalInfo);
    setErrors(newErros);
    if (Object.keys(newErros).length > 0) return;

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
          ✈️ Pinetour захиалга
        </h1>

        <p className="text-xl text-slate-400">
          Аяллаа сонгоод 3 алхамаар захиал
        </p>
      </div>

      <div className="bg-white max-w-[1000px] mx-auto p-5 rounded-xl">
        <form onSubmit={handleSubmit}>
          {!isFinished ? (
            <FormContainer
              errors={errors}
              step={step}
              handleOnChange={handleOnChange}
              personalInfo={personalInfo}
            />
          ) : (
            TOURS.filter((tour) => tour.id === personalInfo.tourId).map(
              (tour) => (
                <div
                  key={tour.id}
                  className="text-center py-10 flex flex-col items-center gap-4"
                >
                  <h1 className="text-3xl">{tour.emoji}</h1>
                  <h1 className="text-3xl">Захиалга баталгаажлаа!</h1>
                  <p>
                    {firstName.toUpperCase()}.
                    {lastName?.charAt(0).toUpperCase()}, {personalInfo.date}-нд{" "}
                    {tour.name} руу аялна.
                  </p>
                  <button className="p-6 border-slate-400 rounded-lg border text-center">
                    Шинэ захиалга
                  </button>
                </div>
              ),
            )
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
