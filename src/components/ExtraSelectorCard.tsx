'use client';

import React from 'react';
import { Extra, ReservationData } from '@/types/extra';
import { calculateExtraPrice } from '@/lib/pricing';

interface ExtraSelectorCardProps {
    extra: Extra;
    reservationData: ReservationData;
    onSelect: (selected: boolean, quantity?: number) => void;
    isSelected: boolean;
}

export default function ExtraSelectorCard({ extra, reservationData, onSelect, isSelected }: ExtraSelectorCardProps) {
    const variant = extra.variants.find(v => v.eventType === reservationData.eventType);
    if (!variant) return null;

    const price = calculateExtraPrice(extra, reservationData);

    return (
        <div className={`animate-fade glass ${isSelected ? 'selected' : ''}`} style={{
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: isSelected ? '2px solid var(--accent)' : '1px solid var(--card-border)',
            transition: 'var(--transition)',
            position: 'relative'
        }}>
            {/* Visual Header / Image Slider Mock */}
            <div style={{ height: '200px', background: '#1c1c1c', position: 'relative' }}>
                <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    color: 'var(--accent)'
                }}>
                    1 / 5 Fotos
                </div>
                {/* Neon Mandatory Tag */}
                {extra.isMandatory && (
                    <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'var(--accent)',
                        color: '#000',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase'
                    }}>
                        Incluido
                    </div>
                )}
            </div>

            <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>{variant.title}</h3>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.2rem' }}>${price}</span>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                            {variant.pricingRules.chargingMethod.replace(/_/g, ' ')}
                        </div>
                    </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '20px', height: '4.5em', overflow: 'hidden' }}>
                    {variant.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {variant.pricingRules.chargingMethod === 'VARIABLE_QUANTITY' ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <button className="btn-secondary" style={{ padding: '4px 12px' }}>-</button>
                            <span>1</span>
                            <button className="btn-secondary" style={{ padding: '4px 12px' }}>+</button>
                        </div>
                    ) : (
                        <div />
                    )}

                    {extra.isMandatory ? (
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontStyle: 'italic' }}>Requerido para este evento</span>
                    ) : (
                        <button
                            onClick={() => onSelect(!isSelected)}
                            className={isSelected ? 'btn-secondary' : 'btn-primary'}
                            style={{ padding: '8px 20px' }}
                        >
                            {isSelected ? 'Quitar' : 'Agregar'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
