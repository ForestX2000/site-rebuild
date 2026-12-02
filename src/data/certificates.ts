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
    id: 'Nuclear IT Hack',
    title: 'Nuclear IT Hack',
    hackathon: 'Nuclear IT Hack',
    date: '2026-11',
    place: 'Сертификат',
    image: `${import.meta.env.BASE_URL}/certs/huclearithub.png`,
  },
  {
    id: 'ДГТУ-Хакатон Осень 2026',
    title: 'ДГТУ-Хакатон Осень 2026',
    hackathon: 'ДГТУ-Хакатон Осень 2026',
    date: '2026-10',
    place: 'Сертификат',
  },
    {
    id: 'UmirHack2026',
    title: 'UmirHack2026',
    hackathon: 'UmirHack2026',
    date: '2026-10',
    place: '',
  },
    {
    id: 'Кубок федерации 2026',
    title: 'Кубок федерации 2026',
    hackathon: 'Кубок федерации 2026',
    date: '2024-10',
    place: '3 место',
    image: `${import.meta.env.BASE_URL}/certs/ctf.png`,
  },
]