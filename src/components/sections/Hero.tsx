import { useTranslation } from 'react-i18next';

function Hero() {
    const { t } = useTranslation();
    return (
    <section className="hero-section">
      <div className='flex flex-col gap-2 items-start'>
                <span className='text-gray-400'>
                    {t("Home.Hello")}
                </span>
                <span className='text-indigo-500 font-semibold text-3xl'>
                    {t("Global.FirstNameDeveloper")} <span className='text-black'>{t("Global.LastNameDeveloper")}</span>    
                </span>
            </div>
    </section>
  );
}

export default Hero;