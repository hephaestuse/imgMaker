// HafizCardWithBackground.jsx
import { useRef, useEffect, useState } from "react";
import html2canvas from "html2canvas";
import ResponsiveText from "../components/ResponsiveText";
import { LiaInstagram, LiaTelegram } from "react-icons/lia";
import { zekrHaft } from "../constants/weekfrazes";

export default function Generator() {
  const ref = useRef(null);
  const [geregoryTody, setGeregoryTody] = useState("");
  const [jalaliToday, setJalaliToday] = useState("");
  const [arabiToday, setArabiToday] = useState("");
  const [weekDay, setWeekDay] = useState("");

  useEffect(() => {
    const now = new Date();
    const jalaliFormatter = new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    setJalaliToday(jalaliFormatter.format(now));
  }, []);

  const handleCapture = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2 });
    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "hafiz-card.png";
    a.click();
    a.remove();
  };
  const handleClick = () => {
    const now = new Date();

    const weekday = new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
    }).format(now);
    // تاریخ امروز به شمسی (فارسی)
    const formatter = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    // خروجی: "17 آبان 1404"
    let formatted = formatter.format(now);
    setWeekDay(weekday);
    setJalaliToday(formatted);

    const enFormatter = new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    let en = enFormatter.format(now);
    let [month, day, year] = en.replace(",", "").split(" ");
    en = `${day} ${month} ${year}`;
    setGeregoryTody(en);

    const arformatter = new Intl.DateTimeFormat("ar-SA-u-nu-latn", {
      day: "numeric",
      month: "long",
      year: "numeric",
      calendar: "islamic",
    });
    let arformatted = arformatter.format(now);
    arformatted = arformatted.replace(/\s*هـ?$/, "");
    arformatted = arformatted.replace(/ /g, "\u00A0");
    console.log(arformatted);

    setArabiToday(arformatted);
  };

  return (
    <>
      <div className="flex  items-center justify-center gap-8 bg-gray-200">
        <button onClick={handleCapture} className="w-[300px] h-[100px] bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 text-4xl">
          دانلود تصویر
        </button>
        <button
          onClick={handleClick}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          گرفتن تاریخ امروز
        </button>
        <div
          ref={ref}
          style={{
            width: "1080px",
            height: "1920px",
            position: "relative",
            backgroundImage: `url("images/temp.png")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "white",
          }}
          className="flex flex-col relative"
        >
          {/* تاریخ */}
          <div className="text-center absolute left-[655px] top-[160px] w-[250px]">
            <p className="font-modamfanum font-semibold text-[49px]  leading-[1]">
              {weekDay}
            </p>
          </div>
          <div className="text-center absolute left-[655px] top-[215px] w-[250px]">
            <span className="font-modamfanum font-black text-[28px]  leading-[1]">
              {jalaliToday}
            </span>
          </div>
          <span
            dir="ltr"
            className="w-[240px] font-modam font-bold text-[25px] absolute left-[180px] top-[170px] leading-[1]"
          >
            {/* 08&nbsp;November&nbsp;2025 */}
            {geregoryTody}
          </span>
          <span className="tracking-wide w-[240px] font-modamfanum text-center font-bold text-[25px] absolute left-[180px] top-[215px] leading-[1]">
            {/* 7 1&nbsp;ربیع الأول&nbsp;7 4 4 1 */}
            {arabiToday}
          </span>

          <div className="text-[#08663D] h-[1300px] w-[950px] absolute top-[260px] left-1/2 -translate-x-1/2">
            <ResponsiveText min={12} max={60}>
              بسم الله الرحمن الرحیم
              <br /> اللّٰهُمَّ رَبَّ النُّورِ الْعَظِیمِ، وَرَبَّ الْکُرْسِیِّ
              الرَّفِیعِ، وَرَبَّ الْبَحْرِ الْمَسْجُورِ، وَمُنْزِلَ التَّوْراةِ
              وَالْإِنْجِیلِ وَالزَّبُورِ، وَرَبَّ الظِّلِّ وَالْحَرُورِ،
              وَمُنْزِلَ الْقُرْآنِ الْعَظِیمِ، وَرَبَّ الْمَلائِکَةِ
              الْمُقَرَّبِینَ وَالْأَنْبِیاءِ وَ الْمُرْسَلِینَ.اللّٰهُمَّ
              إِنِّی أَسْأَلُکَ بِوَجْهِکَ الْکَرِیمِ وَبِنُورِ وَجْهِکَ
              الْمُنِیرِ وَمُلْکِکَ الْقَدِیمِ، یَا حَیُّ یَا قَیُّومُ،
              أَسْأَلُکَ بِاسْمِکَ الَّذِی أَشْرَقَتْ بِهِ السَّمَاواتُ
              وَالْأَرَضُونَ، وَبِاسْمِکَ الَّذِی یَصْلَحُ بِهِ الْأَوَّلُونَ
              وَالْآخِرُونَ، یَا حَیّاً قَبْلَ کُلِّ حَیٍّ، وَیَا حَیّاً بَعْدَ
              کُلِّ حَیٍّ، وَیَاحَیّاً حِینَ لَاحَیَّ، یَا مُحْیِیَ الْمَوْتیٰ،
              وَمُمِیتَ الْأَحْیاءِ، یَا حَیُّ لَاإِلٰهَ إِلّا أَنْتَ؛اللّٰهُمَّ
              بَلِّغْ مَوْلانَا الْإِمامَ الْهادِیَ الْمَهْدِیَّ الْقائِمَ
              بِأَمْرِکَ صَلَواتُ اللّٰهِ عَلَیْهِ وَعَلَیٰ آبائِهِ
              الطَّاهِرِینَ عَنْ جَمِیعِ الْمُؤْمِنِینَ وَالْمُؤْمِناتِ فِی
              مَشارِقِ الْأَرْضِ وَمَغارِبِها، سَهْلِها وَجَبَلِها، وَبَرِّها
              وَبَحْرِها، وَعَنِّی وَعَنْ وَالِدَیَّ مِنَ الصَّلَواتِ زِنَةَ
              عَرْشِاللّٰهِ، وَمِدادَ کَلِماتِهِ، وَمَا أَحْصاهُ عِلْمُهُ،
              وَأَحاطَ بِهِ کِتابُهُ.اللّٰهُمَّ إِنِّی أُجَدِّدُ لَهُ فِی
              صَبِیحَةِ یَوْمِی هٰذَا وَمَا عِشْتُ مِنْ أَیَّامِی عَهْداً
              وَعَقْداً وَبَیْعَةً لَهُ فِی عُنُقِی لَا أَحُولُ عَنْها وَلَا
              أَزُولُ أَبَداً، اللّٰهُمَّ اجْعَلْنِی مِنْ أَنْصارِهِ
              وَأَعْوانِهِ، وَالذَّابِّینَ عَنْهُ، والْمُسارِعِینَ إِلَیْهِ فِی
              قَضاءِ حَوَائِجِهِ، وَالْمُمْتَثِلِینَ لِأَوامِرِهِوَالْمُحامِینَ
              عَنْهُ، وَالسَّابِقِینَ إِلیٰ إِرادَتِهِ، وَالْمُسْتَشْهَدِینَ
              بَیْنَ یَدَیْهِ؛اللّٰهُمَّ إِنْ حالَ بَیْنِی وَبَیْنَهُ الْمَوْتُ
              الَّذِی جَعَلْتَهُ عَلَیٰ عِبادِکَ حَتْماً مَقْضِیّاً
              فَأَخْرِجْنِی مِنْ قَبْرِی مُؤْتَزِراً کَفَنِی، شاهِراً سَیْفِی،
              مُجَرِّداً قَناتِی، مُلَبِّیاً دَعْوَةَ الدَّاعِی فِی الْحاضِرِ
              وَالْبادِی. اللّٰهُمَّ أَرِنِی الطَّلْعَةَ الرَّشِیدَةَ،
              وَالْغُرَّةَ الْحَمِیدَةَ، وَاکْحَُلْناظِرِی بِنَظْرَةٍ مِنِّی
              إِلَیْهِ، وَعَجِّلْ فَرَجَهُ، وَسَهِّلْ مَخْرَجَهُ، وَأَوْسِعْ
              مَنْهَجَهُ، وَاسْلُکْ بِی مَحَجَّتَهُ، وَأَنْفِذْ أَمْرَهُ،
              وَاشْدُدْ أَزْرَهُ.وَاعْمُرِ اللّٰهُمَّ بِهِ بِلادَکَ، وَأَحْیِ
              بِهِ عِبادَکَ، فَإِنَّکَ قُلْتَ وَقَوْلُکَ الْحَقُّ:﴿ ظَهَرَ
              الْفَسٰادُ فِی الْبَرِّ وَ الْبَحْرِ بِمٰا کَسَبَتْ أَیْدِی
              النّٰاسِ ﴾، فَأَظْهِرِ اللّٰهُمَّ لَنا وَلِیَّکَ وَابْنَ بِنْتِ
              نَبِیِّکَ الْمُسَمَّیٰ بِاسْمِ رَسُولِکَ، حَتَّیٰ لَایَظْفَرَ
              بِشَیْءٍ مِنَ الْباطِلِ إِلّا مَزَّقَهُ،وَیُحِقَّ الْحَقَّ
              وَیُحَقِّقَهُ؛وَاجْعَلْهُ اللّٰهُمَّ مَفْزَعاً لِمَظْلُومِ
              عِبادِکَ، وَناصِراً لِمَنْ لَایَجِدُ لَهُ ناصِراً غَیْرَکَ،
              وَمُجَدِّداً لِمَا عُطِّلَ مِنْ أَحْکامِ کِتابِکَ، وَمُشَیِّداً
              لِمَا وَرَدَ مِنْ أَعْلامِ دِینِکَ وَسُنَنِ نَبِیِّکَ صَلَّی
              اللّٰهُ عَلَیْهِ وآلِهِ، وَاجْعَلْهُ اللّٰهُمَّ مِمَّنْ
              حَصَّنْتَهُ مِنْ بَأْسِ الْمُعْتَدِینَ.اللّٰهُمَّ وَسُرَّ
              نَبِیَّکَ مُحَمَّداً صَلَّی اللّٰهُ عَلَیْهِ وآلِهِ بِرُؤْیَتِهِ
              وَمَنْ تَبِعَهُ عَلَیٰ دَعْوَتِهِ، وَارْحَمِ اسْتِکانَتَنا
              بَعْدَهُ. اللَّهُمَّ اکْشِفْ هٰذِهِ الْغُمَّةَ عَنْ هٰذِهِ
              الْأُمَّةِ بِحُضُورِهِ، وَعَجِّلْ لَنا ظُهُورَهُ، إِنَّهُمْ
              یَرَوْنَهُ بَعِیداً وَنَرَاهُ قَرِیباً، بِرَحْمَتِکَ یَا أَرْحَمَ
              الرَّاحِمِینَ. الْعَجَلَ الْعَجَلَ یَا مَوْلایَ یَا صاحِبَ
              الزَّمانِ.
            </ResponsiveText>
          </div>

          {/* شعر حافظ */}
          <div className="w-[650px] text-center absolute bottom-[195px] left-1/2 -translate-x-1/2">
            <p className="font-modamfanum font-black text-[28px] leading-[1]">
              زکر امروز "{zekrHaft[weekDay]}"
            </p>
          </div>

          <div className="absolute left-[215px] bottom-[70px] items-center">
            <p className="font-modamfanum font-bold text-[28px] leading-[1]">
              www.khabarfoori.com
            </p>
          </div>

          <div
            dir="ltr"
            className="absolute right-[125px] bottom-[70px] flex gap-6"
          >
            <span className="flex font-modamfanum font-semibold text-[23px]  items-center">
              <LiaInstagram className="text-[33px]" />
              @akhbare.fori
            </span>
            <span className="flex font-modamfanum font-semibold text-[23px]  items-center">
              <LiaTelegram className="text-[33px]" />
              @akhbarefori
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
