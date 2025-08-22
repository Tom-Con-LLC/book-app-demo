import knex from '@/database'

export async function GET(request: Request) {
	const books = await knex('books')
		.join('authors', 'books.author_id', 'authors.id')
		.select('books.*', 'authors.name as author_name')
	return Response.json({ books })
}

export async function POST(request: Request) {
	
	const body = await request.json();
	
	const [insertedBook] = await knex('books').insert({
		title: body.title,
		author_id: body.author_id
	}).returning('*')

	return Response.json({ book: insertedBook })
}