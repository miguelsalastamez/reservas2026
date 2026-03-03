import { Venue, Extra } from '@/types/extra';

export const mockVenues: Venue[] = [
    { id: 'v1', name: 'Gran Salón Cintermex', providerId: 'p1' },
    { id: 'v2', name: 'Salón ABC', providerId: 'p1' },
    { id: 'v3', name: 'Auditorio Principal', providerId: 'p1' },
    { id: 'v4', name: 'Terraza Panorámica', providerId: 'p1' },
];

export const mockExtras: Extra[] = [
    {
        id: 'e1',
        providerId: 'p1',
        category: 'Catering & Menús',
        isMandatory: true,
        targetVenues: ['ALL'],
        supportedEventTypes: ['Boda', 'Graduación', 'XV Años'],
        variants: [
            {
                eventType: 'Boda',
                title: 'Menú de Gala (Bodas)',
                description: 'Banquete de 3 tiempos, loza premium, meseros y capitán de meseros.',
                gallery: [],
                pricingRules: {
                    basePrice: 850,
                    dayOfWeekModifiers: { FRI: 950, SAT: 1100, SUN: 800 },
                    chargingMethod: 'PER_PERSON'
                }
            },
            {
                eventType: 'Graduación',
                title: 'Menú Teens & Party',
                description: 'Buffet internacional con barra de snacks y refrescos ilimitados.',
                gallery: [],
                pricingRules: {
                    basePrice: 600,
                    dayOfWeekModifiers: { FRI: 700, SAT: 800 },
                    chargingMethod: 'PER_PERSON'
                }
            }
        ]
    },
    {
        id: 'e2',
        providerId: 'p1',
        category: 'Equipo de Audio',
        isMandatory: false,
        targetVenues: ['v1', 'v3'],
        supportedEventTypes: ['Conferencia', 'Boda'],
        variants: [
            {
                eventType: 'Boda',
                title: 'DJ & Iluminación Robótica',
                description: 'Sistema de audio profesional, iluminación inteligente y DJ en vivo por 5 horas.',
                gallery: [],
                pricingRules: {
                    basePrice: 15000,
                    dayOfWeekModifiers: { SAT: 18000 },
                    chargingMethod: 'PER_BOOKING'
                }
            }
        ]
    }
];
