import knex from '@/database'

export async function GET(request, { params }) {
	const { book_id } = await params;
	
	const book = await knex('books')
		.join('authors', 'books.author_id', 'authors.id')
		.where('books.id', book_id)
		.select('books.*', 'authors.name as author_name')
		.first()

	return Response.json({ book })
}

export async function PUT(request, { params }) {
	const { book_id } = await params;
	const body = await request.json();

	await knex('books').update({
		title: body.title,
		author_id: body.author_id
	}).where('id', book_id)

	return Response.json({ message: 'ok' })
}

export async function DELETE(request, {params}) {
		const { book_id } = await params

	await knex('books').where('id', book_id).delete()

	return Response.json({ message: 'ok' })
}