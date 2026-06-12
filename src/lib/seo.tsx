import Head from 'next/head';

interface SeoProps {
  title: string;
  description: string;
  image?: string;
}

export const useSeo = ({ title, description, image }: SeoProps) => (
  <Head>
    <title>{title} | SLNS</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={image} />
  </Head>
);
