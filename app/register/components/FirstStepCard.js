export const FirstStepCard = ({ handleOnChange, errors }) => {
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">
          Алхам 1 / 3 : Хувийн мэдээлэл
        </p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-1/3 h-1.5 bg-emerald-500 rounded-full"></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">
            Нэр
          </label>

          <input
            type="text"
            name="firstName"
            placeholder="Нэрээ оруулна уу"
            onChange={handleOnChange}
            className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
          />
          {errors.firstName && (
            <span className="text-red-400">{errors.firstName}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">
            Овог
          </label>
          <input
            type="text"
            name="lastName"
            placeholder="Овгоо оруулна уу"
            onChange={handleOnChange}
            className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
          />
          {errors.lastName && (
            <span className="text-red-400">{errors.lastName}</span>
          )}
        </div>
      </div>
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-600 mb-2">
          И-мэйл хаяг
        </label>

        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          onChange={handleOnChange}
          className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
        />
        {errors.email && <span className="text-red-400">{errors.email}</span>}
      </div>
      <div>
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
    </div>
  );
};
