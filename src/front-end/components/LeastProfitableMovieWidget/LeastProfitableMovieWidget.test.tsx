// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import LeastProfitableMovieWidget from './LeastProfitableMovieWidget';

afterEach(cleanup);

describe('LeastProfitableMovieWidget', () => {
  it('renders poster, title, year and negative ROI percentage', () => {
    render(
      <LeastProfitableMovieWidget
        movie={{
          title: 'The Adventures of Pluto Nash',
          releaseYear: 2002,
          roiPercentage: -100,
          posterUrl: 'https://example.com/pluto.jpg',
        }}
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Film le moins rentable',
      }),
    ).toBeTruthy();

    const poster = screen.getByRole('img', {
      name: 'Affiche de The Adventures of Pluto Nash',
    });
    expect(poster.getAttribute('src')).toBe('https://example.com/pluto.jpg');
    expect(screen.getByText('The Adventures of Pluto Nash')).toBeTruthy();
    expect(screen.getByText('2002')).toBeTruthy();
    expect(screen.getByText('-100 % ROI')).toBeTruthy();
  });

  it('renders 0 % ROI as a valid value distinct from unknown ROI', () => {
    render(
      <LeastProfitableMovieWidget
        movie={{
          title: 'Film à seuil de rentabilité',
          releaseYear: 2019,
          roiPercentage: 0,
          posterUrl: 'https://example.com/zero.jpg',
        }}
      />,
    );

    expect(screen.getByText('0 % ROI')).toBeTruthy();
    expect(screen.queryByText('ROI inconnu')).toBeNull();
  });

  it('renders fallback placeholder, year and unknown ROI when missing', () => {
    render(
      <LeastProfitableMovieWidget
        movie={{
          title: 'Film incomplet',
          releaseYear: null,
          roiPercentage: null,
          posterUrl: null,
        }}
      />,
    );

    expect(
      screen.getByRole('img', {
        name: 'Affiche indisponible pour Film incomplet',
      }),
    ).toBeTruthy();
    expect(screen.getByText('Affiche indisponible')).toBeTruthy();
    expect(screen.getByText('Année inconnue')).toBeTruthy();
    expect(screen.getByText('ROI inconnu')).toBeTruthy();
    expect(screen.queryByText(/0 % ROI/)).toBeNull();
  });

  it('replaces an inaccessible poster with the explicit placeholder on error', () => {
    render(
      <LeastProfitableMovieWidget
        movie={{
          title: 'Film affiche cassée',
          releaseYear: 2002,
          roiPercentage: -75.5,
          posterUrl: 'https://invalid.example.com/poster.jpg',
        }}
      />,
    );

    const poster = screen.getByRole('img', {
      name: 'Affiche de Film affiche cassée',
    });
    fireEvent.error(poster);

    expect(screen.getByText('Affiche indisponible')).toBeTruthy();
    expect(screen.getByText('-75,5 % ROI')).toBeTruthy();
  });

  it('renders empty state when movie is null or omitted', () => {
    render(<LeastProfitableMovieWidget />);

    expect(screen.getByText('Aucun film éligible')).toBeTruthy();
  });

  it('renders loading state when isLoading is true', () => {
    render(<LeastProfitableMovieWidget isLoading />);

    const article = screen.getByRole('article', {
      name: 'Film le moins rentable',
    });
    expect(article.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText('Chargement...')).toBeTruthy();
  });

  it('renders error message when error is provided', () => {
    render(
      <LeastProfitableMovieWidget error="Impossible de charger le film le moins rentable." />,
    );

    expect(screen.getByRole('alert').textContent).toBe(
      'Impossible de charger le film le moins rentable.',
    );
  });
});
