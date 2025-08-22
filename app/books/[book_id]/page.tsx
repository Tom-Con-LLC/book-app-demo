import NewOrUpdateForm from "@/app/components/books/NewOrUpdateForm";
import DeleteButton from "@/app/components/books/DeleteButton";
import Link from "next/link";

export default async function Page({ params }) {
	const { book_id } = await params;

	try {
		const res = await fetch(`http://localhost:3000/api/books/${book_id}`)

		if (!res.ok) {
			throw "Error fetching book"
		}

		const { book } = await res.json();

		const authorsRes = await fetch('http://localhost:3000/api/authors')

		if (!authorsRes.ok) {
			throw new Error('Failed to fetch authors');
		}

		const { authors } = await authorsRes.json();

		return (
			<div>
				<div className="mb-8">
				<Link className="underline text-sm" href="/books">Return Home</Link>
				</div>
				<div className="flex flex-col space-y-4">
					<NewOrUpdateForm authors={authors} book={book} />
					<DeleteButton bookId={book.id} />
				</div>
			</div>
		)

	} catch (e) {
		return (<div>SOME ERROR</div>)
	}


	return (<div>{book_id}</div>)
}