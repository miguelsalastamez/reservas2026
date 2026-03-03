'use client';

import React from 'react';
import { Venue } from '@/types/extra';

interface VenueSelectorProps {
    venues: Venue[];
    selectedVenueIds: string[];
    onChange: (ids: string[]) => void;
}

export default function VenueSelector({ venues, selectedVenueIds, onChange }: VenueSelectorProps) {
    const isAllSelected = selectedVenueIds.includes('ALL') || selectedVenueIds.length === venues.length;

    const toggleAll = () => {
        if (isAllSelected) {
            onChange([]);
        } else {
            onChange(['ALL']);
        }
    };

    const toggleVenue = (id: string) => {
        const newSelection = selectedVenueIds.includes('ALL')
            ? venues.map(v => v.id).filter(vid => vid !== id)
            : selectedVenueIds.includes(id)
                ? selectedVenueIds.filter(vid => vid !== id)
                : [...selectedVenueIds.filter(vid => vid !== 'ALL'), id];

        onChange(newSelection);
    };

    return (
        <div className="venue-selector animate-fade">
            <label className="label">Salones Disponibles</label>
            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleAll}
                        style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                    />
                    <span style={{ fontWeight: '600' }}>Aplicar a todos los salones</span>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
                    {venues.map(venue => (
                        <label key={venue.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', border: '1px solid var(--card-border)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={selectedVenueIds.includes('ALL') || selectedVenueIds.includes(venue.id)}
                                onChange={() => toggleVenue(venue.id)}
                                style={{ width: '18px', height: '18px' }}
                            />
                            <span style={{ fontSize: '0.9rem' }}>{venue.name}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
