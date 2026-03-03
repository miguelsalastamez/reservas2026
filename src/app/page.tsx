'use client';

import React, { useState } from 'react';
import { ReservationData, Extra } from '@/types/extra';
import { mockExtras, mockVenues } from '@/data/mock';
import ExtraSelectorCard from '@/components/ExtraSelectorCard';
import ReservationSummary from '@/components/ReservationSummary';

export default function ClientBookingPage() {
  const [reservation, setReservation] = useState<ReservationData>({
    date: new Date(2026, 3, 11), // Un Sábado
    eventType: 'Boda',
    guestCount: 200,
    durationInDays: 1,
    selectedVenueId: 'v1'
  });

  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>(
    mockExtras.filter(e => e.isMandatory).map(e => e.id)
  );

  const toggleExtra = (id: string, selected: boolean) => {
    if (selected) {
      setSelectedExtraIds([...selectedExtraIds, id]);
    } else {
      setSelectedExtraIds(selectedExtraIds.filter(eid => eid !== id));
    }
  };

  const selectedExtrasList = mockExtras.filter(e => selectedExtraIds.includes(e.id));

  return (
    <main className="container animate-fade" style={{ paddingBlock: '80px' }}>
      <div style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '16px', backgroundImage: 'linear-gradient(to right, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Configura tu Evento
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px' }}>
          Personaliza tu experiencia en {mockVenues[0].name} con nuestros servicios exclusivos.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) 1fr', gap: '60px', alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: '40px' }}>
          <section>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '32px' }}>
              <select
                value={reservation.eventType}
                onChange={(e) => setReservation({ ...reservation, eventType: e.target.value })}
                style={{ width: 'auto', fontWeight: 'bold' }}
              >
                <option value="Boda">Boda</option>
                <option value="Graduación">Graduación</option>
                <option value="XV Años">XV Años</option>
              </select>
              <input
                type="number"
                value={reservation.guestCount}
                onChange={(e) => setReservation({ ...reservation, guestCount: Number(e.target.value) })}
                style={{ width: '120px', textAlign: 'center' }}
              />
              <span style={{ alignSelf: 'center', color: 'var(--text-secondary)' }}>Invitados</span>
            </div>

            <div className="grid-auto">
              {mockExtras.filter(e => e.supportedEventTypes.includes(reservation.eventType)).map(extra => (
                <ExtraSelectorCard
                  key={extra.id}
                  extra={extra}
                  reservationData={reservation}
                  isSelected={selectedExtraIds.includes(extra.id)}
                  onSelect={(selected) => toggleExtra(extra.id, selected)}
                />
              ))}
            </div>
          </section>
        </div>

        <aside>
          <ReservationSummary
            reservationData={reservation}
            basePrice={25000} // Precio base del salón
            selectedExtras={selectedExtrasList}
          />
        </aside>
      </div>
    </main>
  );
}
