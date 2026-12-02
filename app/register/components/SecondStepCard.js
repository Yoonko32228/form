export const SecondStepCard = ({ handleOnChange, errors }) => {
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">Алхам 2 / 3 : Таны тухай</p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-2/3 h-1.5 bg-emerald-500 rounded-full"></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">
            Нас
          </label>

          <input
            type="number"
            name="age"
            placeholder="Нас бичнүү!!"
            onChange={handleOnChange}
            className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
          />
          {errors.age && <span className="text-red-400">{errors.age}</span>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">
            Хот
          </label>

          <input
            type="text"
            name="city"
            placeholder="Хотоо бичнүү!!"
            onChange={handleOnChange}
            className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-emerald-500"
          />
          {errors.city && <span className="text-red-400">{errors.city}</span>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-600 mb-3">
          Зорилго
        </label>

        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Программист болох"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            {errors.goal && <span className="text-red-400">{errors.goal}</span>}
            <span className="text-sm text-slate-700">💼 Программист болох</span>
          </label>

          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Өөрийн бизнес эхлүүлэх"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            {errors.goal && <span className="text-red-400">{errors.goal}</span>}
            <span className="text-sm text-slate-700">
              🚀 Өөрийн бизнес эхлүүлэх
            </span>
          </label>

          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Сонирхлоороо"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            {errors.goal && <span className="text-red-400">{errors.goal}</span>}
            <span className="text-sm text-slate-700">🎮 Сонирхлоороо</span>
          </label>
        </div>
      </div>
    </div>
  );
};
