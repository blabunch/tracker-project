export const fetchDotaStats = async (steamId, mode = 'ranked') => {
  const response = await fetch(`http://localhost:5001/api/stats/dota/${steamId}?mode=${mode}`);
  if (!response.ok) throw new Error('Dota player not found');
  return await response.json();
};