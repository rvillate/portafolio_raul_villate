import { useTranslation } from 'react-i18next'

function Services() {
  const { t } = useTranslation()
  return (
    <>
      <div>{t('Nav.Services')}</div>
    </>
  )
}

export default Services
