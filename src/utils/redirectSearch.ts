type RedirectSearch = {
  redirect?: string;
};

const isPathOnThisSite = (value: unknown): value is string =>
  typeof value === 'string' && /^\/(?![/\\])/.test(value);

export const validateRedirectSearch = ({
  redirect,
}: Record<string, unknown>): RedirectSearch => ({
  redirect: isPathOnThisSite(redirect) ? redirect : undefined,
});
