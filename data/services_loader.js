export const services = async () => {
  const res = await fetch('./data/services.json');
  return res.json();
};
