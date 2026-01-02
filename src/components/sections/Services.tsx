import { useTranslation } from 'react-i18next'

function Services() {
  const { t } = useTranslation()
  return (
    <>
      <div>{t('Services.title')}</div>
    </>
  )
}

export default Services
