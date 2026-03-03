'use client';

import React, { useState } from 'react';
import { Extra, ExtraVariant, Venue } from '@/types/extra';
import VenueSelector from './VenueSelector';
import VariantConfig from './VariantConfig';

interface ExtraFormProps {
    venues: Venue[];
    onSave: (extra: Extra) => void;
}

export default function ExtraForm({ venues, onSave }: ExtraFormProps) {
    const [extra, setExtra] = useState<Partial<Extra>>({
        category: '',
        isMandatory: false,
        targetVenues: ['ALL'],
        supportedEventTypes: [],
        variants: []
    });

    const availableEventTypes = ['Boda', 'XV Años', 'Conferencia', 'Graduación', 'Posada', 'Desayuno'];

    const addVariant = (eventType: string) => {
        if (extra.variants?.some(v => v.eventType === eventType)) return;

        const newVariant: ExtraVariant = {
            eventType,
            title: '',
            description: '',
            gallery: [],
            pricingRules: {
                basePrice: 0,
                dayOfWeekModifiers: {},
                chargingMethod: 'PER_PERSON'
            }
        };

        setExtra({
            ...extra,
            variants: [...(extra.variants || []), newVariant],
            supportedEventTypes: [...(extra.supportedEventTypes || []), eventType]
        });
    };

    const updateVariant = (index: number, updated: ExtraVariant) => {
        const newVariants = [...(extra.variants || [])];
        newVariants[index] = updated;
        setExtra({ ...extra, variants: newVariants });
    };

    const removeVariant = (index: number) => {
        const eventType = extra.variants![index].eventType;
        setExtra({
            ...extra,
            variants: extra.variants?.filter((_, i) => i !== index),
            supportedEventTypes: extra.supportedEventTypes?.filter(t => t !== eventType)
        });
    };

    return (
        <div className="extra-form-container">
            <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Configuración de Servicio</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Define un nuevo servicio extra y aplícalo a tus salones de forma masiva.</p>
            </div>

            <div className="glass" style={{ padding: '32px', borderRadius: 'var(--radius-lg)', marginBottom: '32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                    <div>
                        <label className="label">Categoría del Servicio</label>
                        <input
                            type="text"
                            value={extra.category}
                            onChange={(e) => setExtra({ ...extra, category: e.target.value })}
                            placeholder="Ej: Banquete, Mobiliario, Audio..."
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <input
                            type="checkbox"
                            checked={extra.isMandatory}
                            onChange={(e) => setExtra({ ...extra, isMandatory: e.target.checked })}
                            style={{ width: '20px', height: '20px' }}
                        />
                        <label className="label" style={{ marginBottom: 0 }}>¿Es obligatorio para el cliente?</label>
                    </div>
                </div>

                <div style={{ marginTop: '32px' }}>
                    <VenueSelector
                        venues={venues}
                        selectedVenueIds={extra.targetVenues || []}
                        onChange={(ids) => setExtra({ ...extra, targetVenues: ids })}
                    />
                </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
                <h3 style={{ marginBottom: '16px' }}>Variantes por Tipo de Evento</h3>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {availableEventTypes.map(type => (
                        <button
                            key={type}
                            onClick={() => addVariant(type)}
                            disabled={extra.supportedEventTypes?.includes(type)}
                            className="btn-secondary"
                            style={{ padding: '8px 16px', opacity: extra.supportedEventTypes?.includes(type) ? 0.5 : 1 }}
                        >
                            + {type}
                        </button>
                    ))}
                </div>

                {extra.variants?.map((variant, index) => (
                    <VariantConfig
                        key={variant.eventType}
                        variant={variant}
                        onChange={(updated) => updateVariant(index, updated)}
                        onRemove={() => removeVariant(index)}
                    />
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                <button className="btn-secondary">Cancelar</button>
                <button
                    className="btn-primary"
                    onClick={() => onSave(extra as Extra)}
                >
                    Guardar Configuración Universal
                </button>
            </div>
        </div>
    );
}
