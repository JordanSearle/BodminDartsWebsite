import { BaseLayout, ButtonLink } from '../components'

const NotFound = () => (
  <BaseLayout
    title="Not Found"
    heading="Page not found"
    intro="Looks like this page missed the board. The page you're looking for doesn't exist or may have been moved."
    actions={<ButtonLink to="/">Back to the home page</ButtonLink>}
  />
)

export default NotFound
