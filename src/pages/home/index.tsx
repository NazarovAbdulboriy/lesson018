import { memo } from 'react';
import { useFetch } from '../../hooks/useFetch';
import ProductView from '../../components/product-view/ProductView';

export interface IProduct {
  id: number
  title: string
  price: number
  thumbnail: string
}

export interface IResponse {
  limit: number
  products: IProduct[]
  skip:number
  total: number
}

const Home = () => {
  const {data, loading} = useFetch<IResponse>("products")

  return (
    <div className="Index">
      <h2 className="text-3xl">Home</h2>
      {
        loading && <p className='text-center'>Loading...</p>
      }
      <ProductView data={data?.products}/>
    </div>
  );
};

export default memo(Home);