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

## Languages

The home page is available in Japanese, English, and Indonesian. Project case studies are written in English; Japanese and Indonesian visitors also see a short summary taken from `_data/projects.yml`.

## Shared pieces and assets

- `_includes/theme.html` applies the saved theme on every page.
- Fonts and icons are self-hosted in `assets/fonts/` and `assets/icons/`, with their licenses.
- The profile buttons (CV, Resume, Playground) show an icon and reveal their text on hover or keyboard focus. On touch screens, the first tap shows the text and the second tap opens the link.
- To add a home page section, add a `<section id>` and a nav button (an icon span and a `.label` span) in the same order in `_includes/home.html`.
- `assets/img/og-image.png` (1200×630) is the social sharing preview for the home pages and for project pages without a cover.

## Deployment

Every push to `main` is deployed to GitHub Pages by `.github/workflows/pages.yml`.
