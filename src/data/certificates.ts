export type Certificate = {
  id: string
  title: string
  hackathon: string
  date: string
  place?: string
  image?: string
  link?: string
}

export const certificates: Certificate[] = [
  {
    id: 'hack-2024',
    title: 'Участник хакатона',
    hackathon: 'Название хакатона',
    date: '2024-10',
    place: '3 место',
    link: 'https://link-to-certificate',
  },
]