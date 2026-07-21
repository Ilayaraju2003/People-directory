import { useEffect } from "react";
import createState from "./createState";

export default function createQuery(fetchFunction) {
    const [data, setData] = createState([]);
    const [loading, setLoading] = createState(true);
    const [error, setError] = createState(null);

    async function fetchData() {
        try {
            setLoading(true);

            const result = await fetchFunction();

            setData(result);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return {
        data,
        loading,
        error,
        refetch: fetchData,
    };
}