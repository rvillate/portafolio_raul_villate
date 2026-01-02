import { useTranslation } from 'react-i18next';
import photoProfile from '../../assets/images/photo_profile_wte.png';
import './Hero.css';

function Hero() {
  const { t } = useTranslation();
  return (
    <div className="hero-section grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className='flex flex-col gap-2 items-start'>
        <span className='hero-hello'>
          {t("Hero.hello")}
        </span>
        <span className='text-indigo-500 font-semibold text-4xl'>
          {t("Global.firstNameDeveloper")} <span className='hero-lastname'>{t("Global.lastNameDeveloper")}</span>
        </span>

        <span className='text-indigo-500 font-semibold text-2xl'>
          {t("Hero.description")}
        </span>

        <p className='text-gray-400 text-left hero-profile'>
          {t("Hero.profile")}
        </p>

        <p className='text-gray-400 text-left hero-profile'>
          {t("Hero.profile")}
        </p>

        <p className='text-gray-400 text-left hero-profile'>
          {t("Hero.profile")}
        </p>

        <button className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-500 text-white shadow-xl/20 shadow-indigo-500/50">
          {t('Hero.cta.primary')}
        </button>

      </div>
      <div className="contenedor">
        <img
          src={photoProfile}
          alt={t('Hero.imageAlt')}
          className="imagen"
        />
    </div>

    </div>
  );
}

export default Hero;
