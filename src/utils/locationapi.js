export const findlatandlong = async (Cityname) => {
  const geoleo = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(Cityname)}&format=json&limit=1`,
    { headers: { "User-Agent": "finloyxApp/1.0" } },
  );
  const data = await geoleo.json();
  if (!data) {
    return null;
  }
  return {
    longitude: data[0].lon,
    latitude: data[0].lat,
  };
};
