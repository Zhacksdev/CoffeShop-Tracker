import { useEffect, useState } from "react";
import { getCoffeeList } from "../service/coffeListService";
import { Coffee } from "../service/coffeListService";
import { City } from "../types/cityTypes";

export function useCoffeeList(city: City) {
  const [data, setData] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);

    async function fetchData() {
      try {
        const res = await getCoffeeList(city);
        setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [city]);

  return { data, loading };
}
