export type WeatherResult = {
  current?: {
    temperature_2m: number
    relative_humidity_2m: number
  }
  daily?: {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
  timezone?: string
}