export const loadWishlist = () => {
  try {
    const data = localStorage.getItem("wishlist");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const updateList = (product) => {
  const wishlist = loadWishlist();

  try {
    const isDuplicate = wishlist.some((p) => p.id === product.id);
    if (isDuplicate) return alert("ALready added in the Wishlist");
    const updatedWishlist = [...wishlist, product];
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  } catch (err) {
    console.log(err);
  }
};

export const removeFromWishlist = (id) => {
  const wishlist = loadWishlist();
  try {
    const updatedWishlist = wishlist.filter((p) => p.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  } catch (err) {
    console.log(err);
  }
};
