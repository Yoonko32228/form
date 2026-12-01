export const ThirdStepCard = ({ personalInfo }) => {
  return (
    <div className="w-full max-w-[550px] mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <p className="text-sm text-slate-500 mb-3">
          Алхам 3 / 3 : Мэдээллээ шалгах
        </p>

        <div className="w-full h-1.5 bg-slate-200 rounded-full">
          <div className="w-full h-1.5 bg-emerald-500 rounded-full"></div>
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
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">Нэр</p>
            <p className="font-semibold text-slate-800">
              {personalInfo.firstName}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">Овог</p>
            <p className="font-semibold text-slate-800">
              {personalInfo.lastName}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">И-мэйл хаяг</p>
          <p className="font-semibold text-slate-800 break-all">
            {personalInfo.email}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">Утасны дугаар</p>
          <p className="font-semibold text-slate-800">{personalInfo.phone}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">Нас</p>
            <p className="font-semibold text-slate-800">{personalInfo.age}</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2">Хот</p>
            <p className="font-semibold text-slate-800">{personalInfo.city}</p>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
          <p className="text-xs text-emerald-600 mb-2">Таны зорилго</p>
          <p className="font-semibold text-emerald-800">{personalInfo.goal}</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <p className="text-sm text-slate-400">
          🎉 Бүртгэлээ дуусгахад бэлэн боллоо!
        </p>
      </div>
    </div>
  );
};
