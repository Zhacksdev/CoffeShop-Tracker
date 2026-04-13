import { useEffect, useState } from "react";
import { getCoffeeList } from "../service/coffeListService";

export function useCoffeeList(city: string) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getCoffeeList(city).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [city]);

  return { data, loading };
}