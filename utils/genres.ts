export const GENRES = {
	28: 'Action',
	12: 'Adventure',
	16: 'Animation',
	35: 'Comedy',
	80: 'Crime',
	99: 'Documentary',
	18: 'Drama',
	10751: 'Family',
	14: 'Fantasy',
	36: 'History',
	27: 'Horror',
	10402: 'Music',
	9648: 'Mystery',
	10749: 'Romance',
	878: 'Science Fiction',
	10770: 'TV Movie',
	53: 'Thriller',
	10752: 'War',
	37: 'Western',
} as const

export type GenreId = keyof typeof GENRES // 28 | 12 | 16 | ...
export type GenreName = (typeof GENRES)[GenreId] // "Action" | "Adventure" | ...

// Convert array of IDs -> array of names
export function genreIdsToNames(ids: number[]): GenreName[] {
	return ids
		.map((id) => GENRES[id as GenreId])
		.filter((name): name is GenreName => name !== undefined)
}
