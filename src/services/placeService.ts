import type { Place, PlaceFormData } from '../types/Place';
import { PLACE_API_URL } from './configs';

export const PlaceService = {
  // READ: Get all places
  async getAll(): Promise<Place[]> {
    const res = await fetch(PLACE_API_URL);
    if (!res.ok) throw new Error('Failed to fetch places');
    const json = await res.json();
    return json.places;
  },

  // READ: Get a single place by ID
  async getById(id: number | string): Promise<Place> {
    const res = await fetch(`${PLACE_API_URL}/${id}`);
    if (!res.ok) throw new Error(`Place ${id} not found`);
    const json = await res.json();
    return json.place;
  },

  // CREATE: Add a new place
  async create(data: PlaceFormData): Promise<Place> {
    const res = await fetch(PLACE_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ place: data }),
    });
    if (!res.ok) throw new Error('Failed to create place');
    const json = await res.json();
    return json.place;
  },

  // UPDATE: Edit an existing place
  async update(id: number | string, data: PlaceFormData): Promise<Place> {
    const res = await fetch(`${PLACE_API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ place: data }),
    });
    if (!res.ok) throw new Error('Failed to update place');
    const json = await res.json();
    return json.place;
  },

  // DELETE: Remove a place
  async delete(id: number | string): Promise<void> {
    const res = await fetch(`${PLACE_API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete place');
  },
};