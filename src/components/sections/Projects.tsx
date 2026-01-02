import { useTranslation } from 'react-i18next'

function Projects() {
  const { t } = useTranslation()
  return (
    <>
      <div>{t('Nav.Projects')}</div>
    </>
  )
}

export default Projects
