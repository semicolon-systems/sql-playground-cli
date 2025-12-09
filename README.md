# SQL Playground CLI

Command-line interface for SQL Playground.

## Usage

```bash
sqlx explain "SELECT * FROM users WHERE active = true"
sqlx explain --file query.sql
sqlx explain "SELECT ..." --json
```

## Commands

### explain

Explain a SQL query with optimization suggestions.

```bash
sqlx explain <sql|--file> [options]

Options:
  --file, -f        Read SQL from file
  --json, -j        Output as JSON
  --dialect, -d     SQL dialect (postgres, mysql, sqlite)
  --api, -a         API endpoint
  --color           Colorize output
```

## Examples

```bash
# Explain query from argument
sqlx explain "SELECT id, name FROM users WHERE email LIKE '%@example.com'"

# Read from file
sqlx explain --file queries/slow_query.sql

# Output as JSON
sqlx explain "SELECT ..." --json | jq

# Use custom API
sqlx explain "SELECT ..." --api https://api.example.com

# MySQL dialect
sqlx explain "SELECT ..." --dialect mysql
```

## License

MIT
