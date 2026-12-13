import { useEffect, useState } from 'react';
import type { Place } from '../types/Place';
import { PlaceService } from '../services/placeService';

export function PlacesListPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPlaces() {
      try {
        const data = await PlaceService.getAll();
        setPlaces(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    loadPlaces();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Explore Nature &amp; Viewpoints</h1>

      {places.length === 0 ? (
        <div className="alert alert-info">
          No places found yet. Add a few rows to your Google Sheet!
        </div>
      ) : (
        <div className="row g-4">
          {places.map((place) => (
            <div key={place.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={place.imageUrl}
                  className="card-img-top"
                  alt={place.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{place.name}</h5>
                    <span className="badge bg-success">{place.difficulty}</span>
                  </div>
                  <p className="text-muted small mb-2">{place.location}</p>
                  <p className="card-text flex-grow-1">{place.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}