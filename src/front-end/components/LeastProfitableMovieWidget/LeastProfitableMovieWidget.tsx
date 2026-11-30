import { useState } from 'react';
import './LeastProfitableMovieWidget.css';

export interface LeastProfitableMovie {
  /** Movie title. */
  title: string;
  /** Release year of the movie (null when unknown). */
  releaseYear?: number | null;
  /**
   * Pre-computed return on investment in percent, preserving negative sign (null when unknown).
   * Note: the ROI formula and budget/revenue eligibility rules must match
   * MostProfitableMovieWidget and be validated before integrating real database values.
   */
  roiPercentage?: number | null;
  /** Poster image URL (null when unavailable). */
  posterUrl?: string | null;
}

export interface LeastProfitableMovieWidgetProps {
  /** Lowest-ROI eligible movie to display (null when no eligible movie exists). */
  movie?: LeastProfitableMovie | null;
  /** Whether the widget data is currently loading. */
  isLoading?: boolean;
  /** Optional error message to display if loading failed. */
  error?: string | null;
}

const roiFormatter = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Displays the least profitable movie card with poster, title, year and ROI percentage.
 * Expects pre-computed eligibility and ROI results from the caller.
 */
export default function LeastProfitableMovieWidget({
  movie = null,
  isLoading = false,
  error = null,
}: LeastProfitableMovieWidgetProps) {
  const [failedPosterUrl, setFailedPosterUrl] = useState<string | null>(null);

  const posterUrl = movie?.posterUrl ?? null;
  const showPoster = posterUrl !== null && failedPosterUrl !== posterUrl;

  return (
    <article
      className="least-profitable-movie-widget"
      aria-label="Film le moins rentable"
      aria-busy={isLoading}
    >
      <h2 className="least-profitable-movie-widget-title">
        Film le moins rentable
      </h2>

      {isLoading ? (
        <p className="least-profitable-movie-widget-status">Chargement...</p>
      ) : error ? (
        <p className="least-profitable-movie-widget-error" role="alert">
          {error}
        </p>
      ) : movie === null ? (
        <p className="least-profitable-movie-widget-status">
          Aucun film éligible
        </p>
      ) : (
        <div className="least-profitable-movie-widget-body">
          {showPoster ? (
            <img
              className="least-profitable-movie-widget-poster"
              src={posterUrl}
              alt={`Affiche de ${movie.title}`}
              onError={() => setFailedPosterUrl(posterUrl)}
            />
          ) : (
            <div
              className="least-profitable-movie-widget-poster-placeholder"
              role="img"
              aria-label={`Affiche indisponible pour ${movie.title}`}
            >
              Affiche indisponible
            </div>
          )}

          <div className="least-profitable-movie-widget-info">
            <p className="least-profitable-movie-widget-movie-title">
              {movie.title}
            </p>
            <p className="least-profitable-movie-widget-meta">
              {movie.releaseYear ?? 'Année inconnue'}
            </p>
            <p className="least-profitable-movie-widget-roi">
              {movie.roiPercentage == null
                ? 'ROI inconnu'
                : `${roiFormatter.format(movie.roiPercentage)} % ROI`}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
