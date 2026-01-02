import { useTranslation } from 'react-i18next'

function Projects() {
  const { t } = useTranslation()
  return (
    <>
      <div>{t('Projects.title')}</div>
    </>
  )
}

export default Projects
