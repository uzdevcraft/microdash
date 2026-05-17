export default (user: any) => {
  const payload = {
    userId: user.id,
    role: user.role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7
  };

  return btoa(JSON.stringify(payload));
};
