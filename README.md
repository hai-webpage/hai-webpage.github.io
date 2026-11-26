# HAI webpage

Jekyll site for the HAI event, built with the `github-pages` gem.

## Local development

Requires Ruby 3.4 (see `.ruby-version`). Ruby 4.x does not work: `github-pages` 232
depends on `commonmarker < 1.0`, which supports Ruby < 4.0 only.

```
gem install bundler:2.7.2
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Content lives in `_data/*.yml` (speakers, sessions, schedule, partners, organizers)
and is rendered by the templates in `_includes/`.
