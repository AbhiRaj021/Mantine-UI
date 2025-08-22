import { Helmet } from 'react-helmet-async';

interface PageHeadProps {
  title: string | undefined;
  description: string | undefined;
}

const metaDescription = 'Mantine UI: 120+ premade responsive components built with Mantine';

export function PageHead({ title, description }: PageHeadProps) {
  const _title = title ? `${title} | Mantine` : 'Mantine';
  const _description = description || metaDescription;
  return (
    <Helmet>
      <title>{_title}</title>
      <meta name="description" content={_description} />
      <meta property="og:title" content={_title} />
      <meta property="og:description" content={_description} />
      <meta name="twitter:title" content={_title} />
      <meta name="twitter:description" content={_description} />
    </Helmet>
  );
}
