import Link from "next/link";
import NewOrUpdateForm from "../components/books/NewOrUpdateForm";


export default async function Page() {

	try {
		const res = await fetch('http://localhost:3000/api/books')

		if (!res.ok) {
			throw new Error('Failed to fetch books');
		}

		const { books } = await res.json();

		const authorsRes = await fetch('http://localhost:3000/api/authors')

		if (!authorsRes.ok) {
			throw new Error('Failed to fetch authors');
		}

		const { authors } = await authorsRes.json();

		return (
			<div>
				<h1 className="text-4xl font-semibold mb-4">The Books We Have</h1>
				<ul className="ml-4 flex flex-col gap-y-2 mb-4">
					{books.map(book => (
						<li className="text-lg" key={book.id}><Link className="underline hover:text-green-400" href={`/books/${book.id}`}>{book.title}</Link> by {book.author_name}</li>
					))}
				</ul>
				<NewOrUpdateForm authors={authors} />
			</div>
		)
	} catch (e) {
		return (<div>SOME ERROR</div>)
	}

}