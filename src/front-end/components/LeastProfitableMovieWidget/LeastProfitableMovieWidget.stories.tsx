import type { Meta, StoryObj } from '@storybook/react-vite';
import LeastProfitableMovieWidget from './LeastProfitableMovieWidget';

const DEMO_POSTER_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="270" viewBox="0 0 180 270"><rect width="180" height="270" fill="#1e293b"/><text x="50%" y="50%" fill="#e2e8f0" font-family="sans-serif" font-size="16" text-anchor="middle" dominant-baseline="middle">Affiche</text></svg>',
  );

const meta = {
  title: 'Widgets/LeastProfitableMovieWidget',
  component: LeastProfitableMovieWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          "Affiche le film le moins rentable fourni par l'appelant. La formule du ROI et les règles d'éligibilité des budgets/recettes doivent être identiques à MostProfitableMovieWidget et validées avant branchement aux données réelles.",
      },
    },
  },
  argTypes: {
    movie: {
      control: 'object',
      description:
        'Film éligible le moins rentable avec ROI pré-calculé en % (ou null si aucun).',
    },
    isLoading: {
      control: 'boolean',
      description: 'Indique si la donnée est en cours de chargement.',
    },
    error: {
      control: 'text',
      description: "Message d'erreur éventuel lors du chargement.",
    },
  },
} satisfies Meta<typeof LeastProfitableMovieWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    movie: {
      title: 'The Adventures of Pluto Nash',
      releaseYear: 2002,
      roiPercentage: -100,
      posterUrl: DEMO_POSTER_URL,
    },
  },
};

export const ZeroRoi: Story = {
  args: {
    movie: {
      title: 'Film à seuil de rentabilité',
      releaseYear: 2019,
      roiPercentage: 0,
      posterUrl: DEMO_POSTER_URL,
    },
  },
};

export const UnknownRoi: Story = {
  args: {
    movie: {
      title: 'Film aux données partielles',
      releaseYear: null,
      roiPercentage: null,
      posterUrl: DEMO_POSTER_URL,
    },
  },
};

export const MissingPoster: Story = {
  args: {
    movie: {
      title: 'The Adventures of Pluto Nash',
      releaseYear: 2002,
      roiPercentage: -100,
      posterUrl: null,
    },
  },
};

export const Empty: Story = {
  args: {
    movie: null,
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

export const ErrorState: Story = {
  args: {
    error: 'Impossible de charger le film le moins rentable.',
  },
};

export const DarkTheme: Story = {
  args: {
    movie: {
      title: 'The Adventures of Pluto Nash',
      releaseYear: 2002,
      roiPercentage: -100,
      posterUrl: DEMO_POSTER_URL,
    },
  },
  globals: {
    theme: 'dark',
  },
};
