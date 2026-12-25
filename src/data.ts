export interface KaizenApp {
    name: string
    description: string
    link: string
    logo: string
}

export interface ExternalProject extends KaizenApp {
    domain: string
    badge: string
    cta: string
    ai?: boolean
}

export const apps: KaizenApp[] = [
    {
        name: 'Fitness',
        description: 'Entrenamientos, rutinas y progreso.',
        link: 'https://kaizenrecord.com/fitness',
        logo: 'https://kaizenrecord.com/fitness/logo192.png',
    },
    {
        name: 'Food Diary',
        description: 'Registro diario de comidas.',
        link: 'https://kaizenrecord.com/food-diary',
        logo: 'https://kaizenrecord.com/food-diary/pwa-192x192.png',
    },
    {
        name: 'Poke collection',
        description: 'Tu colección, ordenada y al día.',
        link: 'https://kaizenrecord.com/poke-collection',
        logo: 'https://kaizenrecord.com/poke-collection/icons/favicon-196.png',
    },
]

export const otherProjects: ExternalProject[] = [
    {
        name: 'Stockear',
        description: 'Compará precios de supermercados.',
        link: 'https://stocke.ar',
        logo: 'https://stocke.ar/logo.png',
        domain: 'stocke.ar',
        badge: 'Proyecto independiente',
        cta: 'Ir a Stockear',
    },
    {
        name: 'Consus',
        description: 'Asistente de IA con chat y voz para celular y reloj.',
        link: 'https://bitbucket.org/NicooRama/workspace/projects/CONSUS',
        logo: '/consus.svg',
        domain: 'bitbucket.org',
        badge: 'Proyecto con IA',
        cta: 'Ir a Consus',
        ai: true,
    },
]
