export const fetchValorantStats = async (query) => {

  if (!query.includes('#')) {
      throw new Error("Введіть Riot ID у форматі Name#TAG");
  }
  const [name, tag] = query.split('#');
  const url = `http://localhost:5001/api/stats/valorant/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`;

  const response = await fetch(url);
  
  if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Valorant player not found');
  }
  
  return await response.json();
};