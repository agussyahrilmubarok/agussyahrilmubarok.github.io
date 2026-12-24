# [agussyahrilmubarok.github.io](https://agussyahrilmubarok.github.io/)

Personal portfolio built with Jekyll, available in Japanese (default), English, and Indonesian.

## Requirements

- Ruby 3.3
- Bundler

## Development

```sh
make install   # install dependencies
make serve     # http://localhost:4000
make build     # production build in _site/
```

Commit `Gemfile.lock` after the first install so that builds are reproducible.

## Structure

| Path | Content |
| --- | --- |
| `_data/` | UI translations, experience, education, certificates, and project cards |
| `_includes/home.html` | Home page shared by all languages |
| `_layouts/project.html` | Project page layout |
| `_projects/` | Project case studies (English) |
| `assets/` | Stylesheets, scripts, images, and documents |

## Deployment

Every push to `main` is deployed to GitHub Pages by `.github/workflows/pages.yml`.
