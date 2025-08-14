import { useQuery } from "@tanstack/react-query";
import { memo } from "react";
import { api } from "../../api";
import ProductView from "../../components/product-view/ProductView";

const Contact = () => {
  const {data, isLoading, error} = useQuery({ 
    queryKey: ["laylo"], 
    queryFn: () => api.get("products").then(res => res.data)
  });

  return (
    <div className="Index">
      <h2 className="text-3xl">Contact</h2>
      {isLoading && <p className="text-center">Loading...</p>}
      <ProductView data={data?.products}/>
    </div>
  );
};

export default memo(Contact);
