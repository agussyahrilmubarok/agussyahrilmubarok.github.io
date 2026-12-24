.PHONY: install serve build clean

# Install Ruby dependencies
install:
	bundle install

# Run a local server with live reload
serve:
	bundle exec jekyll serve --livereload

# Build the production site into _site/
build:
	JEKYLL_ENV=production bundle exec jekyll build

# Remove build output and caches
clean:
	bundle exec jekyll clean
