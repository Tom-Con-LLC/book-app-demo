import dotenv from 'dotenv'
import knex from 'knex'
dotenv.parse('.env')

export default knex({
	client: 'pg',
	connection: {
		host: 'localhost',
		port: 5432,
		user: process.env.PG_USER,
		password: process.env.PG_PASS,
		database: process.env.PG_DB
	}
})

