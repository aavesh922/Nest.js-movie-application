import OmdbMovies from '@/components/Movie';

export const metadata = {
    title: 'Movies - OMDB Search',
    description: 'Search and discover movies',
};

export default function MoviesPage() {
    return <OmdbMovies />;
}
