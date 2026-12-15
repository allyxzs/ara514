.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara514 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara514 demo

grafico:
	./bin/ara514 grafico > assets/grafico.svg

serve:
	./bin/ara514 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara514 grafico > /tmp/ara514-grafico-check.svg
	diff assets/grafico.svg /tmp/ara514-grafico-check.svg
	./bin/ara514 demo > /dev/null
	./bin/ara514 painel exemplo/rh.json > /dev/null

clean:
	rm -rf node_modules dist
