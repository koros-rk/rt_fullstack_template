export class ApiError extends Error {
  constructor(
    public readonly message: string,
    public readonly payload: unknown,
    public readonly error?: any,
  ) {
    super(message)
    this.payload = payload
  }
}
