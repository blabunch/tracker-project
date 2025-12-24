import { useState, useCallback } from "react";
import { fetchCs2Stats } from "../api/cs2Api";
import { fetchDotaStats } from "../api/dota2Api";
import { fetchValorantStats } from "../api/valorantApi";

const apiStrategies = {
  cs2: fetchCs2Stats,
  dota: fetchDotaStats,
  valorant: fetchValorantStats,
};

export const usePlayerStats = () => {
  const [data, setData] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const resetData = useCallback(() => {
      setData(null);
      setError(null);
      setLoading(false);
  }, []);

  const fetchStats = useCallback(async (query, gameName = 'cs2', param = null) => {
    setLoading(true);
    setError(null);
    setData(null); 

    const fetchFn = apiStrategies[gameName];

    if (!fetchFn) {
        setError(`Game service "${gameName}" is unavailable.`);
        setLoading(false);
        return;
    }

    try {
      const result = await fetchFn(query, param);
      
      if (!result) throw new Error("No data returned from API");
      
      setData(result); 
    } catch (err) {
      console.error("Stats Fetch Error:", err);
      const msg = err.response?.data?.error || err.message || "Failed to fetch player statistics.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchStats, resetData };
};