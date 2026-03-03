'use client';

import React from 'react';
import { ExtraVariant, DayOfWeek, ChargingMethod } from '@/types/extra';

interface VariantConfigProps {
    variant: ExtraVariant;
    onChange: (variant: ExtraVariant) => void;
    onRemove: () => void;
}

export default function VariantConfig({ variant, onChange, onRemove }: VariantConfigProps) {
    const updatePricing = (field: string, value: any) => {
        onChange({
            ...variant,
            pricingRules: {
                ...variant.pricingRules,
                [field]: value
            }
        });
    };

    const updateModifier = (day: DayOfWeek, value: number) => {
        onChange({
            ...variant,
            pricingRules: {
                ...variant.pricingRules,
                dayOfWeekModifiers: {
                    ...variant.pricingRules.dayOfWeekModifiers,
                    [day]: value
                }
            }
        });
    };

    return (
        <div className="variant-config animate-fade glass" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ color: 'var(--accent)' }}>Configuración para: {variant.eventType}</h3>
                <button onClick={onRemove} className="btn-secondary" style={{ padding: '8px 16px', color: 'var(--error)' }}>Eliminar</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                    <label className="label">Título del Servicio</label>
                    <input
                        type="text"
                        value={variant.title}
                        onChange={(e) => onChange({ ...variant, title: e.target.value })}
                        placeholder="Ej: Menú Teens, Paquete Pro..."
                    />

                    <label className="label" style={{ marginTop: '20px' }}>Descripción</label>
                    <textarea
                        rows={4}
                        value={variant.description}
                        onChange={(e) => onChange({ ...variant, description: e.target.value })}
                        placeholder="Detalla los componentes del servicio..."
                    />
                </div>

                <div>
                    <label className="label">Método de Cobro</label>
                    <select
                        value={variant.pricingRules.chargingMethod}
                        onChange={(e) => updatePricing('chargingMethod', e.target.value as ChargingMethod)}
                    >
                        <option value="PER_PERSON">Por Persona</option>
                        <option value="PER_BOOKING">Por Reserva</option>
                        <option value="PER_DAY">Por Día</option>
                        <option value="PER_PERSON_PER_DAY">Por Persona por Día</option>
                        <option value="VARIABLE_QUANTITY">Cantidad Variable</option>
                    </select>

                    <label className="label" style={{ marginTop: '20px' }}>Precio Base (Dom - Jue)</label>
                    <input
                        type="number"
                        value={variant.pricingRules.basePrice}
                        onChange={(e) => updatePricing('basePrice', Number(e.target.value))}
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                        <div>
                            <label className="label">Viernes</label>
                            <input
                                type="number"
                                value={variant.pricingRules.dayOfWeekModifiers['FRI'] || ''}
                                onChange={(e) => updateModifier('FRI', Number(e.target.value))}
                                placeholder="Ej: 800"
                            />
                        </div>
                        <div>
                            <label className="label">Sábado</label>
                            <input
                                type="number"
                                value={variant.pricingRules.dayOfWeekModifiers['SAT'] || ''}
                                onChange={(e) => updateModifier('SAT', Number(e.target.value))}
                                placeholder="Ej: 950"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '24px' }}>
                <label className="label">Galería de Fotos (Máx 5)</label>
                <div style={{ display: 'flex', gap: '12px' }}>
                    {[0, 1, 2, 3, 4].map(idx => (
                        <div key={idx} style={{
                            width: '100px',
                            height: '80px',
                            border: '2px dashed var(--card-border)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            background: 'var(--bg-color)',
                            transition: 'var(--transition)'
                        }}>
                            <span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>+</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
