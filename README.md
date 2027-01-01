# Mischa Gushiken (Yuri)

[Personal website](https://yurigushiken.github.io/) with research, teaching, projects and writing.

## Local preview

With Ruby and Bundler installed, run `bundle install` and then `bundle exec jekyll serve`.
Open [the local site](http://127.0.0.1:4000/).

## Structure

- Each post in `_posts/` has a stable permalink and a section of `research`, `teaching` or `projects`.
- `_includes/home_intro.html` contains the introduction. The homepage lists posts by section.
- The illustrated entrance uses `_includes/entrance.html` and `assets/entrance/`. Set `landscape_intro` to `false` to skip it.
- The fonts and galleries are served locally. See the licenses for Roboto Mono in `assets/fonts/` and Swiper in `assets/swiper/`.

GitHub Pages builds from the root of the main branch.
