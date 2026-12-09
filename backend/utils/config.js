// @ts-nocheck
const isCrossSite = process.env.COOKIE_CROSS_SITE === "true"

export const cookieConfig = {
  httpOnly: true,
  secure: isCrossSite,
  sameSite: isCrossSite ? "none" : "lax"
}