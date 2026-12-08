// Default avatar lives in /public. On GitHub Pages the app is served from /TrainLinkIT/,
// so the image must be prefixed with PUBLIC_URL. Older posts in Firestore stored the
// root path "/profilepic.png", which 404s there, so map those to the right URL too.
export const DEFAULT_AVATAR = process.env.PUBLIC_URL + '/profilepic.png';

export const avatarSrc = (url) => {
  if (!url || url === '/profilepic.png' || url === 'profilepic.png' || url === 'profilePic.png') {
    return DEFAULT_AVATAR;
  }
  return url;
};
