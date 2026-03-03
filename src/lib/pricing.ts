import { Extra, ReservationData, DayOfWeek } from '@/types/extra';

/**
 * Returns the day label based on the date.
 * Handles grouped days like SUN_THU if needed.
 */
export function getDayLabel(date: Date): DayOfWeek {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    const days: DayOfWeek[] = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return days[day];
}

/**
 * Calculates the total price for a specific extra based on the reservation context.
 */
export function calculateExtraPrice(extra: Extra, reservationData: ReservationData): number {
    // 1. Find the appropriate variant for the event type
    const variant = extra.variants.find(v => v.eventType === reservationData.eventType);
    if (!variant) return 0;

    // 2. Check if the extra applies to the selected venue
    const appliesToVenue = extra.targetVenues.includes('ALL') || extra.targetVenues.includes(reservationData.selectedVenueId);
    if (!appliesToVenue) return 0;

    // 3. Determine the base unit price for the specific day
    const dayLabel = getDayLabel(reservationData.date);
    let unitPrice = variant.pricingRules.basePrice;

    // Check specific day modifiers
    if (variant.pricingRules.dayOfWeekModifiers[dayLabel]) {
        unitPrice = variant.pricingRules.dayOfWeekModifiers[dayLabel]!;
    }
    // Check grouped modifiers (e.g., SUN_THU)
    else if (['SUN', 'MON', 'TUE', 'WED', 'THU'].includes(dayLabel) && variant.pricingRules.dayOfWeekModifiers['SUN_THU']) {
        unitPrice = variant.pricingRules.dayOfWeekModifiers['SUN_THU']!;
    }

    // 4. Calculate total based on method
    const { guestCount, durationInDays } = reservationData;

    switch (variant.pricingRules.chargingMethod) {
        case 'PER_PERSON':
            return unitPrice * guestCount;
        case 'PER_BOOKING':
            return unitPrice;
        case 'PER_DAY':
            return unitPrice * durationInDays;
        case 'PER_PERSON_PER_DAY':
            return unitPrice * guestCount * durationInDays;
        case 'VARIABLE_QUANTITY':
            // Quantity choice is usually handled outside, defaulting to 1 if not provided
            return unitPrice;
        default:
            return unitPrice;
    }
}
