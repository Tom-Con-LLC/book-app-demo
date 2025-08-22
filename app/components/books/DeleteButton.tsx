'use client'

import { useRouter } from "next/navigation";

export default function DeleteButton({ bookId }) {

	const router = useRouter();

	async function deleteBook() {
		await fetch(`http://localhost:3000/api/books/${bookId}`, { method: 'DELETE' })
		router.push('/books')
	}

	return (
		<button className="w-40 bg-black text-red-500 font-semibold rounded-md" onClick={(e) => {
			e.preventDefault();
			deleteBook();
		}}>
			Delete
		</button>
	)
}