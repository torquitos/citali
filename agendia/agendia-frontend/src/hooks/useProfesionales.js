import { useState, useEffect, useCallback } from 'react';
import * as profesionalesApi from '../api/profesionales.api';

export function useProfesionales(initialParams = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [params, setParams] = useState(initialParams);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await profesionalesApi.listar(params);
      setData(result.data || result);
      if (result.pagination) setPagination(result.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar profesionales');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, error, pagination, params, setParams, refetch: fetchData };
}
