build:
	docker build -t pethousemao:1.0.0 .

run:
	-docker rm -f pethousemao
	docker run -d --name pethousemao -p 3000:3000 pethousemao:1.0.0

stop:
	-docker rm -f pethousemao

logs:
	docker logs -f pethousemao
