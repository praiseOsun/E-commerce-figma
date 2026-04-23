export const getColorName = (hex) => {
  const map = {
    "#000": "Black",
    "#fff": "White",
    "#c0392b": "Red",
    "#7f8c8d": "Grey",
    "#6c5ce7": "Purple",
    "#2c3e50": "Navy",
    "#95a5a6": "Light Grey",
    "#f1c40f": "Yellow",
    "#bdc3c7": "Silver",
    "#8e44ad": "Violet",
    "#e84393": "Pink"
  };
  return map[hex?.toLowerCase()] || hex;
};
