import { SignJWT, jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? 'worketyamo-secret-change-in-production'
)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'worketyamo'
const COOKIE_NAME = 'wkt_admin_token'
const TOKEN_TTL = '12h'

export { COOKIE_NAME }

export function checkPassword(password: string): boolean {
  return password === ADMIN_PASSWORD
}

export async function createToken(): Promise<string> {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(SECRET)
}

export async function verifyToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, SECRET)
    return true
  } catch {
    return false
  }
}
