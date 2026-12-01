import { TOURS } from "./tours";

export const ThirdStepCard = ({ personalInfo }) => {
  const [lastName, firstName] = personalInfo.fullName.split(" ");
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">
          Алхам 3 / 3 : Мэдээллээ шалгах
        </p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-full h-1.5 bg-blue-500 rounded-full"></div>
        </div>
      </div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Бүртгэлийн мэдээлэл
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Таны оруулсан мэдээллийг шалгана уу.
        </p>
      </div>
      <div className="space-y-3">
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">Аялал</p>
          <div>
            {TOURS.filter((tour) => tour.id === personalInfo.tourId).map(
              (tour) => (
                <p key={tour.id}>
                  {tour.emoji} {tour.name}
                </p>
              ),
            )}
            <p className="text-slate-400">Явах өдөр: {personalInfo.date}</p>
          </div>
          <p className="font-semibold text-slate-800">
            {personalInfo.firstName}
          </p>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">Аялагч</p>
            <div>
              <p>
                {firstName.toUpperCase()}.{lastName?.charAt(0).toUpperCase()} ·
                {personalInfo.phone}
              </p>
              <p className="text-slate-400">{personalInfo.people} хүн</p>
            </div>
          </div>
        </div>
      </div>
      {TOURS.filter((tour) => tour.id === personalInfo.tourId).map((tour) => (
        <div
          key={tour.id}
          className="p-5 bg-[#eff9ff] mt-4 rounded-lg flex justify-between"
        >
          <h1>
            {tour.price} x {personalInfo.people}
          </h1>
          <h1 className="font-bold text-5xl">
            {tour.price * personalInfo.people}₮
          </h1>
        </div>
      ))}
      <div className="mt-6 text-center">
        <p className="text-sm text-slate-400">
          🎉 Бүртгэлээ дуусгахад бэлэн боллоо!
        </p>
      </div>
    </div>
  );
};
