export interface Artist {
  id: string
  index: string
  name: string
  alias: string
  monogram: string
  years: string
  coast: string
  bio: string
  mark: string
  tone: string
}

export interface Album {
  id: string
  index: string
  title: string
  artist: string
  year: number
  label: string
  certification: string
  fact: string
  tone: string
  featured?: boolean
}

export interface TimelineEvent {
  year: string
  title: string
  tag: string
  description: string
}

export interface Quote {
  text: string
  author: string
  source: string
}
