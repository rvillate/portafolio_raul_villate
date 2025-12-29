import { useTranslation } from 'react-i18next';
import './Hero.css';
import { Button } from 'react-bootstrap';

function Hero() {
  const { t } = useTranslation();
  return (
    <div className="hero-section grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className='flex flex-col gap-2 items-start'>
        <span className='hero-hello'>
          {t("Hero.Hello")}
        </span>
        <span className='text-indigo-500 font-semibold text-4xl'>
          {t("Global.FirstNameDeveloper")} <span className='hero-lastname'>{t("Global.LastNameDeveloper")}</span>
        </span>

        <span className='text-indigo-500 font-semibold text-2xl'>
          {t("Hero.Description")}
        </span>

        <p className='text-gray-400 text-left hero-profile'>
          {t("Hero.Profile")}
        </p>

        <Button className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-500 text-white shadow-xl/20 shadow-indigo-500/50" variant='outline-secondary'>
          Subscribe
        </Button>

      </div>
      <div>
        <img src="https://img.freepik.com/foto-gratis/retrato-hombre-blanco-aislado_53876-40306.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
      </div>

    </div>
  );
}

export default Hero;
