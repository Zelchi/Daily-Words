dev:
	(cd backend && yarn dev) & (cd frontend && yarn dev)

work:
	cd worker && go run main.go