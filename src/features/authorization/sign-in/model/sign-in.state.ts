import type { SignIn } from '#/entities/authorization/schemas/sign-in.schema.ts'

export const InitialSignInState: SignIn = {
  email: '',
  password: '',
  rememberMe: true,
}

export const getSignInState = () => InitialSignInState
