// @ts-nocheck
import { rateLimit } from 'express-rate-limit'

const base = {
  standardHeaders: 'draft-6',
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS'
}

function limiter(mins, limit, message = `Has hecho muchas peticiones a esta ruta, intentalo de nuevo en ${mins} minutos`, handler = false, skipSuccessfulRequests = false) {
  const config = {}
  handler === false ? config.message = message : config.handler = handler
  config.skipSuccessfulRequests = skipSuccessfulRequests
  const rl = rateLimit({
    ...base,
    windowMs: mins * 60 * 1000,
    limit: limit,
    ...config
  })

  return rl
}

export class rateLimiter {
  static general() {
    return limiter(1, 100)
  }
  
  static escritura() {
    return limiter(15, 20)
  }

  static sensible() {
    return limiter(15, 10)
  }

  static loginConfig() {
    return limiter(15, 10, undefined, undefined, true)
  }
}