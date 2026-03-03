'use client';

import React from 'react';
import { mockVenues } from '@/data/mock';
import ExtraForm from '@/components/ExtraForm';

export default function ProviderAdminPage() {
    const handleSave = (extra: any) => {
        console.log('Guardando configuración universal de extra:', extra);
        alert('¡Configuración guardada y aplicada exitosamente a los salones seleccionados!');
    };

    return (
        <main className="container animate-fade" style={{ paddingBlock: '80px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <ExtraForm
                    venues={mockVenues}
                    onSave={handleSave}
                />
            </div>
        </main>
    );
}
