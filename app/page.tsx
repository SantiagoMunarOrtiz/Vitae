import React from 'react';
import { client } from '../lib/client';
import { Product, FooterBanner, HeroBanner, Features, Newsletter } from '../components';

export const revalidate = 60;

export default async function Home() {
  const query = '*[_type == "product"]';
  const products = await client.fetch(query);

  const bannerQuery = '*[_type == "banner"]';
  const bannerData = await client.fetch(bannerQuery);

  return (
    <div>
      <HeroBanner heroBanner={bannerData.length && bannerData[0]} />
      <Features />
      <div className="products-heading">
        <h2>Productos Ecológicos Más Vendidos</h2>
        <p>Artículos sostenibles - Varias opciones respetuosas con el medio ambiente</p>
      </div>

      <div className="products-container">
        {products?.map((product: any) => {
           if (!product || !product.slug || !product.slug.current) return null;
           return <Product key={product._id} product={product} />
        })}
      </div>

      <Newsletter />
      <FooterBanner footerBanner={bannerData && bannerData[0]} />
    </div>
  );
}
