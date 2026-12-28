# TableTurn: companies, outlets, stations, staff roles

## Run the tests (Node 22 and PostgreSQL)
The tests DELETE all rows, so use an empty test database only.

PowerShell:

    $env:DATABASE_URL="postgresql://postgres:YOURPASSWORD@localhost:5432/tableturn_test"
    $env:JWT_SECRET="test-only-secret"
    npm install
    npm run db:push
    npm test
