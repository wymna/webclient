export type LoginPayload = { username: string; password: string }

export const fakeLogin = async ({ username, password }: LoginPayload) => {
  return new Promise<{ token: string; user: { username: string; roles: string[] } }>((resolve, reject) => {
    setTimeout(() => {
      if (username && password) {
        resolve({ token: 'mock-token', user: { username, roles: ['Recruiter'] } })
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 500)
  })
}