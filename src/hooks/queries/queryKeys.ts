export const queryKeys = {
  albums: () => ['albums'] as const,
  album: (id: string) => ['album', id] as const,
  avatars: () => ['avatars'] as const,
  generatedAvatars: () => ['generated-avatars'] as const,
  artworks: () => ['artworks'] as const,
  artworkSettings: () => ['artwork-settings'] as const,
  ownArtworks: () => ['own-artworks'] as const,
};

export const mutationKeys = {
  generateAvatar: () => ['generate-avatar'] as const,
};
