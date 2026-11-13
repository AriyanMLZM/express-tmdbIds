import { Schema, model } from 'mongoose'

const moviesDataSchema = new Schema({
	title: {
		type: String,
		required: true,
	},
	input_title: {
		type: String,
		required: true,
	},
	date: {
		type: String,
		required: true,
	},
	poster: {
		type: String,
	},
	id: {
		type: String,
		required: true,
	},
	rate: {
		type: Number,
		required: true,
	},
	genres: {
		type: [String],
	},
})

const MoviesData = model('movies-data', moviesDataSchema)

export default MoviesData
