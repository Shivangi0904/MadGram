export const getAvatarFallback = (name = "User") =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f5528d&color=ffffff&bold=true`;
