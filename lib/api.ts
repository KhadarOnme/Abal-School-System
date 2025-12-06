import { cookies } from "next/headers"

export function getServerBaseUrl() {
	return process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:4000"
}

export async function serverGet(path: string, init: RequestInit = {}) {
	const cookieStore = await cookies()
	const token = cookieStore.get("token")?.value
	const headers: HeadersInit = {
		...(init.headers || {}),
		Authorization: token ? `Bearer ${token}` : "",
	}
	const res = await fetch(`${getServerBaseUrl()}${path}`, { ...init, headers, cache: "no-store" })
	if (!res.ok) {
		throw new Error(`GET ${path} failed: ${res.status}`)
	}
	return res.json()
}

export async function serverPost(path: string, body: unknown, init: RequestInit = {}) {
	const cookieStore = await cookies()
	const token = cookieStore.get("token")?.value
	const headers: HeadersInit = {
		"Content-Type": "application/json",
		...(init.headers || {}),
		Authorization: token ? `Bearer ${token}` : "",
	}
	const res = await fetch(`${getServerBaseUrl()}${path}`, {
		method: "POST",
		...init,
		headers,
		body: JSON.stringify(body ?? {}),
		cache: "no-store",
	})
	if (!res.ok) {
		throw new Error(`POST ${path} failed: ${res.status}`)
	}
	return res.json()
}


