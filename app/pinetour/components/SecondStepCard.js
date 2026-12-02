import { TOURS } from "./tours";

export const SecondStepCard = ({ handleOnChange, errors }) => {
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">
          Алхам 1 / 3 : Хувийн мэдээлэл
        </p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-1/3 h-1.5 bg-blue-500 rounded-full"></div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-600 mb-3">
          Аялал
        </label>

        <div className="flex flex-col gap-3">
          {TOURS.map((tour) => {
            return (
              <label
                key={tour.id}
                className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-blue-500 flex gap-5"
              >
                <input
                  type="radio"
                  name="tourId"
                  value={`${tour.id}`}
                  onChange={handleOnChange}
                  className="accent-emerald-500"
                />
                <h1 className="text-5xl">{tour.emoji}</h1>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-slate-700">{tour.name}</span>
                  <span className="text-sm text-slate-700">
                    {tour.days} хоног - {tour.price}₮
                  </span>
                </div>
              </label>
            );
          })}
          {errors.tourId && (
            <span className="text-red-400">{errors.tourId}</span>
          )}
        </div>
      </div>
      <div>
        <input
          type="date"
          name="date"
          onChange={handleOnChange}
          className="w-full h-10 mt-5 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-blue-500"
        />
        {errors.date && <span className="text-red-400">{errors.date}</span>}
      </div>
    </div>
  );
};
