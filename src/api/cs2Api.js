export const fetchCs2Stats = async (nickname, game = 'cs2') => {
  const response = await fetch(`http://localhost:5001/api/stats/cs2/${nickname}?game=${game}`);
  if (!response.ok) throw new Error('Player not found');
  return await response.json();
};