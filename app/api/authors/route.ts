import knex from '@/database'

export async function GET() {
	const authors = await knex('authors').select('*')

	return Response.json({ authors })
}