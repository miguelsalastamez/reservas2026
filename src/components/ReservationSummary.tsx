'use client';

import React from 'react';
import { Extra, ReservationData } from '@/types/extra';
import { calculateExtraPrice } from '@/lib/pricing';

interface ReservationSummaryProps {
    reservationData: ReservationData;
    basePrice: number;
    selectedExtras: Extra[];
}

export default function ReservationSummary({ reservationData, basePrice, selectedExtras }: ReservationSummaryProps) {
    const extrasTotal = selectedExtras.reduce((acc, extra) => acc + calculateExtraPrice(extra, reservationData), 0);
    const total = basePrice + extrasTotal;

    return (
        <div className="reservation-summary animate-fade glass" style={{
            padding: '32px',
            borderRadius: 'var(--radius-lg)',
            position: 'sticky',
            top: '24px'
        }}>
            <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', color: 'var(--accent)' }}>Tu Reserva</h2>

            <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Invitados</span>
                    <span style={{ color: 'var(--text-primary)' }}>{reservationData.guestCount} px</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Duración</span>
                    <span style={{ color: 'var(--text-primary)' }}>{reservationData.durationInDays} {reservationData.durationInDays > 1 ? 'días' : 'día'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Evento</span>
                    <span style={{ color: 'var(--text-primary)' }}>{reservationData.eventType}</span>
                </div>
            </div>

            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span>Costo Salón</span>
                    <span>${basePrice}</span>
                </div>

                {selectedExtras.map(extra => {
                    const variant = extra.variants.find(v => v.eventType === reservationData.eventType);
                    return (
                        <div key={extra.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            <span>{variant?.title || extra.category}</span>
                            <span>${calculateExtraPrice(extra, reservationData)}</span>
                        </div>
                    );
                })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '24px', borderTop: '2px solid var(--accent-muted)' }}>
                <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Total Estimado</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit' }}>${total}</div>
                </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '32px', padding: '16px' }}>
                Confirmar Reservación
            </button>

            <p style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                Impuestos incluidos. Sujeto a disponibilidad de los salones.
            </p>
        </div>
    );
}
