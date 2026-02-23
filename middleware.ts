import { NextResponse } from 'next/server'

export function middleware(req) {
  const url = req.nextUrl.pathname

  if (url.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  return NextResponse.next()
}
