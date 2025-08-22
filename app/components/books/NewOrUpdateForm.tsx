'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function NewOrUpdateForm({ authors, book }) {
	const [bookTitle, setBookTitle] = useState(book ? book.title : '')
	const [selectedAuthorId, setSelectedAuthorId] = useState(book ? book.author_id : null)

	const router = useRouter()

	async function createBook() {
		try {
			const res = await fetch('http://localhost:3000/api/books', {
				method: 'POST',
				body: JSON.stringify({
					title: bookTitle, author_id: selectedAuthorId
				})
			})

			if (!res.ok) {
				throw "Could not create book"
			}

			const { book } = await res.json();
			
			router.push(`/books/${book.id}`)

		} catch (e) {
			console.log(e)
		}
	}

	async function updateBook() {
		try {
			const res = await fetch(`http://localhost:3000/api/books/${book.id}`, {
				method: 'PUT',
				body: JSON.stringify({
					title: bookTitle, author_id: selectedAuthorId
				})
			})

			if (!res.ok) {
				throw "Could not update book"
			}

			const result = await res.json();

			console.log(result)

		} catch (e) {
			console.log(e)
		}
	}

	return (
		<form className="flex flex-col space-y-2 w-80 px-4 py-2 border-1 border-white rounded-lg">
			<h2 className="text-lg font-semibold">{book ? 'Update Book' : 'Create a New Book'}</h2>
			<input className="text-white bg-black p-1 rounded-md" value={bookTitle} type="text" placeholder="Book Title" onChange={(e) => setBookTitle(e.target.value)} />
			<select className="text-white bg-black p-1 rounded-md" defaultValue={selectedAuthorId} onChange={(e) => setSelectedAuthorId(e.target.value)}>
				<option>Please Select Author</option>
				{authors.map(author => (
					<option key={author.id} value={author.id}>{author.name}</option>
				))}
			</select>
			<button className="text-white bg-black p-1 rounded-md" type="click" onClick={(e) => {
				e.preventDefault();
				if (book) {
					updateBook()
				} else {
					createBook()
				}
			}}>Submit</button>
		</form>
	)
}