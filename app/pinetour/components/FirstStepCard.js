export const FirstStepCard = ({ handleOnChange, errors }) => {
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">
          Алхам 2 / 3 : Хувийн мэдээлэл
        </p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-2/3 h-1.5 bg-blue-500 rounded-full"></div>
        </div>
      </div>
      <div className="mb-6 mt-2">
        <label className="block text-sm font-semibold text-slate-600 mb-2">
          Овог нэр
        </label>
        <input
          type="text"
          name="fullName"
          placeholder="Овог нэрээ оруулнуу"
          onChange={handleOnChange}
          className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
        />
        {errors.fullName && (
          <span className="text-red-400">{errors.fullName}</span>
        )}
      </div>
      <div className="mb-6 mt-2">
        <label className="block text-sm font-semibold text-slate-600 mb-2">
          Утасны дугаар
        </label>

        <input
          type="tel"
          name="phone"
          placeholder="Утасны дугаараа оруулна уу"
          onChange={handleOnChange}
          className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
        />
        {errors.phone && <span className="text-red-400">{errors.phone}</span>}
      </div>
      <div className="mb-6 mt-2">
        <label className="block text-sm font-semibold text-slate-600 mb-2">
          Хүний тоо
        </label>

        <input
          type="number"
          name="people"
          placeholder="Хүний тоогоо оруулна уу"
          onChange={handleOnChange}
          className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
        />
        {errors.people && <span className="text-red-400">{errors.people}</span>}
      </div>
    </div>
  );
};
