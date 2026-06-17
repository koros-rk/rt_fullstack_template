// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const servicesRegistry = new Map<Function, unknown>()

export function getSingleton<T>(Service: new () => T): T {
  if (!servicesRegistry.has(Service)) {
    servicesRegistry.set(Service, new Service())
  }

  return servicesRegistry.get(Service) as T
}
